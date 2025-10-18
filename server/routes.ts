import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { HolidayService } from "./services/holidayService";
import { WebhookService } from "./services/webhookService";
import { randomBytes, createHmac, timingSafeEqual } from "crypto";
import { insertApiKeySchema, insertCustomCalendarSchema, insertWebhookSubscriptionSchema, insertStockExchangeHolidaySchema, insertHolidaySchema, type User, type ApiKey } from "@shared/schema";
import { z } from "zod";
import { COUNTRIES } from "./utils/holidayDataFetcher";

// Add new Zod schemas for enhanced API validation
const holidaysQuerySchema = z.object({
  country: z.string().min(2).max(3).toUpperCase(),
  region: z.string().optional(),
  year: z.coerce.number().int().min(1900).max(2100),
  type: z.enum(['national', 'regional', 'religious', 'observance']).optional(),
  format: z.enum(['json', 'csv', 'ics']).default('json'),
  language: z.string().min(2).max(5).default('en'),
  importance: z.enum(['low', 'medium', 'high']).optional(),
  limit: z.coerce.number().int().min(1).max(1000).optional(),
  offset: z.coerce.number().int().min(0).optional(),
  includeMovable: z.coerce.boolean().optional(),
  search: z.string().min(1).max(100).optional()
});

const workingDaysQuerySchema = z.object({
  startDate: z.string().refine((val) => {
    // Accept both YYYY-MM-DD and ISO8601 formats
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(val);
    const isoDate = !isNaN(Date.parse(val));
    return dateOnly || isoDate;
  }, { message: "Start date must be a valid date string (YYYY-MM-DD or ISO 8601)" }),
  endDate: z.string().refine((val) => {
    // Accept both YYYY-MM-DD and ISO8601 formats
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(val);
    const isoDate = !isNaN(Date.parse(val));
    return dateOnly || isoDate;
  }, { message: "End date must be a valid date string (YYYY-MM-DD or ISO 8601)" }),
  country: z.string().min(2).max(3).toUpperCase(),
  region: z.string().optional(),
  weekend: z.union([
    z.string(),
    z.array(z.string())
  ]).optional().transform((val) => {
    // Handle both comma-separated strings and arrays
    if (!val) return undefined;
    if (typeof val === 'string') {
      // Split comma-separated string into array
      return val.split(',').map(day => day.trim()).filter(day => day.length > 0);
    }
    // Already an array, just return it
    return Array.isArray(val) ? val : [val];
  }),
  includePartial: z.enum(['true', 'false']).optional(),
  customCalendarId: z.string().optional()
});

const batchHolidaysSchema = z.object({
  countries: z.array(z.string().min(2).max(3).toUpperCase()),
  year: z.number().int().min(1900).max(2100),
});

const periodicRuleSchema = z.object({
  calendarId: z.string().uuid(),
  type: z.enum(['nth_weekday', 'monthly', 'yearly']),
  frequency: z.enum(['monthly', 'yearly']).optional(),
  weekday: z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']).optional(),
  occurrence: z.number().int().min(1).max(5).optional(),
  description: z.string(),
  month: z.number().int().min(1).max(12).optional(),
  day: z.number().int().min(1).max(31).optional(),
});

const stockExchangeHolidaysQuerySchema = z.object({
  exchange: z.string().min(2).max(20),
  year: z.coerce.number().int().min(1900).max(2100),
});

const batchStockExchangeHolidaysSchema = z.object({
  exchanges: z.array(z.string().min(2).max(20)),
  year: z.number().int().min(1900).max(2100),
});

const schoolHolidaysQuerySchema = z.object({
  country: z.string().min(2).max(3).toUpperCase(),
  year: z.coerce.number().int().min(1900).max(2100),
  region: z.string().optional(),
});

const batchSchoolHolidaysSchema = z.object({
  countries: z.array(z.string().min(2).max(3).toUpperCase()),
  year: z.number().int().min(1900).max(2100),
});

const createSchoolHolidaySchema = z.object({
  country: z.string().min(2).max(3).toUpperCase(),
  region: z.string().optional(),
  startDate: z.string(),
  endDate: z.string(),
  name: z.string(),
  type: z.string(),
  year: z.number().int().min(1900).max(2100),
});

