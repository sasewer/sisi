var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  apiKeys: () => apiKeys,
  apiKeysRelations: () => apiKeysRelations,
  apiUsage: () => apiUsage,
  apiUsageRelations: () => apiUsageRelations,
  customCalendars: () => customCalendars,
  customCalendarsRelations: () => customCalendarsRelations,
  holidays: () => holidays,
  insertApiKeySchema: () => insertApiKeySchema,
  insertApiUsageSchema: () => insertApiUsageSchema,
  insertCustomCalendarSchema: () => insertCustomCalendarSchema,
  insertHolidaySchema: () => insertHolidaySchema,
  insertSchoolHolidaySchema: () => insertSchoolHolidaySchema,
  insertStockExchangeHolidaySchema: () => insertStockExchangeHolidaySchema,
  insertUserSchema: () => insertUserSchema,
  insertWebhookSubscriptionSchema: () => insertWebhookSubscriptionSchema,
  schoolHolidays: () => schoolHolidays,
  stockExchangeHolidays: () => stockExchangeHolidays,
  users: () => users,
  usersRelations: () => usersRelations,
  webhookSubscriptions: () => webhookSubscriptions,
  webhookSubscriptionsRelations: () => webhookSubscriptionsRelations
});
import { sql } from "drizzle-orm";
import { pgTable, text, timestamp, integer, jsonb, boolean, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var users, apiKeys, holidays, customCalendars, webhookSubscriptions, apiUsage, stockExchangeHolidays, schoolHolidays, usersRelations, apiKeysRelations, customCalendarsRelations, webhookSubscriptionsRelations, apiUsageRelations, insertUserSchema, insertApiKeySchema, insertHolidaySchema, insertCustomCalendarSchema, insertWebhookSubscriptionSchema, insertApiUsageSchema, insertStockExchangeHolidaySchema, insertSchoolHolidaySchema;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    users = pgTable("users", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      username: text("username").notNull().unique(),
      email: text("email").notNull().unique(),
      password: text("password").notNull(),
      plan: text("plan").notNull().default("free"),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    apiKeys = pgTable("api_keys", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      name: text("name").notNull(),
      key: text("key").notNull().unique(),
      keyPrefix: text("key_prefix").notNull().unique(),
      // Deterministic hash prefix for O(1) lookups
      environment: text("environment").notNull().default("production"),
      isActive: boolean("is_active").notNull().default(true),
      lastUsed: timestamp("last_used"),
      requestsCount: integer("requests_count").notNull().default(0),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    holidays = pgTable("holidays", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      date: text("date").notNull(),
      name: text("name").notNull(),
      country: text("country").notNull(),
      region: text("region"),
      type: text("type").notNull(),
      importance: text("importance").notNull().default("medium"),
      description: text("description"),
      translations: jsonb("translations"),
      isMovable: boolean("is_movable").notNull().default(false),
      isHalfDay: boolean("is_half_day").notNull().default(false),
      observanceType: text("observance_type").notNull().default("full_holiday"),
      year: integer("year").notNull(),
      category: text("category"),
      subcategory: text("subcategory"),
      affectedSectors: jsonb("affected_sectors"),
      observanceLevel: text("observance_level"),
      isPublicHoliday: boolean("is_public_holiday").default(false),
      isSchoolHoliday: boolean("is_school_holiday").default(false),
      isBankHoliday: boolean("is_bank_holiday").default(false),
      customTraditions: jsonb("custom_traditions")
    });
    customCalendars = pgTable("custom_calendars", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      name: text("name").notNull(),
      description: text("description"),
      holidays: jsonb("holidays").notNull().default([]),
      periodicRules: jsonb("periodic_rules").default([]),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    webhookSubscriptions = pgTable("webhook_subscriptions", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      url: text("url").notNull(),
      country: text("country"),
      region: text("region"),
      eventType: text("event_type").notNull(),
      isActive: boolean("is_active").notNull().default(true),
      secret: text("secret").notNull(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    apiUsage = pgTable("api_usage", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
      apiKeyId: uuid("api_key_id").notNull().references(() => apiKeys.id, { onDelete: "cascade" }),
      endpoint: text("endpoint").notNull(),
      method: text("method").notNull(),
      statusCode: integer("status_code").notNull(),
      responseTime: integer("response_time"),
      requestData: jsonb("request_data"),
      timestamp: timestamp("timestamp").notNull().defaultNow()
    });
    stockExchangeHolidays = pgTable("stock_exchange_holidays", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      exchange: text("exchange").notNull(),
      date: text("date").notNull(),
      name: text("name").notNull(),
      country: text("country").notNull(),
      isHalfDay: boolean("is_half_day").notNull().default(false),
      year: integer("year").notNull(),
      tradingHours: jsonb("trading_hours"),
      halfDayHours: jsonb("half_day_hours"),
      marketType: text("market_type"),
      region: text("region"),
      description: text("description")
    });
    schoolHolidays = pgTable("school_holidays", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      country: text("country").notNull(),
      region: text("region"),
      startDate: text("start_date").notNull(),
      endDate: text("end_date").notNull(),
      name: text("name").notNull(),
      type: text("type").notNull(),
      year: integer("year").notNull(),
      termType: text("term_type"),
      educationLevel: text("education_level"),
      isNationalWide: boolean("is_national_wide").default(true),
      notes: text("notes")
    });
    usersRelations = relations(users, ({ many }) => ({
      apiKeys: many(apiKeys),
      customCalendars: many(customCalendars),
      webhookSubscriptions: many(webhookSubscriptions),
      apiUsage: many(apiUsage)
    }));
    apiKeysRelations = relations(apiKeys, ({ one, many }) => ({
      user: one(users, {
        fields: [apiKeys.userId],
        references: [users.id]
      }),
      usage: many(apiUsage)
    }));
    customCalendarsRelations = relations(customCalendars, ({ one }) => ({
      user: one(users, {
        fields: [customCalendars.userId],
        references: [users.id]
      })
    }));
    webhookSubscriptionsRelations = relations(webhookSubscriptions, ({ one }) => ({
      user: one(users, {
        fields: [webhookSubscriptions.userId],
        references: [users.id]
      })
    }));
    apiUsageRelations = relations(apiUsage, ({ one }) => ({
      user: one(users, {
        fields: [apiUsage.userId],
        references: [users.id]
      }),
      apiKey: one(apiKeys, {
        fields: [apiUsage.apiKeyId],
        references: [apiKeys.id]
      })
    }));
    insertUserSchema = createInsertSchema(users).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertApiKeySchema = createInsertSchema(apiKeys).omit({
      id: true,
      userId: true,
      // Excluded from user input, auto-filled from authenticated user in routes
      key: true,
      keyPrefix: true,
      // Auto-generated from key
      lastUsed: true,
      requestsCount: true,
      createdAt: true
    });
    insertHolidaySchema = createInsertSchema(holidays).omit({
      id: true
    }).extend({
      category: z.string().optional(),
      subcategory: z.string().optional(),
      affectedSectors: z.array(z.string()).optional(),
      observanceLevel: z.string().optional(),
      isPublicHoliday: z.boolean().optional().default(false),
      isSchoolHoliday: z.boolean().optional().default(false),
      isBankHoliday: z.boolean().optional().default(false),
      customTraditions: z.record(z.any()).optional()
    });
    insertCustomCalendarSchema = createInsertSchema(customCalendars).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertWebhookSubscriptionSchema = createInsertSchema(webhookSubscriptions).omit({
      id: true,
      secret: true,
      createdAt: true
    });
    insertApiUsageSchema = createInsertSchema(apiUsage).omit({
      id: true,
      timestamp: true
    });
    insertStockExchangeHolidaySchema = createInsertSchema(stockExchangeHolidays).omit({
      id: true
    });
    insertSchoolHolidaySchema = createInsertSchema(schoolHolidays).omit({
      id: true
    }).extend({
      termType: z.enum([
        "summer_break",
        "winter_break",
        "spring_break",
        "fall_break",
        "mid_term_break",
        "public_holiday",
        "teacher_day"
      ]).optional(),
      educationLevel: z.enum([
        "primary",
        "secondary",
        "tertiary",
        "all"
      ]).optional()
    });
  }
});

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
var pool, db;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    neonConfig.webSocketConstructor = ws;
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL must be set. Did you forget to provision a database?"
      );
    }
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle({ client: pool, schema: schema_exports });
  }
});

// server/config.ts
function validateEnvironment() {
  if (environmentValidated) {
    return;
  }
  const NODE_ENV = process.env.NODE_ENV || "development";
  const isProduction = NODE_ENV === "production";
  let webhookSecretKey = process.env.WEBHOOK_SECRET_KEY;
  if (!webhookSecretKey) {
    if (isProduction) {
      console.error("CRITICAL: WEBHOOK_SECRET_KEY environment variable is required in production");
      console.error("Generate a secure key with: openssl rand -hex 32");
      process.exit(1);
    } else {
      webhookSecretKey = "dev_fallback_webhook_secret_key_12345678901234567890123456789012";
      console.warn("\u26A0\uFE0F  Using fallback WEBHOOK_SECRET_KEY for development. Set WEBHOOK_SECRET_KEY environment variable for production.");
    }
  }
  if (webhookSecretKey.length < 32) {
    console.error("CRITICAL: WEBHOOK_SECRET_KEY must be at least 32 characters long");
    console.error("Current length:", webhookSecretKey.length);
    console.error("Generate a secure key with: openssl rand -hex 32");
    process.exit(1);
  }
  if (!process.env.DATABASE_URL) {
    console.error("CRITICAL: DATABASE_URL environment variable is required");
    process.exit(1);
  }
  configCache = {
    WEBHOOK_SECRET_ENCRYPTION_KEY: webhookSecretKey,
    NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    PORT: process.env.PORT || "5000"
  };
  environmentValidated = true;
  console.log("\u2713 Environment validation passed");
}
function getWebhookSecretEncryptionKey() {
  if (!environmentValidated) {
    throw new Error("Environment not validated. Call validateEnvironment() first.");
  }
  return configCache.WEBHOOK_SECRET_ENCRYPTION_KEY;
}
function getNodeEnv() {
  return configCache.NODE_ENV || process.env.NODE_ENV || "development";
}
function getPort() {
  return parseInt(configCache.PORT || process.env.PORT || "5000", 10);
}
function isDevelopment() {
  return getNodeEnv() === "development";
}
var environmentValidated, configCache;
var init_config = __esm({
  "server/config.ts"() {
    "use strict";
    environmentValidated = false;
    configCache = {};
  }
});

