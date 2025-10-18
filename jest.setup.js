// Jest setup file
// Set up test environment variables
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test';
process.env.WEBHOOK_SECRET_KEY = 'test_webhook_secret_key_32_characters_long_minimum_required';