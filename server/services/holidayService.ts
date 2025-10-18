import { storage } from "../storage";
import type { Holiday } from "@shared/schema";
import { COUNTRIES } from '../utils/holidayDataFetcher';
import { MovableHolidayCalculator } from '../utils/movableHolidayCalculator';

interface HolidayQuery {
  country: string;
  region?: string;
  year: number;
  type?: string;
  language?: string;
  importance?: string;
  limit?: number;
  offset?: number;
  includeMovable?: boolean;
  search?: string;
}

interface HolidaySearchOptions {
  countries?: string[];
  types?: string[];
  importance?: string[];
  dateRange?: {
    startDate: string;
    endDate: string;
  };
  movableOnly?: boolean;
  limit?: number;
  offset?: number;
}

interface WorkingDaysQuery {
  startDate: Date;
  endDate: Date;
  country: string;
  region?: string;
  weekend?: string[];
  includePartial?: boolean;
  customCalendarId?: string;
  userId: string;
}

export class HolidayService {
  private readonly defaultWeekends = ['saturday', 'sunday'];
  private readonly countryWeekends: Record<string, string[]> = {
    'SA': ['friday', 'saturday'], // Saudi Arabia
    'AE': ['friday', 'saturday'], // UAE
    'IL': ['friday', 'saturday'], // Israel
    'BD': ['friday', 'saturday'], // Bangladesh
    'AF': ['friday', 'saturday'], // Afghanistan
    'BH': ['friday', 'saturday'], // Bahrain
    'DZ': ['friday', 'saturday'], // Algeria
    'EG': ['friday', 'saturday'], // Egypt
    'IQ': ['friday', 'saturday'], // Iraq
    'JO': ['friday', 'saturday'], // Jordan
    'KW': ['friday', 'saturday'], // Kuwait
    'LY': ['friday', 'saturday'], // Libya
    'MA': ['friday', 'saturday'], // Morocco
    'OM': ['friday', 'saturday'], // Oman
    'QA': ['friday', 'saturday'], // Qatar
    'SY': ['friday', 'saturday'], // Syria
    'TN': ['friday', 'saturday'], // Tunisia
    'YE': ['friday', 'saturday'], // Yemen
  };
  
  // Holiday rollover rules by country (when holiday falls on weekend)
  private readonly rolloverRules: Record<string, { 
    saturday: 'friday' | 'monday' | 'none'; 
    sunday: 'monday' | 'friday' | 'none' 
  }> = {
    'US': { saturday: 'friday', sunday: 'monday' }, // US observes on Friday for Saturday, Monday for Sunday
    'GB': { saturday: 'monday', sunday: 'monday' }, // UK moves both to Monday
    'CA': { saturday: 'friday', sunday: 'monday' }, // Canada follows US pattern
    'AU': { saturday: 'monday', sunday: 'monday' }, // Australia moves both to Monday
    'DE': { saturday: 'none', sunday: 'none' },     // Germany typically doesn't move holidays
    'FR': { saturday: 'none', sunday: 'none' },     // France typically doesn't move holidays
    'IT': { saturday: 'none', sunday: 'none' },     // Italy typically doesn't move holidays
    'ES': { saturday: 'none', sunday: 'none' },     // Spain typically doesn't move holidays
    'JP': { saturday: 'monday', sunday: 'monday' }, // Japan moves both to Monday
    'NZ': { saturday: 'monday', sunday: 'monday' }, // New Zealand moves both to Monday
  };
  
  private calculator = new MovableHolidayCalculator();

  // Helper methods for calculating movable holidays
  private calculateThanksgiving(year: number): string {
    // Fourth Thursday of November
    const november = new Date(year, 10, 1); // November 1st
    const firstThursday = 4 - november.getDay() + 1;
    const fourthThursday = firstThursday + 21;
    return `${year}-11-${fourthThursday.toString().padStart(2, '0')}`;
  }

  private calculateMemorialDay(year: number): string {
    // Last Monday of May
    const june = new Date(year, 5, 1); // June 1st
    const lastMonday = june.getDay() === 1 ? 7 : 8 - june.getDay();
    return `${year}-05-${(32 - lastMonday).toString().padStart(2, '0')}`;
  }

  private calculateLaborDay(year: number): string {
    // First Monday of September
    const september = new Date(year, 8, 1); // September 1st
    const firstMonday = september.getDay() === 1 ? 1 : 9 - september.getDay();
    return `${year}-09-${firstMonday.toString().padStart(2, '0')}`;
  }

  private calculateEasterMonday(year: number): string {
    // Easter calculation (simplified approximation)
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
    
    // Easter Monday is the day after Easter Sunday
    const easter = new Date(year, month - 1, day + 1);
    return `${year}-${month.toString().padStart(2, '0')}-${(day + 1).toString().padStart(2, '0')}`;
  }

  private calculateVictoriaDay(year: number): string {
    // Monday on or before May 24
    const may24 = new Date(year, 4, 24); // May 24th
    const dayOfWeek = may24.getDay();
    const mondayDate = dayOfWeek === 1 ? 24 : 24 - dayOfWeek + 1;
    return `${year}-05-${mondayDate.toString().padStart(2, '0')}`;
  }

  private calculateThanksgivingCanada(year: number): string {
    // Second Monday of October
    const october = new Date(year, 9, 1); // October 1st
    const firstMonday = october.getDay() === 1 ? 1 : 9 - october.getDay();
    const secondMonday = firstMonday + 7;
    return `${year}-10-${secondMonday.toString().padStart(2, '0')}`;
  }