// server/utils/holidayDataFetcher.ts
var COUNTRIES;
var init_holidayDataFetcher = __esm({
  "server/utils/holidayDataFetcher.ts"() {
    "use strict";
    COUNTRIES = [
      // Major Markets
      { code: "US", name: "United States", regions: [
        { code: "US-AL", name: "Alabama" },
        { code: "US-AK", name: "Alaska" },
        { code: "US-AZ", name: "Arizona" },
        { code: "US-AR", name: "Arkansas" },
        { code: "US-CA", name: "California" },
        { code: "US-CO", name: "Colorado" },
        { code: "US-CT", name: "Connecticut" },
        { code: "US-DE", name: "Delaware" },
        { code: "US-FL", name: "Florida" },
        { code: "US-GA", name: "Georgia" },
        { code: "US-HI", name: "Hawaii" },
        { code: "US-ID", name: "Idaho" },
        { code: "US-IL", name: "Illinois" },
        { code: "US-IN", name: "Indiana" },
        { code: "US-IA", name: "Iowa" },
        { code: "US-KS", name: "Kansas" },
        { code: "US-KY", name: "Kentucky" },
        { code: "US-LA", name: "Louisiana" },
        { code: "US-ME", name: "Maine" },
        { code: "US-MD", name: "Maryland" },
        { code: "US-MA", name: "Massachusetts" },
        { code: "US-MI", name: "Michigan" },
        { code: "US-MN", name: "Minnesota" },
        { code: "US-MS", name: "Mississippi" },
        { code: "US-MO", name: "Missouri" },
        { code: "US-MT", name: "Montana" },
        { code: "US-NE", name: "Nebraska" },
        { code: "US-NV", name: "Nevada" },
        { code: "US-NH", name: "New Hampshire" },
        { code: "US-NJ", name: "New Jersey" },
        { code: "US-NM", name: "New Mexico" },
        { code: "US-NY", name: "New York" },
        { code: "US-NC", name: "North Carolina" },
        { code: "US-ND", name: "North Dakota" },
        { code: "US-OH", name: "Ohio" },
        { code: "US-OK", name: "Oklahoma" },
        { code: "US-OR", name: "Oregon" },
        { code: "US-PA", name: "Pennsylvania" },
        { code: "US-RI", name: "Rhode Island" },
        { code: "US-SC", name: "South Carolina" },
        { code: "US-SD", name: "South Dakota" },
        { code: "US-TN", name: "Tennessee" },
        { code: "US-TX", name: "Texas" },
        { code: "US-UT", name: "Utah" },
        { code: "US-VT", name: "Vermont" },
        { code: "US-VA", name: "Virginia" },
        { code: "US-WA", name: "Washington" },
        { code: "US-WV", name: "West Virginia" },
        { code: "US-WI", name: "Wisconsin" },
        { code: "US-WY", name: "Wyoming" },
        { code: "US-DC", name: "District of Columbia" }
      ] },
      { code: "GB", name: "United Kingdom", regions: [
        { code: "GB-ENG", name: "England" },
        { code: "GB-SCT", name: "Scotland" },
        { code: "GB-WLS", name: "Wales" },
        { code: "GB-NIR", name: "Northern Ireland" }
      ] },
      { code: "CA", name: "Canada", regions: [
        { code: "CA-AB", name: "Alberta" },
        { code: "CA-BC", name: "British Columbia" },
        { code: "CA-MB", name: "Manitoba" },
        { code: "CA-NB", name: "New Brunswick" },
        { code: "CA-NL", name: "Newfoundland and Labrador" },
        { code: "CA-NS", name: "Nova Scotia" },
        { code: "CA-ON", name: "Ontario" },
        { code: "CA-PE", name: "Prince Edward Island" },
        { code: "CA-QC", name: "Quebec" },
        { code: "CA-SK", name: "Saskatchewan" },
        { code: "CA-NT", name: "Northwest Territories" },
        { code: "CA-NU", name: "Nunavut" },
        { code: "CA-YT", name: "Yukon" }
      ] },
      { code: "AU", name: "Australia", regions: [
        { code: "AU-NSW", name: "New South Wales" },
        { code: "AU-VIC", name: "Victoria" },
        { code: "AU-QLD", name: "Queensland" },
        { code: "AU-WA", name: "Western Australia" },
        { code: "AU-SA", name: "South Australia" },
        { code: "AU-TAS", name: "Tasmania" },
        { code: "AU-ACT", name: "Australian Capital Territory" },
        { code: "AU-NT", name: "Northern Territory" }
      ] },
      // European Union
      { code: "DE", name: "Germany", regions: [
        { code: "DE-BW", name: "Baden-W\xFCrttemberg" },
        { code: "DE-BY", name: "Bavaria" },
        { code: "DE-BE", name: "Berlin" },
        { code: "DE-BB", name: "Brandenburg" },
        { code: "DE-HB", name: "Bremen" },
        { code: "DE-HH", name: "Hamburg" },
        { code: "DE-HE", name: "Hesse" },
        { code: "DE-MV", name: "Mecklenburg-Vorpommern" },
        { code: "DE-NI", name: "Lower Saxony" },
        { code: "DE-NW", name: "North Rhine-Westphalia" },
        { code: "DE-RP", name: "Rhineland-Palatinate" },
        { code: "DE-SL", name: "Saarland" },
        { code: "DE-SN", name: "Saxony" },
        { code: "DE-ST", name: "Saxony-Anhalt" },
        { code: "DE-SH", name: "Schleswig-Holstein" },
        { code: "DE-TH", name: "Thuringia" }
      ] },
      { code: "FR", name: "France", regions: [
        { code: "FR-ARA", name: "Auvergne-Rh\xF4ne-Alpes" },
        { code: "FR-BFC", name: "Bourgogne-Franche-Comt\xE9" },
        { code: "FR-BRE", name: "Brittany" },
        { code: "FR-CVL", name: "Centre-Val de Loire" },
        { code: "FR-COR", name: "Corsica" },
        { code: "FR-GES", name: "Grand Est" },
        { code: "FR-HDF", name: "Hauts-de-France" },
        { code: "FR-IDF", name: "\xCEle-de-France" },
        { code: "FR-NOR", name: "Normandy" },
        { code: "FR-NAQ", name: "Nouvelle-Aquitaine" },
        { code: "FR-OCC", name: "Occitanie" },
        { code: "FR-PDL", name: "Pays de la Loire" },
        { code: "FR-PAC", name: "Provence-Alpes-C\xF4te d'Azur" }
      ] },
      { code: "IT", name: "Italy", regions: [
        { code: "IT-65", name: "Abruzzo" },
        { code: "IT-77", name: "Basilicata" },
        { code: "IT-78", name: "Calabria" },
        { code: "IT-72", name: "Campania" },
        { code: "IT-45", name: "Emilia-Romagna" },
        { code: "IT-36", name: "Friuli-Venezia Giulia" },
        { code: "IT-62", name: "Lazio" },
        { code: "IT-42", name: "Liguria" },
        { code: "IT-25", name: "Lombardy" },
        { code: "IT-57", name: "Marche" },
        { code: "IT-67", name: "Molise" },
        { code: "IT-21", name: "Piedmont" },
        { code: "IT-75", name: "Apulia" },
        { code: "IT-88", name: "Sardinia" },
        { code: "IT-82", name: "Sicily" },
        { code: "IT-52", name: "Tuscany" },
        { code: "IT-32", name: "Trentino-South Tyrol" },
        { code: "IT-55", name: "Umbria" },
        { code: "IT-23", name: "Valle d'Aosta" },
        { code: "IT-34", name: "Veneto" }
      ] },
      { code: "ES", name: "Spain", regions: [
        { code: "ES-AN", name: "Andalusia" },
        { code: "ES-AR", name: "Aragon" },
        { code: "ES-AS", name: "Asturias" },
        { code: "ES-IB", name: "Balearic Islands" },
        { code: "ES-CN", name: "Canary Islands" },
        { code: "ES-CB", name: "Cantabria" },
        { code: "ES-CL", name: "Castile and Le\xF3n" },
        { code: "ES-CM", name: "Castilla-La Mancha" },
        { code: "ES-CT", name: "Catalonia" },
        { code: "ES-EX", name: "Extremadura" },
        { code: "ES-GA", name: "Galicia" },
        { code: "ES-MD", name: "Madrid" },
        { code: "ES-MC", name: "Murcia" },
        { code: "ES-NC", name: "Navarre" },
        { code: "ES-PV", name: "Basque Country" },
        { code: "ES-RI", name: "La Rioja" },
        { code: "ES-VC", name: "Valencia" },
        { code: "ES-CE", name: "Ceuta" },
        { code: "ES-ML", name: "Melilla" }
      ] },
      { code: "NL", name: "Netherlands", regions: [
        { code: "NL-DR", name: "Drenthe" },
        { code: "NL-FL", name: "Flevoland" },
        { code: "NL-FR", name: "Friesland" },
        { code: "NL-GE", name: "Gelderland" },
        { code: "NL-GR", name: "Groningen" },
        { code: "NL-LI", name: "Limburg" },
        { code: "NL-NB", name: "North Brabant" },
        { code: "NL-NH", name: "North Holland" },
        { code: "NL-OV", name: "Overijssel" },
        { code: "NL-UT", name: "Utrecht" },
        { code: "NL-ZE", name: "Zeeland" },
        { code: "NL-ZH", name: "South Holland" }
      ] },
      { code: "BE", name: "Belgium", regions: [
        { code: "BE-VLG", name: "Flemish Region" },
        { code: "BE-WAL", name: "Walloon Region" },
        { code: "BE-BRU", name: "Brussels" },
        { code: "BE-VAN", name: "Antwerp" },
        { code: "BE-VBR", name: "Flemish Brabant" },
        { code: "BE-VLI", name: "Limburg" },
        { code: "BE-VOV", name: "East Flanders" },
        { code: "BE-VWV", name: "West Flanders" },
        { code: "BE-WBR", name: "Walloon Brabant" },
        { code: "BE-WHT", name: "Hainaut" },
        { code: "BE-WLG", name: "Li\xE8ge" },
        { code: "BE-WLX", name: "Luxembourg" },
        { code: "BE-WNA", name: "Namur" }
      ] },
      { code: "AT", name: "Austria", regions: [
        { code: "AT-1", name: "Burgenland" },
        { code: "AT-2", name: "Carinthia" },
        { code: "AT-3", name: "Lower Austria" },
        { code: "AT-4", name: "Upper Austria" },
        { code: "AT-5", name: "Salzburg" },
        { code: "AT-6", name: "Styria" },
        { code: "AT-7", name: "Tyrol" },
        { code: "AT-8", name: "Vorarlberg" },
        { code: "AT-9", name: "Vienna" }
      ] },
      { code: "CH", name: "Switzerland", regions: [
        { code: "CH-ZH", name: "Zurich" },
        { code: "CH-BE", name: "Bern" },
        { code: "CH-LU", name: "Lucerne" },
        { code: "CH-UR", name: "Uri" },
        { code: "CH-SZ", name: "Schwyz" },
        { code: "CH-OW", name: "Obwalden" },
        { code: "CH-NW", name: "Nidwalden" },
        { code: "CH-GL", name: "Glarus" },
        { code: "CH-ZG", name: "Zug" },
        { code: "CH-FR", name: "Fribourg" },
        { code: "CH-SO", name: "Solothurn" },
        { code: "CH-BS", name: "Basel-Stadt" },
        { code: "CH-BL", name: "Basel-Landschaft" },
        { code: "CH-SH", name: "Schaffhausen" },
        { code: "CH-AR", name: "Appenzell Ausserrhoden" },
        { code: "CH-AI", name: "Appenzell Innerrhoden" },
        { code: "CH-SG", name: "St. Gallen" },
        { code: "CH-GR", name: "Graub\xFCnden" },
        { code: "CH-AG", name: "Aargau" },
        { code: "CH-TG", name: "Thurgau" },
        { code: "CH-TI", name: "Ticino" },
        { code: "CH-VD", name: "Vaud" },
        { code: "CH-VS", name: "Valais" },
        { code: "CH-NE", name: "Neuch\xE2tel" },
        { code: "CH-GE", name: "Geneva" },
        { code: "CH-JU", name: "Jura" }
      ] },
      { code: "SE", name: "Sweden", regions: [
        { code: "SE-K", name: "Blekinge" },
        { code: "SE-W", name: "Dalarna" },
        { code: "SE-X", name: "G\xE4vleborg" },
        { code: "SE-I", name: "Gotland" },
        { code: "SE-N", name: "Halland" },
        { code: "SE-Z", name: "J\xE4mtland" },
        { code: "SE-F", name: "J\xF6nk\xF6ping" },
        { code: "SE-H", name: "Kalmar" },
        { code: "SE-G", name: "Kronoberg" },
        { code: "SE-BD", name: "Norrbotten" },
        { code: "SE-T", name: "\xD6rebro" },
        { code: "SE-E", name: "\xD6sterg\xF6tland" },
        { code: "SE-M", name: "Sk\xE5ne" },
        { code: "SE-D", name: "S\xF6dermanland" },
        { code: "SE-C", name: "Uppsala" },
        { code: "SE-S", name: "V\xE4rmland" },
        { code: "SE-AC", name: "V\xE4sterbotten" },
        { code: "SE-Y", name: "V\xE4sternorrland" },
        { code: "SE-U", name: "V\xE4stmanland" },
        { code: "SE-O", name: "V\xE4stra G\xF6taland" },
        { code: "SE-AB", name: "Stockholm" }
      ] },
      { code: "NO", name: "Norway", regions: [
        { code: "NO-03", name: "Oslo" },
        { code: "NO-11", name: "Rogaland" },
        { code: "NO-15", name: "M\xF8re og Romsdal" },
        { code: "NO-18", name: "Nordland" },
        { code: "NO-30", name: "Viken" },
        { code: "NO-34", name: "Innlandet" },
        { code: "NO-38", name: "Vestfold og Telemark" },
        { code: "NO-42", name: "Agder" },
        { code: "NO-46", name: "Vestland" },
        { code: "NO-50", name: "Tr\xF8ndelag" },
        { code: "NO-54", name: "Troms og Finnmark" }
      ] },
      { code: "DK", name: "Denmark", regions: [
        { code: "DK-84", name: "Capital Region" },
        { code: "DK-82", name: "Central Denmark" },
        { code: "DK-81", name: "North Denmark" },
        { code: "DK-85", name: "Zealand" },
        { code: "DK-83", name: "Southern Denmark" }
      ] },
      { code: "FI", name: "Finland", regions: [
        { code: "FI-01", name: "\xC5land Islands" },
        { code: "FI-02", name: "South Karelia" },
        { code: "FI-03", name: "South Ostrobothnia" },
        { code: "FI-04", name: "South Savo" },
        { code: "FI-05", name: "Kainuu" },
        { code: "FI-06", name: "Tavastia Proper" },
        { code: "FI-07", name: "Central Ostrobothnia" },
        { code: "FI-08", name: "Central Finland" },
        { code: "FI-09", name: "Kymenlaakso" },
        { code: "FI-10", name: "Lapland" },
        { code: "FI-11", name: "Pirkanmaa" },
        { code: "FI-12", name: "Ostrobothnia" },
        { code: "FI-13", name: "North Karelia" },
        { code: "FI-14", name: "North Ostrobothnia" },
        { code: "FI-15", name: "North Savo" },
        { code: "FI-16", name: "P\xE4ij\xE4t-H\xE4me" },
        { code: "FI-17", name: "Satakunta" },
        { code: "FI-18", name: "Uusimaa" },
        { code: "FI-19", name: "Southwest Finland" }
      ] },
      { code: "PL", name: "Poland", regions: [
        { code: "PL-DS", name: "Lower Silesian" },
        { code: "PL-KP", name: "Kuyavian-Pomeranian" },
        { code: "PL-LU", name: "Lublin" },
        { code: "PL-LB", name: "Lubusz" },
        { code: "PL-LD", name: "\u0141\xF3d\u017A" },
        { code: "PL-MA", name: "Lesser Poland" },
        { code: "PL-MZ", name: "Masovian" },
        { code: "PL-OP", name: "Opole" },
        { code: "PL-PK", name: "Subcarpathian" },
        { code: "PL-PD", name: "Podlaskie" },
        { code: "PL-PM", name: "Pomeranian" },
        { code: "PL-SL", name: "Silesian" },
        { code: "PL-SK", name: "\u015Awi\u0119tokrzyskie" },
        { code: "PL-WN", name: "Warmian-Masurian" },
        { code: "PL-WP", name: "Greater Poland" },
        { code: "PL-ZP", name: "West Pomeranian" }
      ] },
      { code: "CZ", name: "Czech Republic" },
      { code: "HU", name: "Hungary" },
      { code: "PT", name: "Portugal" },
      { code: "GR", name: "Greece" },
      { code: "IE", name: "Ireland" },
      // Asia-Pacific
      { code: "JP", name: "Japan", regions: [
        { code: "JP-01", name: "Hokkaido" },
        { code: "JP-02", name: "Aomori" },
        { code: "JP-03", name: "Iwate" },
        { code: "JP-04", name: "Miyagi" },
        { code: "JP-05", name: "Akita" },
        { code: "JP-06", name: "Yamagata" },
        { code: "JP-07", name: "Fukushima" },
        { code: "JP-08", name: "Ibaraki" },
        { code: "JP-09", name: "Tochigi" },
        { code: "JP-10", name: "Gunma" },
        { code: "JP-11", name: "Saitama" },
        { code: "JP-12", name: "Chiba" },
        { code: "JP-13", name: "Tokyo" },
        { code: "JP-14", name: "Kanagawa" },
        { code: "JP-15", name: "Niigata" },
        { code: "JP-16", name: "Toyama" },
        { code: "JP-17", name: "Ishikawa" },
        { code: "JP-18", name: "Fukui" },
        { code: "JP-19", name: "Yamanashi" },
        { code: "JP-20", name: "Nagano" },
        { code: "JP-21", name: "Gifu" },
        { code: "JP-22", name: "Shizuoka" },
        { code: "JP-23", name: "Aichi" },
        { code: "JP-24", name: "Mie" },
        { code: "JP-25", name: "Shiga" },
        { code: "JP-26", name: "Kyoto" },
        { code: "JP-27", name: "Osaka" },
        { code: "JP-28", name: "Hyogo" },
        { code: "JP-29", name: "Nara" },
        { code: "JP-30", name: "Wakayama" },
        { code: "JP-31", name: "Tottori" },
        { code: "JP-32", name: "Shimane" },
        { code: "JP-33", name: "Okayama" },
        { code: "JP-34", name: "Hiroshima" },
        { code: "JP-35", name: "Yamaguchi" },
        { code: "JP-36", name: "Tokushima" },
        { code: "JP-37", name: "Kagawa" },
        { code: "JP-38", name: "Ehime" },
        { code: "JP-39", name: "Kochi" },
        { code: "JP-40", name: "Fukuoka" },
        { code: "JP-41", name: "Saga" },
        { code: "JP-42", name: "Nagasaki" },
        { code: "JP-43", name: "Kumamoto" },
        { code: "JP-44", name: "Oita" },
        { code: "JP-45", name: "Miyazaki" },
        { code: "JP-46", name: "Kagoshima" },
        { code: "JP-47", name: "Okinawa" }
      ] },
      { code: "CN", name: "China", regions: [
        { code: "CN-11", name: "Beijing" },
        { code: "CN-12", name: "Tianjin" },
        { code: "CN-13", name: "Hebei" },
        { code: "CN-14", name: "Shanxi" },
        { code: "CN-15", name: "Inner Mongolia" },
        { code: "CN-21", name: "Liaoning" },
        { code: "CN-22", name: "Jilin" },
        { code: "CN-23", name: "Heilongjiang" },
        { code: "CN-31", name: "Shanghai" },
        { code: "CN-32", name: "Jiangsu" },
        { code: "CN-33", name: "Zhejiang" },
        { code: "CN-34", name: "Anhui" },
        { code: "CN-35", name: "Fujian" },
        { code: "CN-36", name: "Jiangxi" },
        { code: "CN-37", name: "Shandong" },
        { code: "CN-41", name: "Henan" },
        { code: "CN-42", name: "Hubei" },
        { code: "CN-43", name: "Hunan" },
        { code: "CN-44", name: "Guangdong" },
        { code: "CN-45", name: "Guangxi" },
        { code: "CN-46", name: "Hainan" },
        { code: "CN-50", name: "Chongqing" },
        { code: "CN-51", name: "Sichuan" },
        { code: "CN-52", name: "Guizhou" },
        { code: "CN-53", name: "Yunnan" },
        { code: "CN-54", name: "Tibet" },
        { code: "CN-61", name: "Shaanxi" },
        { code: "CN-62", name: "Gansu" },
        { code: "CN-63", name: "Qinghai" },
        { code: "CN-64", name: "Ningxia" },
        { code: "CN-65", name: "Xinjiang" }
      ] },
      { code: "KR", name: "South Korea", regions: [
        { code: "KR-11", name: "Seoul" },
        { code: "KR-26", name: "Busan" },
        { code: "KR-27", name: "Daegu" },
        { code: "KR-28", name: "Incheon" },
        { code: "KR-29", name: "Gwangju" },
        { code: "KR-30", name: "Daejeon" },
        { code: "KR-31", name: "Ulsan" },
        { code: "KR-41", name: "Gyeonggi" },
        { code: "KR-42", name: "Gangwon" },
        { code: "KR-43", name: "North Chungcheong" },
        { code: "KR-44", name: "South Chungcheong" },
        { code: "KR-45", name: "North Jeolla" },
        { code: "KR-46", name: "South Jeolla" },
        { code: "KR-47", name: "North Gyeongsang" },
        { code: "KR-48", name: "South Gyeongsang" },
        { code: "KR-49", name: "Jeju" },
        { code: "KR-50", name: "Sejong" }
      ] },
      { code: "IN", name: "India", regions: [
        { code: "IN-AN", name: "Andaman and Nicobar Islands" },
        { code: "IN-AP", name: "Andhra Pradesh" },
        { code: "IN-AR", name: "Arunachal Pradesh" },
        { code: "IN-AS", name: "Assam" },
        { code: "IN-BR", name: "Bihar" },
        { code: "IN-CH", name: "Chandigarh" },
        { code: "IN-CT", name: "Chhattisgarh" },
        { code: "IN-DL", name: "Delhi" },
        { code: "IN-GA", name: "Goa" },
        { code: "IN-GJ", name: "Gujarat" },
        { code: "IN-HR", name: "Haryana" },
        { code: "IN-HP", name: "Himachal Pradesh" },
        { code: "IN-JK", name: "Jammu and Kashmir" },
        { code: "IN-JH", name: "Jharkhand" },
        { code: "IN-KA", name: "Karnataka" },
        { code: "IN-KL", name: "Kerala" },
        { code: "IN-LA", name: "Ladakh" },
        { code: "IN-LD", name: "Lakshadweep" },
        { code: "IN-MP", name: "Madhya Pradesh" },
        { code: "IN-MH", name: "Maharashtra" },
        { code: "IN-MN", name: "Manipur" },
        { code: "IN-ML", name: "Meghalaya" },
        { code: "IN-MZ", name: "Mizoram" },
        { code: "IN-NL", name: "Nagaland" },
        { code: "IN-OR", name: "Odisha" },
        { code: "IN-PY", name: "Puducherry" },
        { code: "IN-PB", name: "Punjab" },
        { code: "IN-RJ", name: "Rajasthan" },
        { code: "IN-SK", name: "Sikkim" },
        { code: "IN-TN", name: "Tamil Nadu" },
        { code: "IN-TG", name: "Telangana" },
        { code: "IN-TR", name: "Tripura" },
        { code: "IN-UP", name: "Uttar Pradesh" },
        { code: "IN-UT", name: "Uttarakhand" },
        { code: "IN-WB", name: "West Bengal" }
      ] },
      { code: "SG", name: "Singapore" },
      { code: "HK", name: "Hong Kong" },
      { code: "TW", name: "Taiwan" },
      { code: "TH", name: "Thailand" },
      { code: "MY", name: "Malaysia" },
      { code: "ID", name: "Indonesia" },
      { code: "PH", name: "Philippines" },
      { code: "VN", name: "Vietnam" },
      { code: "NZ", name: "New Zealand" },
      // Middle East
      { code: "SA", name: "Saudi Arabia" },
      { code: "AE", name: "United Arab Emirates" },
      { code: "IL", name: "Israel" },
      { code: "TR", name: "Turkey" },
      { code: "IR", name: "Iran" },
      { code: "EG", name: "Egypt" },
      { code: "JO", name: "Jordan" },
      { code: "LB", name: "Lebanon" },
      // Latin America
      { code: "MX", name: "Mexico", regions: [
        { code: "MX-AGU", name: "Aguascalientes" },
        { code: "MX-BCN", name: "Baja California" },
        { code: "MX-BCS", name: "Baja California Sur" },
        { code: "MX-CAM", name: "Campeche" },
        { code: "MX-CHP", name: "Chiapas" },
        { code: "MX-CHH", name: "Chihuahua" },
        { code: "MX-COA", name: "Coahuila" },
        { code: "MX-COL", name: "Colima" },
        { code: "MX-DIF", name: "Mexico City" },
        { code: "MX-DUR", name: "Durango" },
        { code: "MX-GUA", name: "Guanajuato" },
        { code: "MX-GRO", name: "Guerrero" },
        { code: "MX-HID", name: "Hidalgo" },
        { code: "MX-JAL", name: "Jalisco" },
        { code: "MX-MEX", name: "Mexico State" },
        { code: "MX-MIC", name: "Michoac\xE1n" },
        { code: "MX-MOR", name: "Morelos" },
        { code: "MX-NAY", name: "Nayarit" },
        { code: "MX-NLE", name: "Nuevo Le\xF3n" },
        { code: "MX-OAX", name: "Oaxaca" },
        { code: "MX-PUE", name: "Puebla" },
        { code: "MX-QUE", name: "Quer\xE9taro" },
        { code: "MX-ROO", name: "Quintana Roo" },
        { code: "MX-SLP", name: "San Luis Potos\xED" },
        { code: "MX-SIN", name: "Sinaloa" },
        { code: "MX-SON", name: "Sonora" },
        { code: "MX-TAB", name: "Tabasco" },
        { code: "MX-TAM", name: "Tamaulipas" },
        { code: "MX-TLA", name: "Tlaxcala" },
        { code: "MX-VER", name: "Veracruz" },
        { code: "MX-YUC", name: "Yucat\xE1n" },
        { code: "MX-ZAC", name: "Zacatecas" }
      ] },
      { code: "BR", name: "Brazil", regions: [
        { code: "BR-AC", name: "Acre" },
        { code: "BR-AL", name: "Alagoas" },
        { code: "BR-AP", name: "Amap\xE1" },
        { code: "BR-AM", name: "Amazonas" },
        { code: "BR-BA", name: "Bahia" },
        { code: "BR-CE", name: "Cear\xE1" },
        { code: "BR-DF", name: "Federal District" },
        { code: "BR-ES", name: "Esp\xEDrito Santo" },
        { code: "BR-GO", name: "Goi\xE1s" },
        { code: "BR-MA", name: "Maranh\xE3o" },
        { code: "BR-MT", name: "Mato Grosso" },
        { code: "BR-MS", name: "Mato Grosso do Sul" },
        { code: "BR-MG", name: "Minas Gerais" },
        { code: "BR-PA", name: "Par\xE1" },
        { code: "BR-PB", name: "Para\xEDba" },
        { code: "BR-PR", name: "Paran\xE1" },
        { code: "BR-PE", name: "Pernambuco" },
        { code: "BR-PI", name: "Piau\xED" },
        { code: "BR-RJ", name: "Rio de Janeiro" },
        { code: "BR-RN", name: "Rio Grande do Norte" },
        { code: "BR-RS", name: "Rio Grande do Sul" },
        { code: "BR-RO", name: "Rond\xF4nia" },
        { code: "BR-RR", name: "Roraima" },
        { code: "BR-SC", name: "Santa Catarina" },
        { code: "BR-SP", name: "S\xE3o Paulo" },
        { code: "BR-SE", name: "Sergipe" },
        { code: "BR-TO", name: "Tocantins" }
      ] },
      { code: "AR", name: "Argentina", regions: [
        { code: "AR-A", name: "Salta" },
        { code: "AR-B", name: "Buenos Aires" },
        { code: "AR-C", name: "Buenos Aires City" },
        { code: "AR-D", name: "San Luis" },
        { code: "AR-E", name: "Entre R\xEDos" },
        { code: "AR-F", name: "La Rioja" },
        { code: "AR-G", name: "Santiago del Estero" },
        { code: "AR-H", name: "Chaco" },
        { code: "AR-J", name: "San Juan" },
        { code: "AR-K", name: "Catamarca" },
        { code: "AR-L", name: "La Pampa" },
        { code: "AR-M", name: "Mendoza" },
        { code: "AR-N", name: "Misiones" },
        { code: "AR-P", name: "Formosa" },
        { code: "AR-Q", name: "Neuqu\xE9n" },
        { code: "AR-R", name: "R\xEDo Negro" },
        { code: "AR-S", name: "Santa Fe" },
        { code: "AR-T", name: "Tucum\xE1n" },
        { code: "AR-U", name: "Chubut" },
        { code: "AR-V", name: "Tierra del Fuego" },
        { code: "AR-W", name: "Corrientes" },
        { code: "AR-X", name: "C\xF3rdoba" },
        { code: "AR-Y", name: "Jujuy" },
        { code: "AR-Z", name: "Santa Cruz" }
      ] },
      { code: "CL", name: "Chile" },
      { code: "CO", name: "Colombia" },
      { code: "PE", name: "Peru" },
      { code: "VE", name: "Venezuela" },
      { code: "UY", name: "Uruguay" },
      // Africa
      { code: "ZA", name: "South Africa" },
      { code: "NG", name: "Nigeria" },
      { code: "KE", name: "Kenya" },
      { code: "MA", name: "Morocco" },
      { code: "GH", name: "Ghana" },
      { code: "DZ", name: "Algeria" },
      { code: "TN", name: "Tunisia" },
      { code: "LY", name: "Libya" },
      { code: "SD", name: "Sudan" },
      { code: "ET", name: "Ethiopia" },
      { code: "UG", name: "Uganda" },
      { code: "TZ", name: "Tanzania" },
      { code: "RW", name: "Rwanda" },
      { code: "BW", name: "Botswana" },
      { code: "ZW", name: "Zimbabwe" },
      { code: "ZM", name: "Zambia" },
      { code: "MW", name: "Malawi" },
      { code: "MZ", name: "Mozambique" },
      { code: "MG", name: "Madagascar" },
      { code: "MU", name: "Mauritius" },
      { code: "SC", name: "Seychelles" },
      { code: "SN", name: "Senegal" },
      { code: "CI", name: "Ivory Coast" },
      { code: "CM", name: "Cameroon" },
      { code: "AO", name: "Angola" },
      { code: "NA", name: "Namibia" },
      { code: "CD", name: "DR Congo" },
      { code: "CG", name: "Congo" },
      { code: "GA", name: "Gabon" },
      { code: "BF", name: "Burkina Faso" },
      { code: "ML", name: "Mali" },
      { code: "NE", name: "Niger" },
      { code: "TD", name: "Chad" },
      { code: "SS", name: "South Sudan" },
      { code: "ER", name: "Eritrea" },
      { code: "DJ", name: "Djibouti" },
      { code: "SO", name: "Somalia" },
      { code: "LS", name: "Lesotho" },
      { code: "SZ", name: "Eswatini" },
      { code: "GM", name: "Gambia" },
      { code: "GN", name: "Guinea" },
      { code: "GW", name: "Guinea-Bissau" },
      { code: "LR", name: "Liberia" },
      { code: "SL", name: "Sierra Leone" },
      { code: "BJ", name: "Benin" },
      { code: "TG", name: "Togo" },
      { code: "CV", name: "Cape Verde" },
      { code: "ST", name: "Sao Tome and Principe" },
      { code: "KM", name: "Comoros" },
      { code: "MR", name: "Mauritania" },
      { code: "BI", name: "Burundi" },
      // More European countries
      { code: "RO", name: "Romania" },
      { code: "BG", name: "Bulgaria" },
      { code: "HR", name: "Croatia" },
      { code: "SI", name: "Slovenia" },
      { code: "SK", name: "Slovakia" },
      { code: "LT", name: "Lithuania" },
      { code: "LV", name: "Latvia" },
      { code: "EE", name: "Estonia" },
      { code: "MT", name: "Malta" },
      { code: "CY", name: "Cyprus" },
      { code: "LU", name: "Luxembourg" },
      { code: "IS", name: "Iceland" },
      { code: "RS", name: "Serbia" },
      { code: "BA", name: "Bosnia and Herzegovina" },
      { code: "MK", name: "North Macedonia" },
      { code: "AL", name: "Albania" },
      { code: "ME", name: "Montenegro" },
      { code: "MD", name: "Moldova" },
      { code: "LI", name: "Liechtenstein" },
      { code: "MC", name: "Monaco" },
      { code: "AD", name: "Andorra" },
      { code: "SM", name: "San Marino" },
      { code: "VA", name: "Vatican City" },
      { code: "FO", name: "Faroe Islands" },
      { code: "GI", name: "Gibraltar" },
      // Eastern Europe & Central Asia
      { code: "RU", name: "Russia", regions: [
        { code: "RU-MOW", name: "Moscow" },
        { code: "RU-SPE", name: "Saint Petersburg" },
        { code: "RU-AD", name: "Adygea" },
        { code: "RU-AL", name: "Altai" },
        { code: "RU-ALT", name: "Altai Krai" },
        { code: "RU-AMU", name: "Amur Oblast" },
        { code: "RU-ARK", name: "Arkhangelsk Oblast" },
        { code: "RU-AST", name: "Astrakhan Oblast" },
        { code: "RU-BA", name: "Bashkortostan" },
        { code: "RU-BEL", name: "Belgorod Oblast" },
        { code: "RU-BRY", name: "Bryansk Oblast" },
        { code: "RU-BU", name: "Buryatia" },
        { code: "RU-CE", name: "Chechen Republic" },
        { code: "RU-CHE", name: "Chelyabinsk Oblast" },
        { code: "RU-CHU", name: "Chukotka" },
        { code: "RU-CU", name: "Chuvashia" },
        { code: "RU-DA", name: "Dagestan" },
        { code: "RU-IRK", name: "Irkutsk Oblast" },
        { code: "RU-IVA", name: "Ivanovo Oblast" },
        { code: "RU-KAM", name: "Kamchatka Krai" },
        { code: "RU-KB", name: "Kabardino-Balkaria" },
        { code: "RU-KC", name: "Karachay-Cherkessia" },
        { code: "RU-KDA", name: "Krasnodar Krai" },
        { code: "RU-KEM", name: "Kemerovo Oblast" },
        { code: "RU-KGD", name: "Kaliningrad Oblast" },
        { code: "RU-KGN", name: "Kurgan Oblast" },
        { code: "RU-KHA", name: "Khabarovsk Krai" },
        { code: "RU-KHM", name: "Khanty-Mansi" },
        { code: "RU-KIR", name: "Kirov Oblast" },
        { code: "RU-KK", name: "Khakassia" },
        { code: "RU-KL", name: "Kalmykia" },
        { code: "RU-KLU", name: "Kaluga Oblast" },
        { code: "RU-KO", name: "Komi" },
        { code: "RU-KOS", name: "Kostroma Oblast" },
        { code: "RU-KR", name: "Karelia" },
        { code: "RU-KRS", name: "Kursk Oblast" },
        { code: "RU-KYA", name: "Krasnoyarsk Krai" },
        { code: "RU-LEN", name: "Leningrad Oblast" },
        { code: "RU-LIP", name: "Lipetsk Oblast" },
        { code: "RU-MAG", name: "Magadan Oblast" },
        { code: "RU-ME", name: "Mari El" },
        { code: "RU-MO", name: "Mordovia" },
        { code: "RU-MOS", name: "Moscow Oblast" },
        { code: "RU-MUR", name: "Murmansk Oblast" },
        { code: "RU-NEN", name: "Nenets" },
        { code: "RU-NGR", name: "Novgorod Oblast" },
        { code: "RU-NIZ", name: "Nizhny Novgorod Oblast" },
        { code: "RU-NVS", name: "Novosibirsk Oblast" },
        { code: "RU-OMS", name: "Omsk Oblast" },
        { code: "RU-ORE", name: "Orenburg Oblast" },
        { code: "RU-ORL", name: "Oryol Oblast" },
        { code: "RU-PER", name: "Perm Krai" },
        { code: "RU-PNZ", name: "Penza Oblast" },
        { code: "RU-PRI", name: "Primorsky Krai" },
        { code: "RU-PSK", name: "Pskov Oblast" },
        { code: "RU-ROS", name: "Rostov Oblast" },
        { code: "RU-RYA", name: "Ryazan Oblast" },
        { code: "RU-SA", name: "Sakha (Yakutia)" },
        { code: "RU-SAK", name: "Sakhalin Oblast" },
        { code: "RU-SAM", name: "Samara Oblast" },
        { code: "RU-SAR", name: "Saratov Oblast" },
        { code: "RU-SE", name: "North Ossetia" },
        { code: "RU-SMO", name: "Smolensk Oblast" },
        { code: "RU-STA", name: "Stavropol Krai" },
        { code: "RU-SVE", name: "Sverdlovsk Oblast" },
        { code: "RU-TA", name: "Tatarstan" },
        { code: "RU-TAM", name: "Tambov Oblast" },
        { code: "RU-TOM", name: "Tomsk Oblast" },
        { code: "RU-TUL", name: "Tula Oblast" },
        { code: "RU-TVE", name: "Tver Oblast" },
        { code: "RU-TY", name: "Tuva" },
        { code: "RU-TYU", name: "Tyumen Oblast" },
        { code: "RU-UD", name: "Udmurtia" },
        { code: "RU-ULY", name: "Ulyanovsk Oblast" },
        { code: "RU-VGG", name: "Volgograd Oblast" },
        { code: "RU-VLA", name: "Vladimir Oblast" },
        { code: "RU-VLG", name: "Vologda Oblast" },
        { code: "RU-VOR", name: "Voronezh Oblast" },
        { code: "RU-YAN", name: "Yamalo-Nenets" },
        { code: "RU-YAR", name: "Yaroslavl Oblast" },
        { code: "RU-YEV", name: "Jewish Autonomous Oblast" },
        { code: "RU-ZAB", name: "Zabaykalsky Krai" }
      ] },
      { code: "UA", name: "Ukraine" },
      { code: "BY", name: "Belarus" },
      { code: "KZ", name: "Kazakhstan" },
      { code: "UZ", name: "Uzbekistan" },
      { code: "KG", name: "Kyrgyzstan" },
      { code: "TJ", name: "Tajikistan" },
      { code: "TM", name: "Turkmenistan" },
      { code: "AM", name: "Armenia" },
      { code: "AZ", name: "Azerbaijan" },
      { code: "GE", name: "Georgia" },
      // More Asian countries
      { code: "BD", name: "Bangladesh" },
      { code: "PK", name: "Pakistan" },
      { code: "LK", name: "Sri Lanka" },
      { code: "MM", name: "Myanmar" },
      { code: "KH", name: "Cambodia" },
      { code: "LA", name: "Laos" },
      { code: "MN", name: "Mongolia" },
      { code: "NP", name: "Nepal" },
      { code: "BT", name: "Bhutan" },
      { code: "MV", name: "Maldives" },
      { code: "BN", name: "Brunei" },
      { code: "TL", name: "East Timor" },
      { code: "MO", name: "Macau" },
      { code: "KP", name: "North Korea" },
      // Middle East (additional)
      { code: "AF", name: "Afghanistan" },
      { code: "IQ", name: "Iraq" },
      { code: "SY", name: "Syria" },
      { code: "KW", name: "Kuwait" },
      { code: "BH", name: "Bahrain" },
      { code: "QA", name: "Qatar" },
      { code: "OM", name: "Oman" },
      { code: "YE", name: "Yemen" },
      { code: "PS", name: "Palestine" },
      // South America (additional)
      { code: "GY", name: "Guyana" },
      { code: "SR", name: "Suriname" },
      { code: "PY", name: "Paraguay" },
      { code: "EC", name: "Ecuador" },
      { code: "BO", name: "Bolivia" },
      // Central America
      { code: "GT", name: "Guatemala" },
      { code: "HN", name: "Honduras" },
      { code: "NI", name: "Nicaragua" },
      { code: "CR", name: "Costa Rica" },
      { code: "PA", name: "Panama" },
      { code: "SV", name: "El Salvador" },
      { code: "BZ", name: "Belize" },
      // Caribbean (expanded)
      { code: "JM", name: "Jamaica" },
      { code: "BB", name: "Barbados" },
      { code: "TT", name: "Trinidad and Tobago" },
      { code: "BS", name: "Bahamas" },
      { code: "CU", name: "Cuba" },
      { code: "DO", name: "Dominican Republic" },
      { code: "HT", name: "Haiti" },
      { code: "PR", name: "Puerto Rico" },
      { code: "AG", name: "Antigua and Barbuda" },
      { code: "DM", name: "Dominica" },
      { code: "GD", name: "Grenada" },
      { code: "KN", name: "Saint Kitts and Nevis" },
      { code: "LC", name: "Saint Lucia" },
      { code: "VC", name: "Saint Vincent and the Grenadines" },
      { code: "KY", name: "Cayman Islands" },
      { code: "BM", name: "Bermuda" },
      { code: "TC", name: "Turks and Caicos" },
      { code: "VG", name: "British Virgin Islands" },
      { code: "VI", name: "US Virgin Islands" },
      { code: "AW", name: "Aruba" },
      { code: "CW", name: "Curacao" },
      { code: "SX", name: "Sint Maarten" },
      // Pacific Islands (expanded)
      { code: "FJ", name: "Fiji" },
      { code: "TO", name: "Tonga" },
      { code: "WS", name: "Samoa" },
      { code: "VU", name: "Vanuatu" },
      { code: "PG", name: "Papua New Guinea" },
      { code: "SB", name: "Solomon Islands" },
      { code: "NC", name: "New Caledonia" },
      { code: "PF", name: "French Polynesia" },
      { code: "GU", name: "Guam" },
      { code: "AS", name: "American Samoa" },
      { code: "MP", name: "Northern Mariana Islands" },
      { code: "FM", name: "Micronesia" },
      { code: "MH", name: "Marshall Islands" },
      { code: "PW", name: "Palau" },
      { code: "KI", name: "Kiribati" },
      { code: "TV", name: "Tuvalu" },
      { code: "NR", name: "Nauru" },
      { code: "CK", name: "Cook Islands" },
      { code: "NU", name: "Niue" },
      // Overseas territories
      { code: "GL", name: "Greenland" },
      { code: "RE", name: "Reunion" },
      { code: "YT", name: "Mayotte" },
      { code: "GP", name: "Guadeloupe" },
      { code: "MQ", name: "Martinique" },
      { code: "GF", name: "French Guiana" },
      { code: "PM", name: "Saint Pierre and Miquelon" },
      { code: "BL", name: "Saint Barthelemy" },
      { code: "MF", name: "Saint Martin" }
    ];
  }
});

