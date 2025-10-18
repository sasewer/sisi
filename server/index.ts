import express, { type Request, Response, NextFunction } from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { registerRoutes } from "./routes";
import { validateEnvironment, getPort, isDevelopment } from "./config";

// Validate environment before importing storage (which imports db)
validateEnvironment();

import { storage } from "./storage";
import { COUNTRIES } from "./utils/holidayDataFetcher";

function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

/**
 * Health check for holiday data completeness
 * Validates that the database contains adequate holiday data for production use
 */
async function validateHolidayDataCompleteness(): Promise<void> {
  try {
    log('📊 Validating holiday data completeness...');
    
    // Test countries and years that should have data (currently populated dataset)
    const expectedCountries = ['US', 'GB', 'CA', 'AU', 'DE', 'FR'];
    const supportedYears = [2024, 2025]; // Years with populated data
    
    // Try to find data in any of the supported years
    let foundDataForYear = null;
    let countriesWithData = 0;
    let totalHolidays = 0;
    
    for (const year of supportedYears) {
      let yearCountries = 0;
      let yearHolidays = 0;
      
      for (const countryCode of expectedCountries) {
        const holidays = await storage.getHolidays(countryCode, year);
        if (holidays.length > 0) {
          yearCountries++;
          yearHolidays += holidays.length;
        }
      }
      
      if (yearCountries > countriesWithData) {
        countriesWithData = yearCountries;
        totalHolidays = yearHolidays;
        foundDataForYear = year;
      }
    }
    
    // Validate data completeness
    const completenessRatio = countriesWithData / expectedCountries.length;
    const avgHolidaysPerCountry = totalHolidays / Math.max(countriesWithData, 1);
    
    if (completenessRatio < 0.5) {
      throw new Error(`Holiday data incomplete: Only ${countriesWithData}/${expectedCountries.length} expected countries have data`);
    }
    
    if (avgHolidaysPerCountry < 2) {
      throw new Error(`Holiday data insufficient: Average ${avgHolidaysPerCountry} holidays per country (expected >= 2)`);
    }
    
    log(`✓ Holiday data validation passed: ${countriesWithData}/${expectedCountries.length} countries, avg ${avgHolidaysPerCountry.toFixed(1)} holidays per country`);
    log(`✓ Current coverage: ${expectedCountries.join(', ')} for years ${supportedYears.join(', ')}`);
    
    // Warn if current year is not in supported years
    const currentYear = new Date().getFullYear();
    if (!supportedYears.includes(currentYear)) {
      log(`⚠️  Warning: Current year ${currentYear} not in supported year range. Data available for years: ${supportedYears.join(', ')}`);
      log(`⚠️  Action required: Update holiday data or extend supported years to include ${currentYear}`);
    }
    
    // Test sample queries with a supported year
    const testYear = foundDataForYear || supportedYears[0];
    const testCountry = 'US';
    const testHolidays = await storage.getHolidays(testCountry, testYear);
    if (testHolidays.length === 0) {
      log(`⚠️  Warning: No holidays found for test country ${testCountry} in ${testYear}`);
    } else {
      log(`✓ Sample query test passed: Found ${testHolidays.length} holidays for ${testCountry} in ${testYear}`);
    }
    
  } catch (error) {
    console.error('CRITICAL: Holiday data validation failed:', error);
    if (isDevelopment()) {
      log('⚠️  Development mode: Continuing despite holiday data issues');
    } else {
      log('❌ Production mode: Failing due to incomplete holiday data');
      process.exit(1);
    }
  }
}

const app = express();

// Configure trust proxy for deployment environments (Replit, Heroku, etc.)
app.set('trust proxy', 1);

// Security middleware - API only
app.use(helmet({
  contentSecurityPolicy: false, // Not needed for API-only
  crossOriginEmbedderPolicy: false,
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));

// CORS configuration for API access
// For production, ALLOWED_ORIGINS should be set to a comma-separated list of allowed origins
// For development/testing, we allow all origins but disable credentials to avoid CORS issues
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',').map(o => o.trim());
app.use(cors({
  origin: allowedOrigins || true, // true allows all origins dynamically
  credentials: !!allowedOrigins, // Only enable credentials when specific origins are set
  optionsSuccessStatus: 200,
  exposedHeaders: ['X-API-Key'], // Expose API key header for clients
}));

// Global rate limiting for unauthenticated requests only (infrastructure protection)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: isDevelopment() ? 1000 : 200, // Infrastructure protection limits
  message: {
    error: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMIT_EXCEEDED',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Skip health checks and authenticated API endpoints that use API-key rate limiting
    // This prevents double-limiting while protecting unauthenticated endpoints
    const isHealthCheck = req.path === '/api/health';
    const isSandbox = req.path.includes('/sandbox');
    const isAuthEndpoint = req.path.includes('/auth');
    const isAuthenticatedApiEndpoint = req.path.startsWith('/api/') && 
                                       !isSandbox && 
                                       !isAuthEndpoint && 
                                       !isHealthCheck;
    
    return isHealthCheck || isAuthenticatedApiEndpoint;
  },
});

app.use(globalLimiter);

// Enhanced request body parsing with size limits (strict content-type for CSRF protection)
app.use(express.json({ 
  limit: '10mb',
  type: 'application/json' // Restrict to application/json only to prevent CSRF via text/plain
}));
app.use(express.urlencoded({ 
  extended: false,
  limit: '10mb'
}));

// Security headers and request sanitization
app.use((req: Request, res: Response, next: NextFunction) => {
  // Add additional security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Remove sensitive headers
  res.removeHeader('X-Powered-By');
  res.removeHeader('Server');
  
  next();
});

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      
      // In production, don't log response body to prevent sensitive data leakage
      if (capturedJsonResponse && isDevelopment()) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      } else if (capturedJsonResponse && res.statusCode >= 400) {
        // In production, only log error responses (redacted)
        logLine += ` :: {"error":"[REDACTED]","code":"${capturedJsonResponse.code || 'UNKNOWN'}"}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Validate holiday data completeness
  await validateHolidayDataCompleteness();
  
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // API health check endpoint
  app.get('/', (_req: Request, res: Response) => {
    res.json({ 
      status: 'ok', 
      message: 'Public Holidays & Working Days API',
      version: '1.0.0',
      documentation: '/api/docs'
    });
  });

  // Serve on the configured port
  const port = getPort();
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`API server running on port ${port}`);
  });
})();
