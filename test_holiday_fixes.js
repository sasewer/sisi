#!/usr/bin/env node

// Simple test script to verify the holiday API fixes
const API_BASE = 'http://localhost:5000';

async function testAPI(endpoint, description) {
  try {
    console.log(`\n🧪 Testing: ${description}`);
    console.log(`📞 GET ${endpoint}`);
    
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'X-API-Key': 'ak_http_test_0372ea035944c9339eec7de3005e6122a24c6b7e08b4685e71a5fb52fd6ebc87'
      }
    });
    
    const data = await response.json();
    console.log(`📊 Status: ${response.status}`);
    
    if (response.ok && data.data) {
      console.log(`✅ Success - Found ${data.data.length} holidays`);
      
      // Show sample holiday data
      if (data.data.length > 0) {
        const holiday = data.data[0];
        console.log(`   Sample: ${holiday.name} (${holiday.date}) - Movable: ${holiday.isMovable}, Region: ${holiday.region || 'null'}`);
      }
      
      return data;
    } else {
      console.log(`❌ Error: ${JSON.stringify(data, null, 2)}`);
      return null;
    }
  } catch (error) {
    console.log(`💥 Request failed: ${error.message}`);
    return null;
  }
}

async function runTests() {
  console.log('🚀 Starting Holiday API Bug Fix Tests');
  console.log('=====================================');

  // Test 1: Basic functionality
  await testAPI('/api/holidays?country=US&year=2024', 'Basic holiday retrieval for US 2024');

  // Test 2: includeMovable=false (should only return fixed holidays)
  await testAPI('/api/holidays?country=US&year=2024&includeMovable=false', 'includeMovable=false - Should exclude movable holidays');

  // Test 3: includeMovable=true (should only return movable holidays)
  await testAPI('/api/holidays?country=US&year=2024&includeMovable=true', 'includeMovable=true - Should only include movable holidays');

  // Test 4: Test language parameter removal (should not cause error)
  await testAPI('/api/holidays?country=US&year=2024&language=es', 'Language parameter test - Should be ignored/cause validation error');

  // Test 5: Test region data for UK
  await testAPI('/api/holidays?country=GB&year=2024', 'UK holidays - Should show regional data');

  // Test 6: Test region filtering for UK England
  await testAPI('/api/holidays?country=GB&year=2024&region=ENG', 'UK England regional holidays');

  // Test 7: Test Canada with regions
  await testAPI('/api/holidays?country=CA&year=2024', 'Canada holidays - Should show regional data');

  // Test 8: Test Australia with regions
  await testAPI('/api/holidays?country=AU&year=2024', 'Australia holidays - Should show regional data');

  console.log('\n🎉 Tests completed!');
  console.log('\n📋 Summary of expected fixes:');
  console.log('✅ Issue 1: includeMovable filtering should work correctly');
  console.log('✅ Issue 2: Language parameter should be removed from validation');
  console.log('✅ Issue 3: Region data should be populated for supported countries');
}

runTests().catch(console.error);