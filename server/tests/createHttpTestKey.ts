import { storage } from "../storage";
import { randomBytes } from "crypto";

// Create a fresh API key for HTTP testing
async function createHttpTestKey() {
  const testUserId = '0c5e4070-d8ec-4c73-a8ba-e132aed36a91'; // From previous test
  const rawApiKey = 'ak_http_test_' + randomBytes(32).toString('hex');
  
  try {
    const apiKey = await storage.createApiKey({
      name: 'HTTP Test API Key',
      environment: 'production',
      userId: testUserId,
      key: rawApiKey
    });
    
    console.log('✅ HTTP Test API Key Created:');
    console.log(`Key ID: ${apiKey.id}`);
    console.log(`API Key: ${rawApiKey}`);
    console.log(`Key Prefix: ${apiKey.keyPrefix}`);
    console.log(`User ID: ${testUserId}`);
    
    return { rawApiKey, apiKey, testUserId };
  } catch (error) {
    console.error('❌ Failed to create HTTP test key:', error);
    throw error;
  }
}

createHttpTestKey().catch(console.error);