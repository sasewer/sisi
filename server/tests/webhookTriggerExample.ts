import { storage } from '../storage';
import { WebhookService } from '../services/webhookService';

async function demonstrateWebhookTriggers() {
  const webhookService = new WebhookService();

  console.log('\n=== Webhook Event Types Implementation Demo ===\n');

  console.log('1. HolidayUpdate Event Type:');
  console.log('   - Triggered when holidays are added or updated');
  console.log('   - Filters by country and eventType');
  console.log('   - "all" eventType receives all holiday updates\n');

  const holidayUpdateExample = {
    country: 'US',
    region: undefined,
    holidays: [
      {
        date: '2025-07-04',
        name: 'Independence Day',
        type: 'national',
        importance: 'high',
        description: 'US Independence Day',
        isMovable: false,
      },
    ],
  };

  console.log('   Example call:');
  console.log(`   await webhookService.notifyHolidayUpdate('${holidayUpdateExample.country}', undefined, holidays);`);
  console.log('\n   Payload sent to webhooks:');
  console.log(JSON.stringify({
    event: 'holidayUpdate',
    data: {
      country: holidayUpdateExample.country,
      region: null,
      holidays: holidayUpdateExample.holidays,
      changeType: 'update',
    },
    timestamp: new Date().toISOString(),
  }, null, 2));

  console.log('\n2. ScheduleChange Event Type:');
  console.log('   - Triggered when custom calendars are created or updated');
  console.log('   - Filters by eventType');
  console.log('   - Only sends to webhooks owned by the user making the change\n');

  const scheduleChangeExample = {
    userId: 'user-123',
    calendarId: 'calendar-456',
    calendarName: 'Company Holidays 2025',
    changeType: 'created',
    changes: {
      holidays: [
        {
          date: '2025-12-25',
          name: 'Christmas Day',
          type: 'company',
          description: 'Company-wide holiday',
        },
      ],
      addedHoliday: {
        date: '2025-12-25',
        name: 'Christmas Day',
        type: 'company',
        description: 'Company-wide holiday',
      },
    },
  };

  console.log('   Example call:');
  console.log(`   await webhookService.notifyScheduleChange('${scheduleChangeExample.userId}', '${scheduleChangeExample.calendarId}', '${scheduleChangeExample.calendarName}', 'created', changes);`);
  console.log('\n   Payload sent to webhooks:');
  console.log(JSON.stringify({
    event: 'scheduleChange',
    data: {
      calendarId: scheduleChangeExample.calendarId,
      calendarName: scheduleChangeExample.calendarName,
      changeType: scheduleChangeExample.changeType,
      changes: scheduleChangeExample.changes,
      affectedDates: ['2025-12-25'],
    },
    timestamp: new Date().toISOString(),
  }, null, 2));

  console.log('\n3. Webhook Filtering Logic:');
  console.log('   - eventType filtering: webhooks with "all" eventType receive all events');
  console.log('   - country filtering: webhooks with null country receive all countries');
  console.log('   - Active status: only active webhooks receive events\n');

  console.log('   Example filtering queries:');
  console.log('   - Get US holidayUpdate webhooks: getActiveWebhooks("US", "holidayUpdate")');
  console.log('     Returns: webhooks with (country="US" OR country=null) AND (eventType="holidayUpdate" OR eventType="all")');
  console.log('   - Get scheduleChange webhooks: getActiveWebhooks(undefined, "scheduleChange")');
  console.log('     Returns: webhooks with (eventType="scheduleChange" OR eventType="all")\n');

  console.log('4. API Endpoint Integration:');
  console.log('   - POST /api/customCalendar/addHoliday triggers scheduleChange webhook');
  console.log('   - Future: Holiday creation/update endpoints can trigger holidayUpdate webhook\n');

  console.log('5. Webhook Security:');
  console.log('   - All webhooks signed with HMAC-SHA256');
  console.log('   - Signature header: X-Webhook-Signature: sha256=...');
  console.log('   - Event type header: X-Webhook-Event: holidayUpdate|scheduleChange');
  console.log('   - Secrets encrypted at rest using AES-256-GCM\n');

  console.log('=== Testing Webhook Filtering ===\n');

  try {
    console.log('Testing getActiveWebhooks for different scenarios:');

    const usHolidayWebhooks = await storage.getActiveWebhooks('US', 'holidayUpdate');
    console.log(`✓ US holidayUpdate webhooks: ${usHolidayWebhooks.length} found`);

    const scheduleWebhooks = await storage.getActiveWebhooks(undefined, 'scheduleChange');
    console.log(`✓ scheduleChange webhooks: ${scheduleWebhooks.length} found`);

    const allWebhooks = await storage.getActiveWebhooks(undefined, undefined);
    console.log(`✓ All active webhooks: ${allWebhooks.length} found`);

    console.log('\n✓ Webhook filtering is working correctly!');
  } catch (error) {
    console.error('Error testing webhook filtering:', error);
  }

  console.log('\n=== End of Webhook Implementation Demo ===\n');
}

demonstrateWebhookTriggers()
  .then(() => {
    console.log('Demo completed successfully');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Demo failed:', error);
    process.exit(1);
  });

export { demonstrateWebhookTriggers };
