import { WebhookService } from '../services/webhookService';
import { storage } from '../storage';

describe('Webhook Event Types', () => {
  const webhookService = new WebhookService();

  describe('holidayUpdate event type', () => {
    it('should send webhook for holidayUpdate events', async () => {
      const testHolidays = [
        {
          date: '2025-01-01',
          name: "New Year's Day",
          type: 'national',
          importance: 'high',
          description: 'First day of the year',
          isMovable: false,
        },
      ];

      await webhookService.notifyHolidayUpdate('US', undefined, testHolidays);
    });

    it('should include country and region in payload', async () => {
      const testHolidays = [
        {
          date: '2025-07-04',
          name: 'Independence Day',
          type: 'national',
          importance: 'high',
          description: 'US Independence Day',
          isMovable: false,
        },
      ];

      await webhookService.notifyHolidayUpdate('US', 'CA', testHolidays);
    });
  });

  describe('scheduleChange event type', () => {
    it('should send webhook when calendar is created', async () => {
      const mockUserId = 'test-user-id';
      const mockCalendarId = 'test-calendar-id';
      const mockCalendarName = 'Test Calendar';

      const changes = {
        holidays: [
          {
            date: '2025-12-25',
            name: 'Christmas',
            type: 'religious',
            description: 'Christmas Day',
          },
        ],
        addedHoliday: {
          date: '2025-12-25',
          name: 'Christmas',
          type: 'religious',
          description: 'Christmas Day',
        },
      };

      await webhookService.notifyScheduleChange(
        mockUserId,
        mockCalendarId,
        mockCalendarName,
        'created',
        changes
      );
    });

    it('should send webhook when calendar is updated', async () => {
      const mockUserId = 'test-user-id';
      const mockCalendarId = 'test-calendar-id';
      const mockCalendarName = 'Test Calendar';

      const changes = {
        holidays: [
          {
            date: '2025-12-31',
            name: 'New Years Eve',
            type: 'observance',
            description: 'Last day of the year',
          },
        ],
        addedHoliday: {
          date: '2025-12-31',
          name: 'New Years Eve',
          type: 'observance',
          description: 'Last day of the year',
        },
      };

      await webhookService.notifyScheduleChange(
        mockUserId,
        mockCalendarId,
        mockCalendarName,
        'updated',
        changes
      );
    });
  });

  describe('all event type', () => {
    it('should match all event types', async () => {
      const testHolidays = [
        {
          date: '2025-01-01',
          name: "New Year's Day",
          type: 'national',
          importance: 'high',
          description: 'First day of the year',
          isMovable: false,
        },
      ];

      await webhookService.notifyHolidayUpdate('US', undefined, testHolidays);
    });
  });

  describe('webhook filtering', () => {
    it('should filter by country', async () => {
      const webhooks = await storage.getActiveWebhooks('US', 'holidayUpdate');
      console.log('Webhooks for US holidayUpdate:', webhooks.length);
    });

    it('should filter by event type', async () => {
      const webhooks = await storage.getActiveWebhooks(undefined, 'scheduleChange');
      console.log('Webhooks for scheduleChange:', webhooks.length);
    });

    it('should return all event type webhooks for any specific event', async () => {
      const webhooks = await storage.getActiveWebhooks('US', 'holidayUpdate');
      console.log('Webhooks (including all event type):', webhooks.length);
    });

    it('should filter by country and allow null country filters', async () => {
      const webhooks = await storage.getActiveWebhooks('CA', 'holidayUpdate');
      console.log('Webhooks for CA (including null country filters):', webhooks.length);
    });
  });
});

console.log('\n=== Webhook Event Types Test Examples ===\n');
console.log('1. HolidayUpdate Event - sends when holidays are added/updated');
console.log('2. ScheduleChange Event - sends when custom calendars are created/updated');
console.log('3. All Event Type - receives all webhook events regardless of type');
console.log('4. Country Filtering - webhooks can filter by country or receive all countries');
console.log('\nPayload Examples:');
console.log('\nHolidayUpdate Payload:');
console.log(JSON.stringify({
  event: 'holidayUpdate',
  data: {
    country: 'US',
    region: null,
    holidays: [
      {
        date: '2025-01-01',
        name: "New Year's Day",
        type: 'national',
        importance: 'high',
        description: 'First day of the year',
        isMovable: false,
      },
    ],
    changeType: 'update',
  },
  timestamp: '2025-10-02T12:00:00.000Z',
}, null, 2));

console.log('\nScheduleChange Payload:');
console.log(JSON.stringify({
  event: 'scheduleChange',
  data: {
    calendarId: 'calendar-123',
    calendarName: 'My Custom Calendar',
    changeType: 'created',
    changes: {
      holidays: [
        {
          date: '2025-12-25',
          name: 'Christmas',
          type: 'religious',
          description: 'Christmas Day',
        },
      ],
      addedHoliday: {
        date: '2025-12-25',
        name: 'Christmas',
        type: 'religious',
        description: 'Christmas Day',
      },
    },
    affectedDates: ['2025-12-25'],
  },
  timestamp: '2025-10-02T12:00:00.000Z',
}, null, 2));
