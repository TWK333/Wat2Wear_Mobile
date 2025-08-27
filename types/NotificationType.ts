export type NotificationType = {
  id: string;
  userId: string;
  scheduleId: string;
  oneSignalId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  refreshToken: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  sentAt: string;
};

export type NotificationCardProps = {
  notification: NotificationType;
  onMarkAsRead: (id: number) => void;
};