const batchCreateSchoolHolidaysSchema = z.object({
  holidays: z.array(createSchoolHolidaySchema),
});

const workingTimeAddSchema = z.object({
  startDateTime: z.string().refine((val) => !isNaN(Date.parse(val)), { 
    message: "Start datetime must be a valid ISO 8601 datetime string" 
  }),
  hoursToAdd: z.number().min(0).max(10000),
  country: z.string().min(2).max(3).toUpperCase(),
  region: z.string().optional(),
  businessHours: z.object({
    start: z.string().regex(/^\d{2}:\d{2}$/, "Start time must be in HH:mm format"),
    end: z.string().regex(/^\d{2}:\d{2}$/, "End time must be in HH:mm format"),
  }).optional(),
});

interface AuthenticatedRequest extends Request {
  user: User;
  apiKey: ApiKey;
  requestStartTime?: number;
}

const holidayService = new HolidayService();
const webhookService = new WebhookService();

// Get valid country codes from COUNTRIES list
const VALID_COUNTRY_CODES = COUNTRIES.map(country => country.code);

// Centralized country validation function
function validateCountryCode(countryCode: string): { isValid: boolean; error?: any } {
  if (!VALID_COUNTRY_CODES.includes(countryCode.toUpperCase())) {
    return {
      isValid: false,
      error: {
        error: `Invalid country code: ${countryCode}`,
        code: 'INVALID_COUNTRY',
        validCountries: VALID_COUNTRY_CODES,
        message: `Country code '${countryCode}' is not supported. Please use a valid ISO 3166-1 Alpha-2 country code.`
      }
    };
  }
  return { isValid: true };
}

// Middleware to validate API key
async function validateApiKey(req: AuthenticatedRequest, res: any, next: any) {
  const apiKey = req.headers['x-api-key'] as string || (req.headers['authorization'] as string)?.replace('Bearer ', '');
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API key required', code: 'MISSING_API_KEY' });
  }

  const startTime = Date.now();
  let statusCode = 500;
  
  try {
    const keyData = await storage.getApiKey(apiKey);
    if (!keyData || !keyData.isActive) {
      statusCode = 401;
      // Don't log usage for invalid keys to avoid UUID constraint issues
      return res.status(401).json({ error: 'Invalid or inactive API key', code: 'INVALID_API_KEY' });
    }

    // Update usage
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
        requestData: { query: req.query, body: req.body },
      });
      return res.status(401).json({ error: 'User not found', code: 'USER_NOT_FOUND' });
    }
    
    req.user = user;
    req.apiKey = keyData;
    req.requestStartTime = startTime;
    next();
  } catch (error) {
    statusCode = 500;
    // Don't log usage when we can't identify the user/key to avoid UUID constraint issues
    return res.status(500).json({ error: 'Internal server error', code: 'INTERNAL_ERROR' });
  }
}

// Enhanced logging middleware to capture actual response status
function logApiResponse(req: AuthenticatedRequest, res: any, next: any) {
  const originalSend = res.send;
  const originalJson = res.json;
  
  const logResponse = async (statusCode: number) => {
    if (req.user && req.apiKey && req.requestStartTime) {
      try {
        await storage.logApiUsage({
          userId: req.user.id,
          apiKeyId: req.apiKey.id,
          endpoint: req.path,
          method: req.method,
          statusCode,
          responseTime: Date.now() - req.requestStartTime,
          requestData: { query: req.query, body: req.body },
        });
      } catch (error) {
        console.error('Failed to log API usage:', error);
      }
    }
  };
  
  const originalEnd = res.end;
  
  res.send = function(body: any) {
    logResponse(res.statusCode);
    return originalSend.call(this, body);
  };
  
  res.json = function(body: any) {
    logResponse(res.statusCode);
    return originalJson.call(this, body);
  };
  
  res.end = function(chunk?: any, encoding?: any) {
    logResponse(res.statusCode);
    return originalEnd.call(this, chunk, encoding);
  };
  
  next();
}

