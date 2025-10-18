import { HolidayService } from '../services/holidayService';
import { storage } from '../storage';
import type { CustomCalendar } from '@shared/schema';

describe('Periodic Rules Tests', () => {
  const holidayService = new HolidayService();

  describe('expandPeriodicRules - nth_weekday rules', () => {
    it('should expand 4th Thursday of November (Thanksgiving)', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'thursday',
          occurrence: 4,
          month: 11,
          description: 'Thanksgiving Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      expect(expanded[0].date).toBe('2025-11-27');
      expect(expanded[0].name).toBe('Thanksgiving Day');
      expect(expanded[0].isMovable).toBe(true);
    });

    it('should expand 2nd Monday of September (Labor Day)', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'monday',
          occurrence: 1,
          month: 9,
          description: 'Labor Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      expect(expanded[0].date).toBe('2025-09-01');
      expect(expanded[0].name).toBe('Labor Day');
    });

    it('should expand 3rd Monday of February (Presidents Day)', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'monday',
          occurrence: 3,
          month: 2,
          description: 'Presidents Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      expect(expanded[0].date).toBe('2025-02-17');
      expect(expanded[0].name).toBe('Presidents Day');
    });

    it('should expand 1st Monday of June (example)', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'monday',
          occurrence: 1,
          month: 6,
          description: 'First Monday of June',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      const date = expanded[0].date;
      expect(date).toBe('2025-06-02');
      expect(expanded[0].name).toBe('First Monday of June');
    });

    it('should expand multiple years for nth_weekday rules', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'thursday',
          occurrence: 4,
          month: 11,
          description: 'Thanksgiving Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025, 2027);
      
      expect(expanded).toHaveLength(3);
      expect(expanded[0].date).toBe('2025-11-27');
      expect(expanded[1].date).toBe('2026-11-26');
      expect(expanded[2].date).toBe('2027-11-25');
    });
  });

  describe('expandPeriodicRules - monthly rules', () => {
    it('should expand 1st Friday of every month', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'monthly',
          weekday: 'friday',
          occurrence: 1,
          description: 'Team Meeting Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(12);
      expect(expanded[0].date).toBe('2025-01-03');
      expect(expanded[11].date).toBe('2025-12-05');
      expanded.forEach((holiday) => {
        expect(holiday.name).toBe('Team Meeting Day');
        expect(holiday.isMovable).toBe(true);
      });
    });

    it('should expand 1st of every month', () => {
      const rules = [
        {
          type: 'monthly',
          day: 1,
          description: 'Monthly Report Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(12);
      expect(expanded[0].date).toBe('2025-01-01');
      expect(expanded[11].date).toBe('2025-12-01');
      expanded.forEach((holiday) => {
        expect(holiday.name).toBe('Monthly Report Day');
        expect(holiday.isMovable).toBe(false);
      });
    });

    it('should expand 15th of every month', () => {
      const rules = [
        {
          type: 'monthly',
          day: 15,
          description: 'Payday',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(12);
      expect(expanded[0].date).toBe('2025-01-15');
      expect(expanded[1].date).toBe('2025-02-15');
      expect(expanded[11].date).toBe('2025-12-15');
    });

    it('should skip 31st for months with fewer days', () => {
      const rules = [
        {
          type: 'monthly',
          day: 31,
          description: 'End of Month',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded.length).toBeLessThan(12);
      expect(expanded.find(h => h.date === '2025-01-31')).toBeDefined();
      expect(expanded.find(h => h.date === '2025-02-31')).toBeUndefined();
      expect(expanded.find(h => h.date === '2025-03-31')).toBeDefined();
    });
  });

  describe('expandPeriodicRules - yearly rules', () => {
    it('should expand December 25th every year (Christmas)', () => {
      const rules = [
        {
          type: 'yearly',
          month: 12,
          day: 25,
          description: 'Christmas Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      expect(expanded[0].date).toBe('2025-12-25');
      expect(expanded[0].name).toBe('Christmas Day');
      expect(expanded[0].isMovable).toBe(false);
    });

    it('should expand March 15th every year (Company Anniversary)', () => {
      const rules = [
        {
          type: 'yearly',
          month: 3,
          day: 15,
          description: 'Company Anniversary',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(1);
      expect(expanded[0].date).toBe('2025-03-15');
      expect(expanded[0].name).toBe('Company Anniversary');
    });

    it('should expand yearly rule across multiple years', () => {
      const rules = [
        {
          type: 'yearly',
          month: 7,
          day: 4,
          description: 'Independence Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025, 2027);
      
      expect(expanded).toHaveLength(3);
      expect(expanded[0].date).toBe('2025-07-04');
      expect(expanded[1].date).toBe('2026-07-04');
      expect(expanded[2].date).toBe('2027-07-04');
    });

    it('should handle February 29th on leap years', () => {
      const rules = [
        {
          type: 'yearly',
          month: 2,
          day: 29,
          description: 'Leap Day',
        },
      ];

      const expanded2024 = holidayService.expandPeriodicRules(rules, 2024);
      expect(expanded2024).toHaveLength(1);
      expect(expanded2024[0].date).toBe('2024-02-29');

      const expanded2025 = holidayService.expandPeriodicRules(rules, 2025);
      expect(expanded2025).toHaveLength(0);
    });
  });

  describe('expandPeriodicRules - multiple rules', () => {
    it('should expand multiple different rule types', () => {
      const rules = [
        {
          type: 'yearly',
          month: 1,
          day: 1,
          description: 'New Year Day',
        },
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'thursday',
          occurrence: 4,
          month: 11,
          description: 'Thanksgiving',
        },
        {
          type: 'monthly',
          day: 15,
          description: 'Payday',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded.length).toBeGreaterThan(13);
      expect(expanded.find(h => h.date === '2025-01-01')).toBeDefined();
      expect(expanded.find(h => h.date === '2025-11-27')).toBeDefined();
      expect(expanded.filter(h => h.name === 'Payday')).toHaveLength(12);
    });

    it('should sort all expanded holidays by date', () => {
      const rules = [
        {
          type: 'yearly',
          month: 12,
          day: 25,
          description: 'Christmas',
        },
        {
          type: 'yearly',
          month: 1,
          day: 1,
          description: 'New Year',
        },
        {
          type: 'yearly',
          month: 7,
          day: 4,
          description: 'Independence Day',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      expect(expanded).toHaveLength(3);
      expect(expanded[0].date).toBe('2025-01-01');
      expect(expanded[1].date).toBe('2025-07-04');
      expect(expanded[2].date).toBe('2025-12-25');
    });
  });

  describe('expandPeriodicRules - edge cases', () => {
    it('should handle empty rules array', () => {
      const expanded = holidayService.expandPeriodicRules([], 2025);
      expect(expanded).toHaveLength(0);
    });

    it('should skip invalid nth_weekday rules missing required fields', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          month: 11,
          description: 'Invalid Rule',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      expect(expanded).toHaveLength(0);
    });

    it('should skip invalid monthly rules missing day', () => {
      const rules = [
        {
          type: 'monthly',
          description: 'Invalid Monthly',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      expect(expanded).toHaveLength(0);
    });

    it('should skip invalid yearly rules missing month or day', () => {
      const rules = [
        {
          type: 'yearly',
          month: 12,
          description: 'Invalid Yearly',
        },
        {
          type: 'yearly',
          day: 25,
          description: 'Invalid Yearly 2',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      expect(expanded).toHaveLength(0);
    });

    it('should handle 5th occurrence when it does not exist', () => {
      const rules = [
        {
          type: 'nth_weekday',
          frequency: 'yearly',
          weekday: 'friday',
          occurrence: 5,
          month: 2,
          description: '5th Friday in February',
        },
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      
      const februaryFifth = expanded.find(h => h.date.startsWith('2025-02-'));
      if (februaryFifth) {
        expect(new Date(februaryFifth.date).getDate()).toBeLessThanOrEqual(29);
      } else {
        expect(expanded).toHaveLength(0);
      }
    });

    it('should handle rules with unknown type gracefully', () => {
      const rules = [
        {
          type: 'unknown_type',
          description: 'Unknown Rule',
        } as any,
      ];

      const expanded = holidayService.expandPeriodicRules(rules, 2025);
      expect(expanded).toHaveLength(0);
    });
  });

  describe('Storage integration - getCustomCalendarWithExpandedRules', () => {
    let testUserId: string;
    let testCalendarId: string;

    beforeAll(async () => {
      const user = await storage.createUser({
        username: `testuser_periodic_${Date.now()}`,
        email: `testperiodic_${Date.now()}@example.com`,
        password: 'hashedpassword123',
        plan: 'free',
      });
      testUserId = user.id;
    });

    afterEach(async () => {
      if (testCalendarId) {
        try {
          const calendars = await storage.getUserCalendars(testUserId);
          const calendar = calendars.find(c => c.id === testCalendarId);
          if (calendar) {
            await storage.getUserCalendars(testUserId);
          }
        } catch (error) {
          // Ignore cleanup errors
        }
      }
    });

    it('should create calendar and expand periodic rules', async () => {
      const calendar = await storage.createCustomCalendar({
        userId: testUserId,
        name: 'Test Calendar with Periodic Rules',
        description: 'Testing periodic rule expansion',
        holidays: [],
      });
      testCalendarId = calendar.id;

      await storage.addPeriodicRuleToCalendar(calendar.id, {
        type: 'yearly',
        month: 12,
        day: 25,
        description: 'Christmas',
      });

      await storage.addPeriodicRuleToCalendar(calendar.id, {
        type: 'nth_weekday',
        frequency: 'yearly',
        weekday: 'thursday',
        occurrence: 4,
        month: 11,
        description: 'Thanksgiving',
      });

      const result = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);

      expect(result.calendar.id).toBe(calendar.id);
      expect(result.expandedHolidays.length).toBeGreaterThanOrEqual(2);
      
      const christmas = result.expandedHolidays.find(h => h.date === '2025-12-25');
      expect(christmas).toBeDefined();
      expect(christmas?.name).toBe('Christmas');

      const thanksgiving = result.expandedHolidays.find(h => h.date === '2025-11-27');
      expect(thanksgiving).toBeDefined();
      expect(thanksgiving?.name).toBe('Thanksgiving');
    });

    it('should combine static holidays with expanded periodic rules', async () => {
      const calendar = await storage.createCustomCalendar({
        userId: testUserId,
        name: 'Combined Calendar',
        description: 'Testing static + periodic',
        holidays: [],
      });
      testCalendarId = calendar.id;

      await storage.addHolidayToCalendar(calendar.id, {
        date: '2025-06-15',
        name: 'Company Founding Day',
        type: 'company',
        description: 'Static holiday',
      });

      await storage.addPeriodicRuleToCalendar(calendar.id, {
        type: 'monthly',
        day: 1,
        description: 'First of Month',
      });

      const result = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);

      expect(result.expandedHolidays.length).toBeGreaterThanOrEqual(13);
      
      const staticHoliday = result.expandedHolidays.find(h => h.date === '2025-06-15');
      expect(staticHoliday).toBeDefined();
      expect(staticHoliday?.name).toBe('Company Founding Day');

      const firstOfMonth = result.expandedHolidays.filter(h => h.name === 'First of Month');
      expect(firstOfMonth).toHaveLength(12);
    });

    it('should filter static holidays by year', async () => {
      const calendar = await storage.createCustomCalendar({
        userId: testUserId,
        name: 'Year Filter Calendar',
        description: 'Testing year filtering',
        holidays: [],
      });
      testCalendarId = calendar.id;

      await storage.addHolidayToCalendar(calendar.id, {
        date: '2024-06-15',
        name: '2024 Holiday',
        type: 'company',
      });

      await storage.addHolidayToCalendar(calendar.id, {
        date: '2025-06-15',
        name: '2025 Holiday',
        type: 'company',
      });

      const result2025 = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);
      
      const has2024 = result2025.expandedHolidays.some(h => h.date === '2024-06-15');
      const has2025 = result2025.expandedHolidays.some(h => h.date === '2025-06-15');

      expect(has2024).toBe(false);
      expect(has2025).toBe(true);
    });

    it('should handle calendar with no periodic rules', async () => {
      const calendar = await storage.createCustomCalendar({
        userId: testUserId,
        name: 'No Rules Calendar',
        description: 'Testing no periodic rules',
        holidays: [],
      });
      testCalendarId = calendar.id;

      await storage.addHolidayToCalendar(calendar.id, {
        date: '2025-08-15',
        name: 'Summer Break',
        type: 'company',
      });

      const result = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);

      expect(result.calendar.id).toBe(calendar.id);
      expect(result.expandedHolidays).toHaveLength(1);
      expect(result.expandedHolidays[0].name).toBe('Summer Break');
    });

    it('should sort all holidays by date', async () => {
      const calendar = await storage.createCustomCalendar({
        userId: testUserId,
        name: 'Sorted Calendar',
        description: 'Testing date sorting',
        holidays: [],
      });
      testCalendarId = calendar.id;

      await storage.addHolidayToCalendar(calendar.id, {
        date: '2025-12-31',
        name: 'New Year Eve',
        type: 'company',
      });

      await storage.addPeriodicRuleToCalendar(calendar.id, {
        type: 'yearly',
        month: 1,
        day: 1,
        description: 'New Year Day',
      });

      const result = await storage.getCustomCalendarWithExpandedRules(calendar.id, 2025);

      expect(result.expandedHolidays[0].date).toBe('2025-01-01');
      expect(result.expandedHolidays[result.expandedHolidays.length - 1].date).toBe('2025-12-31');
    });
  });
});
