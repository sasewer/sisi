/**
 * Configuration module for environment variables and validation
 * This module provides lazy access to configuration values to avoid 
 * initialization order bugs with environment variable capture.
 */

interface Config {
  WEBHOOK_SECRET_ENCRYPTION_KEY: string;
  NODE_ENV: string;
  DATABASE_URL: string;
  PORT: string;
}

// Track if environment has been validated
let environmentValidated = false;
let configCache: Partial<Config> = {};

/**
 * Validates all required environment variables and sets up fallbacks for development
 * Must be called before accessing any configuration values
 */
export function validateEnvironment(): void {
  if (environmentValidated) {
    return; // Already validated
  }

  const NODE_ENV = process.env.NODE_ENV || 'development';
  const isProduction = NODE_ENV === 'production';

  // Validate WEBHOOK_SECRET_ENCRYPTION_KEY
  let webhookSecretKey = process.env.WEBHOOK_SECRET_KEY;
  
  if (!webhookSecretKey) {
    if (isProduction) {
      console.error('CRITICAL: WEBHOOK_SECRET_KEY environment variable is required in production');
      console.error('Generate a secure key with: openssl rand -hex 32');
      process.exit(1);
    } else {
      // Set fallback for development only
      webhookSecretKey = 'dev_fallback_webhook_secret_key_12345678901234567890123456789012';
      console.warn('⚠️  Using fallback WEBHOOK_SECRET_KEY for development. Set WEBHOOK_SECRET_KEY environment variable for production.');
    }
  }

  // Validate WEBHOOK_SECRET_KEY format
  if (webhookSecretKey.length < 32) {
    console.error('CRITICAL: WEBHOOK_SECRET_KEY must be at least 32 characters long');
    console.error('Current length:', webhookSecretKey.length);
    console.error('Generate a secure key with: openssl rand -hex 32');
    process.exit(1);
  }

  // Validate DATABASE_URL
  if (!process.env.DATABASE_URL) {
    console.error('CRITICAL: DATABASE_URL environment variable is required');
    process.exit(1);
  }

  // Cache validated config
  configCache = {
    WEBHOOK_SECRET_ENCRYPTION_KEY: webhookSecretKey,
    NODE_ENV,
    DATABASE_URL: process.env.DATABASE_URL,
    PORT: process.env.PORT || '5000'
  };

  environmentValidated = true;
  console.log('✓ Environment validation passed');
}

/**
 * Gets the webhook secret encryption key
 * Throws if environment hasn't been validated
 */
export function getWebhookSecretEncryptionKey(): string {
  if (!environmentValidated) {
    throw new Error('Environment not validated. Call validateEnvironment() first.');
  }
  return configCache.WEBHOOK_SECRET_ENCRYPTION_KEY!;
}

/**
 * Gets the current NODE_ENV
 */
export function getNodeEnv(): string {
  return configCache.NODE_ENV || process.env.NODE_ENV || 'development';
}

/**
 * Gets the database URL
 */
export function getDatabaseUrl(): string {
  if (!environmentValidated) {
    throw new Error('Environment not validated. Call validateEnvironment() first.');
  }
  return configCache.DATABASE_URL!;
}

/**
 * Gets the port
 */
export function getPort(): number {
  return parseInt(configCache.PORT || process.env.PORT || '5000', 10);
}

/**
 * Checks if running in production environment
 */
export function isProduction(): boolean {
  return getNodeEnv() === 'production';
}

/**
 * Checks if running in development environment
 */
export function isDevelopment(): boolean {
  return getNodeEnv() === 'development';
}