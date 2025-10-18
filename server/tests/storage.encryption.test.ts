/**
 * Storage Encryption Tests
 * Tests the critical webhook secret encryption/decryption functionality
 * and verifies the initialization order bug fix
 */

import { DatabaseStorage } from '../storage';
import { validateEnvironment, getWebhookSecretEncryptionKey } from '../config';
import crypto from 'crypto';

// Mock the database to avoid real DB operations during tests
jest.mock('../db', () => ({
  db: {
    select: jest.fn().mockReturnValue({
      from: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([])
      })
    }),
    insert: jest.fn().mockReturnValue({
      values: jest.fn().mockReturnValue({
        returning: jest.fn().mockResolvedValue([])
      })
    }),
    update: jest.fn().mockReturnValue({
      set: jest.fn().mockReturnValue({
        where: jest.fn().mockResolvedValue([])
      })
    })
  }
}));

describe('Storage Encryption Functionality', () => {
  let storage: DatabaseStorage;
  const originalEnv = process.env;

  beforeAll(() => {
    // Set up test environment
    process.env.WEBHOOK_SECRET_KEY = 'test_webhook_secret_key_32_characters_long_minimum_required';
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test';
    
    // Validate environment before creating storage
    validateEnvironment();
    storage = new DatabaseStorage();
  });

  afterAll(() => {
    // Restore original environment
    process.env = originalEnv;
  });

  describe('Environment Configuration', () => {
    test('should validate environment successfully', () => {
      expect(() => validateEnvironment()).not.toThrow();
    });

    test('should retrieve webhook secret encryption key', () => {
      const key = getWebhookSecretEncryptionKey();
      expect(key).toBeDefined();
      expect(key.length).toBeGreaterThanOrEqual(32);
      expect(key).toBe('test_webhook_secret_key_32_characters_long_minimum_required');
    });

    test('should fail if webhook secret key is too short', () => {
      const shortKey = 'short';
      process.env.WEBHOOK_SECRET_KEY = shortKey;
      
      expect(() => validateEnvironment()).toThrow();
      
      // Restore valid key
      process.env.WEBHOOK_SECRET_KEY = 'test_webhook_secret_key_32_characters_long_minimum_required';
    });
  });

  describe('Webhook Secret Encryption/Decryption', () => {
    const testSecret = 'my-super-secret-webhook-key-12345';
    
    test('should encrypt and decrypt webhook secrets correctly', () => {
      // Use reflection to access private methods for testing
      const encryptMethod = (storage as any).encryptWebhookSecret.bind(storage);
      const decryptMethod = (storage as any).decryptWebhookSecret.bind(storage);
      
      const encrypted = encryptMethod(testSecret);
      const decrypted = decryptMethod(encrypted);
      
      expect(encrypted).toBeDefined();
      expect(encrypted).not.toBe(testSecret); // Should be encrypted
      expect(encrypted.split(':')).toHaveLength(3); // iv:authTag:encrypted format
      expect(decrypted).toBe(testSecret); // Should decrypt to original
    });

    test('should generate different encrypted values for same input (due to random IV)', () => {
      const encryptMethod = (storage as any).encryptWebhookSecret.bind(storage);
      
      const encrypted1 = encryptMethod(testSecret);
      const encrypted2 = encryptMethod(testSecret);
      
      expect(encrypted1).not.toBe(encrypted2); // Different due to random IV
      
      // But both should decrypt to the same value
      const decryptMethod = (storage as any).decryptWebhookSecret.bind(storage);
      expect(decryptMethod(encrypted1)).toBe(testSecret);
      expect(decryptMethod(encrypted2)).toBe(testSecret);
    });

    test('should fail to decrypt with invalid format', () => {
      const decryptMethod = (storage as any).decryptWebhookSecret.bind(storage);
      
      expect(() => decryptMethod('invalid-format')).toThrow('Invalid encrypted webhook secret format');
      expect(() => decryptMethod('only:two:parts')).not.toThrow(); // This has 3 parts, should work if properly formatted
      expect(() => decryptMethod('too:many:parts:here')).toThrow(); // Too many parts
    });

    test('should handle different encryption key formats', () => {
      // Test with 64-character hex key
      const originalKey = process.env.WEBHOOK_SECRET_KEY;
      process.env.WEBHOOK_SECRET_KEY = 'a'.repeat(64); // 64 hex chars
      
      // Re-validate environment
      validateEnvironment();
      
      const encryptMethod = (storage as any).encryptWebhookSecret.bind(storage);
      const decryptMethod = (storage as any).decryptWebhookSecret.bind(storage);
      
      const encrypted = encryptMethod(testSecret);
      const decrypted = decryptMethod(encrypted);
      
      expect(decrypted).toBe(testSecret);
      
      // Restore original key
      process.env.WEBHOOK_SECRET_KEY = originalKey;
      validateEnvironment();
    });
  });

  describe('Webhook Secret Verification', () => {
    test('should verify webhook secrets using timing-safe comparison', async () => {
      const testSubscriptionId = 'test-webhook-id';
      const correctSecret = 'correct-secret';
      const wrongSecret = 'wrong-secret';
      
      // Mock the database call to return a webhook subscription
      const mockWebhook = {
        id: testSubscriptionId,
        secret: (storage as any).encryptWebhookSecret(correctSecret)
      };
      
      const mockSelect = jest.fn().mockReturnValue({
        from: jest.fn().mockReturnValue({
          where: jest.fn().mockResolvedValue([mockWebhook])
        })
      });
      
      (require('../db').db.select as jest.Mock).mockReturnValue(mockSelect());
      
      // Test correct secret
      const isValidCorrect = await storage.verifyWebhookSecret(testSubscriptionId, correctSecret);
      expect(isValidCorrect).toBe(true);
      
      // Test wrong secret
      const isValidWrong = await storage.verifyWebhookSecret(testSubscriptionId, wrongSecret);
      expect(isValidWrong).toBe(false);
    });

    test('should return false for non-existent webhook subscription', async () => {
      const mockSelect = jest.fn().mockReturnValue({
        from: jest.fn().mockReturnValue({
          where: jest.fn().mockResolvedValue([]) // No webhook found
        })
      });
      
      (require('../db').db.select as jest.Mock).mockReturnValue(mockSelect());
      
      const isValid = await storage.verifyWebhookSecret('non-existent-id', 'any-secret');
      expect(isValid).toBe(false);
    });

    test('should handle decryption errors gracefully', async () => {
      const testSubscriptionId = 'test-webhook-id';
      
      // Mock webhook with invalid encrypted secret
      const mockWebhook = {
        id: testSubscriptionId,
        secret: 'invalid:encrypted:data'
      };
      
      const mockSelect = jest.fn().mockReturnValue({
        from: jest.fn().mockReturnValue({
          where: jest.fn().mockResolvedValue([mockWebhook])
        })
      });
      
      (require('../db').db.select as jest.Mock).mockReturnValue(mockSelect());
      
      const isValid = await storage.verifyWebhookSecret(testSubscriptionId, 'any-secret');
      expect(isValid).toBe(false); // Should gracefully return false, not throw
    });
  });

  describe('HMAC Signature Generation', () => {
    test('should generate consistent HMAC-SHA256 signatures', () => {
      const payload = JSON.stringify({ test: 'data' });
      const secret = 'test-secret-key';
      
      const signature1 = crypto.createHmac('sha256', secret).update(payload).digest('hex');
      const signature2 = crypto.createHmac('sha256', secret).update(payload).digest('hex');
      
      expect(signature1).toBe(signature2);
      expect(signature1).toMatch(/^[a-f0-9]{64}$/); // 64 hex characters for SHA256
    });

    test('should generate different signatures for different secrets', () => {
      const payload = JSON.stringify({ test: 'data' });
      const secret1 = 'secret-one';
      const secret2 = 'secret-two';
      
      const signature1 = crypto.createHmac('sha256', secret1).update(payload).digest('hex');
      const signature2 = crypto.createHmac('sha256', secret2).update(payload).digest('hex');
      
      expect(signature1).not.toBe(signature2);
    });

    test('should use timing-safe comparison for signature verification', () => {
      const correctSignature = 'a'.repeat(64);
      const wrongSignature = 'b'.repeat(64);
      
      // Test timing-safe equal
      const isCorrect = crypto.timingSafeEqual(
        Buffer.from(correctSignature),
        Buffer.from(correctSignature)
      );
      expect(isCorrect).toBe(true);
      
      const isWrong = crypto.timingSafeEqual(
        Buffer.from(correctSignature),
        Buffer.from(wrongSignature)
      );
      expect(isWrong).toBe(false);
    });
  });

  describe('Initialization Order Fix', () => {
    test('should not capture environment variables at module load time', () => {
      // This test verifies that storage doesn't capture env vars at import time
      // by checking that the encryption key is fetched lazily from config
      
      const originalKey = process.env.WEBHOOK_SECRET_KEY;
      delete process.env.WEBHOOK_SECRET_KEY;
      
      // Create new storage instance
      const testStorage = new DatabaseStorage();
      
      // This should not fail even though WEBHOOK_SECRET_KEY is undefined
      // because the key is fetched lazily when encryption methods are called
      expect(testStorage).toBeDefined();
      
      // Restore the key and validate environment
      process.env.WEBHOOK_SECRET_KEY = originalKey;
      validateEnvironment();
      
      // Now encryption methods should work
      const encryptMethod = (testStorage as any).encryptWebhookSecret.bind(testStorage);
      expect(() => encryptMethod('test')).not.toThrow();
    });
  });
});