// server/utils/movableHolidayCalculator.ts
var MovableHolidayCalculator;
var init_movableHolidayCalculator = __esm({
  "server/utils/movableHolidayCalculator.ts"() {
    "use strict";
    MovableHolidayCalculator = class {
      movableHolidays = [
        // Christian holidays based on Easter
        {
          name: "Easter Sunday",
          countries: ["US", "GB", "CA", "AU", "DE", "FR", "IT", "ES", "NL", "BE", "AT", "CH", "SE", "NO", "DK", "FI", "PL", "CZ", "HU", "PT", "GR", "IE", "BR", "AR", "CL", "CO", "PE", "MX", "ZA", "PH", "KE"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.calculateEaster(year)
        },
        {
          name: "Good Friday",
          countries: ["US", "GB", "CA", "AU", "DE", "FR", "IT", "ES", "NL", "BE", "AT", "CH", "SE", "NO", "DK", "FI", "PL", "CZ", "HU", "PT", "GR", "IE", "BR", "AR", "CL", "CO", "PE", "ZA", "PH", "KE"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.addDays(this.calculateEaster(year), -2)
        },
        {
          name: "Easter Monday",
          countries: ["GB", "CA", "AU", "DE", "FR", "IT", "ES", "NL", "BE", "AT", "CH", "SE", "NO", "DK", "FI", "PL", "CZ", "HU", "PT", "GR", "IE", "BR", "AR", "CL", "ZA"],
          type: "religious",
          importance: "medium",
          calculate: (year) => this.addDays(this.calculateEaster(year), 1)
        },
        {
          name: "Ascension Day",
          countries: ["DE", "FR", "AT", "CH", "NL", "BE", "DK", "NO", "FI"],
          type: "religious",
          importance: "medium",
          calculate: (year) => this.addDays(this.calculateEaster(year), 39)
        },
        {
          name: "Pentecost",
          countries: ["DE", "FR", "AT", "CH", "NL", "BE"],
          type: "religious",
          importance: "medium",
          calculate: (year) => this.addDays(this.calculateEaster(year), 49)
        },
        {
          name: "Whit Monday",
          countries: ["DE", "FR", "AT", "CH", "NL", "BE"],
          type: "religious",
          importance: "medium",
          calculate: (year) => this.addDays(this.calculateEaster(year), 50)
        },
        // US Federal Holidays (relative dates)
        {
          name: "Martin Luther King Jr. Day",
          countries: ["US"],
          type: "national",
          importance: "high",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 1, 1, 3)
          // 3rd Monday in January
        },
        {
          name: "Presidents Day",
          countries: ["US"],
          type: "national",
          importance: "medium",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 2, 1, 3)
          // 3rd Monday in February
        },
        {
          name: "Memorial Day",
          countries: ["US"],
          type: "national",
          importance: "high",
          calculate: (year) => this.calculateLastWeekdayOfMonth(year, 5, 1)
          // Last Monday in May
        },
        {
          name: "Labor Day",
          countries: ["US", "CA"],
          type: "national",
          importance: "high",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 9, 1, 1)
          // 1st Monday in September
        },
        {
          name: "Columbus Day",
          countries: ["US"],
          type: "national",
          importance: "medium",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 10, 1, 2)
          // 2nd Monday in October
        },
        {
          name: "Thanksgiving",
          countries: ["US"],
          type: "national",
          importance: "high",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 11, 4, 4)
          // 4th Thursday in November
        },
        // Canadian holidays
        {
          name: "Victoria Day",
          countries: ["CA"],
          type: "national",
          importance: "medium",
          calculate: (year) => this.calculateVictoriaDay(year)
          // Monday before May 25
        },
        {
          name: "Thanksgiving (Canada)",
          countries: ["CA"],
          type: "national",
          importance: "high",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 10, 1, 2)
          // 2nd Monday in October
        },
        // UK holidays
        {
          name: "Spring Bank Holiday",
          countries: ["GB"],
          type: "bank",
          importance: "medium",
          calculate: (year) => this.calculateLastWeekdayOfMonth(year, 5, 1)
          // Last Monday in May
        },
        {
          name: "Summer Bank Holiday",
          countries: ["GB"],
          type: "bank",
          importance: "medium",
          calculate: (year) => this.calculateLastWeekdayOfMonth(year, 8, 1)
          // Last Monday in August
        },
        // Australian holidays
        {
          name: "Queen's Birthday",
          countries: ["AU"],
          type: "national",
          importance: "medium",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 6, 1, 2)
          // 2nd Monday in June
        },
        // Chinese holidays (Lunar calendar based - approximate dates)
        {
          name: "Chinese New Year",
          countries: ["CN", "HK", "TW", "SG", "MY"],
          type: "cultural",
          importance: "high",
          calculate: (year) => this.calculateChineseNewYear(year)
        },
        {
          name: "Mid-Autumn Festival",
          countries: ["CN", "HK", "TW", "SG", "MY"],
          type: "cultural",
          importance: "medium",
          calculate: (year) => this.calculateMidAutumnFestival(year)
        },
        // Islamic holidays (approximate Gregorian dates)
        {
          name: "Eid al-Fitr",
          countries: ["SA", "AE", "ID", "MY", "PK", "BD", "TR", "EG", "MA", "DZ", "TN", "JO", "LB", "IQ"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.calculateEidAlFitr(year)
        },
        {
          name: "Eid al-Adha",
          countries: ["SA", "AE", "ID", "MY", "PK", "BD", "TR", "EG", "MA", "DZ", "TN", "JO", "LB", "IQ"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.calculateEidAlAdha(year)
        },
        // Jewish holidays
        {
          name: "Rosh Hashanah",
          countries: ["IL"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.calculateRoshHashanah(year)
        },
        {
          name: "Yom Kippur",
          countries: ["IL"],
          type: "religious",
          importance: "high",
          calculate: (year) => this.addDays(this.calculateRoshHashanah(year), 9)
        },
        // Other movable holidays
        {
          name: "Mother's Day",
          countries: ["US", "CA", "AU", "DE", "CH", "AT"],
          type: "observance",
          importance: "low",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 5, 0, 2)
          // 2nd Sunday in May
        },
        {
          name: "Father's Day",
          countries: ["US", "CA", "GB", "AU"],
          type: "observance",
          importance: "low",
          calculate: (year) => this.calculateNthWeekdayOfMonth(year, 6, 0, 3)
          // 3rd Sunday in June
        }
      ];
      // Calculate Easter Sunday using the algorithm
      calculateEaster(year) {
        const a = year % 19;
        const b = Math.floor(year / 100);
        const c = year % 100;
        const d = Math.floor(b / 4);
        const e = b % 4;
        const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4);
        const k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const month = Math.floor((h + l - 7 * m + 114) / 31);
        const day = (h + l - 7 * m + 114) % 31 + 1;
        return `${year}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
      }
      // Calculate nth weekday of month (e.g., 3rd Monday)
      calculateNthWeekdayOfMonth(year, month, weekday, nth) {
        const firstDay = new Date(year, month - 1, 1);
        const firstWeekday = firstDay.getDay();
        const daysToAdd = (weekday - firstWeekday + 7) % 7;
        const nthDate = 1 + daysToAdd + (nth - 1) * 7;
        return `${year}-${month.toString().padStart(2, "0")}-${nthDate.toString().padStart(2, "0")}`;
      }
      // Calculate last weekday of month
      calculateLastWeekdayOfMonth(year, month, weekday) {
        const lastDay = new Date(year, month, 0).getDate();
        const lastDayOfMonth = new Date(year, month - 1, lastDay);
        const lastWeekday = lastDayOfMonth.getDay();
        const daysToSubtract = (lastWeekday - weekday + 7) % 7;
        const date = lastDay - daysToSubtract;
        return `${year}-${month.toString().padStart(2, "0")}-${date.toString().padStart(2, "0")}`;
      }
      // Calculate Victoria Day (Monday before May 25)
      calculateVictoriaDay(year) {
        const may25 = new Date(year, 4, 25);
        const weekday = may25.getDay();
        const daysToSubtract = weekday === 1 ? 7 : weekday === 0 ? 1 : weekday - 1;
        const victoriaDay = new Date(year, 4, 25 - daysToSubtract);
        return `${year}-05-${victoriaDay.getDate().toString().padStart(2, "0")}`;
      }
      // Chinese New Year approximation (simplified lunar calendar calculation)
      calculateChineseNewYear(year) {
        const chineseNewYearDates = {
          2024: "2024-02-10",
          2025: "2025-01-29",
          2026: "2026-02-17",
          2027: "2027-02-06",
          2028: "2028-01-26",
          2029: "2029-02-13",
          2030: "2030-02-03"
        };
        return chineseNewYearDates[year] || this.estimateChineseNewYear(year);
      }
      // Estimate Chinese New Year for years not in the table
      estimateChineseNewYear(year) {
        const baseYear = 2024;
        const baseDate = new Date(2024, 1, 10);
        const yearDiff = year - baseYear;
        const cycleDays = 354;
        const estimatedDays = yearDiff * cycleDays;
        const estimatedDate = new Date(baseDate.getTime() + estimatedDays * 24 * 60 * 60 * 1e3);
        while (estimatedDate.getMonth() === 0 && estimatedDate.getDate() < 21) {
          estimatedDate.setDate(estimatedDate.getDate() + 29);
        }
        while (estimatedDate.getMonth() === 1 && estimatedDate.getDate() > 20) {
          estimatedDate.setDate(estimatedDate.getDate() - 29);
        }
        return estimatedDate.toISOString().split("T")[0];
      }
      // Mid-Autumn Festival approximation
      calculateMidAutumnFestival(year) {
        const midAutumnDates = {
          2024: "2024-09-17",
          2025: "2025-10-06",
          2026: "2026-09-25",
          2027: "2027-09-15",
          2028: "2028-10-03",
          2029: "2029-09-22",
          2030: "2030-09-12"
        };
        return midAutumnDates[year] || `${year}-09-15`;
      }
      // Islamic holidays (approximate Gregorian dates)
      calculateEidAlFitr(year) {
        const eidAlFitrDates = {
          2024: "2024-04-10",
          2025: "2025-03-30",
          2026: "2026-03-20",
          2027: "2027-03-09",
          2028: "2028-02-26",
          2029: "2029-02-14",
          2030: "2030-02-05"
        };
        return eidAlFitrDates[year] || this.estimateIslamicHoliday(year, "fitr");
      }
      calculateEidAlAdha(year) {
        const eidAlAdhaaDates = {
          2024: "2024-06-16",
          2025: "2025-06-06",
          2026: "2026-05-26",
          2027: "2027-05-16",
          2028: "2028-05-05",
          2029: "2029-04-24",
          2030: "2030-04-13"
        };
        return eidAlAdhaaDates[year] || this.estimateIslamicHoliday(year, "adha");
      }
      estimateIslamicHoliday(year, type) {
        const offset = type === "fitr" ? 100 : 166;
        const date = new Date(year, 0, offset);
        return date.toISOString().split("T")[0];
      }
      // Jewish holidays approximation
      calculateRoshHashanah(year) {
        const roshHashanahDates = {
          2024: "2024-09-16",
          2025: "2025-09-06",
          2026: "2026-09-24",
          2027: "2027-09-14",
          2028: "2028-10-02",
          2029: "2029-09-20",
          2030: "2030-09-09"
        };
        return roshHashanahDates[year] || `${year}-09-15`;
      }
      // Utility method to add days to a date string
      addDays(dateString, days) {
        const date = new Date(dateString);
        date.setDate(date.getDate() + days);
        return date.toISOString().split("T")[0];
      }
      // Generate all movable holidays for a specific year and countries
      generateMovableHolidays(year, countries) {
        const holidays2 = [];
        this.movableHolidays.forEach((movableHoliday) => {
          const relevantCountries = countries ? movableHoliday.countries.filter((c) => countries.includes(c)) : movableHoliday.countries;
          if (relevantCountries.length > 0) {
            relevantCountries.forEach((country) => {
              try {
                const date = movableHoliday.calculate(year);
                holidays2.push({
                  date,
                  name: movableHoliday.name,
                  country,
                  type: movableHoliday.type,
                  importance: movableHoliday.importance,
                  isMovable: true,
                  source: "calculated"
                });
              } catch (error) {
                console.error(`Error calculating ${movableHoliday.name} for ${country} ${year}:`, error);
              }
            });
          }
        });
        return holidays2;
      }
      // Generate movable holidays for multiple years
      generateMovableHolidaysMultiYear(years, countries) {
        const allHolidays = [];
        years.forEach((year) => {
          const yearHolidays = this.generateMovableHolidays(year, countries);
          allHolidays.push(...yearHolidays);
        });
        return allHolidays;
      }
      // Get all movable holiday types
      getMovableHolidayTypes() {
        const typeSet = new Set(this.movableHolidays.map((h) => h.type));
        return Array.from(typeSet);
      }
      // Get countries with movable holidays
      getCountriesWithMovableHolidays() {
        const countrySet = new Set(this.movableHolidays.flatMap((h) => h.countries));
        return Array.from(countrySet);
      }
    };
  }
});

// server/services/holidayService.ts
var holidayService_exports = {};
__export(holidayService_exports, {
  HolidayService: () => HolidayService
});
var HolidayService;
var init_holidayService = __esm({
  "server/services/holidayService.ts"() {
    "use strict";
    init_storage();
    init_holidayDataFetcher();
    init_movableHolidayCalculator();
    HolidayService = class {
      defaultWeekends = ["saturday", "sunday"];
      countryWeekends = {
        "SA": ["friday", "saturday"],
        // Saudi Arabia
        "AE": ["friday", "saturday"],
        // UAE
        "IL": ["friday", "saturday"],
        // Israel
        "BD": ["friday", "saturday"],
        // Bangladesh
        "AF": ["friday", "saturday"],
        // Afghanistan
        "BH": ["friday", "saturday"],
        // Bahrain
        "DZ": ["friday", "saturday"],
        // Algeria
        "EG": ["friday", "saturday"],
        // Egypt
        "IQ": ["friday", "saturday"],
        // Iraq
        "JO": ["friday", "saturday"],
        // Jordan
        "KW": ["friday", "saturday"],
        // Kuwait
        "LY": ["friday", "saturday"],
        // Libya
        "MA": ["friday", "saturday"],
        // Morocco
        "OM": ["friday", "saturday"],
        // Oman
        "QA": ["friday", "saturday"],
        // Qatar
        "SY": ["friday", "saturday"],
        // Syria
        "TN": ["friday", "saturday"],
        // Tunisia
        "YE": ["friday", "saturday"]
        // Yemen
      };
      // Holiday rollover rules by country (when holiday falls on weekend)
      rolloverRules = {
        "US": { saturday: "friday", sunday: "monday" },
        // US observes on Friday for Saturday, Monday for Sunday
        "GB": { saturday: "monday", sunday: "monday" },
        // UK moves both to Monday
        "CA": { saturday: "friday", sunday: "monday" },
        // Canada follows US pattern
        "AU": { saturday: "monday", sunday: "monday" },
        // Australia moves both to Monday
        "DE": { saturday: "none", sunday: "none" },
        // Germany typically doesn't move holidays
        "FR": { saturday: "none", sunday: "none" },
        // France typically doesn't move holidays
        "IT": { saturday: "none", sunday: "none" },
        // Italy typically doesn't move holidays
        "ES": { saturday: "none", sunday: "none" },
        // Spain typically doesn't move holidays
        "JP": { saturday: "monday", sunday: "monday" },
        // Japan moves both to Monday
        "NZ": { saturday: "monday", sunday: "monday" }
        // New Zealand moves both to Monday
      };
      calculator = new MovableHolidayCalculator();
      // Helper methods for calculating movable holidays
      calculateThanksgiving(year) {
        const november = new Date(year, 10, 1);
        const firstThursday = 4 - november.getDay() + 1;
        const fourthThursday = firstThursday + 21;
        return `${year}-11-${fourthThursday.toString().padStart(2, "0")}`;
      }
      calculateMemorialDay(year) {
        const june = new Date(year, 5, 1);
        const lastMonday = june.getDay() === 1 ? 7 : 8 - june.getDay();
        return `${year}-05-${(32 - lastMonday).toString().padStart(2, "0")}`;
      }
      calculateLaborDay(year) {
        const september = new Date(year, 8, 1);
        const firstMonday = september.getDay() === 1 ? 1 : 9 - september.getDay();
        return `${year}-09-${firstMonday.toString().padStart(2, "0")}`;
      }
      calculateEasterMonday(year) {
        const a = year % 19;
        const b = Math.floor(year / 100);
        const c = year % 100;
        const d = Math.floor(b / 4);
        const e = b % 4;
        const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4);
        const k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const month = Math.floor((h + l - 7 * m + 114) / 31);
        const day = (h + l - 7 * m + 114) % 31 + 1;
        const easter = new Date(year, month - 1, day + 1);
        return `${year}-${month.toString().padStart(2, "0")}-${(day + 1).toString().padStart(2, "0")}`;
      }
      calculateVictoriaDay(year) {
        const may24 = new Date(year, 4, 24);
        const dayOfWeek = may24.getDay();
        const mondayDate = dayOfWeek === 1 ? 24 : 24 - dayOfWeek + 1;
        return `${year}-05-${mondayDate.toString().padStart(2, "0")}`;
      }
      calculateThanksgivingCanada(year) {
        const october = new Date(year, 9, 1);
        const firstMonday = october.getDay() === 1 ? 1 : 9 - october.getDay();
        const secondMonday = firstMonday + 7;
        return `${year}-10-${secondMonday.toString().padStart(2, "0")}`;
      }
      calculateStAndrewsDay(year) {
        return `${year}-11-30`;
      }
      calculateFamilyDay(year) {
        const firstDay = new Date(year, 1, 1);
        const firstDayOfWeek = firstDay.getDay();
        const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
        const targetDate = new Date(year, 1, 1 + daysToAdd + 2 * 7);
        const yearStr = targetDate.getFullYear();
        const month = String(targetDate.getMonth() + 1).padStart(2, "0");
        const day = String(targetDate.getDate()).padStart(2, "0");
        return `${yearStr}-${month}-${day}`;
      }
      calculateMelbourneCup(year) {
        const firstDay = new Date(year, 10, 1);
        const firstDayOfWeek = firstDay.getDay();
        const daysToAdd = (2 - firstDayOfWeek + 7) % 7;
        const targetDate = new Date(year, 10, 1 + daysToAdd + 0 * 7);
        const yearStr = targetDate.getFullYear();
        const month = String(targetDate.getMonth() + 1).padStart(2, "0");
        const day = String(targetDate.getDate()).padStart(2, "0");
        return `${yearStr}-${month}-${day}`;
      }
      calculateLabourDayAU(year) {
        const firstDay = new Date(year, 9, 1);
        const firstDayOfWeek = firstDay.getDay();
        const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
        const targetDate = new Date(year, 9, 1 + daysToAdd + 0 * 7);
        const yearStr = targetDate.getFullYear();
        const month = String(targetDate.getMonth() + 1).padStart(2, "0");
        const day = String(targetDate.getDate()).padStart(2, "0");
        return `${yearStr}-${month}-${day}`;
      }
      calculateLabourDayWA(year) {
        const firstDay = new Date(year, 2, 1);
        const firstDayOfWeek = firstDay.getDay();
        const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
        const targetDate = new Date(year, 2, 1 + daysToAdd + 0 * 7);
        const yearStr = targetDate.getFullYear();
        const month = String(targetDate.getMonth() + 1).padStart(2, "0");
        const day = String(targetDate.getDate()).padStart(2, "0");
        return `${yearStr}-${month}-${day}`;
      }
      applyTranslation(holiday, language) {
        if (!holiday.translations || typeof holiday.translations !== "object") {
          return holiday;
        }
        const translations = holiday.translations;
        const translation = translations[language];
        if (!translation) {
          return holiday;
        }
        return {
          ...holiday,
          name: translation.name || holiday.name,
          description: translation.description || holiday.description
        };
      }
      calculateNthWeekdayOfMonth(year, month, weekday, occurrence) {
        const weekdayMap = {
          "sunday": 0,
          "monday": 1,
          "tuesday": 2,
          "wednesday": 3,
          "thursday": 4,
          "friday": 5,
          "saturday": 6
        };
        const targetWeekday = weekdayMap[weekday.toLowerCase()];
        if (targetWeekday === void 0) {
          throw new Error(`Invalid weekday: ${weekday}`);
        }
        const firstDay = new Date(year, month - 1, 1);
        const firstDayOfWeek = firstDay.getDay();
        const daysToAdd = (targetWeekday - firstDayOfWeek + 7) % 7;
        const nthOccurrence = 1 + daysToAdd + (occurrence - 1) * 7;
        const targetDate = new Date(year, month - 1, nthOccurrence);
        if (targetDate.getMonth() !== month - 1) {
          throw new Error(`${occurrence}${this.getOrdinalSuffix(occurrence)} ${weekday} does not exist in month ${month} of year ${year}`);
        }
        const yearStr = targetDate.getFullYear();
        const monthStr = String(targetDate.getMonth() + 1).padStart(2, "0");
        const dayStr = String(targetDate.getDate()).padStart(2, "0");
        return `${yearStr}-${monthStr}-${dayStr}`;
      }
      getOrdinalSuffix(n) {
        const suffixes = ["th", "st", "nd", "rd"];
        const v = n % 100;
        return suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0];
      }
      expandPeriodicRules(periodicRules, startYear, endYear = startYear) {
        const expandedHolidays = [];
        for (const rule of periodicRules) {
          try {
            if (rule.type === "nth_weekday") {
              if (!rule.weekday || !rule.occurrence) {
                console.warn("nth_weekday rule missing required fields:", rule);
                continue;
              }
              for (let year = startYear; year <= endYear; year++) {
                if (rule.frequency === "monthly") {
                  for (let month = 1; month <= 12; month++) {
                    try {
                      const date = this.calculateNthWeekdayOfMonth(year, month, rule.weekday, rule.occurrence);
                      expandedHolidays.push({
                        date,
                        name: rule.description,
                        type: "custom",
                        description: rule.description,
                        isMovable: true
                      });
                    } catch (error) {
                      continue;
                    }
                  }
                } else if (rule.frequency === "yearly" && rule.month) {
                  try {
                    const date = this.calculateNthWeekdayOfMonth(year, rule.month, rule.weekday, rule.occurrence);
                    expandedHolidays.push({
                      date,
                      name: rule.description,
                      type: "custom",
                      description: rule.description,
                      isMovable: true
                    });
                  } catch (error) {
                    continue;
                  }
                } else if (!rule.frequency && rule.month) {
                  try {
                    const date = this.calculateNthWeekdayOfMonth(year, rule.month, rule.weekday, rule.occurrence);
                    expandedHolidays.push({
                      date,
                      name: rule.description,
                      type: "custom",
                      description: rule.description,
                      isMovable: true
                    });
                  } catch (error) {
                    continue;
                  }
                }
              }
            } else if (rule.type === "monthly") {
              if (!rule.day) {
                console.warn("monthly rule missing day field:", rule);
                continue;
              }
              for (let year = startYear; year <= endYear; year++) {
                for (let month = 1; month <= 12; month++) {
                  const daysInMonth = new Date(year, month, 0).getDate();
                  if (rule.day <= daysInMonth) {
                    const monthStr = String(month).padStart(2, "0");
                    const dayStr = String(rule.day).padStart(2, "0");
                    expandedHolidays.push({
                      date: `${year}-${monthStr}-${dayStr}`,
                      name: rule.description,
                      type: "custom",
                      description: rule.description,
                      isMovable: false
                    });
                  }
                }
              }
            } else if (rule.type === "yearly") {
              if (!rule.month || !rule.day) {
                console.warn("yearly rule missing month or day field:", rule);
                continue;
              }
              for (let year = startYear; year <= endYear; year++) {
                const daysInMonth = new Date(year, rule.month, 0).getDate();
                if (rule.day <= daysInMonth) {
                  const monthStr = String(rule.month).padStart(2, "0");
                  const dayStr = String(rule.day).padStart(2, "0");
                  expandedHolidays.push({
                    date: `${year}-${monthStr}-${dayStr}`,
                    name: rule.description,
                    type: "custom",
                    description: rule.description,
                    isMovable: false
                  });
                }
              }
            }
          } catch (error) {
            console.error("Error expanding periodic rule:", rule, error);
          }
        }
        expandedHolidays.sort((a, b) => a.date.localeCompare(b.date));
        return expandedHolidays;
      }
      async getHolidays(query) {
        const { country, region, year, type, language, importance, limit, offset, includeMovable, search } = query;
        let holidays2 = await storage.getHolidays(country, year, region);
        if (holidays2.length === 0) {
          holidays2 = await this.generateCommonHolidays(country, year);
        }
        holidays2 = await this.applyHolidayRollover(holidays2, country);
        if (language && language !== "en") {
          holidays2 = holidays2.map((holiday) => this.applyTranslation(holiday, language));
        }
        if (type) {
          holidays2 = holidays2.filter((h) => h.type === type);
        }
        if (importance) {
          holidays2 = holidays2.filter((h) => h.importance === importance);
        }
        if (includeMovable === false) {
          holidays2 = holidays2.filter((h) => !h.isMovable);
        } else if (includeMovable === true) {
          holidays2 = holidays2.filter((h) => h.isMovable);
        }
        if (search) {
          const searchLower = search.toLowerCase();
          holidays2 = holidays2.filter(
            (h) => h.name.toLowerCase().includes(searchLower) || h.description && h.description.toLowerCase().includes(searchLower)
          );
        }
        holidays2.sort((a, b) => a.date.localeCompare(b.date));
        if (offset) {
          holidays2 = holidays2.slice(offset);
        }
        if (limit) {
          holidays2 = holidays2.slice(0, limit);
        }
        return holidays2;
      }
      async calculateWorkingDays(query) {
        const { startDate, endDate, country, region, weekend, customCalendarId, userId, includePartial } = query;
        let workingDays = 0;
        const startUTC = new Date(startDate.getTime() + startDate.getTimezoneOffset() * 6e4);
        const endUTC = new Date(endDate.getTime() + endDate.getTimezoneOffset() * 6e4);
        let currentDate = new Date(startUTC);
        const holidays2 = await this.getHolidaysInRange(startDate, endDate, country, region);
        const holidayMap = new Map(holidays2.map((h) => [h.date, h]));
        let customHolidays = [];
        if (customCalendarId) {
          const calendars = await storage.getUserCalendars(userId);
          const calendar = calendars.find((c) => c.id === customCalendarId);
          if (calendar && Array.isArray(calendar.holidays)) {
            customHolidays = calendar.holidays;
          }
        }
        const customHolidayDates = new Set(customHolidays.map((h) => h.date));
        const weekendDays = weekend || this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
        while (currentDate <= endUTC) {
          const dateString = this.formatDateUTC(currentDate);
          const dayName = this.getDayNameUTC(currentDate);
          const holiday = holidayMap.get(dateString);
          if (!weekendDays.includes(dayName) && !customHolidayDates.has(dateString)) {
            if (holiday) {
              if (holiday.isHalfDay && includePartial) {
                workingDays += 0.5;
              } else if (!holiday.isHalfDay) {
              } else {
              }
            } else {
              workingDays++;
            }
          }
          currentDate.setUTCDate(currentDate.getUTCDate() + 1);
        }
        return workingDays;
      }
      async getHolidayConflicts(countries, year) {
        const allHolidays = await storage.getHolidayConflicts(countries, year);
        const holidaysByDate = {};
        allHolidays.forEach((holiday) => {
          if (!holidaysByDate[holiday.date]) {
            holidaysByDate[holiday.date] = [];
          }
          holidaysByDate[holiday.date].push(holiday);
        });
        const conflicts = [];
        Object.entries(holidaysByDate).forEach(([date, dateHolidays]) => {
          if (dateHolidays.length > 1) {
            const countriesInvolved = Array.from(new Set(dateHolidays.map((h) => h.country)));
            if (countriesInvolved.length > 1) {
              conflicts.push({
                date,
                countries: countriesInvolved,
                holidays: dateHolidays
              });
            }
          }
        });
        return conflicts.sort((a, b) => a.date.localeCompare(b.date));
      }
      formatAsCSV(holidays2) {
        const headers = ["Date", "Name", "Country", "Region", "Type", "Importance", "Description", "Movable"];
        const rows = holidays2.map((h) => [
          h.date,
          h.name,
          h.country,
          h.region || "",
          h.type,
          h.importance,
          h.description || "",
          h.isMovable ? "Yes" : "No"
        ]);
        return [headers, ...rows].map(
          (row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
        ).join("\n");
      }
      formatAsICS(holidays2) {
        const icsEvents = holidays2.map((holiday) => {
          const date = holiday.date.replace(/-/g, "");
          return [
            "BEGIN:VEVENT",
            `DTSTART;VALUE=DATE:${date}`,
            `DTEND;VALUE=DATE:${date}`,
            `SUMMARY:${holiday.name}`,
            `DESCRIPTION:${holiday.description || holiday.name}`,
            `UID:${holiday.id}@holidays-api.com`,
            "END:VEVENT"
          ].join("\r\n");
        });
        return [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Holidays API//EN",
          ...icsEvents,
          "END:VCALENDAR"
        ].join("\r\n");
      }
      async getHolidaysInRange(startDate, endDate, country, region) {
        const startYear = startDate.getFullYear();
        const endYear = endDate.getFullYear();
        const holidays2 = [];
        for (let year = startYear; year <= endYear; year++) {
          const yearHolidays = await this.getHolidays({ country, year, region });
          holidays2.push(...yearHolidays.filter((h) => {
            const holidayDate = this.parseDateUTC(h.date);
            return this.isBetweenUTC(holidayDate, startDate, endDate);
          }));
        }
        return holidays2;
      }
      // UTC-safe date helper: Parse YYYY-MM-DD string as UTC date
      parseDateUTC(dateString) {
        const parts = dateString.split("-");
        if (parts.length !== 3) {
          throw new Error(`Invalid date format: ${dateString}. Expected YYYY-MM-DD`);
        }
        return new Date(Date.UTC(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2])));
      }
      // UTC-safe date comparison helper
      isBetweenUTC(dateToCheck, startDate, endDate) {
        const checkUTC = new Date(Date.UTC(
          dateToCheck.getUTCFullYear(),
          dateToCheck.getUTCMonth(),
          dateToCheck.getUTCDate()
        ));
        const startUTC = new Date(Date.UTC(
          startDate.getUTCFullYear(),
          startDate.getUTCMonth(),
          startDate.getUTCDate()
        ));
        const endUTC = new Date(Date.UTC(
          endDate.getUTCFullYear(),
          endDate.getUTCMonth(),
          endDate.getUTCDate()
        ));
        return checkUTC >= startUTC && checkUTC <= endUTC;
      }
      async generateCommonHolidays(country, year) {
        const commonHolidays = [];
        switch (country.toUpperCase()) {
          case "US":
            commonHolidays.push(
              { date: `${year}-01-01`, name: "New Year's Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-07-04`, name: "Independence Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-25`, name: "Christmas Day", type: "national", importance: "high", isMovable: false, region: null },
              // Add some movable holidays for testing
              { date: this.calculateThanksgiving(year), name: "Thanksgiving Day", type: "national", importance: "high", isMovable: true, region: null },
              { date: this.calculateMemorialDay(year), name: "Memorial Day", type: "national", importance: "high", isMovable: true, region: null },
              { date: this.calculateLaborDay(year), name: "Labor Day", type: "national", importance: "medium", isMovable: true, region: null }
            );
            break;
          case "UK":
          case "GB":
            commonHolidays.push(
              { date: `${year}-01-01`, name: "New Year's Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-25`, name: "Christmas Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-26`, name: "Boxing Day", type: "national", importance: "high", isMovable: false, region: null }
            );
            commonHolidays.push(
              { date: this.calculateEasterMonday(year), name: "Easter Monday", type: "regional", importance: "high", isMovable: true, region: "ENG" },
              { date: this.calculateEasterMonday(year), name: "Easter Monday", type: "regional", importance: "high", isMovable: true, region: "WLS" },
              { date: this.calculateEasterMonday(year), name: "Easter Monday", type: "regional", importance: "high", isMovable: true, region: "NIR" },
              // Scotland has different holidays
              { date: `${year}-01-02`, name: "2nd January", type: "regional", importance: "high", isMovable: false, region: "SCT" },
              { date: this.calculateStAndrewsDay(year), name: "St Andrew's Day", type: "regional", importance: "medium", isMovable: false, region: "SCT" }
            );
            break;
          case "CA":
            commonHolidays.push(
              { date: `${year}-01-01`, name: "New Year's Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-07-01`, name: "Canada Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-25`, name: "Christmas Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: this.calculateVictoriaDay(year), name: "Victoria Day", type: "national", importance: "medium", isMovable: true, region: null },
              { date: this.calculateThanksgivingCanada(year), name: "Thanksgiving", type: "national", importance: "medium", isMovable: true, region: null }
            );
            commonHolidays.push(
              { date: `${year}-06-24`, name: "Saint-Jean-Baptiste Day", type: "regional", importance: "high", isMovable: false, region: "QC" },
              { date: this.calculateFamilyDay(year), name: "Family Day", type: "regional", importance: "medium", isMovable: true, region: "ON" },
              { date: this.calculateFamilyDay(year), name: "Family Day", type: "regional", importance: "medium", isMovable: true, region: "AB" },
              { date: this.calculateFamilyDay(year), name: "Family Day", type: "regional", importance: "medium", isMovable: true, region: "BC" }
            );
            break;
          case "AU":
            commonHolidays.push(
              { date: `${year}-01-01`, name: "New Year's Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-01-26`, name: "Australia Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-04-25`, name: "ANZAC Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-25`, name: "Christmas Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-26`, name: "Boxing Day", type: "national", importance: "high", isMovable: false, region: null }
            );
            commonHolidays.push(
              { date: this.calculateMelbourneCup(year), name: "Melbourne Cup Day", type: "regional", importance: "medium", isMovable: true, region: "VIC" },
              { date: `${year}-06-10`, name: "Queen's Birthday", type: "regional", importance: "medium", isMovable: false, region: "QLD" },
              { date: this.calculateLabourDayAU(year), name: "Labour Day", type: "regional", importance: "medium", isMovable: true, region: "NSW" },
              { date: this.calculateLabourDayWA(year), name: "Labour Day", type: "regional", importance: "medium", isMovable: true, region: "WA" }
            );
            break;
          default:
            commonHolidays.push(
              { date: `${year}-01-01`, name: "New Year's Day", type: "national", importance: "high", isMovable: false, region: null },
              { date: `${year}-12-25`, name: "Christmas Day", type: "national", importance: "medium", isMovable: false, region: null }
            );
        }
        const savedHolidays = [];
        for (const holiday of commonHolidays) {
          try {
            const savedHoliday = await storage.createHoliday({
              ...holiday,
              country,
              year
            });
            savedHolidays.push(savedHoliday);
          } catch (error) {
          }
        }
        const holidaysWithRollover = await this.applyHolidayRollover(savedHolidays, country);
        return holidaysWithRollover;
      }
      // Apply holiday rollover logic when holidays fall on weekends
      async applyHolidayRollover(holidays2, country) {
        const rolloverRule = this.rolloverRules[country.toUpperCase()];
        if (!rolloverRule) {
          return holidays2;
        }
        const processedHolidays = [];
        for (const holiday of holidays2) {
          const holidayDate = /* @__PURE__ */ new Date(holiday.date + "T00:00:00.000Z");
          const dayName = this.getDayNameUTC(holidayDate);
          let observedDate = holiday.date;
          let rolloverApplied = false;
          if (dayName === "saturday" && rolloverRule.saturday !== "none") {
            if (rolloverRule.saturday === "friday") {
              holidayDate.setUTCDate(holidayDate.getUTCDate() - 1);
            } else if (rolloverRule.saturday === "monday") {
              holidayDate.setUTCDate(holidayDate.getUTCDate() + 2);
            }
            observedDate = this.formatDateUTC(holidayDate);
            rolloverApplied = true;
          } else if (dayName === "sunday" && rolloverRule.sunday !== "none") {
            if (rolloverRule.sunday === "friday") {
              holidayDate.setUTCDate(holidayDate.getUTCDate() - 2);
            } else if (rolloverRule.sunday === "monday") {
              holidayDate.setUTCDate(holidayDate.getUTCDate() + 1);
            }
            observedDate = this.formatDateUTC(holidayDate);
            rolloverApplied = true;
          }
          if (rolloverApplied && observedDate !== holiday.date) {
            const observedHoliday = {
              ...holiday,
              date: observedDate,
              description: `${holiday.description || holiday.name} - Observed due to weekend rollover`,
              // Keep the original isMovable status - rollover doesn't change the nature of the holiday
              isMovable: holiday.isMovable,
              year: parseInt(observedDate.split("-")[0]),
              translations: holiday.translations,
              isPublicHoliday: holiday.isPublicHoliday ?? false,
              isSchoolHoliday: holiday.isSchoolHoliday ?? false,
              isBankHoliday: holiday.isBankHoliday ?? false,
              category: holiday.category ?? void 0,
              subcategory: holiday.subcategory ?? void 0,
              observanceLevel: holiday.observanceLevel ?? void 0,
              affectedSectors: holiday.affectedSectors,
              customTraditions: holiday.customTraditions
            };
            const existingObserved = processedHolidays.find(
              (h) => h.date === observedDate && h.country === holiday.country && h.name === holiday.name
            );
            if (!existingObserved) {
              try {
                const savedObservedHoliday = await storage.createHoliday(observedHoliday);
                processedHolidays.push(savedObservedHoliday);
              } catch (error) {
                processedHolidays.push(observedHoliday);
              }
            }
          } else {
            const existingOriginal = processedHolidays.find(
              (h) => h.date === holiday.date && h.country === holiday.country && h.name === holiday.name
            );
            if (!existingOriginal) {
              processedHolidays.push(holiday);
            }
          }
        }
        return processedHolidays;
      }
      // Utility function to format date consistently in UTC
      formatDateUTC(date) {
        return date.toISOString().split("T")[0];
      }
      // Utility function to get day name consistently in UTC
      getDayNameUTC(date) {
        const days = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
        return days[date.getUTCDay()];
      }
      // Advanced search across multiple countries and years
      async searchHolidays(options) {
        const { countries, types, importance, dateRange, movableOnly, limit, offset } = options;
        let allHolidays = [];
        const processedCountries = /* @__PURE__ */ new Set();
        const processedTypes = /* @__PURE__ */ new Set();
        const targetCountries = countries || ["US", "GB", "CA", "AU", "DE", "FR", "IT", "ES", "NL", "JP", "CN", "IN", "BR"];
        for (const country of targetCountries) {
          const countryData = COUNTRIES.find((c) => c.code === country);
          if (!countryData) continue;
          processedCountries.add(country);
          if (dateRange) {
            const startYear = new Date(dateRange.startDate).getFullYear();
            const endYear = new Date(dateRange.endDate).getFullYear();
            for (let year = startYear; year <= endYear; year++) {
              const yearHolidays = await storage.getHolidays(country, year);
              allHolidays.push(...yearHolidays.filter((h) => {
                const holidayDate = h.date;
                return holidayDate >= dateRange.startDate && holidayDate <= dateRange.endDate;
              }));
            }
          } else {
            const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
            const yearHolidays = await storage.getHolidays(country, currentYear);
            allHolidays.push(...yearHolidays);
          }
        }
        if (types && types.length > 0) {
          allHolidays = allHolidays.filter((h) => types.includes(h.type));
        }
        if (importance && importance.length > 0) {
          allHolidays = allHolidays.filter((h) => importance.includes(h.importance));
        }
        if (movableOnly) {
          allHolidays = allHolidays.filter((h) => h.isMovable);
        }
        allHolidays.forEach((h) => processedTypes.add(h.type));
        allHolidays.sort((a, b) => a.date.localeCompare(b.date));
        const totalCount = allHolidays.length;
        if (offset) {
          allHolidays = allHolidays.slice(offset);
        }
        if (limit) {
          allHolidays = allHolidays.slice(0, limit);
        }
        return {
          holidays: allHolidays,
          totalCount,
          countries: Array.from(processedCountries),
          types: Array.from(processedTypes)
        };
      }
      // Get holidays for multiple countries in a single call
      async getHolidaysMultiCountry(countries, year, type) {
        const result = {};
        for (const country of countries) {
          try {
            const holidays2 = await this.getHolidays({ country, year, type });
            result[country] = holidays2;
          } catch (error) {
            console.error(`Error fetching holidays for ${country}:`, error);
            result[country] = [];
          }
        }
        return result;
      }
      // Get holiday statistics and analytics
      async getHolidayAnalytics(countries, years) {
        let allHolidays = [];
        for (const country of countries) {
          for (const year of years) {
            const holidays2 = await storage.getHolidays(country, year);
            allHolidays.push(...holidays2);
          }
        }
        const holidaysByCountry = {};
        const holidaysByType = {};
        const holidaysByImportance = {};
        const holidayNames = {};
        allHolidays.forEach((holiday) => {
          holidaysByCountry[holiday.country] = (holidaysByCountry[holiday.country] || 0) + 1;
          holidaysByType[holiday.type] = (holidaysByType[holiday.type] || 0) + 1;
          holidaysByImportance[holiday.importance] = (holidaysByImportance[holiday.importance] || 0) + 1;
          holidayNames[holiday.name] = (holidayNames[holiday.name] || 0) + 1;
        });
        const topHolidayNames = Object.entries(holidayNames).map(([name, count2]) => ({ name, count: count2 })).sort((a, b) => b.count - a.count).slice(0, 20);
        return {
          totalHolidays: allHolidays.length,
          holidaysByCountry,
          holidaysByType,
          holidaysByImportance,
          movableHolidaysCount: allHolidays.filter((h) => h.isMovable).length,
          topHolidayNames
        };
      }
      // Get supported countries and their holiday counts
      async getSupportedCountries() {
        const countries = COUNTRIES.map((country) => ({
          code: country.code,
          name: country.name,
          regions: country.regions
        }));
        return countries;
      }
      // Get next upcoming holidays for a country
      async getUpcomingHolidays(country, limit = 5, region) {
        const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
        const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
        const nextYear = currentYear + 1;
        const currentYearHolidays = await storage.getHolidays(country, currentYear, region);
        const nextYearHolidays = await storage.getHolidays(country, nextYear, region);
        const allHolidays = [...currentYearHolidays, ...nextYearHolidays];
        const upcomingHolidays = allHolidays.filter((h) => h.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit);
        return upcomingHolidays;
      }
      // Check if a specific date is a holiday
      async isHoliday(date, country, region) {
        const year = parseInt(date.split("-")[0]);
        const holidays2 = await storage.getHolidays(country, year, region);
        const dateHolidays = holidays2.filter((h) => h.date === date);
        return {
          isHoliday: dateHolidays.length > 0,
          holidays: dateHolidays
        };
      }
      // Get holiday calendar for a month
      async getMonthlyCalendar(country, year, month, region) {
        const monthHolidays = await storage.getHolidays(country, year, region);
        const monthStr = month.toString().padStart(2, "0");
        const monthlyHolidays = monthHolidays.filter((h) => h.date.startsWith(`${year}-${monthStr}`));
        const daysInMonth = new Date(year, month, 0).getDate();
        const calendarDays = [];
        for (let day = 1; day <= daysInMonth; day++) {
          const date = `${year}-${monthStr}-${day.toString().padStart(2, "0")}`;
          const dateObj = new Date(year, month - 1, day);
          const dayOfWeek = dateObj.getDay();
          const dayHolidays = monthlyHolidays.filter((h) => h.date === date);
          const weekendDays = this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
          const dayName = this.getDayNameUTC(dateObj);
          calendarDays.push({
            date,
            dayOfWeek,
            isHoliday: dayHolidays.length > 0,
            holidays: dayHolidays,
            isWeekend: weekendDays.includes(dayName)
          });
        }
        return {
          year,
          month,
          holidays: monthlyHolidays,
          calendarDays
        };
      }
      async calculateWorkingTime(params) {
        const { startDateTime, hoursToAdd, country, region, businessHours, userId } = params;
        const [startHour, startMin] = businessHours.start.split(":").map(Number);
        const [endHour, endMin] = businessHours.end.split(":").map(Number);
        const businessHoursPerDay = (endHour * 60 + endMin - startHour * 60 - startMin) / 60;
        const startYear = startDateTime.getUTCFullYear();
        const holidays2 = await this.getHolidays({ country, year: startYear, region });
        const nextYearHolidays = await this.getHolidays({ country, year: startYear + 1, region });
        const allHolidays = [...holidays2, ...nextYearHolidays];
        const holidayMap = new Map(allHolidays.map((h) => [h.date, h]));
        const weekendDays = this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
        let currentDateTime = new Date(startDateTime);
        let hoursRemaining = hoursToAdd;
        let daysSpanned = 0;
        const isWorkingDay = (date) => {
          const dateString = this.formatDateUTC(date);
          const dayName = this.getDayNameUTC(date);
          const holiday = holidayMap.get(dateString);
          if (weekendDays.includes(dayName)) return false;
          if (holiday && !holiday.isHalfDay) return false;
          return true;
        };
        const getAvailableHours = (date, fromTime) => {
          const dateString = this.formatDateUTC(date);
          const holiday = holidayMap.get(dateString);
          if (holiday?.isHalfDay) {
            return businessHoursPerDay / 2;
          }
          if (fromTime && this.formatDateUTC(fromTime) === this.formatDateUTC(date)) {
            const currentHour2 = fromTime.getUTCHours();
            const currentMin2 = fromTime.getUTCMinutes();
            const currentTotalMin2 = currentHour2 * 60 + currentMin2;
            const startTotalMin2 = startHour * 60 + startMin;
            const endTotalMin2 = endHour * 60 + endMin;
            if (currentTotalMin2 < startTotalMin2) {
              return businessHoursPerDay;
            } else if (currentTotalMin2 >= endTotalMin2) {
              return 0;
            } else {
              return (endTotalMin2 - currentTotalMin2) / 60;
            }
          }
          return businessHoursPerDay;
        };
        const currentHour = currentDateTime.getUTCHours();
        const currentMin = currentDateTime.getUTCMinutes();
        const currentTotalMin = currentHour * 60 + currentMin;
        const startTotalMin = startHour * 60 + startMin;
        const endTotalMin = endHour * 60 + endMin;
        if (currentTotalMin < startTotalMin) {
          currentDateTime.setUTCHours(startHour, startMin, 0, 0);
        } else if (currentTotalMin >= endTotalMin) {
          currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
          currentDateTime.setUTCHours(startHour, startMin, 0, 0);
          daysSpanned++;
          while (!isWorkingDay(currentDateTime)) {
            currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
            daysSpanned++;
            if (daysSpanned > 365) {
              throw new Error("Working time calculation exceeded maximum days (365)");
            }
          }
        }
        while (hoursRemaining > 0) {
          if (isWorkingDay(currentDateTime)) {
            const availableHours = getAvailableHours(currentDateTime, hoursRemaining === hoursToAdd ? currentDateTime : void 0);
            if (availableHours > 0) {
              if (hoursRemaining <= availableHours) {
                const hoursToAddNow = hoursRemaining;
                currentDateTime.setUTCHours(
                  currentDateTime.getUTCHours() + Math.floor(hoursToAddNow),
                  currentDateTime.getUTCMinutes() + Math.round(hoursToAddNow % 1 * 60),
                  0,
                  0
                );
                hoursRemaining = 0;
              } else {
                hoursRemaining -= availableHours;
                currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
                currentDateTime.setUTCHours(startHour, startMin, 0, 0);
                daysSpanned++;
              }
            } else {
              currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
              currentDateTime.setUTCHours(startHour, startMin, 0, 0);
              daysSpanned++;
            }
          } else {
            currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
            currentDateTime.setUTCHours(startHour, startMin, 0, 0);
            daysSpanned++;
          }
          if (daysSpanned > 365) {
            throw new Error("Working time calculation exceeded maximum days (365)");
          }
        }
        return {
          endDateTime: currentDateTime,
          businessHoursUsed: hoursToAdd,
          daysSpanned,
          startDateTime
        };
      }
    };
  }
});

