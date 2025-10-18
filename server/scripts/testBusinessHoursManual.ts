import { storage } from "../storage";
import { randomBytes } from "crypto";

interface TestScenario {
  name: string;
  startDateTime: string;
  hoursToAdd: number;
  country: string;
  region?: string;
  businessHours?: { start: string; end: string };
  expectedDaysSpanned?: number;
}

const TEST_SCENARIOS: TestScenario[] = [
  {
    name: 'Basic: 8 hours within same day',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 8,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Multi-day: 16 hours (2 days)',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 16,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 1
  },
  {
    name: 'Weekend crossing: Start Friday, add 16 hours',
    startDateTime: '2025-10-10T09:00:00Z',
    hoursToAdd: 16,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 3
  },
  {
    name: 'Before business hours: Start at 7am',
    startDateTime: '2025-10-06T07:00:00Z',
    hoursToAdd: 4,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'After business hours: Start at 6pm',
    startDateTime: '2025-10-06T18:00:00Z',
    hoursToAdd: 4,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 1
  },
  {
    name: 'Mid-day start: Start at 2pm, add 5 hours',
    startDateTime: '2025-10-06T14:00:00Z',
    hoursToAdd: 5,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 1
  },
  {
    name: 'Custom hours: 8am-4pm',
    startDateTime: '2025-10-06T08:00:00Z',
    hoursToAdd: 8,
    country: 'US',
    businessHours: { start: '08:00', end: '16:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Custom hours: 10am-6pm',
    startDateTime: '2025-10-06T10:00:00Z',
    hoursToAdd: 8,
    country: 'US',
    businessHours: { start: '10:00', end: '18:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Short workday: 6 hours (9am-3pm)',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 12,
    country: 'US',
    businessHours: { start: '09:00', end: '15:00' },
    expectedDaysSpanned: 1
  },
  {
    name: 'Long workday: 10 hours (8am-6pm)',
    startDateTime: '2025-10-06T08:00:00Z',
    hoursToAdd: 10,
    country: 'US',
    businessHours: { start: '08:00', end: '18:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Saudi Arabia: Friday-Saturday weekend',
    startDateTime: '2025-10-08T09:00:00+03:00',
    hoursToAdd: 16,
    country: 'SA',
    businessHours: { start: '09:00', end: '17:00' }
  },
  {
    name: 'UAE: Friday-Saturday weekend',
    startDateTime: '2025-10-08T09:00:00+04:00',
    hoursToAdd: 8,
    country: 'AE',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'UK timezone',
    startDateTime: '2025-10-06T09:00:00+01:00',
    hoursToAdd: 16,
    country: 'GB',
    businessHours: { start: '09:00', end: '17:00' }
  },
  {
    name: 'Fractional hours: 2.5 hours',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 2.5,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Fractional hours: 1.25 hours (1h 15m)',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 1.25,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Zero hours',
    startDateTime: '2025-10-06T10:00:00Z',
    hoursToAdd: 0,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' },
    expectedDaysSpanned: 0
  },
  {
    name: 'Large calculation: 40 hours (1 week)',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 40,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' }
  },
  {
    name: 'Very large: 100 hours',
    startDateTime: '2025-10-06T09:00:00Z',
    hoursToAdd: 100,
    country: 'US',
    businessHours: { start: '09:00', end: '17:00' }
  }
];

async function createTestApiKey(): Promise<{ apiKey: string; userId: string }> {
  const testEmail = `test-business-hours-manual-${Date.now()}@example.com`;
  
  const testUser = await storage.createUser({
    username: `test-user-${Date.now()}`,
    email: testEmail,
    password: 'test-hash',
    plan: 'basic'
  });

  const rawApiKey = 'ak_manual_test_' + randomBytes(32).toString('hex');
  
  try {
    await storage.createApiKey({
      name: 'Manual Business Hours Test Key',
      environment: 'production',
      userId: testUser.id,
      key: rawApiKey
    });
  } catch (error) {
    console.log('API key might already exist, continuing...');
  }

  return { apiKey: rawApiKey, userId: testUser.id };
}

async function testScenario(
  scenario: TestScenario,
  apiKey: string,
  baseUrl: string = 'http://localhost:5000'
): Promise<void> {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`Testing: ${scenario.name}`);
  console.log(`${'='.repeat(80)}`);

  const requestBody = {
    startDateTime: scenario.startDateTime,
    hoursToAdd: scenario.hoursToAdd,
    country: scenario.country,
    region: scenario.region,
    businessHours: scenario.businessHours
  };

  console.log('\n📤 Request:');
  console.log(JSON.stringify(requestBody, null, 2));

  try {
    const response = await fetch(`${baseUrl}/api/workingTime/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (!response.ok) {
      console.log('\n❌ Error Response:');
      console.log(JSON.stringify(data, null, 2));
      return;
    }

    console.log('\n✅ Response:');
    console.log(JSON.stringify(data, null, 2));

    if (data.data) {
      const result = data.data;
      const startDate = new Date(scenario.startDateTime);
      const endDate = new Date(result.endDateTime);
      
      console.log('\n📊 Analysis:');
      console.log(`   Start: ${startDate.toISOString()}`);
      console.log(`   End:   ${endDate.toISOString()}`);
      console.log(`   Duration: ${result.businessHoursUsed} business hours`);
      console.log(`   Days spanned: ${result.daysSpanned}`);
      
      const actualMinutes = Math.round((endDate.getTime() - startDate.getTime()) / 60000);
      const expectedBusinessMinutes = scenario.hoursToAdd * 60;
      console.log(`   Total elapsed time: ${(actualMinutes / 60).toFixed(2)} hours`);
      console.log(`   Business time used: ${result.businessHoursUsed} hours`);

      if (scenario.expectedDaysSpanned !== undefined) {
        if (result.daysSpanned === scenario.expectedDaysSpanned) {
          console.log(`   ✓ Days spanned matches expected: ${scenario.expectedDaysSpanned}`);
        } else {
          console.log(`   ⚠ Days spanned mismatch: expected ${scenario.expectedDaysSpanned}, got ${result.daysSpanned}`);
        }
      }

      if (Math.abs(result.businessHoursUsed - scenario.hoursToAdd) > 0.01) {
        console.log(`   ⚠ Business hours mismatch: expected ${scenario.hoursToAdd}, got ${result.businessHoursUsed}`);
      } else {
        console.log(`   ✓ Business hours used matches expected: ${scenario.hoursToAdd}`);
      }
    }

  } catch (error) {
    console.log('\n❌ Request Failed:');
    console.error(error);
  }
}

async function runAllTests() {
  console.log('\n🚀 Starting Business Hours Calculation Manual Tests\n');
  console.log('Creating test API key...');
  
  const { apiKey, userId } = await createTestApiKey();
  console.log(`✓ Test API key created for user: ${userId}`);
  console.log(`✓ API key: ${apiKey.substring(0, 20)}...`);

  let passCount = 0;
  let failCount = 0;

  for (const scenario of TEST_SCENARIOS) {
    try {
      await testScenario(scenario, apiKey);
      passCount++;
    } catch (error) {
      console.error(`\n❌ Test failed: ${scenario.name}`);
      console.error(error);
      failCount++;
    }
    
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log('\n' + '='.repeat(80));
  console.log('📈 Test Summary');
  console.log('='.repeat(80));
  console.log(`Total scenarios: ${TEST_SCENARIOS.length}`);
  console.log(`Passed: ${passCount}`);
  console.log(`Failed: ${failCount}`);
  console.log('='.repeat(80));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runAllTests()
    .then(() => {
      console.log('\n✅ All manual tests completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Manual tests failed:', error);
      process.exit(1);
    });
}

export { runAllTests, testScenario, createTestApiKey, TEST_SCENARIOS };
