export interface NotificationRecord {
  id: string;
  title: string;
  priority: 'LOW' | 'NORMAL' | 'URGENT';
  read: boolean;
}
