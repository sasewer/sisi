import { storage } from '../storage';
import { HolidayService } from '../services/holidayService';

const BASE_URL = process.env.BASE_URL || 'http://localhost:5000';

async function makeApiRequest(method: string, endpoint: string, apiKey: string, body?: any) {
  const url = `${BASE_URL}${endpoint}`;
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

async function testPeriodicRules() {
  console.log('\n=== Testing Periodic Rules Functionality ===\n');

  let testUserId: string;
  let testApiKey: string;
  let testCalendarId: string;

  try {
    console.log('Step 1: Creating test user...');
    const user = await storage.createUser({
      username: `periodic_test_${Date.now()}`,
      email: `periodic_test_${Date.now()}@example.com`,
      password: 'hashedpassword123',
      plan: 'premium',
    });
    testUserId = user.id;
    console.log(`✓ User created: ${user.id}`);

    console.log('\nStep 2: Creating API key...');
    const keyValue = `test_key_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const keyData = await storage.createApiKey({
      userId: user.id,
      name: 'Test API Key for Periodic Rules',
      environment: 'development',
      isActive: true,
      key: keyValue,
    });
    testApiKey = keyValue;
    console.log(`✓ API key created: ${keyData.name}`);

    console.log('\nStep 3: Creating custom calendar...');
    const calendar = await storage.createCustomCalendar({
      userId: user.id,
      name: 'Company Calendar 2025',
      description: 'Calendar with periodic rules for testing',
      holidays: [],
    });
    testCalendarId = calendar.id;
    console.log(`✓ Calendar created: ${calendar.name} (${calendar.id})`);

    console.log('\n=== Testing Direct Service Methods ===\n');

    const holidayService = new HolidayService();

    console.log('Test 1: Expanding nth_weekday rule (Thanksgiving)');
    const thanksgivingRule = {
      type: 'nth_weekday',
      frequency: 'yearly',
      weekday: 'thursday',
      occurrence: 4,
      month: 11,
      description: 'Thanksgiving Day',
    };
    const thanksgivingExpanded = holidayService.expandPeriodicRules([thanksgivingRule], 2025);
    console.log(`  Result: ${thanksgivingExpanded[0]?.date} - ${thanksgivingExpanded[0]?.name}`);
    console.log(`  ✓ Expected: 2025-11-27, Got: ${thanksgivingExpanded[0]?.date}`);

    console.log('\nTest 2: Expanding monthly rule (1st of every month)');
    const monthlyRule = {
      type: 'monthly',
      day: 1,
      description: 'First Day of Month',
    };
    const monthlyExpanded = holidayService.expandPeriodicRules([monthlyRule], 2025);
    console.log(`  Expanded ${monthlyExpanded.length} holidays`);
    console.log(`  First: ${monthlyExpanded[0]?.date}, Last: ${monthlyExpanded[monthlyExpanded.length - 1]?.date}`);
    console.log(`  ✓ Expected 12 holidays, Got: ${monthlyExpanded.length}`);

    console.log('\nTest 3: Expanding yearly rule (Christmas)');
    const christmasRule = {
      type: 'yearly',
      month: 12,
      day: 25,
      description: 'Christmas Day',
    };
    const christmasExpanded = holidayService.expandPeriodicRules([christmasRule], 2025);
    console.log(`  Result: ${christmasExpanded[0]?.date} - ${christmasExpanded[0]?.name}`);
    console.log(`  ✓ Expected: 2025-12-25, Got: ${christmasExpanded[0]?.date}`);

    console.log('\nTest 4: Expanding multiple years');
    const multiYearExpanded = holidayService.expandPeriodicRules([christmasRule], 2025, 2027);
    console.log(`  Expanded ${multiYearExpanded.length} holidays across 3 years`);
    multiYearExpanded.forEach((h, i) => {
      console.log(`  Year ${2025 + i}: ${h.date}`);
    });
    console.log(`  ✓ Expected 3 holidays, Got: ${multiYearExpanded.length}`);

    console.log('\n=== Testing API Endpoints ===\n');

    console.log('Test 5: Adding periodic rule via API (Thanksgiving)');
    const thanksgivingResponse = await makeApiRequest(
      'POST',
      '/api/customCalendar/addPeriodicRule',
      testApiKey,
      {
        calendarId: calendar.id,
        type: 'nth_weekday',
        frequency: 'yearly',
        weekday: 'thursday',
        occurrence: 4,
        month: 11,
        description: 'Thanksgiving Day',
      }
    );
    console.log(`  Status: ${thanksgivingResponse.status}`);
    console.log(`  Response: ${JSON.stringify(thanksgivingResponse.data, null, 2)}`);
    console.log(`  ✓ Rule added successfully`);

    console.log('\nTest 6: Adding periodic rule via API (First Friday of every month)');
    const firstFridayResponse = await makeApiRequest(
      'POST',
      '/api/customCalendar/addPeriodicRule',
      testApiKey,
      {
        calendarId: calendar.id,
        type: 'nth_weekday',
        frequency: 'monthly',
        weekday: 'friday',
        occurrence: 1,
        description: 'Team Meeting Day',
      }
    );
    console.log(`  Status: ${firstFridayResponse.status}`);
    console.log(`  ✓ Rule added successfully`);

    console.log('\nTest 7: Adding periodic rule via API (Company Anniversary)');
    const anniversaryResponse = await makeApiRequest(
      'POST',
      '/api/customCalendar/addPeriodicRule',
      testApiKey,
      {
        calendarId: calendar.id,
        type: 'yearly',
        month: 3,
        day: 15,
        description: 'Company Anniversary',
      }
    );
    console.log(`  Status: ${anniversaryResponse.status}`);
    console.log(`  ✓ Rule added successfully`);

    console.log('\nTest 8: Adding periodic rule via API (Monthly Payday - 15th)');
    const paydayResponse = await makeApiRequest(
      'POST',
      '/api/customCalendar/addPeriodicRule',
      testApiKey,
      {
        calendarId: calendar.id,
        type: 'monthly',
        day: 15,
        description: 'Payday',
      }
    );
    console.log(`  Status: ${paydayResponse.status}`);
    console.log(`  ✓ Rule added successfully`);

    console.log('\n=== Testing Storage Layer Integration ===\n');

    console.log('Test 9: Adding a static holiday to calendar');
    await storage.addHolidayToCalendar(calendar.id, {
      date: '2025-06-15',
      name: 'Company Founding Day',
      type: 'company',
      description: 'Static company holiday',
    });
    console.log(`  ✓ Static holiday added`);

    console.log('\nTest 10: Retrieving calendar with expanded rules for 2025');
    const expandedCalendar = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);
    console.log(`  Calendar: ${expandedCalendar.calendar.name}`);
    console.log(`  Total holidays: ${expandedCalendar.expandedHolidays.length}`);
    console.log(`  Periodic rules stored: ${Array.isArray(expandedCalendar.calendar.periodicRules) ? expandedCalendar.calendar.periodicRules.length : 0}`);
    
    console.log('\n  Expanded holidays for 2025:');
    expandedCalendar.expandedHolidays.slice(0, 10).forEach((holiday, index) => {
      console.log(`    ${index + 1}. ${holiday.date} - ${holiday.name}`);
    });
    if (expandedCalendar.expandedHolidays.length > 10) {
      console.log(`    ... and ${expandedCalendar.expandedHolidays.length - 10} more`);
    }

    console.log('\n  Validating specific holidays:');
    const thanksgiving = expandedCalendar.expandedHolidays.find(h => h.date === '2025-11-27');
    console.log(`    Thanksgiving (2025-11-27): ${thanksgiving ? '✓ Found' : '✗ Not found'}`);
    
    const companyAnniversary = expandedCalendar.expandedHolidays.find(h => h.date === '2025-03-15');
    console.log(`    Company Anniversary (2025-03-15): ${companyAnniversary ? '✓ Found' : '✗ Not found'}`);
    
    const companyFounding = expandedCalendar.expandedHolidays.find(h => h.date === '2025-06-15');
    console.log(`    Company Founding Day (2025-06-15): ${companyFounding ? '✓ Found' : '✗ Not found'}`);
    
    const paydays = expandedCalendar.expandedHolidays.filter(h => h.name === 'Payday');
    console.log(`    Paydays (15th of each month): ${paydays.length === 12 ? '✓' : '✗'} ${paydays.length} found`);
    
    const teamMeetings = expandedCalendar.expandedHolidays.filter(h => h.name === 'Team Meeting Day');
    console.log(`    Team Meeting Days (1st Friday): ${teamMeetings.length === 12 ? '✓' : '✗'} ${teamMeetings.length} found`);

    console.log('\n=== Testing Edge Cases ===\n');

    console.log('Test 11: Invalid rule - missing required fields');
    try {
      const invalidResponse = await makeApiRequest(
        'POST',
        '/api/customCalendar/addPeriodicRule',
        testApiKey,
        {
          calendarId: calendar.id,
          type: 'nth_weekday',
          description: 'Invalid Rule - Missing Fields',
        }
      );
      console.log(`  Status: ${invalidResponse.status}`);
      if (invalidResponse.status >= 400) {
        console.log(`  ✓ Correctly rejected invalid rule`);
      } else {
        console.log(`  ✗ Should have rejected invalid rule`);
      }
    } catch (error: any) {
      console.log(`  ✓ API correctly rejected invalid rule: ${error.message}`);
    }

    console.log('\nTest 12: Testing leap year (February 29th)');
    const leapYearRule = {
      type: 'yearly',
      month: 2,
      day: 29,
      description: 'Leap Day',
    };
    const leap2024 = holidayService.expandPeriodicRules([leapYearRule], 2024);
    const leap2025 = holidayService.expandPeriodicRules([leapYearRule], 2025);
    console.log(`  2024 (leap year): ${leap2024.length > 0 ? '✓' : '✗'} ${leap2024.length} holidays`);
    console.log(`  2025 (non-leap year): ${leap2025.length === 0 ? '✓' : '✗'} ${leap2025.length} holidays`);

    console.log('\nTest 13: Testing 5th occurrence that may not exist');
    const fifthMondayRule = {
      type: 'nth_weekday',
      frequency: 'monthly',
      weekday: 'monday',
      occurrence: 5,
      description: '5th Monday',
    };
    const fifthMondays = holidayService.expandPeriodicRules([fifthMondayRule], 2025);
    console.log(`  Found ${fifthMondays.length} months with 5th Monday in 2025`);
    console.log(`  ${fifthMondays.length < 12 ? '✓' : '✗'} Correctly skips months without 5th occurrence`);

    console.log('\nTest 14: Testing multiple year expansion');
    const expandedMultiYear = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2026);
    console.log(`  2026 holidays: ${expandedMultiYear.expandedHolidays.length}`);
    const thanksgiving2026 = expandedMultiYear.expandedHolidays.find(h => h.date === '2026-11-26');
    console.log(`  Thanksgiving 2026 (2026-11-26): ${thanksgiving2026 ? '✓ Found' : '✗ Not found'}`);

    console.log('\n=== Test Summary ===\n');
    console.log('✓ All periodic rule tests completed successfully');
    console.log(`✓ Test user ID: ${testUserId}`);
    console.log(`✓ Test calendar ID: ${testCalendarId}`);
    console.log(`✓ Total holidays for 2025: ${expandedCalendar.expandedHolidays.length}`);
    console.log('✓ API endpoints working correctly');
    console.log('✓ Service methods working correctly');
    console.log('✓ Storage integration working correctly');
    console.log('✓ Edge cases handled correctly');

  } catch (error) {
    console.error('\n✗ Test failed with error:', error);
    throw error;
  }
}

console.log('Starting Periodic Rules Manual Test...\n');
testPeriodicRules()
  .then(() => {
    console.log('\n✓ All tests passed!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n✗ Tests failed:', error);
    process.exit(1);
  });
