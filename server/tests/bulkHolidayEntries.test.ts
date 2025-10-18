import { storage } from '../storage';
import type { InsertHoliday, InsertSchoolHoliday, InsertStockExchangeHoliday } from '@shared/schema';

describe('Bulk Holiday Entries Tests', () => {
  let testUserId: string;

  beforeAll(async () => {
    const testEmail = 'test-bulk-holidays@example.com';
    const testUsername = 'test-bulk-holidays-user';
    
    try {
      const testUser = await storage.createUser({
        username: testUsername,
        email: testEmail,
        password: 'test-password-hash',
        plan: 'basic'
      });
      testUserId = testUser.id;
    } catch (error) {
      const existingUser = await storage.getUserByUsername(testUsername);
      if (existingUser) {
        testUserId = existingUser.id;
      } else {
        throw error;
      }
    }
  });

  describe('Batch Creation of Regular Holidays', () => {
    test('should create multiple regular holidays successfully', async () => {
      const holidays: InsertHoliday[] = [
        {
          date: '2025-01-01',
          name: 'New Year\'s Day',
          country: 'US',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        },
        {
          date: '2025-07-04',
          name: 'Independence Day',
          country: 'US',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        },
        {
          date: '2025-12-25',
          name: 'Christmas Day',
          country: 'US',
          type: 'religious',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        }
      ];

      const createdHolidays = await storage.createBatchHolidays(holidays);

      expect(createdHolidays).toHaveLength(3);
      expect(createdHolidays[0].name).toBe('New Year\'s Day');
      expect(createdHolidays[1].name).toBe('Independence Day');
      expect(createdHolidays[2].name).toBe('Christmas Day');
      expect(createdHolidays[0].country).toBe('US');
    });

    test('should return empty array when no holidays are provided', async () => {
      const createdHolidays = await storage.createBatchHolidays([]);
      expect(createdHolidays).toEqual([]);
    });

    test('should create holidays with different countries', async () => {
      const holidays: InsertHoliday[] = [
        {
          date: '2025-01-26',
          name: 'Republic Day',
          country: 'IN',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        },
        {
          date: '2025-01-01',
          name: 'New Year\'s Day',
          country: 'GB',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        }
      ];

      const createdHolidays = await storage.createBatchHolidays(holidays);

      expect(createdHolidays).toHaveLength(2);
      expect(createdHolidays[0].country).toBe('IN');
      expect(createdHolidays[1].country).toBe('GB');
    });

    test('should create holidays with regional information', async () => {
      const holidays: InsertHoliday[] = [
        {
          date: '2025-03-17',
          name: 'St. Patrick\'s Day',
          country: 'US',
          region: 'MA',
          type: 'regional',
          importance: 'medium',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: false,
          isBankHoliday: false
        }
      ];

      const createdHolidays = await storage.createBatchHolidays(holidays);

      expect(createdHolidays).toHaveLength(1);
      expect(createdHolidays[0].region).toBe('MA');
    });

    test('should create holidays with optional metadata', async () => {
      const holidays: InsertHoliday[] = [
        {
          date: '2025-02-14',
          name: 'Valentine\'s Day',
          country: 'US',
          type: 'observance',
          importance: 'low',
          year: 2025,
          isMovable: false,
          description: 'Day of love and romance',
          category: 'Cultural',
          subcategory: 'Romance',
          observanceLevel: 'informal',
          isPublicHoliday: false,
          isSchoolHoliday: false,
          isBankHoliday: false
        }
      ];

      const createdHolidays = await storage.createBatchHolidays(holidays);

      expect(createdHolidays).toHaveLength(1);
      expect(createdHolidays[0].description).toBe('Day of love and romance');
      expect(createdHolidays[0].category).toBe('Cultural');
    });
  });

  describe('Batch Creation of Stock Exchange Holidays', () => {
    test('should create multiple stock exchange holidays successfully', async () => {
      const holidays: InsertStockExchangeHoliday[] = [
        {
          exchange: 'NYSE',
          date: '2025-01-01',
          name: 'New Year\'s Day',
          country: 'US',
          year: 2025,
          isHalfDay: false
        },
        {
          exchange: 'NYSE',
          date: '2025-07-04',
          name: 'Independence Day',
          country: 'US',
          year: 2025,
          isHalfDay: false
        },
        {
          exchange: 'NYSE',
          date: '2025-11-28',
          name: 'Thanksgiving',
          country: 'US',
          year: 2025,
          isHalfDay: false
        }
      ];

      const createdHolidays = await storage.createBatchStockExchangeHolidays(holidays);

      expect(createdHolidays).toHaveLength(3);
      expect(createdHolidays[0].exchange).toBe('NYSE');
      expect(createdHolidays[0].name).toBe('New Year\'s Day');
      expect(createdHolidays[1].name).toBe('Independence Day');
      expect(createdHolidays[2].name).toBe('Thanksgiving');
    });

    test('should return empty array when no stock exchange holidays provided', async () => {
      const createdHolidays = await storage.createBatchStockExchangeHolidays([]);
      expect(createdHolidays).toEqual([]);
    });

    test('should create stock exchange holidays with half-day information', async () => {
      const holidays: InsertStockExchangeHoliday[] = [
        {
          exchange: 'NYSE',
          date: '2025-07-03',
          name: 'Day Before Independence Day',
          country: 'US',
          year: 2025,
          isHalfDay: true,
          halfDayHours: {
            open: '09:30',
            close: '13:00'
          }
        }
      ];

      const createdHolidays = await storage.createBatchStockExchangeHolidays(holidays);

      expect(createdHolidays).toHaveLength(1);
      expect(createdHolidays[0].isHalfDay).toBe(true);
      expect(createdHolidays[0].halfDayHours).toEqual({
        open: '09:30',
        close: '13:00'
      });
    });

    test('should create holidays for multiple exchanges', async () => {
      const holidays: InsertStockExchangeHoliday[] = [
        {
          exchange: 'NASDAQ',
          date: '2025-01-01',
          name: 'New Year\'s Day',
          country: 'US',
          year: 2025,
          isHalfDay: false
        },
        {
          exchange: 'LSE',
          date: '2025-01-01',
          name: 'New Year\'s Day',
          country: 'GB',
          year: 2025,
          isHalfDay: false
        }
      ];

      const createdHolidays = await storage.createBatchStockExchangeHolidays(holidays);

      expect(createdHolidays).toHaveLength(2);
      expect(createdHolidays[0].exchange).toBe('NASDAQ');
      expect(createdHolidays[1].exchange).toBe('LSE');
    });
  });

  describe('Batch Creation of School Holidays', () => {
    test('should create multiple school holidays successfully', async () => {
      const holidays: InsertSchoolHoliday[] = [
        {
          country: 'US',
          startDate: '2025-06-15',
          endDate: '2025-08-31',
          name: 'Summer Break',
          type: 'vacation',
          year: 2025,
          termType: 'summer_break',
          educationLevel: 'all',
          isNationalWide: true
        },
        {
          country: 'US',
          startDate: '2025-12-20',
          endDate: '2026-01-05',
          name: 'Winter Break',
          type: 'vacation',
          year: 2025,
          termType: 'winter_break',
          educationLevel: 'all',
          isNationalWide: true
        }
      ];

      const createdHolidays = await storage.createBatchSchoolHolidays(holidays);

      expect(createdHolidays).toHaveLength(2);
      expect(createdHolidays[0].name).toBe('Summer Break');
      expect(createdHolidays[1].name).toBe('Winter Break');
      expect(createdHolidays[0].termType).toBe('summer_break');
    });

    test('should return empty array when no school holidays provided', async () => {
      const createdHolidays = await storage.createBatchSchoolHolidays([]);
      expect(createdHolidays).toEqual([]);
    });

    test('should create school holidays with regional information', async () => {
      const holidays: InsertSchoolHoliday[] = [
        {
          country: 'US',
          region: 'CA',
          startDate: '2025-03-24',
          endDate: '2025-03-28',
          name: 'Spring Break',
          type: 'vacation',
          year: 2025,
          termType: 'spring_break',
          educationLevel: 'primary',
          isNationalWide: false
        }
      ];

      const createdHolidays = await storage.createBatchSchoolHolidays(holidays);

      expect(createdHolidays).toHaveLength(1);
      expect(createdHolidays[0].region).toBe('CA');
      expect(createdHolidays[0].educationLevel).toBe('primary');
      expect(createdHolidays[0].isNationalWide).toBe(false);
    });

    test('should create school holidays with different education levels', async () => {
      const holidays: InsertSchoolHoliday[] = [
        {
          country: 'GB',
          startDate: '2025-10-25',
          endDate: '2025-10-29',
          name: 'Half Term',
          type: 'break',
          year: 2025,
          termType: 'mid_term_break',
          educationLevel: 'secondary',
          isNationalWide: true
        }
      ];

      const createdHolidays = await storage.createBatchSchoolHolidays(holidays);

      expect(createdHolidays).toHaveLength(1);
      expect(createdHolidays[0].educationLevel).toBe('secondary');
    });
  });

  describe('Batch Retrieval Operations', () => {
    test('should retrieve holidays from multiple countries', async () => {
      const holidays = await storage.getBatchHolidays(['US', 'GB'], 2025);

      expect(Array.isArray(holidays)).toBe(true);
      expect(holidays.length).toBeGreaterThan(0);
      
      const usHolidays = holidays.filter(h => h.country === 'US');
      const gbHolidays = holidays.filter(h => h.country === 'GB');
      
      expect(usHolidays.length).toBeGreaterThan(0);
    });

    test('should retrieve stock exchange holidays from multiple exchanges', async () => {
      const holidays = await storage.getBatchStockExchangeHolidays(['NYSE', 'NASDAQ'], 2025);

      expect(Array.isArray(holidays)).toBe(true);
    });

    test('should retrieve school holidays from multiple countries', async () => {
      const holidays = await storage.getBatchSchoolHolidays(['US', 'GB'], 2025);

      expect(Array.isArray(holidays)).toBe(true);
    });

    test('should return empty array for non-existent data', async () => {
      const holidays = await storage.getBatchHolidays(['ZZ'], 2025);
      expect(holidays).toEqual([]);
    });
  });

  describe('Error Handling and Validation', () => {
    test('should handle empty holiday arrays', async () => {
      const regularHolidays = await storage.createBatchHolidays([]);
      const stockHolidays = await storage.createBatchStockExchangeHolidays([]);
      const schoolHolidays = await storage.createBatchSchoolHolidays([]);

      expect(regularHolidays).toEqual([]);
      expect(stockHolidays).toEqual([]);
      expect(schoolHolidays).toEqual([]);
    });

    test('should validate required fields for regular holidays', async () => {
      const invalidHoliday = {
        date: '2025-01-01',
        country: 'US',
        type: 'national',
        importance: 'high',
        year: 2025
      } as any;

      await expect(
        storage.createBatchHolidays([invalidHoliday])
      ).rejects.toThrow();
    });

    test('should validate required fields for stock exchange holidays', async () => {
      const invalidHoliday = {
        exchange: 'NYSE',
        date: '2025-01-01'
      } as any;

      await expect(
        storage.createBatchStockExchangeHolidays([invalidHoliday])
      ).rejects.toThrow();
    });

    test('should validate required fields for school holidays', async () => {
      const invalidHoliday = {
        country: 'US',
        startDate: '2025-06-15'
      } as any;

      await expect(
        storage.createBatchSchoolHolidays([invalidHoliday])
      ).rejects.toThrow();
    });

    test('should handle very large batch sizes', async () => {
      const largeHolidayBatch: InsertHoliday[] = [];
      for (let i = 0; i < 100; i++) {
        largeHolidayBatch.push({
          date: `2025-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
          name: `Test Holiday ${i}`,
          country: 'US',
          type: 'observance',
          importance: 'low',
          year: 2025,
          isMovable: false,
          isPublicHoliday: false,
          isSchoolHoliday: false,
          isBankHoliday: false
        });
      }

      const createdHolidays = await storage.createBatchHolidays(largeHolidayBatch);
      expect(createdHolidays).toHaveLength(100);
    });
  });

  describe('Data Integrity Tests', () => {
    test('should preserve all holiday properties during batch creation', async () => {
      const holidays: InsertHoliday[] = [
        {
          date: '2025-10-31',
          name: 'Halloween',
          country: 'US',
          type: 'observance',
          importance: 'medium',
          year: 2025,
          description: 'Trick or treat',
          isMovable: false,
          isHalfDay: false,
          observanceType: 'cultural',
          category: 'Cultural',
          subcategory: 'Traditional',
          observanceLevel: 'informal',
          isPublicHoliday: false,
          isSchoolHoliday: false,
          isBankHoliday: false
        }
      ];

      const createdHolidays = await storage.createBatchHolidays(holidays);

      expect(createdHolidays[0]).toMatchObject({
        date: '2025-10-31',
        name: 'Halloween',
        country: 'US',
        type: 'observance',
        importance: 'medium',
        year: 2025,
        description: 'Trick or treat',
        isMovable: false,
        isHalfDay: false,
        observanceType: 'cultural',
        category: 'Cultural',
        subcategory: 'Traditional',
        observanceLevel: 'informal',
        isPublicHoliday: false,
        isSchoolHoliday: false,
        isBankHoliday: false
      });
    });

    test('should preserve date ranges for school holidays', async () => {
      const holidays: InsertSchoolHoliday[] = [
        {
          country: 'AU',
          startDate: '2025-04-14',
          endDate: '2025-04-27',
          name: 'Autumn Break',
          type: 'vacation',
          year: 2025,
          termType: 'fall_break',
          educationLevel: 'all',
          isNationalWide: true,
          notes: 'Easter holidays'
        }
      ];

      const createdHolidays = await storage.createBatchSchoolHolidays(holidays);

      expect(createdHolidays[0].startDate).toBe('2025-04-14');
      expect(createdHolidays[0].endDate).toBe('2025-04-27');
      expect(createdHolidays[0].notes).toBe('Easter holidays');
    });

    test('should preserve trading hours for stock exchange holidays', async () => {
      const holidays: InsertStockExchangeHoliday[] = [
        {
          exchange: 'TSE',
          date: '2025-01-02',
          name: 'Bank Holiday',
          country: 'JP',
          year: 2025,
          isHalfDay: false,
          tradingHours: {
            open: '09:00',
            close: '15:00'
          },
          marketType: 'equity',
          description: 'New Year bank holiday'
        }
      ];

      const createdHolidays = await storage.createBatchStockExchangeHolidays(holidays);

      expect(createdHolidays[0].tradingHours).toEqual({
        open: '09:00',
        close: '15:00'
      });
      expect(createdHolidays[0].marketType).toBe('equity');
      expect(createdHolidays[0].description).toBe('New Year bank holiday');
    });
  });

  describe('Year Filtering Tests', () => {
    test('should retrieve holidays for specific year only', async () => {
      await storage.createBatchHolidays([
        {
          date: '2024-01-01',
          name: 'New Year 2024',
          country: 'CA',
          type: 'national',
          importance: 'high',
          year: 2024,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        },
        {
          date: '2025-01-01',
          name: 'New Year 2025',
          country: 'CA',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        }
      ]);

      const holidays2024 = await storage.getBatchHolidays(['CA'], 2024);
      const holidays2025 = await storage.getBatchHolidays(['CA'], 2025);

      const has2024 = holidays2024.some(h => h.year === 2024);
      const has2025 = holidays2025.some(h => h.year === 2025);

      expect(has2024).toBe(true);
      expect(has2025).toBe(true);
    });

    test('should filter school holidays by year', async () => {
      await storage.createBatchSchoolHolidays([
        {
          country: 'FR',
          startDate: '2024-07-01',
          endDate: '2024-08-31',
          name: 'Summer 2024',
          type: 'vacation',
          year: 2024,
          isNationalWide: true
        },
        {
          country: 'FR',
          startDate: '2025-07-01',
          endDate: '2025-08-31',
          name: 'Summer 2025',
          type: 'vacation',
          year: 2025,
          isNationalWide: true
        }
      ]);

      const holidays2024 = await storage.getBatchSchoolHolidays(['FR'], 2024);
      const holidays2025 = await storage.getBatchSchoolHolidays(['FR'], 2025);

      expect(holidays2024.every(h => h.year === 2024)).toBe(true);
      expect(holidays2025.every(h => h.year === 2025)).toBe(true);
    });
  });
});
