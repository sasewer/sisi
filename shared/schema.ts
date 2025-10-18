import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, jsonb, boolean, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  plan: text("plan").notNull().default("free"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const apiKeys = pgTable("api_keys", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  key: text("key").notNull().unique(),
  keyPrefix: text("key_prefix").notNull().unique(), // Deterministic hash prefix for O(1) lookups
  environment: text("environment").notNull().default("production"),
  isActive: boolean("is_active").notNull().default(true),
  lastUsed: timestamp("last_used"),
  requestsCount: integer("requests_count").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const holidays = pgTable("holidays", {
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
  customTraditions: jsonb("custom_traditions"),
});

export const customCalendars = pgTable("custom_calendars", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  holidays: jsonb("holidays").notNull().default([]),
  periodicRules: jsonb("periodic_rules").default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const webhookSubscriptions = pgTable("webhook_subscriptions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  country: text("country"),
  region: text("region"),
  eventType: text("event_type").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  secret: text("secret").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const apiUsage = pgTable("api_usage", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  apiKeyId: uuid("api_key_id").notNull().references(() => apiKeys.id, { onDelete: "cascade" }),
  endpoint: text("endpoint").notNull(),
  method: text("method").notNull(),
  statusCode: integer("status_code").notNull(),
  responseTime: integer("response_time"),
  requestData: jsonb("request_data"),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const stockExchangeHolidays = pgTable("stock_exchange_holidays", {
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
  description: text("description"),
});

export const schoolHolidays = pgTable("school_holidays", {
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
  notes: text("notes"),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  apiKeys: many(apiKeys),
  customCalendars: many(customCalendars),
  webhookSubscriptions: many(webhookSubscriptions),
  apiUsage: many(apiUsage),
}));

export const apiKeysRelations = relations(apiKeys, ({ one, many }) => ({
  user: one(users, {
    fields: [apiKeys.userId],
    references: [users.id],
  }),
  usage: many(apiUsage),
}));

export const customCalendarsRelations = relations(customCalendars, ({ one }) => ({
  user: one(users, {
    fields: [customCalendars.userId],
    references: [users.id],
  }),
}));

export const webhookSubscriptionsRelations = relations(webhookSubscriptions, ({ one }) => ({
  user: one(users, {
    fields: [webhookSubscriptions.userId],
    references: [users.id],
  }),
}));

export const apiUsageRelations = relations(apiUsage, ({ one }) => ({
  user: one(users, {
    fields: [apiUsage.userId],
    references: [users.id],
  }),
  apiKey: one(apiKeys, {
    fields: [apiUsage.apiKeyId],
    references: [apiKeys.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertApiKeySchema = createInsertSchema(apiKeys).omit({
  id: true,
  userId: true, // Excluded from user input, auto-filled from authenticated user in routes
  key: true,
  keyPrefix: true, // Auto-generated from key
  lastUsed: true,
  requestsCount: true,
  createdAt: true,
});

export const insertHolidaySchema = createInsertSchema(holidays).omit({
  id: true,
}).extend({
  category: z.string().optional(),
  subcategory: z.string().optional(),
  affectedSectors: z.array(z.string()).optional(),
  observanceLevel: z.string().optional(),
  isPublicHoliday: z.boolean().optional().default(false),
  isSchoolHoliday: z.boolean().optional().default(false),
  isBankHoliday: z.boolean().optional().default(false),
  customTraditions: z.record(z.any()).optional(),
});

export const insertCustomCalendarSchema = createInsertSchema(customCalendars).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertWebhookSubscriptionSchema = createInsertSchema(webhookSubscriptions).omit({
  id: true,
  secret: true,
  createdAt: true,
});

export const insertApiUsageSchema = createInsertSchema(apiUsage).omit({
  id: true,
  timestamp: true,
});

export const insertStockExchangeHolidaySchema = createInsertSchema(stockExchangeHolidays).omit({
  id: true,
});

export const insertSchoolHolidaySchema = createInsertSchema(schoolHolidays).omit({
  id: true,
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
  ]).optional(),
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type ApiKey = typeof apiKeys.$inferSelect;
export type InsertApiKey = z.infer<typeof insertApiKeySchema>;
export type Holiday = typeof holidays.$inferSelect;
export type InsertHoliday = z.infer<typeof insertHolidaySchema>;
export type CustomCalendar = typeof customCalendars.$inferSelect;
export type InsertCustomCalendar = z.infer<typeof insertCustomCalendarSchema>;
export type WebhookSubscription = typeof webhookSubscriptions.$inferSelect;
export type InsertWebhookSubscription = z.infer<typeof insertWebhookSubscriptionSchema>;
export type ApiUsage = typeof apiUsage.$inferSelect;
export type InsertApiUsage = z.infer<typeof insertApiUsageSchema>;
export type StockExchangeHoliday = typeof stockExchangeHolidays.$inferSelect;
export type InsertStockExchangeHoliday = z.infer<typeof insertStockExchangeHolidaySchema>;
export type SchoolHoliday = typeof schoolHolidays.$inferSelect;
export type InsertSchoolHoliday = z.infer<typeof insertSchoolHolidaySchema>;
