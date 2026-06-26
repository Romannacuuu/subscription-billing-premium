import { NotificationChannel } from '../Models/User';
import { INotifier } from './INotifier';
import {
  EmailNotification,
  SMSNotification,
  PushNotification,
} from './NotificationChannels';

/**
 * Factory Method - Crea el canal de notificación según preferencia del usuario.
 * Open/Closed: nuevos canales (ej. WhatsApp) se agregan sin modificar clientes.
 */
export class NotificationFactory {
  static create(channel: NotificationChannel): INotifier {
    switch (channel) {
      case 'email':
        return new EmailNotification();
      case 'sms':
        return new SMSNotification();
      case 'push':
        return new PushNotification();
      default:
        return new EmailNotification();
    }
  }
}
