import { storage } from "../storage";
import type { WebhookSubscription } from "@shared/schema";
import crypto from "crypto";

interface WebhookPayload {
  event: string;
  data: any;
  timestamp: string;
}

export class WebhookService {
  async sendWebhook(subscription: WebhookSubscription, payload: WebhookPayload): Promise<boolean> {
    try {
      // Get the decrypted secret for HMAC signing
      const decryptedSecret = await storage.getDecryptedWebhookSecret(subscription.id);
      if (!decryptedSecret) {
        console.error('Failed to decrypt webhook secret for subscription:', subscription.id);
        return false;
      }

      const signature = this.generateSignature(JSON.stringify(payload), decryptedSecret);
      
      const response = await fetch(subscription.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Webhook-Signature': `sha256=${signature}`,
          'X-Webhook-Event': payload.event,
        },
        body: JSON.stringify(payload),
      });

      return response.ok;
    } catch (error) {
      console.error('Webhook delivery failed:', error);
      return false;
    }
  }

  async notifyHolidayUpdate(country: string, region: string | undefined, holidays: any[]): Promise<void> {
    const webhooks = await storage.getActiveWebhooks(country, 'holidayUpdate');
    
    if (webhooks.length === 0) {
      return;
    }

    const payload: WebhookPayload = {
      event: 'holidayUpdate',
      data: {
        country,
        region: region || null,
        holidays: holidays.map(h => ({
          date: h.date,
          name: h.name,
          type: h.type,
          importance: h.importance,
          description: h.description,
          isMovable: h.isMovable,
        })),
        changeType: 'update',
      },
      timestamp: new Date().toISOString(),
    };

    const deliveryPromises = webhooks.map(webhook => this.sendWebhook(webhook, payload));
    
    try {
      await Promise.allSettled(deliveryPromises);
    } catch (error) {
      console.error('Error sending holidayUpdate webhooks:', error);
    }
  }

  async notifyScheduleChange(userId: string, calendarId: string, calendarName: string, changeType: 'created' | 'updated', changes: any): Promise<void> {
    const webhooks = await storage.getActiveWebhooks(undefined, 'scheduleChange');
    
    const userWebhooks = webhooks.filter(webhook => webhook.userId === userId);
    
    if (userWebhooks.length === 0) {
      return;
    }

    const payload: WebhookPayload = {
      event: 'scheduleChange',
      data: {
        calendarId,
        calendarName,
        changeType,
        changes,
        affectedDates: changes.holidays?.map((h: any) => h.date) || [],
      },
      timestamp: new Date().toISOString(),
    };

    const deliveryPromises = userWebhooks.map(webhook => this.sendWebhook(webhook, payload));
    
    try {
      await Promise.allSettled(deliveryPromises);
    } catch (error) {
      console.error('Error sending scheduleChange webhooks:', error);
    }
  }

  private generateSignature(payload: string, secret: string): string {
    return crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('hex');
  }

  async verifyWebhookSignature(payload: string, signature: string, subscriptionId: string): Promise<boolean> {
    try {
      // Get the decrypted secret for HMAC verification
      const decryptedSecret = await storage.getDecryptedWebhookSecret(subscriptionId);
      if (!decryptedSecret) {
        return false;
      }

      // Remove 'sha256=' prefix if present
      const cleanSignature = signature.startsWith('sha256=') ? signature.slice(7) : signature;
      
      const expectedSignature = this.generateSignature(payload, decryptedSecret);
      return crypto.timingSafeEqual(
        Buffer.from(cleanSignature, 'hex'),
        Buffer.from(expectedSignature, 'hex')
      );
    } catch (error) {
      console.error('Webhook signature verification failed:', error);
      return false;
    }
  }

  // Static method for middleware use
  static async verifySignature(payload: string, signature: string, subscriptionId: string): Promise<boolean> {
    const webhookService = new WebhookService();
    return await webhookService.verifyWebhookSignature(payload, signature, subscriptionId);
  }
}