  private calculateStAndrewsDay(year: number): string {
    // November 30th (fixed date)
    return `${year}-11-30`;
  }

  private calculateFamilyDay(year: number): string {
    // Third Monday in February (weekday=1, n=3)
    const firstDay = new Date(year, 1, 1); // February 1st (month is 0-indexed)
    const firstDayOfWeek = firstDay.getDay(); // 0=Sunday, 1=Monday, etc
    
    // Calculate days to add to reach first occurrence of Monday
    const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
    
    // Add 2 weeks to get the 3rd occurrence (n-1 = 3-1 = 2)
    const targetDate = new Date(year, 1, 1 + daysToAdd + 2 * 7);
    
    // Use timezone-safe manual formatting instead of toISOString()
    const yearStr = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0'); // +1 because getMonth() is 0-indexed
    const day = String(targetDate.getDate()).padStart(2, '0');
    return `${yearStr}-${month}-${day}`;
  }

  private calculateMelbourneCup(year: number): string {
    // First Tuesday in November (weekday=2, n=1)
    const firstDay = new Date(year, 10, 1); // November 1st (month is 0-indexed)
    const firstDayOfWeek = firstDay.getDay(); // 0=Sunday, 1=Monday, etc
    
    // Calculate days to add to reach first occurrence of Tuesday
    const daysToAdd = (2 - firstDayOfWeek + 7) % 7;
    
    // Add 0 weeks to get the 1st occurrence (n-1 = 1-1 = 0)
    const targetDate = new Date(year, 10, 1 + daysToAdd + 0 * 7);
    
    // Use timezone-safe manual formatting instead of toISOString()
    const yearStr = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0'); // +1 because getMonth() is 0-indexed
    const day = String(targetDate.getDate()).padStart(2, '0');
    return `${yearStr}-${month}-${day}`;
  }

  private calculateLabourDayAU(year: number): string {
    // First Monday in October (weekday=1, n=1)
    const firstDay = new Date(year, 9, 1); // October 1st (month is 0-indexed)
    const firstDayOfWeek = firstDay.getDay(); // 0=Sunday, 1=Monday, etc
    
    // Calculate days to add to reach first occurrence of Monday
    const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
    
    // Add 0 weeks to get the 1st occurrence (n-1 = 1-1 = 0)
    const targetDate = new Date(year, 9, 1 + daysToAdd + 0 * 7);
    
    // Use timezone-safe manual formatting instead of toISOString()
    const yearStr = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0'); // +1 because getMonth() is 0-indexed
    const day = String(targetDate.getDate()).padStart(2, '0');
    return `${yearStr}-${month}-${day}`;
  }

  private calculateLabourDayWA(year: number): string {
    // First Monday in March (weekday=1, n=1)
    const firstDay = new Date(year, 2, 1); // March 1st (month is 0-indexed)
    const firstDayOfWeek = firstDay.getDay(); // 0=Sunday, 1=Monday, etc
    
    // Calculate days to add to reach first occurrence of Monday
    const daysToAdd = (1 - firstDayOfWeek + 7) % 7;
    
    // Add 0 weeks to get the 1st occurrence (n-1 = 1-1 = 0)
    const targetDate = new Date(year, 2, 1 + daysToAdd + 0 * 7);
    
    // Use timezone-safe manual formatting instead of toISOString()
    const yearStr = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0'); // +1 because getMonth() is 0-indexed
    const day = String(targetDate.getDate()).padStart(2, '0');
    return `${yearStr}-${month}-${day}`;
  }

  private applyTranslation(holiday: Holiday, language: string): Holiday {
    if (!holiday.translations || typeof holiday.translations !== 'object') {
      return holiday;
    }

    const translations = holiday.translations as Record<string, { name?: string; description?: string }>;
    const translation = translations[language];
    
    if (!translation) {
      return holiday;
    }

    return {
      ...holiday,
      name: translation.name || holiday.name,
      description: translation.description || holiday.description,
    };
  }

  private calculateNthWeekdayOfMonth(year: number, month: number, weekday: string, occurrence: number): string {
    const weekdayMap: Record<string, number> = {
      'sunday': 0,
      'monday': 1,
      'tuesday': 2,
      'wednesday': 3,
      'thursday': 4,
      'friday': 5,
      'saturday': 6
    };

    const targetWeekday = weekdayMap[weekday.toLowerCase()];
    if (targetWeekday === undefined) {
      throw new Error(`Invalid weekday: ${weekday}`);
    }

    const firstDay = new Date(year, month - 1, 1);
    const firstDayOfWeek = firstDay.getDay();
    
    const daysToAdd = (targetWeekday - firstDayOfWeek + 7) % 7;
    const nthOccurrence = 1 + daysToAdd + (occurrence - 1) * 7;
    
    const targetDate = new Date(year, month - 1, nthOccurrence);
    
    if (targetDate.getMonth() !== month - 1) {
      throw new Error(`${occurrence}${this.getOrdinalSuffix(occurrence)} ${weekday} does not exist in month ${month} of year ${year}`);
    }
    
    const yearStr = targetDate.getFullYear();
    const monthStr = String(targetDate.getMonth() + 1).padStart(2, '0');
    const dayStr = String(targetDate.getDate()).padStart(2, '0');
    return `${yearStr}-${monthStr}-${dayStr}`;
  }

