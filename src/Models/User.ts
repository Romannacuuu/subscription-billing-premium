export interface User {
  id: string;
  name: string;
  email: string;
  notificationPreference: NotificationChannel;
  isPremium: boolean;
  createdAt: Date;
}

export type NotificationChannel = 'email' | 'sms' | 'push';

export interface CreateUserDto {
  name: string;
  email: string;
  notificationPreference?: NotificationChannel;
}