// API-key based rate limiting middleware for authenticated endpoints
const apiKeyLimits = new Map();
function apiKeyRateLimit(req: AuthenticatedRequest, res: any, next: any) {
  const key = req.apiKey.id;
  const now = Date.now();
  const windowMs = 24 * 60 * 60 * 1000; // 24 hours (1 day)
  
  if (!apiKeyLimits.has(key)) {
    apiKeyLimits.set(key, { count: 1, resetTime: now + windowMs });
    return next();
  }

  const limit = apiKeyLimits.get(key);
  if (now > limit.resetTime) {
    apiKeyLimits.set(key, { count: 1, resetTime: now + windowMs });
    return next();
  }

  // Rate limiting based on user plan - Daily limits
  const maxRequests = req.user.plan === 'free' ? 1000 : 
                      req.user.plan === 'basic' ? 50000 : 
                      req.user.plan === 'pro' ? 500000 : 
                      Number.MAX_SAFE_INTEGER; // Enterprise = unlimited
  
  if (limit.count >= maxRequests) {
    const hoursUntilReset = Math.ceil((limit.resetTime - now) / (1000 * 60 * 60));
    return res.status(429).json({ 
      error: 'Daily API key rate limit exceeded', 
      code: 'API_KEY_RATE_LIMIT_EXCEEDED',
      retryAfter: `${hoursUntilReset} hours`,
      currentPlan: req.user.plan,
      maxRequests,
      dailyLimit: maxRequests
    });
  }

  limit.count++;
  next();
}

