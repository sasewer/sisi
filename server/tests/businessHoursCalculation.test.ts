import { HolidayService } from '../services/holidayService';
import { storage } from '../storage';

describe('Business Hours Calculation Tests', () => {
  let holidayService: HolidayService;
  let testUserId: string;

  beforeAll(async () => {
    holidayService = new HolidayService();
    
    const testEmail = 'test-business-hours@example.com';
    const testUsername = 'test-business-hours-user';
    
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

  describe('Basic Business Hours Calculation', () => {
    test('should add 8 hours within same working day (9am to 5pm)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 8,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(8);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getUTCHours()).toBe(17);
    });

    test('should add 4 hours within same day', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 4,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(4);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getUTCHours()).toBe(13);
    });

    test('should handle adding 0 hours', async () => {
      const startDateTime = new Date('2025-10-06T10:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 0,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(0);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getTime()).toBe(startDateTime.getTime());
    });

    test('should start at business hours if start time is before business hours', async () => {
      const startDateTime = new Date('2025-10-06T07:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 2,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(2);
      expect(result.endDateTime.getUTCHours()).toBe(11);
    });
  });

  describe('Multi-day Calculations', () => {
    test('should span multiple days when hours exceed single day capacity', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });

    test('should calculate correctly across 5 working days (40 hours)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 40,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(40);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(4);
    });

    test('should handle partial hours at start and end of calculation', async () => {
      const startDateTime = new Date('2025-10-06T14:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 6,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(6);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Weekend Handling', () => {
    test('should skip Saturday and Sunday for US (default weekends)', async () => {
      const startDateTime = new Date('2025-10-10T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThan(1);
    });

    test('should skip Friday and Saturday for Saudi Arabia', async () => {
      const startDateTime = new Date('2025-10-08T09:00:00.000+03:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'SA',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThan(1);
    });

    test('should skip Friday and Saturday for UAE', async () => {
      const startDateTime = new Date('2025-10-08T09:00:00.000+04:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 8,
        country: 'AE',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(8);
    });
  });

  describe('Holiday Handling', () => {
    test('should skip national holidays (e.g., Christmas in US)', async () => {
      try {
        await storage.createHoliday({
          date: '2025-12-25',
          name: 'Christmas Day',
          country: 'US',
          type: 'national',
          importance: 'high',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: true,
          isBankHoliday: true
        });
      } catch (error) {
      }

      const startDateTime = new Date('2025-12-24T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThan(1);
    });

    test('should account for holidays when spanning multiple weeks', async () => {
      try {
        await storage.createHoliday({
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
        });
      } catch (error) {
      }

      const startDateTime = new Date('2025-07-03T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 24,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(24);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(3);
    });
  });

  describe('Custom Business Hours', () => {
    test('should handle 8am to 4pm business hours', async () => {
      const startDateTime = new Date('2025-10-06T08:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 8,
        country: 'US',
        businessHours: { start: '08:00', end: '16:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(8);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getUTCHours()).toBe(16);
    });

    test('should handle 10am to 6pm business hours', async () => {
      const startDateTime = new Date('2025-10-06T10:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 8,
        country: 'US',
        businessHours: { start: '10:00', end: '18:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(8);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getUTCHours()).toBe(18);
    });

    test('should handle 6-hour workday (9am to 3pm)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 12,
        country: 'US',
        businessHours: { start: '09:00', end: '15:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(12);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });

    test('should handle 10-hour workday (8am to 6pm)', async () => {
      const startDateTime = new Date('2025-10-06T08:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 10,
        country: 'US',
        businessHours: { start: '08:00', end: '18:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(10);
      expect(result.daysSpanned).toBe(0);
    });
  });

  describe('Different Countries and Timezones', () => {
    test('should handle UK holidays and weekends', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000+01:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'GB',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });

    test('should handle Australia holidays and weekends', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000+11:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'AU',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });

    test('should handle Canada holidays and weekends', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000-05:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'CA',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Edge Cases', () => {
    test('should handle very large number of hours (100 hours)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 100,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(100);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(12);
    });

    test('should throw error when exceeding maximum days (365)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      
      await expect(
        holidayService.calculateWorkingTime({
          startDateTime,
          hoursToAdd: 10000,
          country: 'US',
          businessHours: { start: '09:00', end: '17:00' },
          userId: testUserId
        })
      ).rejects.toThrow('Working time calculation exceeded maximum days');
    });

    test('should handle fractional hours (2.5 hours)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 2.5,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(2.5);
      expect(result.daysSpanned).toBe(0);
      expect(result.endDateTime.getUTCHours()).toBe(11);
      expect(result.endDateTime.getUTCMinutes()).toBe(30);
    });

    test('should handle minutes precision (1.25 hours = 1h 15m)', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 1.25,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(1.25);
      expect(result.endDateTime.getUTCHours()).toBe(10);
      expect(result.endDateTime.getUTCMinutes()).toBe(15);
    });

    test('should handle start time after business hours ends', async () => {
      const startDateTime = new Date('2025-10-06T18:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 4,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(4);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });

    test('should handle start time during business hours (mid-day)', async () => {
      const startDateTime = new Date('2025-10-06T13:30:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 5,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(5);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(1);
    });
  });

  describe('Regional Holidays', () => {
    test('should handle regional holidays for specific regions', async () => {
      try {
        await storage.createHoliday({
          date: '2025-10-15',
          name: 'Regional Holiday',
          country: 'US',
          region: 'CA',
          type: 'regional',
          importance: 'medium',
          year: 2025,
          isMovable: false,
          isPublicHoliday: true,
          isSchoolHoliday: false,
          isBankHoliday: false
        });
      } catch (error) {
      }

      const startDateTime = new Date('2025-10-14T09:00:00.000Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 16,
        country: 'US',
        region: 'CA',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(16);
      expect(result.daysSpanned).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Timezone Edge Cases', () => {
    test('should handle date transitions across timezones correctly', async () => {
      const startDateTime = new Date('2025-10-06T23:00:00.000-05:00');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 8,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(8);
    });

    test('should handle UTC date string inputs', async () => {
      const startDateTime = new Date('2025-10-06T09:00:00Z');
      const result = await holidayService.calculateWorkingTime({
        startDateTime,
        hoursToAdd: 4,
        country: 'US',
        businessHours: { start: '09:00', end: '17:00' },
        userId: testUserId
      });

      expect(result.businessHoursUsed).toBe(4);
      expect(result.endDateTime.getUTCHours()).toBe(13);
    });
  });
});
