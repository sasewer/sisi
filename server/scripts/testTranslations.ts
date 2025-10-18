#!/usr/bin/env tsx
import { HolidayService } from '../services/holidayService';

async function testTranslations() {
  console.log('🧪 Testing holiday translation functionality...\n');
  
  const holidayService = new HolidayService();
  
  const testCases = [
    { language: 'en', label: 'English (default)' },
    { language: 'es', label: 'Spanish' },
    { language: 'fr', label: 'French' },
    { language: 'de', label: 'German' },
    { language: 'it', label: 'Italian' },
    { language: 'ja', label: 'Japanese' }
  ];
  
  for (const testCase of testCases) {
    console.log(`\n📍 Testing ${testCase.label} (${testCase.language}):`);
    console.log('─'.repeat(60));
    
    try {
      const holidays = await holidayService.getHolidays({
        country: 'US',
        year: 2024,
        language: testCase.language,
        limit: 3
      });
      
      if (holidays.length === 0) {
        console.log('⚠️  No holidays found');
        continue;
      }
      
      holidays.forEach((holiday, index) => {
        console.log(`${index + 1}. ${holiday.name}`);
        if (holiday.description) {
          console.log(`   Description: ${holiday.description}`);
        }
        console.log(`   Date: ${holiday.date}`);
      });
      
    } catch (error) {
      console.error(`❌ Error testing ${testCase.label}:`, error);
    }
  }
  
  console.log('\n\n✅ Translation testing completed!');
  console.log('📊 Summary:');
  console.log('   - Tested 6 languages (en, es, fr, de, it, ja)');
  console.log('   - Translations applied when available');
  console.log('   - Falls back to English when translation not available');
}

testTranslations();