  private getOrdinalSuffix(n: number): string {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0];
  }

  expandPeriodicRules(periodicRules: any[], startYear: number, endYear: number = startYear): any[] {
    const expandedHolidays: any[] = [];

    for (const rule of periodicRules) {
      try {
        if (rule.type === 'nth_weekday') {
          if (!rule.weekday || !rule.occurrence) {
            console.warn('nth_weekday rule missing required fields:', rule);
            continue;
          }

          for (let year = startYear; year <= endYear; year++) {
            if (rule.frequency === 'monthly') {
              for (let month = 1; month <= 12; month++) {
                try {
                  const date = this.calculateNthWeekdayOfMonth(year, month, rule.weekday, rule.occurrence);
                  expandedHolidays.push({
                    date,
                    name: rule.description,
                    type: 'custom',
                    description: rule.description,
                    isMovable: true,
                  });
                } catch (error) {
                  continue;
                }
              }
            } else if (rule.frequency === 'yearly' && rule.month) {
              try {
                const date = this.calculateNthWeekdayOfMonth(year, rule.month, rule.weekday, rule.occurrence);
                expandedHolidays.push({
                  date,
                  name: rule.description,
                  type: 'custom',
                  description: rule.description,
                  isMovable: true,
                });
              } catch (error) {
                continue;
              }
            } else if (!rule.frequency && rule.month) {
              try {
                const date = this.calculateNthWeekdayOfMonth(year, rule.month, rule.weekday, rule.occurrence);
                expandedHolidays.push({
                  date,
                  name: rule.description,
                  type: 'custom',
                  description: rule.description,
                  isMovable: true,
                });
              } catch (error) {
                continue;
              }
            }
          }
        } else if (rule.type === 'monthly') {
          if (!rule.day) {
            console.warn('monthly rule missing day field:', rule);
            continue;
          }

          for (let year = startYear; year <= endYear; year++) {
            for (let month = 1; month <= 12; month++) {
              const daysInMonth = new Date(year, month, 0).getDate();
              if (rule.day <= daysInMonth) {
                const monthStr = String(month).padStart(2, '0');
                const dayStr = String(rule.day).padStart(2, '0');
                expandedHolidays.push({
                  date: `${year}-${monthStr}-${dayStr}`,
                  name: rule.description,
                  type: 'custom',
                  description: rule.description,
                  isMovable: false,
                });
              }
            }
          }
        } else if (rule.type === 'yearly') {
          if (!rule.month || !rule.day) {
            console.warn('yearly rule missing month or day field:', rule);
            continue;
          }

          for (let year = startYear; year <= endYear; year++) {
            const daysInMonth = new Date(year, rule.month, 0).getDate();
            if (rule.day <= daysInMonth) {
              const monthStr = String(rule.month).padStart(2, '0');
              const dayStr = String(rule.day).padStart(2, '0');
              expandedHolidays.push({
                date: `${year}-${monthStr}-${dayStr}`,
                name: rule.description,
                type: 'custom',
                description: rule.description,
                isMovable: false,
              });
            }
          }
        }
      } catch (error) {
        console.error('Error expanding periodic rule:', rule, error);
      }
    }

    expandedHolidays.sort((a, b) => a.date.localeCompare(b.date));
    return expandedHolidays;
  }

  async getHolidays(query: HolidayQuery): Promise<Holiday[]> {
    const { country, region, year, type, language, importance, limit, offset, includeMovable, search } = query;
    
    // Get holidays from database
    let holidays = await storage.getHolidays(country, year, region);
    
    // If no holidays found, generate some common ones
    if (holidays.length === 0) {
      holidays = await this.generateCommonHolidays(country, year);
    }
    
    // Apply holiday rollover logic for weekend holidays
    holidays = await this.applyHolidayRollover(holidays, country);

    // Apply language translation if requested (and not default English)
    if (language && language !== 'en') {
      holidays = holidays.map(holiday => this.applyTranslation(holiday, language));
    }

    // Apply filters
    if (type) {
      holidays = holidays.filter(h => h.type === type);
    }

    if (importance) {
      holidays = holidays.filter(h => h.importance === importance);
    }
    
    if (includeMovable === false) {
      holidays = holidays.filter(h => !h.isMovable);
    } else if (includeMovable === true) {
      holidays = holidays.filter(h => h.isMovable);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      holidays = holidays.filter(h => 
        h.name.toLowerCase().includes(searchLower) ||
        (h.description && h.description.toLowerCase().includes(searchLower))
      );
    }

    // Sort by date
    holidays.sort((a, b) => a.date.localeCompare(b.date));
    
    // Apply pagination
    if (offset) {
      holidays = holidays.slice(offset);
    }
    if (limit) {
      holidays = holidays.slice(0, limit);
    }

    return holidays;
  }

  async calculateWorkingDays(query: WorkingDaysQuery): Promise<number> {
    const { startDate, endDate, country, region, weekend, customCalendarId, userId, includePartial } = query;
    
    let workingDays = 0;
    
    // Create UTC dates to ensure consistent timezone handling
    const startUTC = new Date(startDate.getTime() + startDate.getTimezoneOffset() * 60000);
    const endUTC = new Date(endDate.getTime() + endDate.getTimezoneOffset() * 60000);
    let currentDate = new Date(startUTC);
    
    // Get holidays for the date range (includes rollover logic)
    const holidays = await this.getHolidaysInRange(startDate, endDate, country, region);
    const holidayMap = new Map(holidays.map(h => [h.date, h]));
    
    // Get custom calendar holidays if specified
    let customHolidays: any[] = [];
    if (customCalendarId) {
      const calendars = await storage.getUserCalendars(userId);
      const calendar = calendars.find(c => c.id === customCalendarId);
      if (calendar && Array.isArray(calendar.holidays)) {
        customHolidays = calendar.holidays;
      }
    }
    const customHolidayDates = new Set(customHolidays.map(h => h.date));
    
    // Determine weekend days
    const weekendDays = weekend || this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
    
    while (currentDate <= endUTC) {
      // Use consistent UTC date formatting
      const dateString = this.formatDateUTC(currentDate);
      const dayName = this.getDayNameUTC(currentDate);
      
      const holiday = holidayMap.get(dateString);
      
      // Check if it's not a weekend or custom holiday
      if (!weekendDays.includes(dayName) && !customHolidayDates.has(dateString)) {
        if (holiday) {
          // Handle half-day holidays
          if (holiday.isHalfDay && includePartial) {
            workingDays += 0.5;
          } else if (!holiday.isHalfDay) {
            // Full holiday, don't count
          } else {
            // Half-day but not including partial, count as full day off
          }
        } else {
          // Regular working day
          workingDays++;
        }
      }
      
      // Move to next day in UTC
      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
    }
    
    return workingDays;
  }

  async getHolidayConflicts(countries: string[], year: number): Promise<any[]> {
    const allHolidays = await storage.getHolidayConflicts(countries, year);
    
    // Group by date to find conflicts
    const holidaysByDate: Record<string, Holiday[]> = {};
    
    allHolidays.forEach(holiday => {
      if (!holidaysByDate[holiday.date]) {
        holidaysByDate[holiday.date] = [];
      }
      holidaysByDate[holiday.date].push(holiday);
    });
    
    // Return only dates with multiple countries
    const conflicts: any[] = [];
    Object.entries(holidaysByDate).forEach(([date, dateHolidays]) => {
      if (dateHolidays.length > 1) {
        const countriesInvolved = Array.from(new Set(dateHolidays.map(h => h.country)));
        if (countriesInvolved.length > 1) {
          conflicts.push({
            date,
            countries: countriesInvolved,
            holidays: dateHolidays,
          });
        }
      }
    });
    
    return conflicts.sort((a, b) => a.date.localeCompare(b.date));
  }

  formatAsCSV(holidays: Holiday[]): string {
    const headers = ['Date', 'Name', 'Country', 'Region', 'Type', 'Importance', 'Description', 'Movable'];
    const rows = holidays.map(h => [
      h.date,
      h.name,
      h.country,
      h.region || '',
      h.type,
      h.importance,
      h.description || '',
      h.isMovable ? 'Yes' : 'No'
    ]);
    
    return [headers, ...rows].map(row => 
      row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')  
    ).join('\n');
  }

  formatAsICS(holidays: Holiday[]): string {
    const icsEvents = holidays.map(holiday => {
      const date = holiday.date.replace(/-/g, '');
      return [
        'BEGIN:VEVENT',
        `DTSTART;VALUE=DATE:${date}`,
        `DTEND;VALUE=DATE:${date}`,
        `SUMMARY:${holiday.name}`,
        `DESCRIPTION:${holiday.description || holiday.name}`,
        `UID:${holiday.id}@holidays-api.com`,
        'END:VEVENT',
      ].join('\r\n');
    });

    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Holidays API//EN',
      ...icsEvents,
      'END:VCALENDAR',
    ].join('\r\n');
  }

  private async getHolidaysInRange(startDate: Date, endDate: Date, country: string, region?: string): Promise<Holiday[]> {
    const startYear = startDate.getFullYear();
    const endYear = endDate.getFullYear();
    
    const holidays: Holiday[] = [];
    for (let year = startYear; year <= endYear; year++) {
      const yearHolidays = await this.getHolidays({ country, year, region });
      holidays.push(...yearHolidays.filter(h => {
        // Use UTC-safe date parsing for consistent timezone handling
        const holidayDate = this.parseDateUTC(h.date);
        return this.isBetweenUTC(holidayDate, startDate, endDate);
      }));
    }
    
    return holidays;
  }

  // UTC-safe date helper: Parse YYYY-MM-DD string as UTC date
  private parseDateUTC(dateString: string): Date {
    const parts = dateString.split('-');
    if (parts.length !== 3) {
      throw new Error(`Invalid date format: ${dateString}. Expected YYYY-MM-DD`);
    }
    // Create date in UTC to avoid timezone conversion issues
    return new Date(Date.UTC(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2])));
  }

  // UTC-safe date comparison helper
  private isBetweenUTC(dateToCheck: Date, startDate: Date, endDate: Date): boolean {
    // Convert all dates to UTC midnight for consistent comparison
    const checkUTC = new Date(Date.UTC(
      dateToCheck.getUTCFullYear(),
      dateToCheck.getUTCMonth(),
      dateToCheck.getUTCDate()
    ));
    
    const startUTC = new Date(Date.UTC(
      startDate.getUTCFullYear(),
      startDate.getUTCMonth(),
      startDate.getUTCDate()
    ));
    
    const endUTC = new Date(Date.UTC(
      endDate.getUTCFullYear(),
      endDate.getUTCMonth(),
      endDate.getUTCDate()
    ));
    
    return checkUTC >= startUTC && checkUTC <= endUTC;
  }

  private async generateCommonHolidays(country: string, year: number): Promise<Holiday[]> {
    const commonHolidays: Partial<Holiday>[] = [];
    
    // Common holidays by country with proper isMovable flags and regions
    switch (country.toUpperCase()) {
      case 'US':
        commonHolidays.push(
          { date: `${year}-01-01`, name: "New Year's Day", type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-07-04`, name: 'Independence Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-25`, name: 'Christmas Day', type: 'national', importance: 'high', isMovable: false, region: null },
          // Add some movable holidays for testing
          { date: this.calculateThanksgiving(year), name: 'Thanksgiving Day', type: 'national', importance: 'high', isMovable: true, region: null },
          { date: this.calculateMemorialDay(year), name: 'Memorial Day', type: 'national', importance: 'high', isMovable: true, region: null },
          { date: this.calculateLaborDay(year), name: 'Labor Day', type: 'national', importance: 'medium', isMovable: true, region: null },
        );
        break;
      case 'UK':
      case 'GB':
        // National holidays (all regions)
        commonHolidays.push(
          { date: `${year}-01-01`, name: "New Year's Day", type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-25`, name: 'Christmas Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-26`, name: 'Boxing Day', type: 'national', importance: 'high', isMovable: false, region: null },
        );
        // Regional holidays using proper region codes
        commonHolidays.push(
          { date: this.calculateEasterMonday(year), name: 'Easter Monday', type: 'regional', importance: 'high', isMovable: true, region: 'ENG' },
          { date: this.calculateEasterMonday(year), name: 'Easter Monday', type: 'regional', importance: 'high', isMovable: true, region: 'WLS' },
          { date: this.calculateEasterMonday(year), name: 'Easter Monday', type: 'regional', importance: 'high', isMovable: true, region: 'NIR' },
          // Scotland has different holidays
          { date: `${year}-01-02`, name: '2nd January', type: 'regional', importance: 'high', isMovable: false, region: 'SCT' },
          { date: this.calculateStAndrewsDay(year), name: "St Andrew's Day", type: 'regional', importance: 'medium', isMovable: false, region: 'SCT' },
        );
        break;
      case 'CA':
        // National holidays
        commonHolidays.push(
          { date: `${year}-01-01`, name: "New Year's Day", type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-07-01`, name: 'Canada Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-25`, name: 'Christmas Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: this.calculateVictoriaDay(year), name: 'Victoria Day', type: 'national', importance: 'medium', isMovable: true, region: null },
          { date: this.calculateThanksgivingCanada(year), name: 'Thanksgiving', type: 'national', importance: 'medium', isMovable: true, region: null },
        );
        // Regional holidays
        commonHolidays.push(
          { date: `${year}-06-24`, name: 'Saint-Jean-Baptiste Day', type: 'regional', importance: 'high', isMovable: false, region: 'QC' },
          { date: this.calculateFamilyDay(year), name: 'Family Day', type: 'regional', importance: 'medium', isMovable: true, region: 'ON' },
          { date: this.calculateFamilyDay(year), name: 'Family Day', type: 'regional', importance: 'medium', isMovable: true, region: 'AB' },
          { date: this.calculateFamilyDay(year), name: 'Family Day', type: 'regional', importance: 'medium', isMovable: true, region: 'BC' },
        );
        break;
      case 'AU':
        // National holidays
        commonHolidays.push(
          { date: `${year}-01-01`, name: "New Year's Day", type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-01-26`, name: 'Australia Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-04-25`, name: 'ANZAC Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-25`, name: 'Christmas Day', type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-26`, name: 'Boxing Day', type: 'national', importance: 'high', isMovable: false, region: null },
        );
        // Regional holidays using proper region codes
        commonHolidays.push(
          { date: this.calculateMelbourneCup(year), name: 'Melbourne Cup Day', type: 'regional', importance: 'medium', isMovable: true, region: 'VIC' },
          { date: `${year}-06-10`, name: "Queen's Birthday", type: 'regional', importance: 'medium', isMovable: false, region: 'QLD' },
          { date: this.calculateLabourDayAU(year), name: 'Labour Day', type: 'regional', importance: 'medium', isMovable: true, region: 'NSW' },
          { date: this.calculateLabourDayWA(year), name: 'Labour Day', type: 'regional', importance: 'medium', isMovable: true, region: 'WA' },
        );
        break;
      default:
        commonHolidays.push(
          { date: `${year}-01-01`, name: "New Year's Day", type: 'national', importance: 'high', isMovable: false, region: null },
          { date: `${year}-12-25`, name: 'Christmas Day', type: 'national', importance: 'medium', isMovable: false, region: null },
        );
    }

    // Save to database and return
    const savedHolidays: Holiday[] = [];
    for (const holiday of commonHolidays) {
      try {
        const savedHoliday = await storage.createHoliday({
          ...holiday,
          country,
          year,
        } as any);
        savedHolidays.push(savedHoliday);
      } catch (error) {
        // Holiday might already exist, continue
      }
    }
    
    // Apply rollover logic to generated holidays
    const holidaysWithRollover = await this.applyHolidayRollover(savedHolidays, country);
    return holidaysWithRollover;
  }
  
  // Apply holiday rollover logic when holidays fall on weekends
  private async applyHolidayRollover(holidays: Holiday[], country: string): Promise<Holiday[]> {
    const rolloverRule = this.rolloverRules[country.toUpperCase()];
    if (!rolloverRule) {
      return holidays; // No rollover rules for this country
    }
    
    const processedHolidays: Holiday[] = [];
    
    for (const holiday of holidays) {
      const holidayDate = new Date(holiday.date + 'T00:00:00.000Z'); // Parse as UTC
      const dayName = this.getDayNameUTC(holidayDate);
      
      let observedDate = holiday.date;
      let rolloverApplied = false;
      
      if (dayName === 'saturday' && rolloverRule.saturday !== 'none') {
        if (rolloverRule.saturday === 'friday') {
          holidayDate.setUTCDate(holidayDate.getUTCDate() - 1);
        } else if (rolloverRule.saturday === 'monday') {
          holidayDate.setUTCDate(holidayDate.getUTCDate() + 2);
        }
        observedDate = this.formatDateUTC(holidayDate);
        rolloverApplied = true;
      } else if (dayName === 'sunday' && rolloverRule.sunday !== 'none') {
        if (rolloverRule.sunday === 'friday') {
          holidayDate.setUTCDate(holidayDate.getUTCDate() - 2);
        } else if (rolloverRule.sunday === 'monday') {
          holidayDate.setUTCDate(holidayDate.getUTCDate() + 1);
        }
        observedDate = this.formatDateUTC(holidayDate);
        rolloverApplied = true;
      }
      
      // Apply rollover logic - replace original with observed date when rollover is applied
      if (rolloverApplied && observedDate !== holiday.date) {
        // Create observed holiday with updated date but preserve original movable status
        const observedHoliday = {
          ...holiday,
          date: observedDate,
          description: `${holiday.description || holiday.name} - Observed due to weekend rollover`,
          // Keep the original isMovable status - rollover doesn't change the nature of the holiday
          isMovable: holiday.isMovable,
          year: parseInt(observedDate.split('-')[0]),
          translations: holiday.translations as any,
          isPublicHoliday: holiday.isPublicHoliday ?? false,
          isSchoolHoliday: holiday.isSchoolHoliday ?? false,
          isBankHoliday: holiday.isBankHoliday ?? false,
          category: holiday.category ?? undefined,
          subcategory: holiday.subcategory ?? undefined,
          observanceLevel: holiday.observanceLevel ?? undefined,
          affectedSectors: holiday.affectedSectors as string[] | undefined,
          customTraditions: holiday.customTraditions as Record<string, any> | undefined
        };
        
        // Check if this observed holiday already exists to prevent duplicates
        const existingObserved = processedHolidays.find(h => 
          h.date === observedDate && 
          h.country === holiday.country && 
          h.name === holiday.name
        );
        
        if (!existingObserved) {
          try {
            const savedObservedHoliday = await storage.createHoliday(observedHoliday);
            processedHolidays.push(savedObservedHoliday);
          } catch (error) {
            // Holiday might already exist in database, add the constructed one
            processedHolidays.push(observedHoliday as any);
          }
        }
      } else {
        // No rollover needed, add original holiday if not already present
        const existingOriginal = processedHolidays.find(h => 
          h.date === holiday.date && 
          h.country === holiday.country && 
          h.name === holiday.name
        );
        
        if (!existingOriginal) {
          processedHolidays.push(holiday);
        }
      }
    }
    
    return processedHolidays;
  }
  
  // Utility function to format date consistently in UTC
  private formatDateUTC(date: Date): string {
    return date.toISOString().split('T')[0];
  }
  
  // Utility function to get day name consistently in UTC
  private getDayNameUTC(date: Date): string {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[date.getUTCDay()];
  }

  // Advanced search across multiple countries and years
  async searchHolidays(options: HolidaySearchOptions): Promise<{
    holidays: Holiday[];
    totalCount: number;
    countries: string[];
    types: string[];
  }> {
    const { countries, types, importance, dateRange, movableOnly, limit, offset } = options;
    
    let allHolidays: Holiday[] = [];
    const processedCountries = new Set<string>();
    const processedTypes = new Set<string>();
    
    // If countries specified, search those; otherwise search popular countries
    const targetCountries = countries || ['US', 'GB', 'CA', 'AU', 'DE', 'FR', 'IT', 'ES', 'NL', 'JP', 'CN', 'IN', 'BR'];
    
    for (const country of targetCountries) {
      const countryData = COUNTRIES.find(c => c.code === country);
      if (!countryData) continue;
      
      processedCountries.add(country);
      
      if (dateRange) {
        const startYear = new Date(dateRange.startDate).getFullYear();
        const endYear = new Date(dateRange.endDate).getFullYear();
        
        for (let year = startYear; year <= endYear; year++) {
          const yearHolidays = await storage.getHolidays(country, year);
          allHolidays.push(...yearHolidays.filter(h => {
            const holidayDate = h.date;
            return holidayDate >= dateRange.startDate && holidayDate <= dateRange.endDate;
          }));
        }
      } else {
        // Default to current year
        const currentYear = new Date().getFullYear();
        const yearHolidays = await storage.getHolidays(country, currentYear);
        allHolidays.push(...yearHolidays);
      }
    }
    
    // Apply filters
    if (types && types.length > 0) {
      allHolidays = allHolidays.filter(h => types.includes(h.type));
    }
    
    if (importance && importance.length > 0) {
      allHolidays = allHolidays.filter(h => importance.includes(h.importance));
    }
    
    if (movableOnly) {
      allHolidays = allHolidays.filter(h => h.isMovable);
    }
    
    // Collect types
    allHolidays.forEach(h => processedTypes.add(h.type));
    
    // Sort and paginate
    allHolidays.sort((a, b) => a.date.localeCompare(b.date));
    const totalCount = allHolidays.length;
    
    if (offset) {
      allHolidays = allHolidays.slice(offset);
    }
    if (limit) {
      allHolidays = allHolidays.slice(0, limit);
    }
    
    return {
      holidays: allHolidays,
      totalCount,
      countries: Array.from(processedCountries),
      types: Array.from(processedTypes)
    };
  }
  
  // Get holidays for multiple countries in a single call
  async getHolidaysMultiCountry(countries: string[], year: number, type?: string): Promise<Record<string, Holiday[]>> {
    const result: Record<string, Holiday[]> = {};
    
    for (const country of countries) {
      try {
        const holidays = await this.getHolidays({ country, year, type });
        result[country] = holidays;
      } catch (error) {
        console.error(`Error fetching holidays for ${country}:`, error);
        result[country] = [];
      }
    }
    
    return result;
  }
  
  // Get holiday statistics and analytics
  async getHolidayAnalytics(countries: string[], years: number[]): Promise<{
    totalHolidays: number;
    holidaysByCountry: Record<string, number>;
    holidaysByType: Record<string, number>;
    holidaysByImportance: Record<string, number>;
    movableHolidaysCount: number;
    topHolidayNames: Array<{ name: string; count: number }>;
  }> {
    let allHolidays: Holiday[] = [];
    
    for (const country of countries) {
      for (const year of years) {
        const holidays = await storage.getHolidays(country, year);
        allHolidays.push(...holidays);
      }
    }
    
    // Calculate statistics
    const holidaysByCountry: Record<string, number> = {};
    const holidaysByType: Record<string, number> = {};
    const holidaysByImportance: Record<string, number> = {};
    const holidayNames: Record<string, number> = {};
    
    allHolidays.forEach(holiday => {
      // By country
      holidaysByCountry[holiday.country] = (holidaysByCountry[holiday.country] || 0) + 1;
      
      // By type
      holidaysByType[holiday.type] = (holidaysByType[holiday.type] || 0) + 1;
      
      // By importance
      holidaysByImportance[holiday.importance] = (holidaysByImportance[holiday.importance] || 0) + 1;
      
      // Holiday names
      holidayNames[holiday.name] = (holidayNames[holiday.name] || 0) + 1;
    });
    
    // Top holiday names
    const topHolidayNames = Object.entries(holidayNames)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20);
    
    return {
      totalHolidays: allHolidays.length,
      holidaysByCountry,
      holidaysByType,
      holidaysByImportance,
      movableHolidaysCount: allHolidays.filter(h => h.isMovable).length,
      topHolidayNames
    };
  }
  
  // Get supported countries and their holiday counts
  async getSupportedCountries(): Promise<Array<{
    code: string;
    name: string;
    holidayCount?: number;
    regions?: Array<{ code: string; name: string }>;
  }>> {
    const countries = COUNTRIES.map(country => ({
      code: country.code,
      name: country.name,
      regions: country.regions
    }));
    
    // Optionally add holiday counts (can be expensive for many countries)
    // for (const country of countries) {
    //   const currentYear = new Date().getFullYear();
    //   const holidays = await storage.getHolidays(country.code, currentYear);
    //   country.holidayCount = holidays.length;
    // }
    
    return countries;
  }
  
  // Get next upcoming holidays for a country
  async getUpcomingHolidays(country: string, limit: number = 5, region?: string): Promise<Holiday[]> {
    const today = new Date().toISOString().split('T')[0];
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    
    // Get holidays for current and next year
    const currentYearHolidays = await storage.getHolidays(country, currentYear, region);
    const nextYearHolidays = await storage.getHolidays(country, nextYear, region);
    
    const allHolidays = [...currentYearHolidays, ...nextYearHolidays];
    
    // Filter upcoming holidays and sort by date
    const upcomingHolidays = allHolidays
      .filter(h => h.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, limit);
    
    return upcomingHolidays;
  }
  
  // Check if a specific date is a holiday
  async isHoliday(date: string, country: string, region?: string): Promise<{
    isHoliday: boolean;
    holidays: Holiday[];
  }> {
    const year = parseInt(date.split('-')[0]);
    const holidays = await storage.getHolidays(country, year, region);
    const dateHolidays = holidays.filter(h => h.date === date);
    
    return {
      isHoliday: dateHolidays.length > 0,
      holidays: dateHolidays
    };
  }
  
  // Get holiday calendar for a month
  async getMonthlyCalendar(country: string, year: number, month: number, region?: string): Promise<{
    year: number;
    month: number;
    holidays: Holiday[];
    calendarDays: Array<{
      date: string;
      dayOfWeek: number;
      isHoliday: boolean;
      holidays: Holiday[];
      isWeekend: boolean;
    }>;
  }> {
    const monthHolidays = await storage.getHolidays(country, year, region);
    const monthStr = month.toString().padStart(2, '0');
    const monthlyHolidays = monthHolidays.filter(h => h.date.startsWith(`${year}-${monthStr}`));
    
    // Generate calendar days
    const daysInMonth = new Date(year, month, 0).getDate();
    const calendarDays = [];
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${year}-${monthStr}-${day.toString().padStart(2, '0')}`;
      const dateObj = new Date(year, month - 1, day);
      const dayOfWeek = dateObj.getDay();
      const dayHolidays = monthlyHolidays.filter(h => h.date === date);
      
      const weekendDays = this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
      const dayName = this.getDayNameUTC(dateObj);
      
      calendarDays.push({
        date,
        dayOfWeek,
        isHoliday: dayHolidays.length > 0,
        holidays: dayHolidays,
        isWeekend: weekendDays.includes(dayName)
      });
    }
    
    return {
      year,
      month,
      holidays: monthlyHolidays,
      calendarDays
    };
  }

  async calculateWorkingTime(params: {
    startDateTime: Date;
    hoursToAdd: number;
    country: string;
    region?: string;
    businessHours: { start: string; end: string };
    userId: string;
  }): Promise<{
    endDateTime: Date;
    businessHoursUsed: number;
    daysSpanned: number;
    startDateTime: Date;
  }> {
    const { startDateTime, hoursToAdd, country, region, businessHours, userId } = params;
    
    // Parse business hours
    const [startHour, startMin] = businessHours.start.split(':').map(Number);
    const [endHour, endMin] = businessHours.end.split(':').map(Number);
    const businessHoursPerDay = (endHour * 60 + endMin - startHour * 60 - startMin) / 60;
    
    // Get holidays for the year range (with rollover logic)
    const startYear = startDateTime.getUTCFullYear();
    const holidays = await this.getHolidays({ country, year: startYear, region });
    const nextYearHolidays = await this.getHolidays({ country, year: startYear + 1, region });
    const allHolidays = [...holidays, ...nextYearHolidays];
    const holidayMap = new Map(allHolidays.map(h => [h.date, h]));
    
    // Determine weekend days
    const weekendDays = this.countryWeekends[country.toUpperCase()] || this.defaultWeekends;
    
    let currentDateTime = new Date(startDateTime);
    let hoursRemaining = hoursToAdd;
    let daysSpanned = 0;
    
    // Helper to check if a date is a working day
    const isWorkingDay = (date: Date): boolean => {
      const dateString = this.formatDateUTC(date);
      const dayName = this.getDayNameUTC(date);
      const holiday = holidayMap.get(dateString);
      
      if (weekendDays.includes(dayName)) return false;
      if (holiday && !holiday.isHalfDay) return false;
      return true;
    };
    
    // Helper to get available business hours on a date
    const getAvailableHours = (date: Date, fromTime?: Date): number => {
      const dateString = this.formatDateUTC(date);
      const holiday = holidayMap.get(dateString);
      
      if (holiday?.isHalfDay) {
        return businessHoursPerDay / 2;
      }
      
      if (fromTime && this.formatDateUTC(fromTime) === this.formatDateUTC(date)) {
        const currentHour = fromTime.getUTCHours();
        const currentMin = fromTime.getUTCMinutes();
        const currentTotalMin = currentHour * 60 + currentMin;
        const startTotalMin = startHour * 60 + startMin;
        const endTotalMin = endHour * 60 + endMin;
        
        if (currentTotalMin < startTotalMin) {
          return businessHoursPerDay;
        } else if (currentTotalMin >= endTotalMin) {
          return 0;
        } else {
          return (endTotalMin - currentTotalMin) / 60;
        }
      }
      
      return businessHoursPerDay;
    };
    
    // Use UTC methods consistently for timezone-safe calculations
    const currentHour = currentDateTime.getUTCHours();
    const currentMin = currentDateTime.getUTCMinutes();
    const currentTotalMin = currentHour * 60 + currentMin;
    const startTotalMin = startHour * 60 + startMin;
    const endTotalMin = endHour * 60 + endMin;
    
    // Handle start time before or after business hours
    if (currentTotalMin < startTotalMin) {
      // Before business hours - start at beginning of business hours
      currentDateTime.setUTCHours(startHour, startMin, 0, 0);
    } else if (currentTotalMin >= endTotalMin) {
      // After business hours - move to next working day
      currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
      currentDateTime.setUTCHours(startHour, startMin, 0, 0);
      daysSpanned++;
      
      // Skip to next working day if needed
      while (!isWorkingDay(currentDateTime)) {
        currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
        daysSpanned++;
        
        // Safety check
        if (daysSpanned > 365) {
          throw new Error('Working time calculation exceeded maximum days (365)');
        }
      }
    }
    
    // Process the calculation
    while (hoursRemaining > 0) {
      if (isWorkingDay(currentDateTime)) {
        const availableHours = getAvailableHours(currentDateTime, hoursRemaining === hoursToAdd ? currentDateTime : undefined);
        
        if (availableHours > 0) {
          if (hoursRemaining <= availableHours) {
            // Can finish within this day
            const hoursToAddNow = hoursRemaining;
            currentDateTime.setUTCHours(
              currentDateTime.getUTCHours() + Math.floor(hoursToAddNow),
              currentDateTime.getUTCMinutes() + Math.round((hoursToAddNow % 1) * 60),
              0, 0
            );
            hoursRemaining = 0;
          } else {
            // Use all available hours and move to next day
            hoursRemaining -= availableHours;
            currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
            currentDateTime.setUTCHours(startHour, startMin, 0, 0);
            daysSpanned++;
          }
        } else {
          // No hours available, move to next day
          currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
          currentDateTime.setUTCHours(startHour, startMin, 0, 0);
          daysSpanned++;
        }
      } else {
        // Not a working day, move to next day
        currentDateTime.setUTCDate(currentDateTime.getUTCDate() + 1);
        currentDateTime.setUTCHours(startHour, startMin, 0, 0);
        daysSpanned++;
      }
      
      // Safety check to prevent infinite loops
      if (daysSpanned > 365) {
        throw new Error('Working time calculation exceeded maximum days (365)');
      }
    }
    
    return {
      endDateTime: currentDateTime,
      businessHoursUsed: hoursToAdd,
      daysSpanned,
      startDateTime,
    };
  }
}