// server/storage.ts
import { eq, and, desc, count, sql as sql2, inArray } from "drizzle-orm";
import bcrypt from "bcrypt";
import crypto from "crypto";
function generateKeyPrefix(apiKey) {
  return crypto.createHash("sha256").update(apiKey).digest("hex").substring(0, 16);
}
var ALGORITHM, DatabaseStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    init_schema();
    init_db();
    init_config();
    ALGORITHM = "aes-256-gcm";
    DatabaseStorage = class {
      async getUser(id) {
        const [user] = await db.select().from(users).where(eq(users.id, id));
        return user || void 0;
      }
      async getUserByUsername(username) {
        const [user] = await db.select().from(users).where(eq(users.username, username));
        return user || void 0;
      }
      async createUser(insertUser) {
        const hashedPassword = await bcrypt.hash(insertUser.password, 12);
        const [user] = await db.insert(users).values({
          ...insertUser,
          password: hashedPassword,
          updatedAt: /* @__PURE__ */ new Date()
        }).returning();
        return user;
      }
      async getApiKey(key) {
        const keyPrefix = generateKeyPrefix(key);
        try {
          const [apiKey] = await db.select().from(apiKeys).where(and(eq(apiKeys.keyPrefix, keyPrefix), eq(apiKeys.isActive, true)));
          if (!apiKey) {
            return void 0;
          }
          const isValid = await bcrypt.compare(key, apiKey.key);
          return isValid ? apiKey : void 0;
        } catch (error) {
          console.error("Error in API key lookup:", error);
          return void 0;
        }
      }
      async getUserApiKeys(userId) {
        return await db.select().from(apiKeys).where(eq(apiKeys.userId, userId));
      }
      async createApiKey(apiKeyData) {
        const hashedKey = await bcrypt.hash(apiKeyData.key, 12);
        const keyPrefix = generateKeyPrefix(apiKeyData.key);
        const [apiKey] = await db.insert(apiKeys).values({
          ...apiKeyData,
          key: hashedKey,
          keyPrefix
        }).returning();
        return apiKey;
      }
      async updateApiKeyUsage(keyId) {
        await db.update(apiKeys).set({
          lastUsed: /* @__PURE__ */ new Date(),
          requestsCount: sql2`${apiKeys.requestsCount} + 1`
        }).where(eq(apiKeys.id, keyId));
      }
      async deactivateApiKey(keyId) {
        await db.update(apiKeys).set({ isActive: false }).where(eq(apiKeys.id, keyId));
      }
      async getHolidays(country, year, region) {
        const conditions = [eq(holidays.country, country), eq(holidays.year, year)];
        if (region) {
          conditions.push(eq(holidays.region, region));
        }
        return await db.select().from(holidays).where(and(...conditions)).orderBy(holidays.date);
      }
      async getHolidayConflicts(countries, year) {
        return await db.select().from(holidays).where(
          and(
            inArray(holidays.country, countries),
            eq(holidays.year, year)
          )
        ).orderBy(holidays.date);
      }
      async createHoliday(holiday) {
        const [newHoliday] = await db.insert(holidays).values(holiday).returning();
        return newHoliday;
      }
      async createBatchHolidays(holidayList) {
        if (holidayList.length === 0) {
          return [];
        }
        return await db.insert(holidays).values(holidayList).returning();
      }
      async getUserCalendars(userId) {
        return await db.select().from(customCalendars).where(eq(customCalendars.userId, userId)).orderBy(desc(customCalendars.createdAt));
      }
      async createCustomCalendar(calendar) {
        const [newCalendar] = await db.insert(customCalendars).values({
          ...calendar,
          updatedAt: /* @__PURE__ */ new Date()
        }).returning();
        return newCalendar;
      }
      async addHolidayToCalendar(calendarId, holiday) {
        const [calendar] = await db.select().from(customCalendars).where(eq(customCalendars.id, calendarId));
        if (!calendar) {
          throw new Error("Calendar not found");
        }
        const existingHolidays = Array.isArray(calendar.holidays) ? calendar.holidays : [];
        const updatedHolidays = [...existingHolidays, holiday];
        const [updatedCalendar] = await db.update(customCalendars).set({
          holidays: updatedHolidays,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(customCalendars.id, calendarId)).returning();
        return updatedCalendar;
      }
      async getUserWebhooks(userId) {
        return await db.select().from(webhookSubscriptions).where(eq(webhookSubscriptions.userId, userId)).orderBy(desc(webhookSubscriptions.createdAt));
      }
      async createWebhookSubscription(webhook) {
        const encryptedSecret = this.encryptWebhookSecret(webhook.secret);
        const [newWebhook] = await db.insert(webhookSubscriptions).values({
          ...webhook,
          secret: encryptedSecret
        }).returning();
        return newWebhook;
      }
      async getActiveWebhooks(country, eventType) {
        const baseConditions = [eq(webhookSubscriptions.isActive, true)];
        if (eventType) {
          baseConditions.push(
            sql2`(${webhookSubscriptions.eventType} = ${eventType} OR ${webhookSubscriptions.eventType} = 'all')`
          );
        }
        const allWebhooks = await db.select().from(webhookSubscriptions).where(and(...baseConditions));
        if (!country) {
          return allWebhooks;
        }
        return allWebhooks.filter((webhook) => {
          return !webhook.country || webhook.country === country;
        });
      }
      async logApiUsage(usage) {
        await db.insert(apiUsage).values(usage);
      }
      async getUserAnalytics(userId, fromDate, toDate) {
        const conditions = [eq(apiUsage.userId, userId)];
        if (fromDate) {
          conditions.push(sql2`${apiUsage.timestamp} >= ${fromDate}`);
        }
        if (toDate) {
          conditions.push(sql2`${apiUsage.timestamp} <= ${toDate}`);
        }
        const [totalRequests] = await db.select({ count: count() }).from(apiUsage).where(and(...conditions));
        const endpointStats = await db.select({
          endpoint: apiUsage.endpoint,
          count: count()
        }).from(apiUsage).where(and(...conditions)).groupBy(apiUsage.endpoint).orderBy(desc(count()));
        const successRate = await db.select({
          total: count(),
          successful: sql2`COUNT(CASE WHEN ${apiUsage.statusCode} < 400 THEN 1 END)`
        }).from(apiUsage).where(and(...conditions));
        return {
          totalRequests: totalRequests.count,
          endpointStats,
          successRate: successRate[0] ? successRate[0].successful / successRate[0].total * 100 : 0
        };
      }
      async getBatchHolidays(countries, year) {
        return await db.select().from(holidays).where(
          and(
            inArray(holidays.country, countries),
            eq(holidays.year, year)
          )
        ).orderBy(holidays.country, holidays.date);
      }
      async addPeriodicRuleToCalendar(calendarId, rule) {
        const [calendar] = await db.select().from(customCalendars).where(eq(customCalendars.id, calendarId));
        if (!calendar) {
          throw new Error("Calendar not found");
        }
        const existingRules = Array.isArray(calendar.periodicRules) ? calendar.periodicRules : [];
        const updatedRules = [...existingRules, rule];
        const [updatedCalendar] = await db.update(customCalendars).set({
          periodicRules: updatedRules,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq(customCalendars.id, calendarId)).returning();
        return updatedCalendar;
      }
      async getCustomCalendarWithExpandedRules(calendarId, year) {
        const [calendar] = await db.select().from(customCalendars).where(eq(customCalendars.id, calendarId));
        if (!calendar) {
          throw new Error("Calendar not found");
        }
        const { HolidayService: HolidayService2 } = await Promise.resolve().then(() => (init_holidayService(), holidayService_exports));
        const holidayService2 = new HolidayService2();
        const periodicRules = Array.isArray(calendar.periodicRules) ? calendar.periodicRules : [];
        const expandedFromRules = holidayService2.expandPeriodicRules(periodicRules, year);
        const staticHolidays = Array.isArray(calendar.holidays) ? calendar.holidays : [];
        const staticHolidaysForYear = staticHolidays.filter((h) => {
          if (!h.date) return false;
          const holidayYear = new Date(h.date).getFullYear();
          return holidayYear === year;
        });
        const allHolidays = [...staticHolidaysForYear, ...expandedFromRules];
        allHolidays.sort((a, b) => a.date.localeCompare(b.date));
        return {
          calendar,
          expandedHolidays: allHolidays
        };
      }
      async getStockExchangeHolidays(exchange, year) {
        return await db.select().from(stockExchangeHolidays).where(
          and(
            eq(stockExchangeHolidays.exchange, exchange),
            eq(stockExchangeHolidays.year, year)
          )
        ).orderBy(stockExchangeHolidays.date);
      }
      async createStockExchangeHoliday(holiday) {
        const [newHoliday] = await db.insert(stockExchangeHolidays).values(holiday).returning();
        return newHoliday;
      }
      async getBatchStockExchangeHolidays(exchanges, year) {
        return await db.select().from(stockExchangeHolidays).where(
          and(
            inArray(stockExchangeHolidays.exchange, exchanges),
            eq(stockExchangeHolidays.year, year)
          )
        ).orderBy(stockExchangeHolidays.exchange, stockExchangeHolidays.date);
      }
      async createBatchStockExchangeHolidays(holidays2) {
        if (holidays2.length === 0) {
          return [];
        }
        return await db.insert(stockExchangeHolidays).values(holidays2).returning();
      }
      async getSchoolHolidays(country, year, region) {
        const conditions = [
          eq(schoolHolidays.country, country),
          eq(schoolHolidays.year, year)
        ];
        if (region) {
          conditions.push(eq(schoolHolidays.region, region));
        }
        return await db.select().from(schoolHolidays).where(and(...conditions)).orderBy(schoolHolidays.startDate);
      }
      async createSchoolHoliday(holiday) {
        const [newHoliday] = await db.insert(schoolHolidays).values(holiday).returning();
        return newHoliday;
      }
      async getBatchSchoolHolidays(countries, year) {
        return await db.select().from(schoolHolidays).where(
          and(
            inArray(schoolHolidays.country, countries),
            eq(schoolHolidays.year, year)
          )
        ).orderBy(schoolHolidays.country, schoolHolidays.startDate);
      }
      async createBatchSchoolHolidays(holidays2) {
        if (holidays2.length === 0) {
          return [];
        }
        return await db.insert(schoolHolidays).values(holidays2).returning();
      }
      async verifyWebhookSecret(subscriptionId, secret) {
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
      async getDecryptedWebhookSecret(subscriptionId) {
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
      encryptWebhookSecret(plaintext) {
        const encryptionKey = getWebhookSecretEncryptionKey();
        let keyBuffer;
        if (encryptionKey.length === 64) {
          keyBuffer = Buffer.from(encryptionKey, "hex");
        } else {
          keyBuffer = crypto.createHash("sha256").update(encryptionKey).digest();
        }
        const iv = crypto.randomBytes(16);
        const cipher = crypto.createCipheriv(ALGORITHM, keyBuffer, iv);
        let encrypted = cipher.update(plaintext, "utf8", "hex");
        encrypted += cipher.final("hex");
        const authTag = cipher.getAuthTag();
        return iv.toString("hex") + ":" + authTag.toString("hex") + ":" + encrypted;
      }
      decryptWebhookSecret(encryptedData) {
        const encryptionKey = getWebhookSecretEncryptionKey();
        let keyBuffer;
        if (encryptionKey.length === 64) {
          keyBuffer = Buffer.from(encryptionKey, "hex");
        } else {
          keyBuffer = crypto.createHash("sha256").update(encryptionKey).digest();
        }
        const parts = encryptedData.split(":");
        if (parts.length !== 3) {
          throw new Error("Invalid encrypted webhook secret format");
        }
        const iv = Buffer.from(parts[0], "hex");
        const authTag = Buffer.from(parts[1], "hex");
        const encrypted = parts[2];
        const decipher = crypto.createDecipheriv(ALGORITHM, keyBuffer, iv);
        decipher.setAuthTag(authTag);
        let decrypted = decipher.update(encrypted, "hex", "utf8");
        decrypted += decipher.final("utf8");
        return decrypted;
      }
    };
    storage = new DatabaseStorage();
  }
});

// server/index.ts
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

// server/routes.ts
init_storage();
init_holidayService();
import { createServer } from "http";

// server/services/webhookService.ts
init_storage();
import crypto2 from "crypto";
var WebhookService = class _WebhookService {
  async sendWebhook(subscription, payload) {
    try {
      const decryptedSecret = await storage.getDecryptedWebhookSecret(subscription.id);
      if (!decryptedSecret) {
        console.error("Failed to decrypt webhook secret for subscription:", subscription.id);
        return false;
      }
      const signature = this.generateSignature(JSON.stringify(payload), decryptedSecret);
      const response = await fetch(subscription.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Webhook-Signature": `sha256=${signature}`,
          "X-Webhook-Event": payload.event
        },
        body: JSON.stringify(payload)
      });
      return response.ok;
    } catch (error) {
      console.error("Webhook delivery failed:", error);
      return false;
    }
  }
  async notifyHolidayUpdate(country, region, holidays2) {
    const webhooks = await storage.getActiveWebhooks(country, "holidayUpdate");
    if (webhooks.length === 0) {
      return;
    }
    const payload = {
      event: "holidayUpdate",
      data: {
        country,
        region: region || null,
        holidays: holidays2.map((h) => ({
          date: h.date,
          name: h.name,
          type: h.type,
          importance: h.importance,
          description: h.description,
          isMovable: h.isMovable
        })),
        changeType: "update"
      },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    const deliveryPromises = webhooks.map((webhook) => this.sendWebhook(webhook, payload));
    try {
      await Promise.allSettled(deliveryPromises);
    } catch (error) {
      console.error("Error sending holidayUpdate webhooks:", error);
    }
  }
  async notifyScheduleChange(userId, calendarId, calendarName, changeType, changes) {
    const webhooks = await storage.getActiveWebhooks(void 0, "scheduleChange");
    const userWebhooks = webhooks.filter((webhook) => webhook.userId === userId);
    if (userWebhooks.length === 0) {
      return;
    }
    const payload = {
      event: "scheduleChange",
      data: {
        calendarId,
        calendarName,
        changeType,
        changes,
        affectedDates: changes.holidays?.map((h) => h.date) || []
      },
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    };
    const deliveryPromises = userWebhooks.map((webhook) => this.sendWebhook(webhook, payload));
    try {
      await Promise.allSettled(deliveryPromises);
    } catch (error) {
      console.error("Error sending scheduleChange webhooks:", error);
    }
  }
  generateSignature(payload, secret) {
    return crypto2.createHmac("sha256", secret).update(payload).digest("hex");
  }
  async verifyWebhookSignature(payload, signature, subscriptionId) {
    try {
      const decryptedSecret = await storage.getDecryptedWebhookSecret(subscriptionId);
      if (!decryptedSecret) {
        return false;
      }
      const cleanSignature = signature.startsWith("sha256=") ? signature.slice(7) : signature;
      const expectedSignature = this.generateSignature(payload, decryptedSecret);
      return crypto2.timingSafeEqual(
        Buffer.from(cleanSignature, "hex"),
        Buffer.from(expectedSignature, "hex")
      );
    } catch (error) {
      console.error("Webhook signature verification failed:", error);
      return false;
    }
  }
  // Static method for middleware use
  static async verifySignature(payload, signature, subscriptionId) {
    const webhookService2 = new _WebhookService();
    return await webhookService2.verifyWebhookSignature(payload, signature, subscriptionId);
  }
};

