import { 
  users, 
  apiKeys, 
  holidays, 
  customCalendars, 
  webhookSubscriptions, 
  apiUsage,
  stockExchangeHolidays,
  schoolHolidays,
  type User, 
  type InsertUser,
  type ApiKey,
  type InsertApiKey,
  type Holiday,
  type InsertHoliday,
  type CustomCalendar,
  type InsertCustomCalendar,
  type WebhookSubscription,
  type InsertWebhookSubscription,
  type ApiUsage,
  type InsertApiUsage,
  type StockExchangeHoliday,
  type InsertStockExchangeHoliday,
  type SchoolHoliday,
  type InsertSchoolHoliday
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, count, sql, inArray } from "drizzle-orm";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { getWebhookSecretEncryptionKey } from "./config";

// Generate deterministic key prefix for O(1) API key lookups
function generateKeyPrefix(apiKey: string): string {
  return crypto.createHash('sha256').update(apiKey).digest('hex').substring(0, 16);
}

// Algorithm for webhook secret encryption
const ALGORITHM = 'aes-256-gcm';

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // API Key methods
  getApiKey(key: string): Promise<ApiKey | undefined>;
  getUserApiKeys(userId: string): Promise<ApiKey[]>;
  createApiKey(apiKey: Omit<InsertApiKey, 'userId'> & { key: string; userId: string }): Promise<ApiKey>;
  updateApiKeyUsage(keyId: string): Promise<void>;
  deactivateApiKey(keyId: string): Promise<void>;

  // Holiday methods
  getHolidays(country: string, year: number, region?: string): Promise<Holiday[]>;
  getHolidayConflicts(countries: string[], year: number): Promise<Holiday[]>;
  getBatchHolidays(countries: string[], year: number): Promise<Holiday[]>;
  createHoliday(holiday: InsertHoliday): Promise<Holiday>;
  createBatchHolidays(holidays: InsertHoliday[]): Promise<Holiday[]>;

  // Custom Calendar methods
  getUserCalendars(userId: string): Promise<CustomCalendar[]>;
  createCustomCalendar(calendar: InsertCustomCalendar): Promise<CustomCalendar>;
  addHolidayToCalendar(calendarId: string, holiday: any): Promise<CustomCalendar>;
  addPeriodicRuleToCalendar(calendarId: string, rule: any): Promise<CustomCalendar>;
  getCustomCalendarWithExpandedRules(calendarId: string, year: number): Promise<{ calendar: CustomCalendar; expandedHolidays: any[] }>;

  // Stock Exchange Holiday methods
  getStockExchangeHolidays(exchange: string, year: number): Promise<StockExchangeHoliday[]>;
  createStockExchangeHoliday(holiday: InsertStockExchangeHoliday): Promise<StockExchangeHoliday>;
  getBatchStockExchangeHolidays(exchanges: string[], year: number): Promise<StockExchangeHoliday[]>;
  createBatchStockExchangeHolidays(holidays: InsertStockExchangeHoliday[]): Promise<StockExchangeHoliday[]>;

  // School Holiday methods
  getSchoolHolidays(country: string, year: number, region?: string): Promise<SchoolHoliday[]>;
  createSchoolHoliday(holiday: InsertSchoolHoliday): Promise<SchoolHoliday>;
  getBatchSchoolHolidays(countries: string[], year: number): Promise<SchoolHoliday[]>;
  createBatchSchoolHolidays(holidays: InsertSchoolHoliday[]): Promise<SchoolHoliday[]>;

  // Webhook methods
  getUserWebhooks(userId: string): Promise<WebhookSubscription[]>;
  createWebhookSubscription(webhook: InsertWebhookSubscription & { secret: string }): Promise<WebhookSubscription>;
  getActiveWebhooks(country?: string, eventType?: string): Promise<WebhookSubscription[]>;
  verifyWebhookSecret(subscriptionId: string, secret: string): Promise<boolean>;

  // Analytics methods
  logApiUsage(usage: InsertApiUsage): Promise<void>;
  getUserAnalytics(userId: string, fromDate?: Date, toDate?: Date): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Hash password before storing for security
    const hashedPassword = await bcrypt.hash(insertUser.password, 12);
    
    const [user] = await db
      .insert(users)
      .values({
        ...insertUser,
        password: hashedPassword,
        updatedAt: new Date(),
      })
      .returning();
    return user;
  }

  async getApiKey(key: string): Promise<ApiKey | undefined> {
    // Generate deterministic hash prefix for O(1) lookup
    const keyPrefix = generateKeyPrefix(key);
    
    try {
      // Efficient O(1) lookup using the key prefix index
      const [apiKey] = await db
        .select()
        .from(apiKeys)
        .where(and(eq(apiKeys.keyPrefix, keyPrefix), eq(apiKeys.isActive, true)));
      
      if (!apiKey) {
        return undefined;
      }
      
      // Validate with bcrypt for security (only 1 comparison now instead of N)
      const isValid = await bcrypt.compare(key, apiKey.key);
      return isValid ? apiKey : undefined;
    } catch (error) {
      console.error('Error in API key lookup:', error);
      return undefined;
    }
  }

  async getUserApiKeys(userId: string): Promise<ApiKey[]> {
    return await db.select().from(apiKeys).where(eq(apiKeys.userId, userId));
  }

  async createApiKey(apiKeyData: Omit<InsertApiKey, 'userId'> & { key: string; userId: string }): Promise<ApiKey> {
    // Hash the API key before storing - use high cost factor for security
    const hashedKey = await bcrypt.hash(apiKeyData.key, 12);
    
    // Generate deterministic key prefix for efficient lookups
    const keyPrefix = generateKeyPrefix(apiKeyData.key);
    
    const [apiKey] = await db
      .insert(apiKeys)
      .values({
        ...apiKeyData,
        key: hashedKey,
        keyPrefix: keyPrefix
      })
      .returning();
    return apiKey;
  }

  async updateApiKeyUsage(keyId: string): Promise<void> {
    await db
      .update(apiKeys)
      .set({
        lastUsed: new Date(),
        requestsCount: sql`${apiKeys.requestsCount} + 1`,
      })
      .where(eq(apiKeys.id, keyId));
  }

  async deactivateApiKey(keyId: string): Promise<void> {
    await db
      .update(apiKeys)
      .set({ isActive: false })
      .where(eq(apiKeys.id, keyId));
  }

  async getHolidays(country: string, year: number, region?: string): Promise<Holiday[]> {
    const conditions = [eq(holidays.country, country), eq(holidays.year, year)];
    if (region) {
      conditions.push(eq(holidays.region, region));
    }
    
    return await db
      .select()
      .from(holidays)
      .where(and(...conditions))
      .orderBy(holidays.date);
  }

  async getHolidayConflicts(countries: string[], year: number): Promise<Holiday[]> {
    return await db
      .select()
      .from(holidays)
      .where(
        and(
          inArray(holidays.country, countries),
          eq(holidays.year, year)
        )
      )
      .orderBy(holidays.date);
  }

  async createHoliday(holiday: InsertHoliday): Promise<Holiday> {
    const [newHoliday] = await db
      .insert(holidays)
      .values(holiday)
      .returning();
    return newHoliday;
  }

  async createBatchHolidays(holidayList: InsertHoliday[]): Promise<Holiday[]> {
    if (holidayList.length === 0) {
      return [];
    }
    return await db
      .insert(holidays)
      .values(holidayList)
      .returning();
  }

  async getUserCalendars(userId: string): Promise<CustomCalendar[]> {
    return await db
      .select()
      .from(customCalendars)
      .where(eq(customCalendars.userId, userId))
      .orderBy(desc(customCalendars.createdAt));
  }

  async createCustomCalendar(calendar: InsertCustomCalendar): Promise<CustomCalendar> {
    const [newCalendar] = await db
      .insert(customCalendars)
      .values({
        ...calendar,
        updatedAt: new Date(),
      })
      .returning();
    return newCalendar;
  }

  async addHolidayToCalendar(calendarId: string, holiday: any): Promise<CustomCalendar> {
    const [calendar] = await db
      .select()
      .from(customCalendars)
      .where(eq(customCalendars.id, calendarId));

    if (!calendar) {
      throw new Error("Calendar not found");
    }

    const existingHolidays = Array.isArray(calendar.holidays) ? calendar.holidays : [];
    const updatedHolidays = [...existingHolidays, holiday];

    const [updatedCalendar] = await db
      .update(customCalendars)
      .set({
        holidays: updatedHolidays,
        updatedAt: new Date(),
      })
      .where(eq(customCalendars.id, calendarId))
      .returning();

    return updatedCalendar;
  }

  async getUserWebhooks(userId: string): Promise<WebhookSubscription[]> {
    return await db
      .select()
      .from(webhookSubscriptions)
      .where(eq(webhookSubscriptions.userId, userId))
      .orderBy(desc(webhookSubscriptions.createdAt));
  }

  async createWebhookSubscription(webhook: InsertWebhookSubscription & { secret: string }): Promise<WebhookSubscription> {
    // Encrypt the webhook secret for storage (reversible encryption for HMAC verification)
    const encryptedSecret = this.encryptWebhookSecret(webhook.secret);
    
    const [newWebhook] = await db
      .insert(webhookSubscriptions)
      .values({
        ...webhook,
        secret: encryptedSecret
      })
      .returning();
    return newWebhook;
  }

  async getActiveWebhooks(country?: string, eventType?: string): Promise<WebhookSubscription[]> {
    const baseConditions = [eq(webhookSubscriptions.isActive, true)];
    
    if (eventType) {
      baseConditions.push(
        sql`(${webhookSubscriptions.eventType} = ${eventType} OR ${webhookSubscriptions.eventType} = 'all')`
      );
    }
    
    const allWebhooks = await db
      .select()
      .from(webhookSubscriptions)
      .where(and(...baseConditions));
    
    if (!country) {
      return allWebhooks;
    }
    
    return allWebhooks.filter(webhook => {
      return !webhook.country || webhook.country === country;
    });
  }

  async logApiUsage(usage: InsertApiUsage): Promise<void> {
    await db.insert(apiUsage).values(usage);
  }

  async getUserAnalytics(userId: string, fromDate?: Date, toDate?: Date): Promise<any> {
    const conditions = [eq(apiUsage.userId, userId)];
    
    if (fromDate) {
      conditions.push(sql`${apiUsage.timestamp} >= ${fromDate}`);
    }
    
    if (toDate) {
      conditions.push(sql`${apiUsage.timestamp} <= ${toDate}`);
    }

    const [totalRequests] = await db
      .select({ count: count() })
      .from(apiUsage)
      .where(and(...conditions));

    const endpointStats = await db
      .select({
        endpoint: apiUsage.endpoint,
        count: count(),
      })
      .from(apiUsage)
      .where(and(...conditions))
      .groupBy(apiUsage.endpoint)
      .orderBy(desc(count()));

    const successRate = await db
      .select({
        total: count(),
        successful: sql<number>`COUNT(CASE WHEN ${apiUsage.statusCode} < 400 THEN 1 END)`,
      })
      .from(apiUsage)
      .where(and(...conditions));

    return {
      totalRequests: totalRequests.count,
      endpointStats,
      successRate: successRate[0] ? (successRate[0].successful / successRate[0].total) * 100 : 0,
    };
  }

  async getBatchHolidays(countries: string[], year: number): Promise<Holiday[]> {
    return await db
      .select()
      .from(holidays)
      .where(
        and(
          inArray(holidays.country, countries),
          eq(holidays.year, year)
        )
      )
      .orderBy(holidays.country, holidays.date);
  }

  async addPeriodicRuleToCalendar(calendarId: string, rule: any): Promise<CustomCalendar> {
    const [calendar] = await db
      .select()
      .from(customCalendars)
      .where(eq(customCalendars.id, calendarId));

    if (!calendar) {
      throw new Error("Calendar not found");
    }

    const existingRules = Array.isArray(calendar.periodicRules) ? calendar.periodicRules : [];
    const updatedRules = [...existingRules, rule];

    const [updatedCalendar] = await db
      .update(customCalendars)
      .set({
        periodicRules: updatedRules,
        updatedAt: new Date(),
      })
      .where(eq(customCalendars.id, calendarId))
      .returning();

    return updatedCalendar;
  }

  async getCustomCalendarWithExpandedRules(calendarId: string, year: number): Promise<{ calendar: CustomCalendar; expandedHolidays: any[] }> {
    const [calendar] = await db
      .select()
      .from(customCalendars)
      .where(eq(customCalendars.id, calendarId));

    if (!calendar) {
      throw new Error("Calendar not found");
    }

    const { HolidayService } = await import('./services/holidayService');
    const holidayService = new HolidayService();

    const periodicRules = Array.isArray(calendar.periodicRules) ? calendar.periodicRules : [];
    const expandedFromRules = holidayService.expandPeriodicRules(periodicRules, year);

    const staticHolidays = Array.isArray(calendar.holidays) ? calendar.holidays : [];
    const staticHolidaysForYear = staticHolidays.filter((h: any) => {
      if (!h.date) return false;
      const holidayYear = new Date(h.date).getFullYear();
      return holidayYear === year;
    });

    const allHolidays = [...staticHolidaysForYear, ...expandedFromRules];
    allHolidays.sort((a, b) => a.date.localeCompare(b.date));

    return {
      calendar,
      expandedHolidays: allHolidays,
    };
  }

  async getStockExchangeHolidays(exchange: string, year: number): Promise<StockExchangeHoliday[]> {
    return await db
      .select()
      .from(stockExchangeHolidays)
      .where(
        and(
          eq(stockExchangeHolidays.exchange, exchange),
          eq(stockExchangeHolidays.year, year)
        )
      )
      .orderBy(stockExchangeHolidays.date);
  }

  async createStockExchangeHoliday(holiday: InsertStockExchangeHoliday): Promise<StockExchangeHoliday> {
    const [newHoliday] = await db
      .insert(stockExchangeHolidays)
      .values(holiday)
      .returning();
    return newHoliday;
  }

  async getBatchStockExchangeHolidays(exchanges: string[], year: number): Promise<StockExchangeHoliday[]> {
    return await db
      .select()
      .from(stockExchangeHolidays)
      .where(
        and(
          inArray(stockExchangeHolidays.exchange, exchanges),
          eq(stockExchangeHolidays.year, year)
        )
      )
      .orderBy(stockExchangeHolidays.exchange, stockExchangeHolidays.date);
  }

  async createBatchStockExchangeHolidays(holidays: InsertStockExchangeHoliday[]): Promise<StockExchangeHoliday[]> {
    if (holidays.length === 0) {
      return [];
    }
    return await db
      .insert(stockExchangeHolidays)
      .values(holidays)
      .returning();
  }

  async getSchoolHolidays(country: string, year: number, region?: string): Promise<SchoolHoliday[]> {
    const conditions = [
      eq(schoolHolidays.country, country),
      eq(schoolHolidays.year, year)
    ];
    
    if (region) {
      conditions.push(eq(schoolHolidays.region, region));
    }

    return await db
      .select()
      .from(schoolHolidays)
      .where(and(...conditions))
      .orderBy(schoolHolidays.startDate);
  }

  async createSchoolHoliday(holiday: InsertSchoolHoliday): Promise<SchoolHoliday> {
    const [newHoliday] = await db
      .insert(schoolHolidays)
      .values(holiday)
      .returning();
    return newHoliday;
  }

  async getBatchSchoolHolidays(countries: string[], year: number): Promise<SchoolHoliday[]> {
    return await db
      .select()
      .from(schoolHolidays)
      .where(
        and(
          inArray(schoolHolidays.country, countries),
          eq(schoolHolidays.year, year)
        )
      )
      .orderBy(schoolHolidays.country, schoolHolidays.startDate);
  }

  async createBatchSchoolHolidays(holidays: InsertSchoolHoliday[]): Promise<SchoolHoliday[]> {
    if (holidays.length === 0) {
      return [];
    }
    return await db
      .insert(schoolHolidays)
      .values(holidays)
      .returning();
  }

  async verifyWebhookSecret(subscriptionId: string, secret: string): Promise<boolean> {
    try {
      const [webhook] = await db.select().from(webhookSubscriptions).where(eq(webhookSubscriptions.id, subscriptionId));
      if (!webhook) {
        return false;
      }
      
      const decryptedSecret = this.decryptWebhookSecret(webhook.secret);
      return crypto.timingSafeEqual(Buffer.from(secret), Buffer.from(decryptedSecret));
    } catch (error) {
      return false;
    }
  }

  // Get decrypted webhook secret for HMAC verification
  async getDecryptedWebhookSecret(subscriptionId: string): Promise<string | null> {
    try {
      const [webhook] = await db.select().from(webhookSubscriptions).where(eq(webhookSubscriptions.id, subscriptionId));
      if (!webhook) {
        return null;
      }
      
      return this.decryptWebhookSecret(webhook.secret);
    } catch (error) {
      return null;
    }
  }

  // Private methods for webhook secret encryption/decryption
  private encryptWebhookSecret(plaintext: string): string {
    // Get encryption key from config (lazy loading)
    const encryptionKey = getWebhookSecretEncryptionKey();
    
    // Ensure we have a 32-byte key
    let keyBuffer: Buffer;
    if (encryptionKey.length === 64) {
      keyBuffer = Buffer.from(encryptionKey, 'hex');
    } else {
      keyBuffer = crypto.createHash('sha256').update(encryptionKey).digest();
    }
    
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(ALGORITHM, keyBuffer, iv);
    
    let encrypted = cipher.update(plaintext, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    // Return iv + authTag + encrypted data, all hex encoded
    return iv.toString('hex') + ':' + authTag.toString('hex') + ':' + encrypted;
  }

  private decryptWebhookSecret(encryptedData: string): string {
    // Get encryption key from config (lazy loading)
    const encryptionKey = getWebhookSecretEncryptionKey();
    
    // Ensure we have a 32-byte key
    let keyBuffer: Buffer;
    if (encryptionKey.length === 64) {
      keyBuffer = Buffer.from(encryptionKey, 'hex');
    } else {
      keyBuffer = crypto.createHash('sha256').update(encryptionKey).digest();
    }
    
    const parts = encryptedData.split(':');
    
    if (parts.length !== 3) {
      throw new Error('Invalid encrypted webhook secret format');
    }
    
    const iv = Buffer.from(parts[0], 'hex');
    const authTag = Buffer.from(parts[1], 'hex');
    const encrypted = parts[2];
    
    const decipher = crypto.createDecipheriv(ALGORITHM, keyBuffer, iv);
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}

export const storage = new DatabaseStorage();
