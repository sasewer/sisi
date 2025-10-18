import { storage } from '../storage';

const API_BASE = 'http://localhost:5000';

interface TestResult {
  endpoint: string;
  method: string;
  status: 'PASS' | 'FAIL';
  statusCode?: number;
  error?: string;
  data?: any;
}

const results: TestResult[] = [];

async function testEndpoint(
  endpoint: string,
  method: string,
  apiKey?: string,
  body?: any
): Promise<TestResult> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (apiKey) {
      headers['X-API-Key'] = apiKey;
    }

    const options: RequestInit = {
      method,
      headers,
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await response.json();

    return {
      endpoint,
      method,
      status: response.ok ? 'PASS' : 'FAIL',
      statusCode: response.status,
      data,
    };
  } catch (error: any) {
    return {
      endpoint,
      method,
      status: 'FAIL',
      error: error.message,
    };
  }
}

async function runTests() {
  console.log('🚀 Starting Comprehensive API Endpoint Tests\n');
  console.log('=' .repeat(80));

  // Create test user and API key
  console.log('\n📝 Setting up test user and API key...');
  const testUser = await storage.createUser({
    username: `test-user-${Date.now()}`,
    email: `test-endpoints-${Date.now()}@example.com`,
    password: 'test123',
    plan: 'professional',
  });

  const rawApiKey = `ak_test_${Date.now()}_${Math.random().toString(36).substring(7)}`;
  const testApiKey = await storage.createApiKey({
    name: 'Endpoint Test Key',
    environment: 'production',
    key: rawApiKey,
    userId: testUser.id,
  });

  console.log(`✓ Test user created: ${testUser.id}`);
  console.log(`✓ API key created: ${rawApiKey.substring(0, 20)}...\n`);

  // Test 1: Health Check (no auth required)
  console.log('Testing: GET /api/health');
  results.push(await testEndpoint('/api/health', 'GET'));

  const apiKey = rawApiKey;

  // Test 2: Get Holidays
  console.log('Testing: GET /api/holidays?country=US&year=2024');
  results.push(await testEndpoint('/api/holidays?country=US&year=2024', 'GET', apiKey));

  // Test 3: Get Holidays with language
  console.log('Testing: GET /api/holidays?country=US&year=2024&language=es');
  results.push(await testEndpoint('/api/holidays?country=US&year=2024&language=es', 'GET', apiKey));

  // Test 4: Working Days Calculation
  console.log('Testing: GET /api/workingDays');
  results.push(await testEndpoint(
    '/api/workingDays?startDate=2024-01-01&endDate=2024-01-31&country=US',
    'GET',
    apiKey
  ));

  // Test 5: Holiday Conflicts
  console.log('Testing: GET /api/holidayConflicts');
  results.push(await testEndpoint(
    '/api/holidayConflicts?countries=US&countries=GB&year=2024',
    'GET',
    apiKey
  ));

  // Test 6: Batch Holidays
  console.log('Testing: POST /api/holidays/batch');
  results.push(await testEndpoint(
    '/api/holidays/batch',
    'POST',
    apiKey,
    { countries: ['US', 'GB'], year: 2024 }
  ));

  // Test 7: Stock Exchange Holidays
  console.log('Testing: GET /api/stockExchange/holidays');
  results.push(await testEndpoint(
    '/api/stockExchange/holidays?exchange=NYSE&year=2024',
    'GET',
    apiKey
  ));

  // Test 8: Batch Stock Exchange Holidays
  console.log('Testing: POST /api/stockExchange/holidays/batch');
  results.push(await testEndpoint(
    '/api/stockExchange/holidays/batch',
    'POST',
    apiKey,
    { exchanges: ['NYSE', 'NASDAQ'], year: 2024 }
  ));

  // Test 9: School Holidays
  console.log('Testing: GET /api/schoolHolidays');
  results.push(await testEndpoint(
    '/api/schoolHolidays?country=US&year=2024',
    'GET',
    apiKey
  ));

  // Test 10: Batch School Holidays
  console.log('Testing: POST /api/schoolHolidays/batch');
  results.push(await testEndpoint(
    '/api/schoolHolidays/batch',
    'POST',
    apiKey,
    { countries: ['US', 'GB'], year: 2024 }
  ));

  // Test 11: Working Time Add
  console.log('Testing: POST /api/workingTime/add');
  results.push(await testEndpoint(
    '/api/workingTime/add',
    'POST',
    apiKey,
    {
      startDateTime: '2024-10-17T09:00:00Z',
      hoursToAdd: 8,
      country: 'US',
      businessHours: { start: '09:00', end: '17:00' }
    }
  ));

  // Test 12: Add Holiday to Custom Calendar
  console.log('Testing: POST /api/customCalendar/addHoliday');
  results.push(await testEndpoint(
    '/api/customCalendar/addHoliday',
    'POST',
    apiKey,
    {
      calendarName: 'Test Calendar',
      date: '2024-12-25',
      name: 'Test Holiday',
      type: 'company',
      description: 'A test holiday'
    }
  ));

  // Test 13: User Stats
  console.log('Testing: GET /api/user/stats');
  results.push(await testEndpoint('/api/user/stats', 'GET', apiKey));

  // Test 14: Sandbox Holidays (no auth)
  console.log('Testing: GET /api/sandbox/holidays');
  results.push(await testEndpoint('/api/sandbox/holidays?country=US&year=2024', 'GET'));

  // Test 15: Register User
  console.log('Testing: POST /api/auth/register');
  results.push(await testEndpoint(
    '/api/auth/register',
    'POST',
    undefined,
    {
      username: `newuser${Date.now()}`,
      email: `new-user-${Date.now()}@example.com`,
      password: 'securePassword123',
      plan: 'free'
    }
  ));

  // Print Results
  console.log('\n' + '='.repeat(80));
  console.log('\n📊 TEST RESULTS SUMMARY\n');
  console.log('='.repeat(80));

  const passed = results.filter(r => r.status === 'PASS').length;
  const failed = results.filter(r => r.status === 'FAIL').length;

  results.forEach((result, index) => {
    const icon = result.status === 'PASS' ? '✓' : '✗';
    const color = result.status === 'PASS' ? '\x1b[32m' : '\x1b[31m';
    const reset = '\x1b[0m';
    
    console.log(`${color}${icon}${reset} ${result.method.padEnd(6)} ${result.endpoint.padEnd(50)} [${result.statusCode || 'ERR'}]`);
    
    if (result.status === 'FAIL') {
      console.log(`   Error: ${result.error || JSON.stringify(result.data)}`);
    } else if (result.data?.data) {
      const dataPreview = Array.isArray(result.data.data) 
        ? `${result.data.data.length} items`
        : typeof result.data.data === 'object'
        ? Object.keys(result.data.data).join(', ')
        : result.data.data;
      console.log(`   Data: ${dataPreview}`);
    }
  });

  console.log('\n' + '='.repeat(80));
  console.log(`\n✓ Passed: ${passed}/${results.length}`);
  console.log(`✗ Failed: ${failed}/${results.length}`);
  console.log(`\nSuccess Rate: ${((passed / results.length) * 100).toFixed(1)}%`);
  console.log('\n' + '='.repeat(80));

  // Database Verification
  console.log('\n📦 DATABASE VERIFICATION\n');
  console.log('='.repeat(80));

  const holidays = await storage.getHolidays('US', 2024);
  console.log(`✓ Holidays in DB (US, 2024): ${holidays.length}`);

  const stockExchangeHolidays = await storage.getStockExchangeHolidays('NYSE', 2024);
  console.log(`✓ Stock Exchange Holidays (NYSE, 2024): ${stockExchangeHolidays.length}`);

  const schoolHolidays = await storage.getSchoolHolidays('US', 2024);
  console.log(`✓ School Holidays (US, 2024): ${schoolHolidays.length}`);

  const calendars = await storage.getUserCalendars(testUser.id);
  console.log(`✓ Custom Calendars (Test User): ${calendars.length}`);

  const apiKeys = await storage.getUserApiKeys(testUser.id);
  console.log(`✓ API Keys (Test User): ${apiKeys.length}`);

  console.log('\n' + '='.repeat(80));
  console.log('\n✅ All tests completed!\n');

  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(error => {
  console.error('❌ Test suite failed:', error);
  process.exit(1);
});
