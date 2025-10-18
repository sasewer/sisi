// Holiday Dataset Builder - Combines API data with calculated movable holidays
import { HolidayDataFetcher, type RawHolidayData, COUNTRIES } from './holidayDataFetcher';
import { MovableHolidayCalculator } from './movableHolidayCalculator';
import type { InsertHoliday } from '@shared/schema';
import { z } from 'zod';

// Validation schema for holiday data
export const holidayDataSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  name: z.string().min(1, 'Name is required'),
  country: z.string().length(2, 'Country must be 2-letter ISO code'),
  region: z.string().optional(),
  type: z.enum(['national', 'bank', 'religious', 'regional', 'stock_market', 'observance', 'cultural']),
  importance: z.enum(['high', 'medium', 'low']),
  description: z.string().optional(),
  isMovable: z.boolean().default(false),
  year: z.number().int().min(2000).max(2050)
});

export interface DatasetStats {
  totalHolidays: number;
  countryCount: number;
  yearRange: { start: number; end: number };
  typeBreakdown: Record<string, number>;
  importanceBreakdown: Record<string, number>;
  sourceBreakdown: Record<string, number>;
  movableHolidaysCount: number;
}

export class HolidayDatasetBuilder {
  private fetcher: HolidayDataFetcher;
  private calculator: MovableHolidayCalculator;
  private readonly targetYears = Array.from({ length: 2050 - 2000 + 1 }, (_, i) => 2000 + i);

