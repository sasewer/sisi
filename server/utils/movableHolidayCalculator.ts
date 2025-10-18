// Movable Holiday Calculator - Calculates dates for holidays that change yearly
import type { RawHolidayData } from './holidayDataFetcher';

export interface MovableHoliday {
  name: string;
  countries: string[];
  type: string;
  importance: string;
  calculate: (year: number) => string; // Returns date in YYYY-MM-DD format
}

export class MovableHolidayCalculator {
  private readonly movableHolidays: MovableHoliday[] = [
    // Christian holidays based on Easter
    {
      name: 'Easter Sunday',
      countries: ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'IE', 'BR', 'AR', 'CL', 'CO', 'PE', 'MX', 'ZA', 'PH', 'KE'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.calculateEaster(year)
    },
    {
      name: 'Good Friday',
      countries: ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'IE', 'BR', 'AR', 'CL', 'CO', 'PE', 'ZA', 'PH', 'KE'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.addDays(this.calculateEaster(year), -2)
    },
    {
      name: 'Easter Monday',
      countries: ['GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'HU', 'PT', 'GR', 'IE', 'BR', 'AR', 'CL', 'ZA'],
      type: 'religious',
      importance: 'medium',
      calculate: (year: number) => this.addDays(this.calculateEaster(year), 1)
    },
    {
      name: 'Ascension Day',
      countries: ['DE', 'FR', 'AT', 'CH', 'NL', 'BE', 'DK', 'NO', 'FI'],
      type: 'religious',
      importance: 'medium',
      calculate: (year: number) => this.addDays(this.calculateEaster(year), 39)
    },
    {
      name: 'Pentecost',
      countries: ['DE', 'FR', 'AT', 'CH', 'NL', 'BE'],
      type: 'religious',
      importance: 'medium',
      calculate: (year: number) => this.addDays(this.calculateEaster(year), 49)
    },
    {
      name: 'Whit Monday',
      countries: ['DE', 'FR', 'AT', 'CH', 'NL', 'BE'],
      type: 'religious',
      importance: 'medium',
      calculate: (year: number) => this.addDays(this.calculateEaster(year), 50)
    },

    // US Federal Holidays (relative dates)
    {
      name: 'Martin Luther King Jr. Day',
      countries: ['US'],
      type: 'national',
      importance: 'high',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 1, 1, 3) // 3rd Monday in January
    },
    {
      name: 'Presidents Day',
      countries: ['US'],
      type: 'national',
      importance: 'medium',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 2, 1, 3) // 3rd Monday in February
    },
    {
      name: 'Memorial Day',
      countries: ['US'],
      type: 'national',
      importance: 'high',
      calculate: (year: number) => this.calculateLastWeekdayOfMonth(year, 5, 1) // Last Monday in May
    },
    {
      name: 'Labor Day',
      countries: ['US', 'CA'],
      type: 'national',
      importance: 'high',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 9, 1, 1) // 1st Monday in September
    },
    {
      name: 'Columbus Day',
      countries: ['US'],
      type: 'national',
      importance: 'medium',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 10, 1, 2) // 2nd Monday in October
    },
    {
      name: 'Thanksgiving',
      countries: ['US'],
      type: 'national',
      importance: 'high',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 11, 4, 4) // 4th Thursday in November
    },

    // Canadian holidays
    {
      name: 'Victoria Day',
      countries: ['CA'],
      type: 'national',
      importance: 'medium',
      calculate: (year: number) => this.calculateVictoriaDay(year) // Monday before May 25
    },
    {
      name: 'Thanksgiving (Canada)',
      countries: ['CA'],
      type: 'national',
      importance: 'high',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 10, 1, 2) // 2nd Monday in October
    },

    // UK holidays
    {
      name: 'Spring Bank Holiday',
      countries: ['GB'],
      type: 'bank',
      importance: 'medium',
      calculate: (year: number) => this.calculateLastWeekdayOfMonth(year, 5, 1) // Last Monday in May
    },
    {
      name: 'Summer Bank Holiday',
      countries: ['GB'],
      type: 'bank',
      importance: 'medium',
      calculate: (year: number) => this.calculateLastWeekdayOfMonth(year, 8, 1) // Last Monday in August
    },

    // Australian holidays
    {
      name: 'Queen\'s Birthday',
      countries: ['AU'],
      type: 'national',
      importance: 'medium',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 6, 1, 2) // 2nd Monday in June
    },

    // Chinese holidays (Lunar calendar based - approximate dates)
    {
      name: 'Chinese New Year',
      countries: ['CN', 'HK', 'TW', 'SG', 'MY'],
      type: 'cultural',
      importance: 'high',
      calculate: (year: number) => this.calculateChineseNewYear(year)
    },
    {
      name: 'Mid-Autumn Festival',
      countries: ['CN', 'HK', 'TW', 'SG', 'MY'],
      type: 'cultural',
      importance: 'medium',
      calculate: (year: number) => this.calculateMidAutumnFestival(year)
    },

    // Islamic holidays (approximate Gregorian dates)
    {
      name: 'Eid al-Fitr',
      countries: ['SA', 'AE', 'ID', 'MY', 'PK', 'BD', 'TR', 'EG', 'MA', 'DZ', 'TN', 'JO', 'LB', 'IQ'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.calculateEidAlFitr(year)
    },
    {
      name: 'Eid al-Adha',
      countries: ['SA', 'AE', 'ID', 'MY', 'PK', 'BD', 'TR', 'EG', 'MA', 'DZ', 'TN', 'JO', 'LB', 'IQ'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.calculateEidAlAdha(year)
    },

    // Jewish holidays
    {
      name: 'Rosh Hashanah',
      countries: ['IL'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.calculateRoshHashanah(year)
    },
    {
      name: 'Yom Kippur',
      countries: ['IL'],
      type: 'religious',
      importance: 'high',
      calculate: (year: number) => this.addDays(this.calculateRoshHashanah(year), 9)
    },

    // Other movable holidays
    {
      name: 'Mother\'s Day',
      countries: ['US', 'CA', 'AU', 'DE', 'CH', 'AT'],
      type: 'observance',
      importance: 'low',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 5, 0, 2) // 2nd Sunday in May
    },
    {
      name: 'Father\'s Day',
      countries: ['US', 'CA', 'GB', 'AU'],
      type: 'observance',
      importance: 'low',
      calculate: (year: number) => this.calculateNthWeekdayOfMonth(year, 6, 0, 3) // 3rd Sunday in June
    }
  ];

  // Calculate Easter Sunday using the algorithm
  private calculateEaster(year: number): string {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    
    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  }

  // Calculate nth weekday of month (e.g., 3rd Monday)
  private calculateNthWeekdayOfMonth(year: number, month: number, weekday: number, nth: number): string {
    const firstDay = new Date(year, month - 1, 1);
    const firstWeekday = firstDay.getDay();
    const daysToAdd = (weekday - firstWeekday + 7) % 7;
    const nthDate = 1 + daysToAdd + (nth - 1) * 7;
    
    return `${year}-${month.toString().padStart(2, '0')}-${nthDate.toString().padStart(2, '0')}`;
  }

  // Calculate last weekday of month
  private calculateLastWeekdayOfMonth(year: number, month: number, weekday: number): string {
    const lastDay = new Date(year, month, 0).getDate();
    const lastDayOfMonth = new Date(year, month - 1, lastDay);
    const lastWeekday = lastDayOfMonth.getDay();
    const daysToSubtract = (lastWeekday - weekday + 7) % 7;
    const date = lastDay - daysToSubtract;
    
    return `${year}-${month.toString().padStart(2, '0')}-${date.toString().padStart(2, '0')}`;
  }

  // Calculate Victoria Day (Monday before May 25)
  private calculateVictoriaDay(year: number): string {
    const may25 = new Date(year, 4, 25); // May 25
    const weekday = may25.getDay();
    const daysToSubtract = weekday === 1 ? 7 : (weekday === 0 ? 1 : weekday - 1);
    const victoriaDay = new Date(year, 4, 25 - daysToSubtract);
    
    return `${year}-05-${victoriaDay.getDate().toString().padStart(2, '0')}`;
  }

  // Chinese New Year approximation (simplified lunar calendar calculation)
  private calculateChineseNewYear(year: number): string {
    // Approximate dates for Chinese New Year (typically late January to mid February)
    const chineseNewYearDates: { [key: number]: string } = {
      2024: '2024-02-10',
      2025: '2025-01-29',
      2026: '2026-02-17',
      2027: '2027-02-06',
      2028: '2028-01-26',
      2029: '2029-02-13',
      2030: '2030-02-03'
    };
    
    return chineseNewYearDates[year] || this.estimateChineseNewYear(year);
  }

  // Estimate Chinese New Year for years not in the table
  private estimateChineseNewYear(year: number): string {
    // Simple estimation: typically between Jan 21 - Feb 20
    const baseYear = 2024;
    const baseDate = new Date(2024, 1, 10); // Feb 10, 2024
    const yearDiff = year - baseYear;
    const cycleDays = 354; // Approximate lunar year length
    
    const estimatedDays = yearDiff * cycleDays;
    const estimatedDate = new Date(baseDate.getTime() + estimatedDays * 24 * 60 * 60 * 1000);
    
    // Adjust to be within typical range
    while (estimatedDate.getMonth() === 0 && estimatedDate.getDate() < 21) {
      estimatedDate.setDate(estimatedDate.getDate() + 29);
    }
    while (estimatedDate.getMonth() === 1 && estimatedDate.getDate() > 20) {
      estimatedDate.setDate(estimatedDate.getDate() - 29);
    }
    
    return estimatedDate.toISOString().split('T')[0];
  }

  // Mid-Autumn Festival approximation
  private calculateMidAutumnFestival(year: number): string {
    // Approximate dates (typically in September/October)
    const midAutumnDates: { [key: number]: string } = {
      2024: '2024-09-17',
      2025: '2025-10-06',
      2026: '2026-09-25',
      2027: '2027-09-15',
      2028: '2028-10-03',
      2029: '2029-09-22',
      2030: '2030-09-12'
    };
    
    return midAutumnDates[year] || `${year}-09-15`; // Default fallback
  }

  // Islamic holidays (approximate Gregorian dates)
  private calculateEidAlFitr(year: number): string {
    // Approximate dates for Eid al-Fitr
    const eidAlFitrDates: { [key: number]: string } = {
      2024: '2024-04-10',
      2025: '2025-03-30',
      2026: '2026-03-20',
      2027: '2027-03-09',
      2028: '2028-02-26',
      2029: '2029-02-14',
      2030: '2030-02-05'
    };
    
    return eidAlFitrDates[year] || this.estimateIslamicHoliday(year, 'fitr');
  }

  private calculateEidAlAdha(year: number): string {
    // Approximate dates for Eid al-Adha (about 70 days after Eid al-Fitr)
    const eidAlAdhaaDates: { [key: number]: string } = {
      2024: '2024-06-16',
      2025: '2025-06-06',
      2026: '2026-05-26',
      2027: '2027-05-16',
      2028: '2028-05-05',
      2029: '2029-04-24',
      2030: '2030-04-13'
    };
    
    return eidAlAdhaaDates[year] || this.estimateIslamicHoliday(year, 'adha');
  }

  private estimateIslamicHoliday(year: number, type: 'fitr' | 'adha'): string {
    // Very simplified estimation
    const offset = type === 'fitr' ? 100 : 166; // Day of year approximation
    const date = new Date(year, 0, offset);
    return date.toISOString().split('T')[0];
  }

  // Jewish holidays approximation
  private calculateRoshHashanah(year: number): string {
    // Approximate dates for Rosh Hashanah (typically September/October)
    const roshHashanahDates: { [key: number]: string } = {
      2024: '2024-09-16',
      2025: '2025-09-06',
      2026: '2026-09-24',
      2027: '2027-09-14',
      2028: '2028-10-02',
      2029: '2029-09-20',
      2030: '2030-09-09'
    };
    
    return roshHashanahDates[year] || `${year}-09-15`; // Default fallback
  }

  // Utility method to add days to a date string
  private addDays(dateString: string, days: number): string {
    const date = new Date(dateString);
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }

  // Generate all movable holidays for a specific year and countries
  generateMovableHolidays(year: number, countries?: string[]): RawHolidayData[] {
    const holidays: RawHolidayData[] = [];
    
    this.movableHolidays.forEach(movableHoliday => {
      // If countries filter is provided, only include holidays for those countries
      const relevantCountries = countries 
        ? movableHoliday.countries.filter(c => countries.includes(c))
        : movableHoliday.countries;
      
      if (relevantCountries.length > 0) {
        relevantCountries.forEach(country => {
          try {
            const date = movableHoliday.calculate(year);
            holidays.push({
              date,
              name: movableHoliday.name,
              country,
              type: movableHoliday.type,
              importance: movableHoliday.importance,
              isMovable: true,
              source: 'calculated'
            });
          } catch (error) {
            console.error(`Error calculating ${movableHoliday.name} for ${country} ${year}:`, error);
          }
        });
      }
    });
    
    return holidays;
  }

  // Generate movable holidays for multiple years
  generateMovableHolidaysMultiYear(years: number[], countries?: string[]): RawHolidayData[] {
    const allHolidays: RawHolidayData[] = [];
    
    years.forEach(year => {
      const yearHolidays = this.generateMovableHolidays(year, countries);
      allHolidays.push(...yearHolidays);
    });
    
    return allHolidays;
  }

  // Get all movable holiday types
  getMovableHolidayTypes(): string[] {
    const typeSet = new Set(this.movableHolidays.map(h => h.type));
    return Array.from(typeSet);
  }

  // Get countries with movable holidays
  getCountriesWithMovableHolidays(): string[] {
    const countrySet = new Set(this.movableHolidays.flatMap(h => h.countries));
    return Array.from(countrySet);
  }
}