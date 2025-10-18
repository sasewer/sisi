#!/usr/bin/env tsx
// Quick population script for immediate testing
import { db } from '../db';
import { holidays } from '@shared/schema';
import { MovableHolidayCalculator } from '../utils/movableHolidayCalculator';

async function quickPopulate() {
  console.log('🚀 Quick population starting...');
  
  const calculator = new MovableHolidayCalculator();
  const years = [2024, 2025];
  const countries = ['US', 'GB', 'CA', 'AU', 'DE', 'FR'];
  
  // Generate movable holidays
  const movableHolidays = calculator.generateMovableHolidaysMultiYear(years, countries);
  
  // Add some common fixed holidays
  const fixedHolidays = [];
  for (const country of countries) {
    for (const year of years) {
      fixedHolidays.push(
        {
          date: `${year}-01-01`,
          name: "New Year's Day",
          country,
          type: 'national',
          importance: 'high',
          isMovable: false,
          year
        },
        {
          date: `${year}-12-25`,
          name: 'Christmas Day',
          country,
          type: 'religious',
          importance: 'high',
          isMovable: false,
          year
        }
      );
    }
  }
  
  // Convert movable holidays to DB format
  const dbMovableHolidays = movableHolidays.map(h => ({
    date: h.date,
    name: h.name,
    country: h.country,
    region: h.region || null,
    type: h.type,
    importance: h.importance,
    description: null,
    translations: null,
    isMovable: true,
    year: parseInt(h.date.split('-')[0])
  }));
  
  const allHolidays = [...dbMovableHolidays, ...fixedHolidays];
  
  try {
    // Clear existing data
    await db.delete(holidays);
    console.log('✅ Cleared existing holidays');
    
    // Insert in batches
    const batchSize = 50;
    let inserted = 0;
    
    for (let i = 0; i < allHolidays.length; i += batchSize) {
      const batch = allHolidays.slice(i, i + batchSize);
      await db.insert(holidays).values(batch);
      inserted += batch.length;
      console.log(`📥 Inserted ${inserted}/${allHolidays.length} holidays`);
    }
    
    console.log(`🎉 Successfully populated ${inserted} holidays!`);
    
    // Show some stats
    const stats = await db.select().from(holidays);
    const countries_with_data = new Set(stats.map(h => h.country));
    const types = new Set(stats.map(h => h.type));
    
    console.log(`📊 Stats:`);
    console.log(`├─ Countries: ${countries_with_data.size}`);
    console.log(`├─ Holiday types: ${Array.from(types).join(', ')}`);
    console.log(`├─ Movable holidays: ${stats.filter(h => h.isMovable).length}`);
    console.log(`└─ Fixed holidays: ${stats.filter(h => !h.isMovable).length}`);
    
  } catch (error) {
    console.error('❌ Population failed:', error);
    process.exit(1);
  }
}

quickPopulate();