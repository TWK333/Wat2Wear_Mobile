import { Timestamp } from "react-native-reanimated/lib/typescript/commonTypes";

export type NotificationType = {
  id: number;
  userId: number;
  scheduleId: number;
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
