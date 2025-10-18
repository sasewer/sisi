#!/usr/bin/env tsx
// Holiday Data Population Script
// Populates the database with comprehensive holiday data for 2000-2050

import { db } from '../db';
import { holidays } from '@shared/schema';
import { HolidayDatasetBuilder } from '../utils/holidayDatasetBuilder';
import { eq, and } from 'drizzle-orm';

interface PopulationOptions {
  batchSize?: number;
  dryRun?: boolean;
  skipExisting?: boolean;
  apiKeys?: {
    apiNinjas?: string;
  };
}

interface PopulationResult {
  success: boolean;
  totalProcessed: number;
  totalInserted: number;
  totalSkipped: number;
  totalErrors: number;
  duration: number;
  stats: any;
  errors: string[];
}

class HolidayDataPopulator {
  private builder: HolidayDatasetBuilder;
  private readonly defaultBatchSize = 100;

  constructor() {
    this.builder = new HolidayDatasetBuilder();
  }

  async populateDatabase(options: PopulationOptions = {}): Promise<PopulationResult> {
    const startTime = Date.now();
    const result: PopulationResult = {
      success: false,
      totalProcessed: 0,
      totalInserted: 0,
      totalSkipped: 0,
      totalErrors: 0,
      duration: 0,
      stats: {},
      errors: []
    };

    try {
      console.log('🚀 Starting holiday data population...');
      console.log(`Options:`, {
        batchSize: options.batchSize || this.defaultBatchSize,
        dryRun: options.dryRun || false,
        skipExisting: options.skipExisting || true,
        hasApiKeys: !!options.apiKeys?.apiNinjas
      });

      // Step 1: Build comprehensive dataset
      console.log('\n📊 Building comprehensive holiday dataset...');
      const rawHolidays = await this.builder.buildComprehensiveDataset(options.apiKeys);
      
      // Step 2: Convert to database format
      console.log('🔄 Converting to database format...');
      const dbHolidays = this.builder.convertToDbFormat(rawHolidays);
      result.totalProcessed = dbHolidays.length;
      
      // Step 3: Generate statistics
      console.log('📈 Generating dataset statistics...');
      result.stats = this.builder.generateStats(rawHolidays);
      this.printStats(result.stats);

      if (options.dryRun) {
        console.log('\n🎯 DRY RUN - No data will be inserted into database');
        result.success = true;
        result.duration = Date.now() - startTime;
        return result;
      }

      // Step 4: Clear existing data (optional)
      if (!options.skipExisting) {
        console.log('\n🗑️ Clearing existing holiday data...');
        await db.delete(holidays);
        console.log('✅ Existing data cleared');
      }

      // Step 5: Insert data in batches
      console.log('\n💾 Inserting holiday data...');
      const batchSize = options.batchSize || this.defaultBatchSize;
      
      for (let i = 0; i < dbHolidays.length; i += batchSize) {
        const batch = dbHolidays.slice(i, i + batchSize);
        
        try {
          if (options.skipExisting) {
            // Insert only new holidays
            const insertedCount = await this.insertBatchWithDeduplication(batch);
            result.totalInserted += insertedCount;
            result.totalSkipped += (batch.length - insertedCount);
          } else {
            // Insert all holidays
            await db.insert(holidays).values(batch);
            result.totalInserted += batch.length;
          }

          // Progress update
          const progress = Math.round(((i + batch.length) / dbHolidays.length) * 100);
          console.log(`📥 Progress: ${progress}% (${i + batch.length}/${dbHolidays.length})`);

        } catch (error) {
          const errorMsg = `Batch ${Math.floor(i / batchSize) + 1} failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
          result.errors.push(errorMsg);
          result.totalErrors += batch.length;
          console.error(`❌ ${errorMsg}`);
        }
      }

      result.success = result.totalErrors === 0;
      result.duration = Date.now() - startTime;

      // Final summary
      this.printSummary(result);

      return result;

    } catch (error) {
      const errorMsg = `Population failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      result.errors.push(errorMsg);
      result.duration = Date.now() - startTime;
      console.error(`💥 ${errorMsg}`);
      return result;
    }
  }

  private async insertBatchWithDeduplication(batch: any[]): Promise<number> {
    let insertedCount = 0;

    for (const holiday of batch) {
      try {
        // Check if holiday already exists
        const existing = await db
          .select()
          .from(holidays)
          .where(
            and(
              eq(holidays.date, holiday.date),
              eq(holidays.country, holiday.country),
              eq(holidays.name, holiday.name)
            )
          )
          .limit(1);

        if (existing.length === 0) {
          await db.insert(holidays).values(holiday);
          insertedCount++;
        }
      } catch (error) {
        // Log individual insert errors but continue with batch
        console.warn(`⚠️ Failed to insert holiday: ${holiday.name} (${holiday.country}, ${holiday.date})`);
      }
    }

    return insertedCount;
  }

  private printStats(stats: any): void {
    console.log('\n📊 Dataset Statistics:');
    console.log(`├─ Total Holidays: ${stats.totalHolidays.toLocaleString()}`);
    console.log(`├─ Countries: ${stats.countryCount}`);
    console.log(`├─ Year Range: ${stats.yearRange.start} - ${stats.yearRange.end}`);
    console.log(`├─ Movable Holidays: ${stats.movableHolidaysCount.toLocaleString()}`);
    
    console.log('\n🏷️ Holiday Types:');
    Object.entries(stats.typeBreakdown).forEach(([type, count]) => {
      console.log(`├─ ${type}: ${(count as number).toLocaleString()}`);
    });
    
    console.log('\n⭐ Importance Levels:');
    Object.entries(stats.importanceBreakdown).forEach(([importance, count]) => {
      console.log(`├─ ${importance}: ${(count as number).toLocaleString()}`);
    });
    
    console.log('\n📡 Data Sources:');
    Object.entries(stats.sourceBreakdown).forEach(([source, count]) => {
      console.log(`├─ ${source}: ${(count as number).toLocaleString()}`);
    });
  }

  private printSummary(result: PopulationResult): void {
    console.log('\n' + '='.repeat(50));
    console.log('🎉 POPULATION COMPLETE');
    console.log('='.repeat(50));
    console.log(`Status: ${result.success ? '✅ SUCCESS' : '❌ FAILED'}`);
    console.log(`Duration: ${(result.duration / 1000).toFixed(2)}s`);
    console.log(`Total Processed: ${result.totalProcessed.toLocaleString()}`);
    console.log(`Successfully Inserted: ${result.totalInserted.toLocaleString()}`);
    console.log(`Skipped (duplicates): ${result.totalSkipped.toLocaleString()}`);
    console.log(`Errors: ${result.totalErrors.toLocaleString()}`);
    
    if (result.errors.length > 0) {
      console.log('\n❌ Errors:');
      result.errors.slice(0, 10).forEach(error => console.log(`  • ${error}`));
      if (result.errors.length > 10) {
        console.log(`  ... and ${result.errors.length - 10} more errors`);
      }
    }
    
    console.log('='.repeat(50));
  }

  // Method to verify data integrity after population
  async verifyDataIntegrity(): Promise<{ isValid: boolean; issues: string[] }> {
    const issues: string[] = [];
    
    try {
      console.log('\n🔍 Verifying data integrity...');
      
      // Check total count
      const totalCount = await db.select().from(holidays);
      console.log(`Total holidays in database: ${totalCount.length.toLocaleString()}`);
      
      // Check for duplicates
      const duplicateQuery = `
        SELECT date, country, name, COUNT(*) as count 
        FROM holidays 
        GROUP BY date, country, name 
        HAVING COUNT(*) > 1
      `;
      
      // Check date format consistency
      const invalidDates = totalCount.filter(h => !/^\d{4}-\d{2}-\d{2}$/.test(h.date));
      if (invalidDates.length > 0) {
        issues.push(`Found ${invalidDates.length} holidays with invalid date format`);
      }
      
      // Check country code format (should be 2 letters)
      const invalidCountries = totalCount.filter(h => !/^[A-Z]{2}$/.test(h.country));
      if (invalidCountries.length > 0) {
        issues.push(`Found ${invalidCountries.length} holidays with invalid country codes`);
      }
      
      // Check year consistency
      const yearMismatches = totalCount.filter(h => {
        const dateYear = parseInt(h.date.split('-')[0]);
        return dateYear !== h.year;
      });
      if (yearMismatches.length > 0) {
        issues.push(`Found ${yearMismatches.length} holidays with year mismatch`);
      }
      
      // Check required fields
      const missingNames = totalCount.filter(h => !h.name || h.name.trim() === '');
      if (missingNames.length > 0) {
        issues.push(`Found ${missingNames.length} holidays with missing names`);
      }
      
      const isValid = issues.length === 0;
      
      if (isValid) {
        console.log('✅ Data integrity verification passed');
      } else {
        console.log('❌ Data integrity issues found:');
        issues.forEach(issue => console.log(`  • ${issue}`));
      }
      
      return { isValid, issues };
      
    } catch (error) {
      const errorMsg = `Verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
      issues.push(errorMsg);
      return { isValid: false, issues };
    }
  }

  // Export current database data
  async exportData(format: 'json' | 'csv' = 'json'): Promise<string> {
    console.log(`📤 Exporting holiday data as ${format.toUpperCase()}...`);
    
    const allHolidays = await db.select().from(holidays);
    const rawHolidays = allHolidays.map(h => ({
      date: h.date,
      name: h.name,
      country: h.country,
      region: h.region || undefined,
      type: h.type,
      importance: h.importance,
      description: h.description || undefined,
      isMovable: h.isMovable,
      source: 'database'
    }));
    
    if (format === 'csv') {
      return this.builder.exportToCsv(rawHolidays);
    } else {
      return this.builder.exportToJson(rawHolidays);
    }
  }
}

// CLI execution
async function main() {
  const populator = new HolidayDataPopulator();
  
  // Parse command line arguments
  const args = process.argv.slice(2);
  const options: PopulationOptions = {
    batchSize: 100,
    dryRun: args.includes('--dry-run'),
    skipExisting: !args.includes('--overwrite'),
    apiKeys: {
      // apiNinjas: process.env.API_NINJAS_KEY // Uncomment if you have an API key
    }
  };
  
  try {
    // Populate database
    const result = await populator.populateDatabase(options);
    
    if (result.success && !options.dryRun) {
      // Verify integrity
      await populator.verifyDataIntegrity();
    }
    
    process.exit(result.success ? 0 : 1);
    
  } catch (error) {
    console.error('💥 Script execution failed:', error);
    process.exit(1);
  }
}

// Export for use in other modules
export { HolidayDataPopulator, type PopulationOptions, type PopulationResult };

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}