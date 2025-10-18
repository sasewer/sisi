#!/usr/bin/env node

// Debug script to investigate the includeMovable filtering issue
const API_BASE = 'http://localhost:5000';
const API_KEY = 'ak_http_test_0372ea035944c9339eec7de3005e6122a24c6b7e08b4685e71a5fb52fd6ebc87';

async function debugMovableFiltering() {
  console.log('🔍 Debugging includeMovable filtering issue');
  console.log('===========================================');

  try {
    // Get all holidays first
    console.log('\n1️⃣ Getting ALL US 2024 holidays:');
    const allResponse = await fetch(`${API_BASE}/api/holidays?country=US&year=2024`, {
      headers: { 'X-API-Key': API_KEY }
    });
    const allData = await allResponse.json();
    
    console.log(`Total holidays: ${allData.data.length}`);
    console.log('Holiday breakdown:');
    allData.data.forEach((h, i) => {
      console.log(`  ${i+1}. ${h.name} (${h.date}) - isMovable: ${h.isMovable}, Region: ${h.region || 'null'}`);
    });

    // Get holidays with includeMovable=false
    console.log('\n2️⃣ Getting holidays with includeMovable=FALSE (should only show FIXED holidays):');
    const falseResponse = await fetch(`${API_BASE}/api/holidays?country=US&year=2024&includeMovable=false`, {
      headers: { 'X-API-Key': API_KEY }
    });
    const falseData = await falseResponse.json();
    
    console.log(`Fixed holidays count: ${falseData.data.length}`);
    falseData.data.forEach((h, i) => {
      console.log(`  ${i+1}. ${h.name} (${h.date}) - isMovable: ${h.isMovable} ${h.isMovable ? '❌ WRONG!' : '✅ correct'}`);
    });

    // Get holidays with includeMovable=true
    console.log('\n3️⃣ Getting holidays with includeMovable=TRUE (should only show MOVABLE holidays):');
    const trueResponse = await fetch(`${API_BASE}/api/holidays?country=US&year=2024&includeMovable=true`, {
      headers: { 'X-API-Key': API_KEY }
    });
    const trueData = await trueResponse.json();
    
    console.log(`Movable holidays count: ${trueData.data.length}`);
    trueData.data.forEach((h, i) => {
      console.log(`  ${i+1}. ${h.name} (${h.date}) - isMovable: ${h.isMovable} ${!h.isMovable ? '❌ WRONG!' : '✅ correct'}`);
    });

    // Analysis
    console.log('\n📊 ANALYSIS:');
    const fixedCount = allData.data.filter(h => !h.isMovable).length;
    const movableCount = allData.data.filter(h => h.isMovable).length;
    
    console.log(`Expected fixed holidays: ${fixedCount}`);
    console.log(`Expected movable holidays: ${movableCount}`);
    console.log(`Actual includeMovable=false result: ${falseData.data.length}`);
    console.log(`Actual includeMovable=true result: ${trueData.data.length}`);
    
    if (falseData.data.length === fixedCount && trueData.data.length === movableCount) {
      console.log('✅ Filtering counts are correct!');
    } else {
      console.log('❌ Filtering counts are WRONG!');
    }

  } catch (error) {
    console.error('💥 Debug failed:', error.message);
  }
}

debugMovableFiltering().catch(console.error);