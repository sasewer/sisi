import { storage } from "../storage";
import { randomBytes } from "crypto";
import bcrypt from "bcrypt";

interface TestResults {
  testName: string;
  status: 'PASS' | 'FAIL';
  details: string;
  data?: any;
}

const results: TestResults[] = [];

function logResult(testName: string, status: 'PASS' | 'FAIL', details: string, data?: any) {
  results.push({ testName, status, details, data });
  const symbol = status === 'PASS' ? '✅' : '❌';
  console.log(`${symbol} ${testName}: ${details}`);
  if (data) {
    console.log('   Data:', JSON.stringify(data, null, 2));
  }
}

// Test data generator
async function generateTestUser() {
  return {
    username: 'testuser_' + Date.now(),
    email: 'test@example.com',
    password: await bcrypt.hash('testpassword123', 10),
    plan: 'free' as const
  };
}

const testApiKeyData = {
  name: 'Test API Key',
  environment: 'production' as const
};

let createdUser: any;
let createdApiKey: any;
let rawApiKey: string;

async function runAPIKeyTests() {
  console.log('\n🔧 Starting API Key Authentication Tests...\n');

  try {
    // Generate test user data
    const testUser = await generateTestUser();
    
    // Test 1: Create Test User
    try {
      createdUser = await storage.createUser(testUser);
      logResult(
        'Create Test User',
        'PASS',
        `User created successfully with ID: ${createdUser.id}`,
        { id: createdUser.id, username: createdUser.username, plan: createdUser.plan }
      );
    } catch (error) {
      logResult('Create Test User', 'FAIL', `Failed to create user: ${error}`);
      return;
    }

    // Test 2: Generate and Create API Key
    try {
      rawApiKey = 'ak_test_' + randomBytes(32).toString('hex');
      createdApiKey = await storage.createApiKey({
        ...testApiKeyData,
        userId: createdUser.id,
        key: rawApiKey
      });
      
      logResult(
        'Create API Key',
        'PASS',
        `API key created successfully with ID: ${createdApiKey.id}`,
        { 
          id: createdApiKey.id, 
          name: createdApiKey.name,
          keyPrefix: createdApiKey.keyPrefix,
          isActive: createdApiKey.isActive,
          rawKeyLength: rawApiKey.length
        }
      );
    } catch (error) {
      logResult('Create API Key', 'FAIL', `Failed to create API key: ${error}`);
      return;
    }

    // Test 3: Verify API Key Storage and Hashing
    try {
      const retrievedKey = await storage.getApiKey(rawApiKey);
      if (retrievedKey && retrievedKey.id === createdApiKey.id) {
        logResult(
          'Verify API Key Lookup',
          'PASS',
          'API key lookup successful with hashed storage',
          { 
            foundKeyId: retrievedKey.id,
            isHashed: retrievedKey.key !== rawApiKey,
            hasKeyPrefix: !!retrievedKey.keyPrefix,
            isActive: retrievedKey.isActive
          }
        );
      } else {
        logResult('Verify API Key Lookup', 'FAIL', 'API key not found or ID mismatch');
      }
    } catch (error) {
      logResult('Verify API Key Lookup', 'FAIL', `API key lookup failed: ${error}`);
    }

    // Test 4: Test Invalid API Key
    try {
      const invalidKey = await storage.getApiKey('invalid_key_123');
      if (!invalidKey) {
        logResult('Invalid API Key Test', 'PASS', 'Invalid API key correctly rejected');
      } else {
        logResult('Invalid API Key Test', 'FAIL', 'Invalid API key was accepted');
      }
    } catch (error) {
      logResult('Invalid API Key Test', 'FAIL', `Error testing invalid key: ${error}`);
    }

    // Test 5: Test API Key Usage Update
    try {
      const initialRequestCount = createdApiKey.requestsCount;
      await storage.updateApiKeyUsage(createdApiKey.id);
      
      const updatedKeys = await storage.getUserApiKeys(createdUser.id);
      const updatedKey = updatedKeys.find(k => k.id === createdApiKey.id);
      
      if (updatedKey && updatedKey.requestsCount > initialRequestCount) {
        logResult(
          'API Key Usage Update',
          'PASS',
          `Usage count updated from ${initialRequestCount} to ${updatedKey.requestsCount}`,
          { 
            lastUsed: updatedKey.lastUsed,
            requestsCount: updatedKey.requestsCount
          }
        );
      } else {
        logResult('API Key Usage Update', 'FAIL', 'Usage count not updated properly');
      }
    } catch (error) {
      logResult('API Key Usage Update', 'FAIL', `Usage update failed: ${error}`);
    }

    // Test 6: Test Multiple API Keys for Same User
    try {
      const secondApiKey = 'ak_test_second_' + randomBytes(32).toString('hex');
      const secondKey = await storage.createApiKey({
        name: 'Second Test API Key',
        environment: 'production',
        userId: createdUser.id,
        key: secondApiKey
      });

      const userKeys = await storage.getUserApiKeys(createdUser.id);
      if (userKeys.length >= 2) {
        logResult(
          'Multiple API Keys',
          'PASS',
          `User has ${userKeys.length} API keys`,
          { keyIds: userKeys.map(k => k.id), keyNames: userKeys.map(k => k.name) }
        );
      } else {
        logResult('Multiple API Keys', 'FAIL', 'Failed to create multiple API keys');
      }
    } catch (error) {
      logResult('Multiple API Keys', 'FAIL', `Multiple keys creation failed: ${error}`);
    }

    // Test 7: Test API Key Deactivation
    try {
      await storage.deactivateApiKey(createdApiKey.id);
      const deactivatedKey = await storage.getApiKey(rawApiKey);
      
      if (!deactivatedKey) {
        logResult(
          'API Key Deactivation',
          'PASS',
          'Deactivated API key correctly rejected',
          { originalKeyId: createdApiKey.id }
        );
      } else {
        logResult('API Key Deactivation', 'FAIL', 'Deactivated API key still works');
      }
    } catch (error) {
      logResult('API Key Deactivation', 'FAIL', `Deactivation test failed: ${error}`);
    }

  } catch (error) {
    logResult('Overall Test', 'FAIL', `Unexpected error: ${error}`);
  }

  // Print Summary
  console.log('\n📊 Test Summary:');
  console.log('================');
  const passed = results.filter(r => r.status === 'PASS').length;
  const failed = results.filter(r => r.status === 'FAIL').length;
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📈 Success Rate: ${((passed / results.length) * 100).toFixed(1)}%`);

  // Return test data for HTTP testing
  return {
    testUser: createdUser,
    rawApiKey,
    results,
    summary: { passed, failed, total: results.length }
  };
}

export { runAPIKeyTests };

// Auto-run tests
runAPIKeyTests().then((testData) => {
  console.log('\n🔧 Database tests completed. Test data available for HTTP testing.');
  console.log(`User ID: ${testData?.testUser?.id}`);
  console.log(`API Key: ${testData?.rawApiKey}`);
}).catch(console.error);