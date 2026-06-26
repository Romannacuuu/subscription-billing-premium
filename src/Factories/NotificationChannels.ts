import { INotifier } from './INotifier';

export class EmailNotification implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`[EMAIL] To: ${to} | Subject: ${subject}`);
    console.log(`         Body: ${body}`);
  }

  getChannel(): string {
    return 'email';
  }
}

export class SMSNotification implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`[SMS] To: ${to} | ${subject}: ${body}`);
  }

  getChannel(): string {
    return 'sms';
  }
}

export class PushNotification implements INotifier {
  send(to: string, subject: string, body: string): void {
    console.log(`[PUSH] To: ${to} | ${subject}: ${body}`);
  }

  getChannel(): string {
    return 'push';
  }
}
