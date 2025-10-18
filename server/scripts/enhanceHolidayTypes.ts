#!/usr/bin/env tsx

import { db } from '../db';
import { holidays } from '@shared/schema';
import { eq } from 'drizzle-orm';
import { HOLIDAY_CATEGORIES, OBSERVANCE_LEVELS, AFFECTED_SECTORS } from '../utils/holidayDataFetcher';

interface HolidayClassification {
  category: string;
  subcategory?: string;
  affectedSectors: string[];
  observanceLevel: string;
  isPublicHoliday: boolean;
  isSchoolHoliday: boolean;
  isBankHoliday: boolean;
}

class HolidayTypeEnhancer {
  
  private determineCategory(name: string, type: string): string {
    const nameLower = name.toLowerCase();
    
    if (nameLower.includes('christmas') || nameLower.includes('easter') || 
        nameLower.includes('diwali') || nameLower.includes('ramadan') ||
        nameLower.includes('hanukkah') || nameLower.includes('eid') ||
        nameLower.includes('vesak') || nameLower.includes('buddha') ||
        nameLower.includes('prophet') || nameLower.includes('ascension') ||
        nameLower.includes('epiphany') || nameLower.includes('pentecost') ||
        nameLower.includes('assumption') || nameLower.includes('corpus christi')) {
      return HOLIDAY_CATEGORIES.RELIGIOUS;
    }
    
    if (nameLower.includes('independence') || nameLower.includes('republic') || 
        nameLower.includes('constitution') || nameLower.includes('liberation') ||
        nameLower.includes('unity') || nameLower.includes('statehood') ||
        nameLower.includes('democracy') || nameLower.includes('election')) {
      return HOLIDAY_CATEGORIES.CIVIL;
    }
    
    if (nameLower.includes('memorial') || nameLower.includes('remembrance') || 
        nameLower.includes('veterans') || nameLower.includes('armistice') ||
        nameLower.includes('anzac') || nameLower.includes('victory') ||
        nameLower.includes('holocaust') || nameLower.includes('heroes')) {
      return HOLIDAY_CATEGORIES.COMMEMORATIVE;
    }
    
    if (nameLower.includes('new year') || nameLower.includes('spring') || 
        nameLower.includes('autumn') || nameLower.includes('summer') ||
        nameLower.includes('winter') || nameLower.includes('harvest') ||
        nameLower.includes('solstice') || nameLower.includes('equinox')) {
      return HOLIDAY_CATEGORIES.SEASONAL;
    }
    
    if (nameLower.includes('culture') || nameLower.includes('heritage') || 
        nameLower.includes('language') || nameLower.includes('festival') ||
        nameLower.includes('carnival') || nameLower.includes('dragon boat') ||
        nameLower.includes('mid-autumn') || nameLower.includes('lantern')) {
      return HOLIDAY_CATEGORIES.CULTURAL;
    }
    
    if (type.toLowerCase().includes('observance') || 
        nameLower.includes('day of') || nameLower.includes('world') ||
        nameLower.includes('international')) {
      return HOLIDAY_CATEGORIES.OBSERVANCE;
    }
    
    return HOLIDAY_CATEGORIES.CIVIL;
  }

  private determineSubcategory(name: string, category: string): string | undefined {
    const nameLower = name.toLowerCase();
    
    if (category === HOLIDAY_CATEGORIES.RELIGIOUS) {
      if (nameLower.includes('christmas') || nameLower.includes('easter') || 
          nameLower.includes('ascension') || nameLower.includes('pentecost')) {
        return 'Christian';
      }
      if (nameLower.includes('diwali') || nameLower.includes('holi')) {
        return 'Hindu';
      }
      if (nameLower.includes('eid') || nameLower.includes('ramadan')) {
        return 'Islamic';
      }
      if (nameLower.includes('hanukkah') || nameLower.includes('passover') || 
          nameLower.includes('yom kippur')) {
        return 'Jewish';
      }
      if (nameLower.includes('vesak') || nameLower.includes('buddha')) {
        return 'Buddhist';
      }
    }
    
    if (category === HOLIDAY_CATEGORIES.COMMEMORATIVE) {
      if (nameLower.includes('veterans') || nameLower.includes('armed forces')) {
        return 'Military';
      }
      if (nameLower.includes('memorial') || nameLower.includes('remembrance')) {
        return 'Memorial';
      }
      if (nameLower.includes('independence') || nameLower.includes('liberation')) {
        return 'National Independence';
      }
    }
    
    return undefined;
  }