// server/routes.ts
init_schema();
init_holidayDataFetcher();
import { randomBytes } from "crypto";
import { z as z2 } from "zod";
var holidaysQuerySchema = z2.object({
  country: z2.string().min(2).max(3).toUpperCase(),
  region: z2.string().optional(),
  year: z2.coerce.number().int().min(1900).max(2100),
  type: z2.enum(["national", "regional", "religious", "observance"]).optional(),
  format: z2.enum(["json", "csv", "ics"]).default("json"),
  language: z2.string().min(2).max(5).default("en"),
  importance: z2.enum(["low", "medium", "high"]).optional(),
  limit: z2.coerce.number().int().min(1).max(1e3).optional(),
  offset: z2.coerce.number().int().min(0).optional(),
  includeMovable: z2.coerce.boolean().optional(),
  search: z2.string().min(1).max(100).optional()
});
var workingDaysQuerySchema = z2.object({
  startDate: z2.string().refine((val) => {
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(val);
    const isoDate = !isNaN(Date.parse(val));
    return dateOnly || isoDate;
  }, { message: "Start date must be a valid date string (YYYY-MM-DD or ISO 8601)" }),
  endDate: z2.string().refine((val) => {
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(val);
    const isoDate = !isNaN(Date.parse(val));
    return dateOnly || isoDate;
  }, { message: "End date must be a valid date string (YYYY-MM-DD or ISO 8601)" }),
  country: z2.string().min(2).max(3).toUpperCase(),
  region: z2.string().optional(),
  weekend: z2.union([
    z2.string(),
    z2.array(z2.string())
  ]).optional().transform((val) => {
    if (!val) return void 0;
    if (typeof val === "string") {
      return val.split(",").map((day) => day.trim()).filter((day) => day.length > 0);
    }
    return Array.isArray(val) ? val : [val];
  }),
  includePartial: z2.enum(["true", "false"]).optional(),
  customCalendarId: z2.string().optional()
});
var batchHolidaysSchema = z2.object({
  countries: z2.array(z2.string().min(2).max(3).toUpperCase()),
  year: z2.number().int().min(1900).max(2100)
});
var periodicRuleSchema = z2.object({
  calendarId: z2.string().uuid(),
  type: z2.enum(["nth_weekday", "monthly", "yearly"]),
  frequency: z2.enum(["monthly", "yearly"]).optional(),
  weekday: z2.enum(["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]).optional(),
  occurrence: z2.number().int().min(1).max(5).optional(),
  description: z2.string(),
  month: z2.number().int().min(1).max(12).optional(),
  day: z2.number().int().min(1).max(31).optional()
});
var stockExchangeHolidaysQuerySchema = z2.object({
  exchange: z2.string().min(2).max(20),
  year: z2.coerce.number().int().min(1900).max(2100)
});
var batchStockExchangeHolidaysSchema = z2.object({
  exchanges: z2.array(z2.string().min(2).max(20)),
  year: z2.number().int().min(1900).max(2100)
});
var schoolHolidaysQuerySchema = z2.object({
  country: z2.string().min(2).max(3).toUpperCase(),
  year: z2.coerce.number().int().min(1900).max(2100),
  region: z2.string().optional()
});
var batchSchoolHolidaysSchema = z2.object({
  countries: z2.array(z2.string().min(2).max(3).toUpperCase()),
  year: z2.number().int().min(1900).max(2100)
});
var createSchoolHolidaySchema = z2.object({
  country: z2.string().min(2).max(3).toUpperCase(),
  region: z2.string().optional(),
  startDate: z2.string(),
  endDate: z2.string(),
  name: z2.string(),
  type: z2.string(),
  year: z2.number().int().min(1900).max(2100)
});
var batchCreateSchoolHolidaysSchema = z2.object({
  holidays: z2.array(createSchoolHolidaySchema)
});
var workingTimeAddSchema = z2.object({
  startDateTime: z2.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Start datetime must be a valid ISO 8601 datetime string"
  }),
  hoursToAdd: z2.number().min(0).max(1e4),
  country: z2.string().min(2).max(3).toUpperCase(),
  region: z2.string().optional(),
  businessHours: z2.object({
    start: z2.string().regex(/^\d{2}:\d{2}$/, "Start time must be in HH:mm format"),
    end: z2.string().regex(/^\d{2}:\d{2}$/, "End time must be in HH:mm format")
  }).optional()
});
var holidayService = new HolidayService();
var webhookService = new WebhookService();
var VALID_COUNTRY_CODES = COUNTRIES.map((country) => country.code);
function validateCountryCode(countryCode) {
  if (!VALID_COUNTRY_CODES.includes(countryCode.toUpperCase())) {
    return {
      isValid: false,
      error: {
        error: `Invalid country code: ${countryCode}`,
        code: "INVALID_COUNTRY",
        validCountries: VALID_COUNTRY_CODES,
        message: `Country code '${countryCode}' is not supported. Please use a valid ISO 3166-1 Alpha-2 country code.`
      }
    };
  }
  return { isValid: true };
}
async function validateApiKey(req, res, next) {
  const apiKey = req.headers["x-api-key"] || req.headers["authorization"]?.replace("Bearer ", "");
  if (!apiKey) {
    return res.status(401).json({ error: "API key required", code: "MISSING_API_KEY" });
  }
  const startTime = Date.now();
  let statusCode = 500;
  try {
    const keyData = await storage.getApiKey(apiKey);
    if (!keyData || !keyData.isActive) {
      statusCode = 401;
      return res.status(401).json({ error: "Invalid or inactive API key", code: "INVALID_API_KEY" });
    }
    await storage.updateApiKeyUsage(keyData.id);
    const user = await storage.getUser(keyData.userId);
    if (!user) {
      statusCode = 401;
      await storage.logApiUsage({
        userId: keyData.userId,
        apiKeyId: keyData.id,
        endpoint: req.path,
        method: req.method,
        statusCode,
        responseTime: Date.now() - startTime,
        requestData: { query: req.query, body: req.body }
      });
      return res.status(401).json({ error: "User not found", code: "USER_NOT_FOUND" });
    }
    req.user = user;
    req.apiKey = keyData;
    req.requestStartTime = startTime;
    next();
  } catch (error) {
    statusCode = 500;
    return res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
}
function logApiResponse(req, res, next) {
  const originalSend = res.send;
  const originalJson = res.json;
  const logResponse = async (statusCode) => {
    if (req.user && req.apiKey && req.requestStartTime) {
      try {
        await storage.logApiUsage({
          userId: req.user.id,
          apiKeyId: req.apiKey.id,
          endpoint: req.path,
          method: req.method,
          statusCode,
          responseTime: Date.now() - req.requestStartTime,
          requestData: { query: req.query, body: req.body }
        });
      } catch (error) {
        console.error("Failed to log API usage:", error);
      }
    }
  };
  const originalEnd = res.end;
  res.send = function(body) {
    logResponse(res.statusCode);
    return originalSend.call(this, body);
  };
  res.json = function(body) {
    logResponse(res.statusCode);
    return originalJson.call(this, body);
  };
  res.end = function(chunk, encoding) {
    logResponse(res.statusCode);
    return originalEnd.call(this, chunk, encoding);
  };
  next();
}
var apiKeyLimits = /* @__PURE__ */ new Map();
function apiKeyRateLimit(req, res, next) {
  const key = req.apiKey.id;
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1e3;
  if (!apiKeyLimits.has(key)) {
    apiKeyLimits.set(key, { count: 1, resetTime: now + windowMs });
    return next();
  }
  const limit = apiKeyLimits.get(key);
  if (now > limit.resetTime) {
    apiKeyLimits.set(key, { count: 1, resetTime: now + windowMs });
    return next();
  }
  const maxRequests = req.user.plan === "free" ? 1e3 : req.user.plan === "basic" ? 5e4 : req.user.plan === "pro" ? 5e5 : Number.MAX_SAFE_INTEGER;
  if (limit.count >= maxRequests) {
    const hoursUntilReset = Math.ceil((limit.resetTime - now) / (1e3 * 60 * 60));
    return res.status(429).json({
      error: "Daily API key rate limit exceeded",
      code: "API_KEY_RATE_LIMIT_EXCEEDED",
      retryAfter: `${hoursUntilReset} hours`,
      currentPlan: req.user.plan,
      maxRequests,
      dailyLimit: maxRequests
    });
  }
  limit.count++;
  next();
}
async function registerRoutes(app2) {
  app2.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app2.get("/api/holidays", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const queryResult = holidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({
          error: "Invalid query parameters",
          code: "INVALID_PARAMETERS",
          details: queryResult.error.errors
        });
      }
      const { country, region, year, type, format, language, importance, limit, offset, includeMovable, search } = queryResult.data;
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }
      const holidays2 = await holidayService.getHolidays({
        country,
        region,
        year,
        type,
        language,
        importance,
        limit,
        offset,
        includeMovable,
        search
      });
      if (format === "csv") {
        res.setHeader("Content-Type", "text/csv");
        return res.send(holidayService.formatAsCSV(holidays2));
      }
      if (format === "ics") {
        res.setHeader("Content-Type", "text/calendar");
        return res.send(holidayService.formatAsICS(holidays2));
      }
      res.json({
        status: "success",
        data: holidays2,
        meta: {
          country,
          region,
          year,
          count: holidays2.length,
          limit,
          offset,
          filters: { type, importance, includeMovable, search }
        }
      });
    } catch (error) {
      console.error("Holiday service error:", error);
      res.status(500).json({ error: "Failed to fetch holidays", code: "HOLIDAY_SERVICE_ERROR" });
    }
  });
  app2.get("/api/workingDays", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const queryResult = workingDaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({
          error: "Invalid query parameters",
          code: "INVALID_PARAMETERS",
          details: queryResult.error.errors
        });
      }
      const { startDate, endDate, country, region, weekend, includePartial, customCalendarId } = queryResult.data;
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }
      const workingDays = await holidayService.calculateWorkingDays({
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        country,
        region,
        weekend,
        includePartial: includePartial === "true",
        customCalendarId,
        userId: req.user.id
      });
      res.json({
        status: "success",
        data: {
          workingDays,
          startDate,
          endDate,
          country,
          region
        }
      });
    } catch (error) {
      console.error("Working days calculation error:", error);
      res.status(500).json({ error: "Failed to calculate working days", code: "WORKING_DAYS_ERROR" });
    }
  });
  app2.post("/api/customCalendar/addHoliday", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { calendarName, date, name, type, description } = req.body;
      if (!calendarName || !date || !name || !type) {
        return res.status(400).json({
          error: "Calendar name, date, name, and type are required",
          code: "MISSING_REQUIRED_FIELDS"
        });
      }
      const calendars = await storage.getUserCalendars(req.user.id);
      let calendar = calendars.find((c) => c.name === calendarName);
      const isNewCalendar = !calendar;
      if (!calendar) {
        calendar = await storage.createCustomCalendar({
          userId: req.user.id,
          name: calendarName,
          description: `Custom calendar: ${calendarName}`,
          holidays: []
        });
      }
      const holiday = { date, name, type, description };
      const updatedCalendar = await storage.addHolidayToCalendar(calendar.id, holiday);
      await webhookService.notifyScheduleChange(
        req.user.id,
        updatedCalendar.id,
        updatedCalendar.name,
        isNewCalendar ? "created" : "updated",
        {
          holidays: updatedCalendar.holidays,
          addedHoliday: holiday
        }
      );
      res.status(201).json({
        status: "success",
        data: {
          calendarId: updatedCalendar.id,
          holiday
        }
      });
    } catch (error) {
      console.error("Add holiday to calendar error:", error);
      res.status(500).json({ error: "Failed to add holiday to calendar", code: "CALENDAR_UPDATE_ERROR" });
    }
  });
  app2.get("/api/holidayConflicts", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { countries, year } = req.query;
      if (!countries || !year) {
        return res.status(400).json({
          error: "Countries and year are required",
          code: "MISSING_REQUIRED_PARAMETERS"
        });
      }
      const countryList = Array.isArray(countries) ? countries : [countries];
      const conflicts = await holidayService.getHolidayConflicts(countryList, parseInt(year));
      res.json({
        status: "success",
        data: conflicts,
        meta: {
          countries: countryList,
          year,
          conflictCount: conflicts.length
        }
      });
    } catch (error) {
      console.error("Holiday conflicts error:", error);
      res.status(500).json({ error: "Failed to get holiday conflicts", code: "CONFLICT_SERVICE_ERROR" });
    }
  });
  app2.post("/api/holidays/batch", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = batchHolidaysSchema.parse(req.body);
      const { countries, year } = validatedData;
      for (const country of countries) {
        const countryValidation = validateCountryCode(country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }
      const holidays2 = await storage.getBatchHolidays(countries, year);
      const groupedByCountry = holidays2.reduce((acc, holiday) => {
        if (!acc[holiday.country]) {
          acc[holiday.country] = [];
        }
        acc[holiday.country].push(holiday);
        return acc;
      }, {});
      res.json({
        status: "success",
        data: groupedByCountry,
        meta: {
          countries,
          year,
          totalCount: holidays2.length
        }
      });
    } catch (error) {
      console.error("Batch holidays error:", error);
      res.status(500).json({ error: "Failed to fetch batch holidays", code: "BATCH_HOLIDAYS_ERROR" });
    }
  });
  app2.post("/api/holidays/batch/create", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { holidays: holidays2 } = req.body;
      if (!Array.isArray(holidays2)) {
        return res.status(400).json({
          error: "Holidays must be an array",
          code: "INVALID_INPUT"
        });
      }
      const validatedHolidays = holidays2.map((h) => insertHolidaySchema.parse(h));
      for (const holiday of validatedHolidays) {
        const countryValidation = validateCountryCode(holiday.country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }
      const createdHolidays = await storage.createBatchHolidays(validatedHolidays);
      res.status(201).json({
        status: "success",
        data: createdHolidays,
        meta: {
          count: createdHolidays.length
        }
      });
    } catch (error) {
      console.error("Batch create holidays error:", error);
      res.status(400).json({ error: "Failed to create batch holidays", code: "BATCH_CREATE_HOLIDAYS_ERROR" });
    }
  });
  app2.post("/api/customCalendar/addPeriodicRule", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = periodicRuleSchema.parse(req.body);
      const { calendarId, ...rule } = validatedData;
      const calendars = await storage.getUserCalendars(req.user.id);
      const calendar = calendars.find((c) => c.id === calendarId);
      if (!calendar) {
        return res.status(404).json({
          error: "Calendar not found",
          code: "CALENDAR_NOT_FOUND"
        });
      }
      const updatedCalendar = await storage.addPeriodicRuleToCalendar(calendarId, rule);
      res.status(201).json({
        status: "success",
        data: {
          calendarId: updatedCalendar.id,
          rule,
          periodicRules: updatedCalendar.periodicRules
        }
      });
    } catch (error) {
      console.error("Add periodic rule error:", error);
      res.status(500).json({ error: "Failed to add periodic rule", code: "PERIODIC_RULE_ERROR" });
    }
  });
  app2.get("/api/stockExchange/holidays", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const queryResult = stockExchangeHolidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({
          error: "Invalid query parameters",
          code: "INVALID_PARAMETERS",
          details: queryResult.error.errors
        });
      }
      const { exchange, year } = queryResult.data;
      const holidays2 = await storage.getStockExchangeHolidays(exchange, year);
      res.json({
        status: "success",
        data: holidays2,
        meta: {
          exchange,
          year,
          count: holidays2.length
        }
      });
    } catch (error) {
      console.error("Stock exchange holidays error:", error);
      res.status(500).json({ error: "Failed to fetch stock exchange holidays", code: "STOCK_EXCHANGE_ERROR" });
    }
  });
  app2.post("/api/stockExchange/holidays/batch", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = batchStockExchangeHolidaysSchema.parse(req.body);
      const { exchanges, year } = validatedData;
      const holidays2 = await storage.getBatchStockExchangeHolidays(exchanges, year);
      const groupedByExchange = exchanges.reduce((acc, exchange) => {
        acc[exchange] = holidays2.filter((h) => h.exchange === exchange);
        return acc;
      }, {});
      res.json({
        status: "success",
        data: groupedByExchange,
        meta: {
          exchanges,
          year,
          totalCount: holidays2.length
        }
      });
    } catch (error) {
      console.error("Batch stock exchange holidays error:", error);
      res.status(500).json({ error: "Failed to fetch batch stock exchange holidays", code: "BATCH_STOCK_EXCHANGE_ERROR" });
    }
  });
  app2.post("/api/stockExchange/holidays/create", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = insertStockExchangeHolidaySchema.parse(req.body);
      const holiday = await storage.createStockExchangeHoliday(validatedData);
      res.status(201).json({
        status: "success",
        data: holiday
      });
    } catch (error) {
      console.error("Create stock exchange holiday error:", error);
      res.status(400).json({ error: "Failed to create stock exchange holiday", code: "CREATE_STOCK_EXCHANGE_ERROR" });
    }
  });
  app2.post("/api/stockExchange/holidays/batch/create", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { holidays: holidays2 } = req.body;
      if (!Array.isArray(holidays2)) {
        return res.status(400).json({
          error: "Holidays must be an array",
          code: "INVALID_INPUT"
        });
      }
      const validatedHolidays = holidays2.map((h) => insertStockExchangeHolidaySchema.parse(h));
      const createdHolidays = await storage.createBatchStockExchangeHolidays(validatedHolidays);
      res.status(201).json({
        status: "success",
        data: createdHolidays,
        meta: {
          count: createdHolidays.length
        }
      });
    } catch (error) {
      console.error("Batch create stock exchange holidays error:", error);
      res.status(400).json({ error: "Failed to create batch stock exchange holidays", code: "BATCH_CREATE_STOCK_EXCHANGE_ERROR" });
    }
  });
  app2.get("/api/schoolHolidays", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const queryResult = schoolHolidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({
          error: "Invalid query parameters",
          code: "INVALID_PARAMETERS",
          details: queryResult.error.errors
        });
      }
      const { country, year, region } = queryResult.data;
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }
      const holidays2 = await storage.getSchoolHolidays(country, year, region);
      res.json({
        status: "success",
        data: holidays2,
        meta: {
          country,
          year,
          region,
          count: holidays2.length
        }
      });
    } catch (error) {
      console.error("School holidays error:", error);
      res.status(500).json({ error: "Failed to fetch school holidays", code: "SCHOOL_HOLIDAYS_ERROR" });
    }
  });
  app2.post("/api/schoolHolidays/batch", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = batchSchoolHolidaysSchema.parse(req.body);
      const { countries, year } = validatedData;
      for (const country of countries) {
        const countryValidation = validateCountryCode(country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }
      const holidays2 = await storage.getBatchSchoolHolidays(countries, year);
      const groupedByCountry = countries.reduce((acc, country) => {
        acc[country] = holidays2.filter((h) => h.country === country);
        return acc;
      }, {});
      res.json({
        status: "success",
        data: groupedByCountry,
        meta: {
          countries,
          year,
          totalCount: holidays2.length
        }
      });
    } catch (error) {
      console.error("Batch school holidays error:", error);
      res.status(500).json({ error: "Failed to fetch batch school holidays", code: "BATCH_SCHOOL_HOLIDAYS_ERROR" });
    }
  });
  app2.post("/api/schoolHolidays/create", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = createSchoolHolidaySchema.parse(req.body);
      const countryValidation = validateCountryCode(validatedData.country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }
      const holiday = await storage.createSchoolHoliday(validatedData);
      res.status(201).json({
        status: "success",
        data: holiday
      });
    } catch (error) {
      console.error("Create school holiday error:", error);
      res.status(400).json({ error: "Failed to create school holiday", code: "CREATE_SCHOOL_HOLIDAY_ERROR" });
    }
  });
  app2.post("/api/schoolHolidays/batch/create", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { holidays: holidays2 } = req.body;
      if (!Array.isArray(holidays2)) {
        return res.status(400).json({
          error: "Holidays must be an array",
          code: "INVALID_INPUT"
        });
      }
      const validatedHolidays = holidays2.map((h) => createSchoolHolidaySchema.parse(h));
      for (const holiday of validatedHolidays) {
        const countryValidation = validateCountryCode(holiday.country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }
      const createdHolidays = await storage.createBatchSchoolHolidays(validatedHolidays);
      res.status(201).json({
        status: "success",
        data: createdHolidays,
        meta: {
          count: createdHolidays.length
        }
      });
    } catch (error) {
      console.error("Batch create school holidays error:", error);
      res.status(400).json({ error: "Failed to create batch school holidays", code: "BATCH_CREATE_SCHOOL_HOLIDAYS_ERROR" });
    }
  });
  app2.post("/api/workingTime/add", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = workingTimeAddSchema.parse(req.body);
      const { startDateTime, hoursToAdd, country, region, businessHours } = validatedData;
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }
      const result = await holidayService.calculateWorkingTime({
        startDateTime: new Date(startDateTime),
        hoursToAdd,
        country,
        region,
        businessHours: businessHours || { start: "09:00", end: "17:00" },
        userId: req.user.id
      });
      res.json({
        status: "success",
        data: result
      });
    } catch (error) {
      console.error("Working time calculation error:", error);
      res.status(500).json({ error: "Failed to calculate working time", code: "WORKING_TIME_ERROR" });
    }
  });
  app2.post("/api/subscribeWebhook", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = insertWebhookSubscriptionSchema.omit({ userId: true }).parse(req.body);
      const secret = randomBytes(32).toString("hex");
      const webhook = await storage.createWebhookSubscription({
        ...validatedData,
        userId: req.user.id,
        secret
      });
      res.status(201).json({
        status: "success",
        data: {
          subscriptionId: webhook.id,
          secret
        }
      });
    } catch (error) {
      console.error("Webhook subscription error:", error);
      res.status(400).json({ error: "Invalid webhook data", code: "INVALID_WEBHOOK_DATA" });
    }
  });
  app2.get("/api/sandbox/holidays", async (req, res) => {
    try {
      const mockHolidays = [
        {
          date: "2024-01-01",
          name: "New Year's Day",
          type: "national",
          importance: "high",
          country: "US"
        },
        {
          date: "2024-07-04",
          name: "Independence Day",
          type: "national",
          importance: "high",
          country: "US"
        }
      ];
      res.json({
        status: "success",
        data: mockHolidays,
        meta: {
          sandbox: true,
          message: "This is sandbox data for testing purposes"
        }
      });
    } catch (error) {
      res.status(500).json({ error: "Sandbox error" });
    }
  });
  app2.get("/api/getAnalytics", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const { fromDate, toDate, groupBy } = req.query;
      const analytics = await storage.getUserAnalytics(
        req.user.id,
        fromDate ? new Date(fromDate) : void 0,
        toDate ? new Date(toDate) : void 0
      );
      res.json({
        status: "success",
        data: analytics
      });
    } catch (error) {
      console.error("Analytics error:", error);
      res.status(500).json({ error: "Failed to get analytics", code: "ANALYTICS_ERROR" });
    }
  });
  app2.post("/api/auth/register", async (req, res) => {
    try {
      const registrationSchema = z2.object({
        email: z2.string().email("Invalid email format"),
        name: z2.string().min(1, "Name is required"),
        plan: z2.enum(["free", "basic", "pro"]).default("free")
      });
      const validated = registrationSchema.parse(req.body);
      const emailPrefix = validated.email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "");
      const username = emailPrefix + "_" + randomBytes(4).toString("hex");
      const password = randomBytes(32).toString("hex");
      const user = await storage.createUser({
        email: validated.email,
        username,
        password,
        plan: validated.plan
      });
      const key = randomBytes(32).toString("hex");
      await storage.createApiKey({
        userId: user.id,
        name: "Default API Key",
        environment: "production",
        key
      });
      res.status(201).json({ status: "success", data: { userId: user.id, apiKey: key } });
    } catch (error) {
      if (error instanceof z2.ZodError) {
        return res.status(400).json({
          error: "Invalid input",
          details: error.errors
        });
      }
      console.error("Registration error:", error);
      res.status(400).json({ error: "Failed to create user" });
    }
  });
  app2.post("/api/apiKeys", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const validatedData = insertApiKeySchema.parse(req.body);
      const key = randomBytes(32).toString("hex");
      const apiKey = await storage.createApiKey({
        ...validatedData,
        userId: req.user.id,
        key
      });
      res.status(201).json({
        status: "success",
        data: { ...apiKey, key }
      });
    } catch (error) {
      console.error("API key creation error:", error);
      res.status(400).json({ error: "Failed to create API key", code: "API_KEY_CREATION_ERROR" });
    }
  });
  app2.get("/api/user/stats", validateApiKey, apiKeyRateLimit, logApiResponse, async (req, res) => {
    try {
      const analytics = await storage.getUserAnalytics(req.user.id);
      const apiKeys2 = await storage.getUserApiKeys(req.user.id);
      const calendars = await storage.getUserCalendars(req.user.id);
      const webhooks = await storage.getUserWebhooks(req.user.id);
      res.json({
        status: "success",
        data: {
          user: req.user,
          analytics,
          apiKeysCount: apiKeys2.length,
          calendarsCount: calendars.length,
          webhooksCount: webhooks.length
        }
      });
    } catch (error) {
      console.error("User stats error:", error);
      res.status(500).json({ error: "Failed to get user stats", code: "USER_STATS_ERROR" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/index.ts
init_config();
init_storage();
validateEnvironment();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function validateHolidayDataCompleteness() {
  try {
    log("\u{1F4CA} Validating holiday data completeness...");
    const expectedCountries = ["US", "GB", "CA", "AU", "DE", "FR"];
    const supportedYears = [2024, 2025];
    let foundDataForYear = null;
    let countriesWithData = 0;
    let totalHolidays = 0;
    for (const year of supportedYears) {
      let yearCountries = 0;
      let yearHolidays = 0;
      for (const countryCode of expectedCountries) {
        const holidays2 = await storage.getHolidays(countryCode, year);
        if (holidays2.length > 0) {
          yearCountries++;
          yearHolidays += holidays2.length;
        }
      }
      if (yearCountries > countriesWithData) {
        countriesWithData = yearCountries;
        totalHolidays = yearHolidays;
        foundDataForYear = year;
      }
    }
    const completenessRatio = countriesWithData / expectedCountries.length;
    const avgHolidaysPerCountry = totalHolidays / Math.max(countriesWithData, 1);
    if (completenessRatio < 0.5) {
      throw new Error(`Holiday data incomplete: Only ${countriesWithData}/${expectedCountries.length} expected countries have data`);
    }
    if (avgHolidaysPerCountry < 2) {
      throw new Error(`Holiday data insufficient: Average ${avgHolidaysPerCountry} holidays per country (expected >= 2)`);
    }
    log(`\u2713 Holiday data validation passed: ${countriesWithData}/${expectedCountries.length} countries, avg ${avgHolidaysPerCountry.toFixed(1)} holidays per country`);
    log(`\u2713 Current coverage: ${expectedCountries.join(", ")} for years ${supportedYears.join(", ")}`);
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    if (!supportedYears.includes(currentYear)) {
      log(`\u26A0\uFE0F  Warning: Current year ${currentYear} not in supported year range. Data available for years: ${supportedYears.join(", ")}`);
      log(`\u26A0\uFE0F  Action required: Update holiday data or extend supported years to include ${currentYear}`);
    }
    const testYear = foundDataForYear || supportedYears[0];
    const testCountry = "US";
    const testHolidays = await storage.getHolidays(testCountry, testYear);
    if (testHolidays.length === 0) {
      log(`\u26A0\uFE0F  Warning: No holidays found for test country ${testCountry} in ${testYear}`);
    } else {
      log(`\u2713 Sample query test passed: Found ${testHolidays.length} holidays for ${testCountry} in ${testYear}`);
    }
  } catch (error) {
    console.error("CRITICAL: Holiday data validation failed:", error);
    if (isDevelopment()) {
      log("\u26A0\uFE0F  Development mode: Continuing despite holiday data issues");
    } else {
      log("\u274C Production mode: Failing due to incomplete holiday data");
      process.exit(1);
    }
  }
}
var app = express();
app.set("trust proxy", 1);
app.use(helmet({
  contentSecurityPolicy: false,
  // Not needed for API-only
  crossOriginEmbedderPolicy: false,
  hsts: {
    maxAge: 31536e3,
    includeSubDomains: true,
    preload: true
  }
}));
var allowedOrigins = process.env.ALLOWED_ORIGINS?.split(",").map((o) => o.trim());
app.use(cors({
  origin: allowedOrigins || true,
  // true allows all origins dynamically
  credentials: !!allowedOrigins,
  // Only enable credentials when specific origins are set
  optionsSuccessStatus: 200,
  exposedHeaders: ["X-API-Key"]
  // Expose API key header for clients
}));
var globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: isDevelopment() ? 1e3 : 200,
  // Infrastructure protection limits
  message: {
    error: "Too many requests from this IP, please try again later.",
    code: "RATE_LIMIT_EXCEEDED",
    retryAfter: "15 minutes"
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    const isHealthCheck = req.path === "/api/health";
    const isSandbox = req.path.includes("/sandbox");
    const isAuthEndpoint = req.path.includes("/auth");
    const isAuthenticatedApiEndpoint = req.path.startsWith("/api/") && !isSandbox && !isAuthEndpoint && !isHealthCheck;
    return isHealthCheck || isAuthenticatedApiEndpoint;
  }
});
app.use(globalLimiter);
app.use(express.json({
  limit: "10mb",
  type: "application/json"
  // Restrict to application/json only to prevent CSRF via text/plain
}));
app.use(express.urlencoded({
  extended: false,
  limit: "10mb"
}));
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.removeHeader("X-Powered-By");
  res.removeHeader("Server");
  next();
});
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse && isDevelopment()) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      } else if (capturedJsonResponse && res.statusCode >= 400) {
        logLine += ` :: {"error":"[REDACTED]","code":"${capturedJsonResponse.code || "UNKNOWN"}"}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  await validateHolidayDataCompleteness();
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  app.get("/", (_req, res) => {
    res.json({
      status: "ok",
      message: "Public Holidays & Working Days API",
      version: "1.0.0",
      documentation: "/api/docs"
    });
  });
  const port = getPort();
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`API server running on port ${port}`);
  });
})();