// Webhook signature verification middleware
async function verifyWebhookSignature(req: any, res: any, next: any) {
  const signature = req.headers['x-webhook-signature'] as string;
  const subscriptionId = req.headers['x-webhook-subscription-id'] as string;
  const payload = JSON.stringify(req.body);
  
  if (!signature) {
    return res.status(401).json({ error: 'Webhook signature required', code: 'MISSING_SIGNATURE' });
  }
  
  if (!subscriptionId) {
    return res.status(401).json({ error: 'Webhook subscription ID required', code: 'MISSING_SUBSCRIPTION_ID' });
  }
  
  // Verify signature using our WebhookService with decryption
  const isValid = await WebhookService.verifySignature(payload, signature, subscriptionId);
  
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid webhook signature', code: 'INVALID_SIGNATURE' });
  }
  
  req.subscriptionId = subscriptionId;
  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Core holiday endpoints with enhanced validation and features
  app.get('/api/holidays', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      // Validate query parameters with Zod
      const queryResult = holidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({ 
          error: 'Invalid query parameters', 
          code: 'INVALID_PARAMETERS',
          details: queryResult.error.errors
        });
      }
      
      const { country, region, year, type, format, language, importance, limit, offset, includeMovable, search } = queryResult.data;
      
      // Validate country code using centralized function
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }

      const holidays = await holidayService.getHolidays({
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

      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        return res.send(holidayService.formatAsCSV(holidays));
      }

      if (format === 'ics') {
        res.setHeader('Content-Type', 'text/calendar');
        return res.send(holidayService.formatAsICS(holidays));
      }

      res.json({
        status: 'success',
        data: holidays,
        meta: {
          country,
          region,
          year,
          count: holidays.length,
          limit,
          offset,
          filters: { type, importance, includeMovable, search }
        },
      });
    } catch (error) {
      console.error('Holiday service error:', error);
      res.status(500).json({ error: 'Failed to fetch holidays', code: 'HOLIDAY_SERVICE_ERROR' });
    }
  });

  app.get('/api/workingDays', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      // Validate query parameters with Zod
      const queryResult = workingDaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({ 
          error: 'Invalid query parameters', 
          code: 'INVALID_PARAMETERS',
          details: queryResult.error.errors
        });
      }
      
      const { startDate, endDate, country, region, weekend, includePartial, customCalendarId } = queryResult.data;
      
      // Validate country code using centralized function
      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }

      const workingDays = await holidayService.calculateWorkingDays({
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        country: country,
        region: region,
        weekend: weekend,
        includePartial: includePartial === 'true',
        customCalendarId: customCalendarId,
        userId: req.user.id,
      });

      res.json({
        status: 'success',
        data: {
          workingDays,
          startDate,
          endDate,
          country,
          region,
        },
      });
    } catch (error) {
      console.error('Working days calculation error:', error);
      res.status(500).json({ error: 'Failed to calculate working days', code: 'WORKING_DAYS_ERROR' });
    }
  });

  app.post('/api/customCalendar/addHoliday', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const { calendarName, date, name, type, description } = req.body;
      
      if (!calendarName || !date || !name || !type) {
        return res.status(400).json({ 
          error: 'Calendar name, date, name, and type are required',
          code: 'MISSING_REQUIRED_FIELDS'
        });
      }

      // Find or create calendar
      const calendars = await storage.getUserCalendars(req.user.id);
      let calendar = calendars.find(c => c.name === calendarName);
      
      const isNewCalendar = !calendar;
      
      if (!calendar) {
        calendar = await storage.createCustomCalendar({
          userId: req.user.id,
          name: calendarName,
          description: `Custom calendar: ${calendarName}`,
          holidays: [],
        });
      }

      const holiday = { date, name, type, description };
      const updatedCalendar = await storage.addHolidayToCalendar(calendar.id, holiday);

      // Trigger scheduleChange webhook
      await webhookService.notifyScheduleChange(
        req.user.id,
        updatedCalendar.id,
        updatedCalendar.name,
        isNewCalendar ? 'created' : 'updated',
        {
          holidays: updatedCalendar.holidays,
          addedHoliday: holiday,
        }
      );

      res.status(201).json({
        status: 'success',
        data: {
          calendarId: updatedCalendar.id,
          holiday,
        },
      });
    } catch (error) {
      console.error('Add holiday to calendar error:', error);
      res.status(500).json({ error: 'Failed to add holiday to calendar', code: 'CALENDAR_UPDATE_ERROR' });
    }
  });

  app.get('/api/holidayConflicts', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: any, res: any) => {
    try {
      const { countries, year } = req.query;
      
      if (!countries || !year) {
        return res.status(400).json({ 
          error: 'Countries and year are required',
          code: 'MISSING_REQUIRED_PARAMETERS'
        });
      }

      const countryList = Array.isArray(countries) ? countries : [countries];
      const conflicts = await holidayService.getHolidayConflicts(countryList as string[], parseInt(year as string));

      res.json({
        status: 'success',
        data: conflicts,
        meta: {
          countries: countryList,
          year,
          conflictCount: conflicts.length,
        },
      });
    } catch (error) {
      console.error('Holiday conflicts error:', error);
      res.status(500).json({ error: 'Failed to get holiday conflicts', code: 'CONFLICT_SERVICE_ERROR' });
    }
  });

  app.post('/api/holidays/batch', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = batchHolidaysSchema.parse(req.body);
      const { countries, year } = validatedData;

      for (const country of countries) {
        const countryValidation = validateCountryCode(country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }

      const holidays = await storage.getBatchHolidays(countries, year);

      const groupedByCountry = holidays.reduce((acc: any, holiday: any) => {
        if (!acc[holiday.country]) {
          acc[holiday.country] = [];
        }
        acc[holiday.country].push(holiday);
        return acc;
      }, {});

      res.json({
        status: 'success',
        data: groupedByCountry,
        meta: {
          countries,
          year,
          totalCount: holidays.length,
        },
      });
    } catch (error) {
      console.error('Batch holidays error:', error);
      res.status(500).json({ error: 'Failed to fetch batch holidays', code: 'BATCH_HOLIDAYS_ERROR' });
    }
  });

  app.post('/api/holidays/batch/create', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const { holidays } = req.body;
      
      if (!Array.isArray(holidays)) {
        return res.status(400).json({ 
          error: 'Holidays must be an array', 
          code: 'INVALID_INPUT' 
        });
      }

      const validatedHolidays = holidays.map(h => insertHolidaySchema.parse(h));

      for (const holiday of validatedHolidays) {
        const countryValidation = validateCountryCode(holiday.country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }

      const createdHolidays = await storage.createBatchHolidays(validatedHolidays);

      res.status(201).json({
        status: 'success',
        data: createdHolidays,
        meta: {
          count: createdHolidays.length,
        },
      });
    } catch (error) {
      console.error('Batch create holidays error:', error);
      res.status(400).json({ error: 'Failed to create batch holidays', code: 'BATCH_CREATE_HOLIDAYS_ERROR' });
    }
  });

  app.post('/api/customCalendar/addPeriodicRule', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = periodicRuleSchema.parse(req.body);
      const { calendarId, ...rule } = validatedData;

      const calendars = await storage.getUserCalendars(req.user.id);
      const calendar = calendars.find(c => c.id === calendarId);

      if (!calendar) {
        return res.status(404).json({ 
          error: 'Calendar not found',
          code: 'CALENDAR_NOT_FOUND'
        });
      }

      const updatedCalendar = await storage.addPeriodicRuleToCalendar(calendarId, rule);

      res.status(201).json({
        status: 'success',
        data: {
          calendarId: updatedCalendar.id,
          rule,
          periodicRules: updatedCalendar.periodicRules,
        },
      });
    } catch (error) {
      console.error('Add periodic rule error:', error);
      res.status(500).json({ error: 'Failed to add periodic rule', code: 'PERIODIC_RULE_ERROR' });
    }
  });

  app.get('/api/stockExchange/holidays', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const queryResult = stockExchangeHolidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({ 
          error: 'Invalid query parameters', 
          code: 'INVALID_PARAMETERS',
          details: queryResult.error.errors
        });
      }

      const { exchange, year } = queryResult.data;
      const holidays = await storage.getStockExchangeHolidays(exchange, year);

      res.json({
        status: 'success',
        data: holidays,
        meta: {
          exchange,
          year,
          count: holidays.length,
        },
      });
    } catch (error) {
      console.error('Stock exchange holidays error:', error);
      res.status(500).json({ error: 'Failed to fetch stock exchange holidays', code: 'STOCK_EXCHANGE_ERROR' });
    }
  });

  app.post('/api/stockExchange/holidays/batch', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = batchStockExchangeHolidaysSchema.parse(req.body);
      const { exchanges, year } = validatedData;

      const holidays = await storage.getBatchStockExchangeHolidays(exchanges, year);

      const groupedByExchange = exchanges.reduce((acc, exchange) => {
        acc[exchange] = holidays.filter(h => h.exchange === exchange);
        return acc;
      }, {} as Record<string, typeof holidays>);

      res.json({
        status: 'success',
        data: groupedByExchange,
        meta: {
          exchanges,
          year,
          totalCount: holidays.length,
        },
      });
    } catch (error) {
      console.error('Batch stock exchange holidays error:', error);
      res.status(500).json({ error: 'Failed to fetch batch stock exchange holidays', code: 'BATCH_STOCK_EXCHANGE_ERROR' });
    }
  });

  app.post('/api/stockExchange/holidays/create', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = insertStockExchangeHolidaySchema.parse(req.body);
      const holiday = await storage.createStockExchangeHoliday(validatedData);

      res.status(201).json({
        status: 'success',
        data: holiday,
      });
    } catch (error) {
      console.error('Create stock exchange holiday error:', error);
      res.status(400).json({ error: 'Failed to create stock exchange holiday', code: 'CREATE_STOCK_EXCHANGE_ERROR' });
    }
  });

  app.post('/api/stockExchange/holidays/batch/create', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const { holidays } = req.body;
      
      if (!Array.isArray(holidays)) {
        return res.status(400).json({ 
          error: 'Holidays must be an array', 
          code: 'INVALID_INPUT' 
        });
      }

      const validatedHolidays = holidays.map(h => insertStockExchangeHolidaySchema.parse(h));
      const createdHolidays = await storage.createBatchStockExchangeHolidays(validatedHolidays);

      res.status(201).json({
        status: 'success',
        data: createdHolidays,
        meta: {
          count: createdHolidays.length,
        },
      });
    } catch (error) {
      console.error('Batch create stock exchange holidays error:', error);
      res.status(400).json({ error: 'Failed to create batch stock exchange holidays', code: 'BATCH_CREATE_STOCK_EXCHANGE_ERROR' });
    }
  });

  app.get('/api/schoolHolidays', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const queryResult = schoolHolidaysQuerySchema.safeParse(req.query);
      if (!queryResult.success) {
        return res.status(400).json({ 
          error: 'Invalid query parameters', 
          code: 'INVALID_PARAMETERS',
          details: queryResult.error.errors
        });
      }

      const { country, year, region } = queryResult.data;

      const countryValidation = validateCountryCode(country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }

      const holidays = await storage.getSchoolHolidays(country, year, region);

      res.json({
        status: 'success',
        data: holidays,
        meta: {
          country,
          year,
          region,
          count: holidays.length,
        },
      });
    } catch (error) {
      console.error('School holidays error:', error);
      res.status(500).json({ error: 'Failed to fetch school holidays', code: 'SCHOOL_HOLIDAYS_ERROR' });
    }
  });

  app.post('/api/schoolHolidays/batch', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = batchSchoolHolidaysSchema.parse(req.body);
      const { countries, year } = validatedData;

      for (const country of countries) {
        const countryValidation = validateCountryCode(country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }

      const holidays = await storage.getBatchSchoolHolidays(countries, year);

      const groupedByCountry = countries.reduce((acc, country) => {
        acc[country] = holidays.filter(h => h.country === country);
        return acc;
      }, {} as Record<string, typeof holidays>);

      res.json({
        status: 'success',
        data: groupedByCountry,
        meta: {
          countries,
          year,
          totalCount: holidays.length,
        },
      });
    } catch (error) {
      console.error('Batch school holidays error:', error);
      res.status(500).json({ error: 'Failed to fetch batch school holidays', code: 'BATCH_SCHOOL_HOLIDAYS_ERROR' });
    }
  });

  app.post('/api/schoolHolidays/create', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = createSchoolHolidaySchema.parse(req.body);

      const countryValidation = validateCountryCode(validatedData.country);
      if (!countryValidation.isValid) {
        return res.status(400).json(countryValidation.error);
      }

      const holiday = await storage.createSchoolHoliday(validatedData);

      res.status(201).json({
        status: 'success',
        data: holiday,
      });
    } catch (error) {
      console.error('Create school holiday error:', error);
      res.status(400).json({ error: 'Failed to create school holiday', code: 'CREATE_SCHOOL_HOLIDAY_ERROR' });
    }
  });

  app.post('/api/schoolHolidays/batch/create', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const { holidays } = req.body;
      
      if (!Array.isArray(holidays)) {
        return res.status(400).json({ 
          error: 'Holidays must be an array', 
          code: 'INVALID_INPUT' 
        });
      }

      const validatedHolidays = holidays.map(h => createSchoolHolidaySchema.parse(h));

      for (const holiday of validatedHolidays) {
        const countryValidation = validateCountryCode(holiday.country);
        if (!countryValidation.isValid) {
          return res.status(400).json(countryValidation.error);
        }
      }

      const createdHolidays = await storage.createBatchSchoolHolidays(validatedHolidays);

      res.status(201).json({
        status: 'success',
        data: createdHolidays,
        meta: {
          count: createdHolidays.length,
        },
      });
    } catch (error) {
      console.error('Batch create school holidays error:', error);
      res.status(400).json({ error: 'Failed to create batch school holidays', code: 'BATCH_CREATE_SCHOOL_HOLIDAYS_ERROR' });
    }
  });

  app.post('/api/workingTime/add', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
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
        userId: req.user.id,
      });

      res.json({
        status: 'success',
        data: result,
      });
    } catch (error) {
      console.error('Working time calculation error:', error);
      res.status(500).json({ error: 'Failed to calculate working time', code: 'WORKING_TIME_ERROR' });
    }
  });

  app.post('/api/subscribeWebhook', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = insertWebhookSubscriptionSchema.omit({ userId: true }).parse(req.body);
      
      const secret = randomBytes(32).toString('hex');
      const webhook = await storage.createWebhookSubscription({
        ...validatedData,
        userId: req.user.id,
        secret,
      });

      res.status(201).json({
        status: 'success',
        data: {
          subscriptionId: webhook.id,
          secret,
        },
      });
    } catch (error) {
      console.error('Webhook subscription error:', error);
      res.status(400).json({ error: 'Invalid webhook data', code: 'INVALID_WEBHOOK_DATA' });
    }
  });

  // Sandbox endpoint
  app.get('/api/sandbox/holidays', async (req, res) => {
    try {
      // Return mock data for sandbox testing
      const mockHolidays = [
        {
          date: '2024-01-01',
          name: "New Year's Day",
          type: 'national',
          importance: 'high',
          country: 'US',
        },
        {
          date: '2024-07-04',
          name: 'Independence Day',
          type: 'national',
          importance: 'high',
          country: 'US',
        },
      ];

      res.json({
        status: 'success',
        data: mockHolidays,
        meta: {
          sandbox: true,
          message: 'This is sandbox data for testing purposes',
        },
      });
    } catch (error) {
      res.status(500).json({ error: 'Sandbox error' });
    }
  });

  // Analytics endpoint
  app.get('/api/getAnalytics', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const { fromDate, toDate, groupBy } = req.query;
      
      const analytics = await storage.getUserAnalytics(
        req.user.id,
        fromDate ? new Date(fromDate as string) : undefined,
        toDate ? new Date(toDate as string) : undefined
      );

      res.json({
        status: 'success',
        data: analytics,
      });
    } catch (error) {
      console.error('Analytics error:', error);
      res.status(500).json({ error: 'Failed to get analytics', code: 'ANALYTICS_ERROR' });
    }
  });

  // User management endpoints (for dashboard)
  app.post('/api/auth/register', async (req, res) => {
    try {
      // Validate input with Zod schema
      const registrationSchema = z.object({
        email: z.string().email('Invalid email format'),
        name: z.string().min(1, 'Name is required'),
        plan: z.enum(['free', 'basic', 'pro']).default('free'),
      });
      
      const validated = registrationSchema.parse(req.body);
      
      // Generate username from email and random password for API-key based auth
      const emailPrefix = validated.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '');
      const username = emailPrefix + '_' + randomBytes(4).toString('hex');
      const password = randomBytes(32).toString('hex'); // Not used for API-key auth
      
      const user = await storage.createUser({
        email: validated.email,
        username,
        password,
        plan: validated.plan,
      });
      
      // Generate and create initial API key
      const key = randomBytes(32).toString('hex');
      await storage.createApiKey({
        userId: user.id,
        name: "Default API Key",
        environment: "production",
        key,
      });
      
      res.status(201).json({ status: 'success', data: { userId: user.id, apiKey: key } });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: 'Invalid input', 
          details: error.errors 
        });
      }
      console.error('Registration error:', error);
      res.status(400).json({ error: 'Failed to create user' });
    }
  });

  app.post('/api/apiKeys', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const validatedData = insertApiKeySchema.parse(req.body);
      const key = randomBytes(32).toString('hex');
      
      const apiKey = await storage.createApiKey({
        ...validatedData,
        userId: req.user.id,
        key,
      });

      res.status(201).json({
        status: 'success',
        data: { ...apiKey, key },
      });
    } catch (error) {
      console.error('API key creation error:', error);
      res.status(400).json({ error: 'Failed to create API key', code: 'API_KEY_CREATION_ERROR' });
    }
  });

  app.get('/api/user/stats', validateApiKey, apiKeyRateLimit, logApiResponse, async (req: AuthenticatedRequest, res: any) => {
    try {
      const analytics = await storage.getUserAnalytics(req.user.id);
      const apiKeys = await storage.getUserApiKeys(req.user.id);
      const calendars = await storage.getUserCalendars(req.user.id);
      const webhooks = await storage.getUserWebhooks(req.user.id);

      res.json({
        status: 'success',
        data: {
          user: req.user,
          analytics,
          apiKeysCount: apiKeys.length,
          calendarsCount: calendars.length,
          webhooksCount: webhooks.length,
        },
      });
    } catch (error) {
      console.error('User stats error:', error);
      res.status(500).json({ error: 'Failed to get user stats', code: 'USER_STATS_ERROR' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