  private determineAffectedSectors(name: string, type: string, country: string): string[] {
    const sectors: string[] = [];
    const nameLower = name.toLowerCase();
    const typeLower = type.toLowerCase();
    
    const isPublicHoliday = typeLower.includes('public') || typeLower.includes('national') || 
                           nameLower.includes('independence') || nameLower.includes('republic') ||
                           nameLower.includes('christmas') || nameLower.includes('new year');
    
    if (isPublicHoliday) {
      sectors.push(AFFECTED_SECTORS.GOVERNMENT);
      sectors.push(AFFECTED_SECTORS.BANKING);
      sectors.push(AFFECTED_SECTORS.SCHOOLS);
    }
    
    if (nameLower.includes('bank') || isPublicHoliday) {
      if (!sectors.includes(AFFECTED_SECTORS.BANKING)) {
        sectors.push(AFFECTED_SECTORS.BANKING);
      }
    }
    
    if (nameLower.includes('school') || isPublicHoliday || 
        nameLower.includes('children') || nameLower.includes('education')) {
      if (!sectors.includes(AFFECTED_SECTORS.SCHOOLS)) {
        sectors.push(AFFECTED_SECTORS.SCHOOLS);
      }
    }
    
    const majorRetailHolidays = ['christmas', 'thanksgiving', 'black friday', 
                                'new year', 'easter', 'valentine'];
    if (majorRetailHolidays.some(h => nameLower.includes(h))) {
      sectors.push(AFFECTED_SECTORS.RETAIL);
    }
    
    if (sectors.length === 0) {
      sectors.push(AFFECTED_SECTORS.PRIVATE_SECTOR);
    }
    
    return sectors;
  }

  private determineObservanceLevel(name: string, type: string, region: string | null, country: string): string {
    const nameLower = name.toLowerCase();
    const typeLower = type.toLowerCase();
    
    if (region && region !== country) {
      if (nameLower.includes('state') || nameLower.includes('provincial')) {
        return OBSERVANCE_LEVELS.STATE;
      }
      if (nameLower.includes('local') || nameLower.includes('city') || nameLower.includes('county')) {
        return OBSERVANCE_LEVELS.LOCAL;
      }
      return OBSERVANCE_LEVELS.STATE;
    }
    
    if (typeLower.includes('federal') || typeLower.includes('national') || 
        nameLower.includes('independence') || nameLower.includes('constitution')) {
      return OBSERVANCE_LEVELS.FEDERAL;
    }
    
    if (typeLower.includes('observance') || nameLower.includes('world') || 
        nameLower.includes('international')) {
      return OBSERVANCE_LEVELS.OPTIONAL;
    }
    
    if (nameLower.includes('cultural') || nameLower.includes('festival')) {
      return OBSERVANCE_LEVELS.CULTURAL;
    }
    
    return OBSERVANCE_LEVELS.FEDERAL;
  }

  private classifyHoliday(holiday: any): HolidayClassification {
    const category = this.determineCategory(holiday.name, holiday.type);
    const subcategory = this.determineSubcategory(holiday.name, category);
    const affectedSectors = this.determineAffectedSectors(holiday.name, holiday.type, holiday.country);
    const observanceLevel = this.determineObservanceLevel(holiday.name, holiday.type, holiday.region, holiday.country);
    
    const isPublicHoliday = holiday.type.toLowerCase().includes('public') || 
                           holiday.type.toLowerCase().includes('national') ||
                           affectedSectors.includes(AFFECTED_SECTORS.GOVERNMENT);
    
    const isSchoolHoliday = affectedSectors.includes(AFFECTED_SECTORS.SCHOOLS);
    const isBankHoliday = affectedSectors.includes(AFFECTED_SECTORS.BANKING);
    
    return {
      category,
      subcategory,
      affectedSectors,
      observanceLevel,
      isPublicHoliday,
      isSchoolHoliday,
      isBankHoliday,
    };
  }

  async enhanceHolidayTypes(): Promise<void> {
    console.log('🚀 Starting holiday type enhancement...\n');
    
    try {
      const allHolidays = await db.select().from(holidays);
      console.log(`📊 Found ${allHolidays.length} holidays to process\n`);
      
      let updated = 0;
      let errors = 0;
      
      for (const holiday of allHolidays) {
        try {
          const classification = this.classifyHoliday(holiday);
          
          await db.update(holidays)
            .set({
              category: classification.category,
              subcategory: classification.subcategory,
              affectedSectors: classification.affectedSectors,
              observanceLevel: classification.observanceLevel,
              isPublicHoliday: classification.isPublicHoliday,
              isSchoolHoliday: classification.isSchoolHoliday,
              isBankHoliday: classification.isBankHoliday,
            })
            .where(eq(holidays.id, holiday.id));
          
          updated++;
          
          if (updated % 100 === 0) {
            console.log(`✅ Updated ${updated}/${allHolidays.length} holidays...`);
          }
        } catch (error) {
          errors++;
          console.error(`❌ Error updating holiday ${holiday.name}:`, error);
        }
      }
      
      console.log('\n' + '='.repeat(50));
      console.log('📈 Enhancement Summary:');
      console.log('='.repeat(50));
      console.log(`✅ Successfully updated: ${updated}`);
      console.log(`❌ Errors: ${errors}`);
      console.log(`📊 Total processed: ${allHolidays.length}`);
      console.log('='.repeat(50) + '\n');
      
      console.log('✨ Holiday type enhancement completed successfully!');
      
    } catch (error) {
      console.error('❌ Fatal error during enhancement:', error);
      throw error;
    }
  }
}

async function main() {
  const enhancer = new HolidayTypeEnhancer();
  await enhancer.enhanceHolidayTypes();
  process.exit(0);
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
