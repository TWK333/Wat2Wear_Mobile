import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Colors from "../../../constants/Colors";
import Fonts from "../../../constants/Fonts";
import { useCallback, useEffect, useState } from "react";
import handleErrorResponse from "../../../util/handleErrorResponse";
import { API } from "../../../config/API";
import { apiService } from "../../../services/APIService";
import { NotificationType } from "../../../types/NotificationType";
import NotificationCard from "../../../components/NotificationCard";
import HeaderWithTitle from "../../../components/Header/HeaderWithTitle";

// Mock notification data - in a real app, this would come from an API or state management
const notifications: NotificationType[] = [
  {
    id: 1,
    userId: 101,
    scheduleId: 1001,
    oneSignalId: "8f7e6d5c-4b3a-2918-7654-321098fedcba",
    type: "outfit_reminder",
    title: "Your Outfit is Ready!",
    message: "Don't forget your casual Friday outfit for today's meeting.",
    isRead: false,
    refreshToken:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEwMSwiaWF0IjoxNzI0MTg0MDAwfQ.abc123",
    createdAt: new Date("2024-08-20T09:00:00Z") as any,
    deletedAt: null as any,
    updatedAt: new Date("2024-08-20T09:00:00Z") as any,
    sentAt: new Date("2024-08-20T09:05:00Z") as any,
  },
  {
    id: 2,
    userId: 102,
    scheduleId: 1002,
    oneSignalId: "9a8b7c6d-5e4f-3827-9876-543210abcdef",
    type: "weather",
    title: "Weather Alert",
    message:
      "Rain expected today. Consider bringing an umbrella and wearing waterproof shoes.",
    isRead: true,
    refreshToken:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEwMiwiaWF0IjoxNzI0MTg0MDAwfQ.def456",
    createdAt: new Date("2024-08-20T07:30:00Z") as any,
    deletedAt: null as any,
    updatedAt: new Date("2024-08-20T08:15:00Z") as any,
    sentAt: new Date("2024-08-20T07:35:00Z") as any,
  },
  {
    id: 3,
    userId: 101,
    scheduleId: 1003,
    oneSignalId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    type: "laundry_reminder",
    title: "Laundry Day Reminder",
    message: "Your favorite jeans need washing. Plan your outfits accordingly!",
    isRead: false,
    refreshToken:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEwMSwiaWF0IjoxNzI0MTg0MDAwfQ.ghi789",
    createdAt: new Date("2024-08-19T20:00:00Z") as any,
    deletedAt: null as any,
    updatedAt: new Date("2024-08-19T20:00:00Z") as any,
    sentAt: new Date("2024-08-19T20:05:00Z") as any,
  },
  {
    id: 4,
    userId: 103,
    scheduleId: 1004,
    oneSignalId: "b2c3d4e5-f6a7-8901-bcde-f23456789012",
    type: "outfit_suggestion",
    title: "New Outfit Suggestion",
    message:
      "Based on your style preferences, we've created a new business casual look for you.",
    isRead: true,
    refreshToken:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEwMywiaWF0IjoxNzI0MTg0MDAwfQ.jkl012",
    createdAt: new Date("2024-08-18T14:20:00Z") as any,
    deletedAt: null as any,
    updatedAt: new Date("2024-08-18T16:45:00Z") as any,
    sentAt: new Date("2024-08-18T14:25:00Z") as any,
  },
];

const NotificationsScreen = () => {
  // State
  const [notification, setNotifications] = useState<NotificationType[]>([]);

  useEffect(() => {
    getNotificationData();
  }, []);

  const getNotificationData = () => {
    apiService
      .get(API.notifications.list)
      .then((response) => {
        if (response.status === 200) {
          // Handle successful response
          console.log(response.data.data);
          // setNotifications(response.data.data);
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      });
  };

  const markAsRead = useCallback((notificationId: number) => {
    apiService
      .patch(
        API.notifications.markAsRead.replace(":id", notificationId.toString()),
        {}
      )
      .then((response) => {
        if (response.status === 200) {
          // Handle successful response

          setNotifications((prev) =>
            prev.map((notification) =>
              notification.id === notificationId
                ? { ...notification, isRead: true }
                : notification
            )
          );
        }
      })
      .catch((error) => {
        handleErrorResponse(error);
      });
  }, []);

  return (
    <View style={{ backgroundColor: Colors.background, flex: 1 }}>
      <View style={{ paddingHorizontal: 13 }}>
        <HeaderWithTitle title={"Notifications"} />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHeader}>Today</Text>
        <View style={styles.notificationsList}>
          {notifications.slice(0, 2).map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={markAsRead}
            />
          ))}
        </View>
        <Text style={styles.sectionHeader}>Previous</Text>
        <View style={styles.notificationsList}>
          {notifications.slice(2).map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={markAsRead}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 13,
  },
  sectionHeader: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
    marginBottom: 8,
    marginTop: 8,
  },
  notificationsList: {
    gap: 12,
    marginBottom: 16,
  },
});

export default NotificationsScreen;