  // Fixed holidays that are common across countries
  private readonly commonFixedHolidays = [
    {
      name: "New Year's Day",
      date: '01-01',
      type: 'national',
      importance: 'high',
      countries: ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'IE', 'JP', 'KR', 'CN', 'IN', 'SG', 'HK', 'TW', 'TH', 'MY', 'ID', 'PH', 'VN', 'NZ', 'BR', 'AR', 'CL', 'CO', 'PE', 'MX', 'ZA', 'NG', 'KE', 'RU', 'TR']
    },
    {
      name: 'Christmas Day',
      date: '12-25',
      type: 'religious',
      importance: 'high',
      countries: ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'IE', 'BR', 'AR', 'CL', 'CO', 'PE', 'MX', 'ZA', 'PH', 'KE']
    },
    {
      name: 'Christmas Eve',
      date: '12-24',
      type: 'religious',
      importance: 'medium',
      countries: ['DE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ']
    },
    {
      name: 'Boxing Day',
      date: '12-26',
      type: 'bank',
      importance: 'medium',
      countries: ['GB', 'CA', 'AU', 'NZ', 'ZA']
    },
    {
      name: 'Independence Day',
      date: '07-04',
      type: 'national',
      importance: 'high',
      countries: ['US']
    },
    {
      name: 'May Day',
      date: '05-01',
      type: 'national',
      importance: 'medium',
      countries: ['DE', 'FR', 'IT', 'ES', 'AT', 'CH', 'SE', 'NO', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'RU', 'CN', 'IN', 'BR', 'AR', 'CL', 'MX']
    },
    {
      name: 'All Saints\' Day',
      date: '11-01',
      type: 'religious',
      importance: 'medium',
      countries: ['FR', 'IT', 'ES', 'AT', 'BE', 'PL', 'PT']
    },
    {
      name: 'National Day',
      date: '10-01',
      type: 'national',
      importance: 'high',
      countries: ['CN']
    },
    {
      name: 'Constitution Day',
      date: '05-17',
      type: 'national',
      importance: 'high',
      countries: ['NO']
    },
    {
      name: 'St. Patrick\'s Day',
      date: '03-17',
      type: 'cultural',
      importance: 'medium',
      countries: ['IE']
    },
    {
      name: 'Canada Day',
      date: '07-01',
      type: 'national',
      importance: 'high',
      countries: ['CA']
    },
    {
      name: 'Australia Day',
      date: '01-26',
      type: 'national',
      importance: 'high',
      countries: ['AU']
    },
    {
      name: 'ANZAC Day',
      date: '04-25',
      type: 'national',
      importance: 'high',
      countries: ['AU', 'NZ']
    },
    {
      name: 'Waitangi Day',
      date: '02-06',
      type: 'national',
      importance: 'high',
      countries: ['NZ']
    },
    {
      name: 'German Unity Day',
      date: '10-03',
      type: 'national',
      importance: 'high',
      countries: ['DE']
    },
    {
      name: 'Bastille Day',
      date: '07-14',
      type: 'national',
      importance: 'high',
      countries: ['FR']
    },
    {
      name: 'Republic Day',
      date: '06-02',
      type: 'national',
      importance: 'high',
      countries: ['IT']
    },
    {
      name: 'National Day',
      date: '10-12',
      type: 'national',
      importance: 'high',
      countries: ['ES']
    },
    {
      name: 'King\'s Day',
      date: '04-27',
      type: 'national',
      importance: 'high',
      countries: ['NL']
    },
    {
      name: 'Constitution Day',
      date: '05-05',
      type: 'national',
      importance: 'medium',
      countries: ['JP']
    },
    {
      name: 'Independence Day',
      date: '08-15',
      type: 'national',
      importance: 'high',
      countries: ['IN']
    },
    {
      name: 'Republic Day',
      date: '01-26',
      type: 'national',
      importance: 'high',
      countries: ['IN']
    },
    {
      name: 'National Day',
      date: '08-09',
      type: 'national',
      importance: 'high',
      countries: ['SG']
    },
    {
      name: 'Independence Day',
      date: '09-16',
      type: 'national',
      importance: 'high',
      countries: ['MX']
    },
    {
      name: 'Independence Day',
      date: '09-07',
      type: 'national',
      importance: 'high',
      countries: ['BR']
    },
    {
      name: 'Independence Day',
      date: '07-09',
      type: 'national',
      importance: 'high',
      countries: ['AR']
    },
    {
      name: 'Independence Day',
      date: '09-18',
      type: 'national',
      importance: 'high',
      countries: ['CL']
    },
    {
      name: 'Day of the Dead',
      date: '11-02',
      type: 'cultural',
      importance: 'medium',
      countries: ['MX']
    },
    {
      name: 'Freedom Day',
      date: '04-27',
      type: 'national',
      importance: 'high',
      countries: ['ZA']
    },
    {
      name: 'Heritage Day',
      date: '09-24',
      type: 'national',
      importance: 'medium',
      countries: ['ZA']
    },
    {
      name: 'Russia Day',
      date: '06-12',
      type: 'national',
      importance: 'high',
      countries: ['RU']
    },
    {
      name: 'Republic Day',
      date: '10-29',
      type: 'national',
      importance: 'high',
      countries: ['TR']
    }
  ];

  constructor() {
    this.fetcher = new HolidayDataFetcher();
    this.calculator = new MovableHolidayCalculator();
  }

  // Build comprehensive holiday dataset
  async buildComprehensiveDataset(apiKeys?: { apiNinjas?: string }): Promise<RawHolidayData[]> {
    console.log('Building comprehensive holiday dataset...');
    
    const allHolidays: RawHolidayData[] = [];
    const countries = COUNTRIES; // Process all countries
    
    // Add fixed holidays
    console.log('Adding fixed holidays...');
    const fixedHolidays = this.generateFixedHolidays();
    allHolidays.push(...fixedHolidays);
    
    // Add movable holidays
    console.log('Calculating movable holidays...');
    const movableHolidays = this.calculator.generateMovableHolidaysMultiYear(
      this.targetYears, 
      countries.map(c => c.code)
    );
    allHolidays.push(...movableHolidays);
    
    // Fetch data from external APIs (process in batches to avoid rate limits)
    console.log('Fetching data from external APIs...');
    const batchSize = 5;
    for (let i = 0; i < countries.length; i += batchSize) {
      const batch = countries.slice(i, i + batchSize);
      const batchPromises = batch.map(async country => {
        try {
          const countryHolidays = await this.fetcher.fetchCountryHolidays(
            country.code, 
            this.targetYears, 
            apiKeys
          );
          return countryHolidays;
        } catch (error) {
          console.error(`Error fetching holidays for ${country.code}:`, error);
          return [];
        }
      });
      
      const batchResults = await Promise.all(batchPromises);
      allHolidays.push(...batchResults.flat());
      
      // Add delay between batches to respect rate limits
      if (i + batchSize < countries.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
    // Deduplicate and validate
    console.log('Deduplicating and validating data...');
    const uniqueHolidays = this.deduplicateHolidays(allHolidays);
    const validatedHolidays = this.validateHolidays(uniqueHolidays);
    
    console.log(`Dataset built: ${validatedHolidays.length} holidays for ${countries.length} countries`);
    return validatedHolidays;
  }

  // Generate fixed holidays for all years
  private generateFixedHolidays(): RawHolidayData[] {
    const holidays: RawHolidayData[] = [];
    
    this.commonFixedHolidays.forEach(holiday => {
      holiday.countries.forEach(country => {
        this.targetYears.forEach(year => {
          holidays.push({
            date: `${year}-${holiday.date}`,
            name: holiday.name,
            country,
            type: holiday.type,
            importance: holiday.importance,
            isMovable: false,
            source: 'fixed'
          });
        });
      });
    });
    
    return holidays;
  }

  // Remove duplicate holidays
  private deduplicateHolidays(holidays: RawHolidayData[]): RawHolidayData[] {
    const uniqueMap = new Map<string, RawHolidayData>();
    
    holidays.forEach(holiday => {
      const key = `${holiday.date}-${holiday.country}-${holiday.name.toLowerCase().trim()}`;
      
      if (!uniqueMap.has(key)) {
        uniqueMap.set(key, holiday);
      } else {
        // Prefer API data over calculated data, then prefer more reliable sources
        const existing = uniqueMap.get(key)!;
        const sourcePreference = ['api-ninjas', 'nager', 'calculated', 'fixed'];
        const existingPriority = sourcePreference.indexOf(existing.source);
        const newPriority = sourcePreference.indexOf(holiday.source);
        
        if (newPriority < existingPriority || (newPriority === existingPriority && holiday.description)) {
          uniqueMap.set(key, holiday);
        }
      }
    });
    
    return Array.from(uniqueMap.values());
  }

  // Validate holiday data
  private validateHolidays(holidays: RawHolidayData[]): RawHolidayData[] {
    const validHolidays: RawHolidayData[] = [];
    const errors: string[] = [];
    
    holidays.forEach((holiday, index) => {
      try {
        // Extract year from date for validation
        const year = parseInt(holiday.date.split('-')[0]);
        
        const validatedData = holidayDataSchema.parse({
          ...holiday,
          year
        });
        
        validHolidays.push({
          ...holiday,
          name: this.sanitizeName(holiday.name),
          description: holiday.description ? this.sanitizeDescription(holiday.description) : undefined
        });
      } catch (error) {
        errors.push(`Holiday ${index}: ${error instanceof Error ? error.message : 'Validation failed'}`);
      }
    });
    
    if (errors.length > 0) {
      console.warn(`Validation errors: ${errors.length} holidays failed validation`);
      console.warn('Sample errors:', errors.slice(0, 5));
    }
    
    return validHolidays;
  }

  // Sanitize holiday names
  private sanitizeName(name: string): string {
    return name
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[^\w\s\-'\.]/g, '')
      .substring(0, 255);
  }

  // Sanitize descriptions
  private sanitizeDescription(description: string): string {
    return description
      .trim()
      .replace(/\s+/g, ' ')
      .substring(0, 500);
  }

  // Convert to database format
  convertToDbFormat(holidays: RawHolidayData[]): InsertHoliday[] {
    return holidays.map(holiday => {
      const year = parseInt(holiday.date.split('-')[0]);
      
      return {
        date: holiday.date,
        name: holiday.name,
        country: holiday.country,
        region: holiday.region || null,
        type: holiday.type,
        importance: holiday.importance,
        description: holiday.description || null,
        translations: null, // Can be added later
        isMovable: holiday.isMovable || false,
        isPublicHoliday: holiday.type === 'national' || holiday.type === 'public',
        isSchoolHoliday: holiday.type === 'school',
        isBankHoliday: holiday.type === 'bank',
        year
      };
    });
  }

  // Generate dataset statistics
  generateStats(holidays: RawHolidayData[]): DatasetStats {
    const countries = new Set(holidays.map(h => h.country));
    const years = holidays.map(h => parseInt(h.date.split('-')[0]));
    const types = holidays.map(h => h.type);
    const importance = holidays.map(h => h.importance);
    const sources = holidays.map(h => h.source);
    
    const typeBreakdown: Record<string, number> = {};
    types.forEach(type => {
      typeBreakdown[type] = (typeBreakdown[type] || 0) + 1;
    });
    
    const importanceBreakdown: Record<string, number> = {};
    importance.forEach(imp => {
      importanceBreakdown[imp] = (importanceBreakdown[imp] || 0) + 1;
    });
    
    const sourceBreakdown: Record<string, number> = {};
    sources.forEach(source => {
      sourceBreakdown[source] = (sourceBreakdown[source] || 0) + 1;
    });
    
    return {
      totalHolidays: holidays.length,
      countryCount: countries.size,
      yearRange: {
        start: Math.min(...years),
        end: Math.max(...years)
      },
      typeBreakdown,
      importanceBreakdown,
      sourceBreakdown,
      movableHolidaysCount: holidays.filter(h => h.isMovable).length
    };
  }

  // Export to various formats
  exportToJson(holidays: RawHolidayData[]): string {
    return JSON.stringify(holidays, null, 2);
  }

  exportToCsv(holidays: RawHolidayData[]): string {
    const headers = ['Date', 'Name', 'Country', 'Region', 'Type', 'Importance', 'Description', 'Movable', 'Source'];
    const rows = holidays.map(h => [
      h.date,
      h.name,
      h.country,
      h.region || '',
      h.type,
      h.importance,
      h.description || '',
      h.isMovable ? 'Yes' : 'No',
      h.source
    ]);
    
    return [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
  }
}