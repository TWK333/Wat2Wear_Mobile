import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { NotificationCardProps } from "../../types/NotificationType";
import Fonts from "../../constants/Fonts";
import IconNotificationsCategory from "../../assets/icons/IconNotificationCategory";
import Colors from "../../constants/Colors";
import { memo, useMemo, useCallback } from "react";

const NotificationCard = ({
  notification,
  onMarkAsRead,
}: NotificationCardProps) => {
  // Memoize time formatting to avoid recalculation on every render
  const time = useMemo(() => {
    const date = new Date(notification.sentAt);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [notification.sentAt]);

  // Memoize background color style to avoid object recreation
  const cardStyle = useMemo(
    () => [
      styles.notificationCard,
      {
        backgroundColor: notification.isRead
          ? Colors.white
          : Colors.transparency.lightBlue,
      },
    ],
    [notification.isRead]
  );

  // Memoize onPress callback to prevent unnecessary re-renders
  const handlePress = useCallback(() => {
    onMarkAsRead(+notification.id);
  }, [notification.id, onMarkAsRead]);

  return (
    <TouchableOpacity style={cardStyle} onPress={handlePress}>
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <IconNotificationsCategory type={notification.type} />
        </View>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.notificationTitle}>{notification.title}</Text>
            <Text style={styles.notificationTime}>{time}</Text>
          </View>
          <Text style={styles.notificationMessage}>{notification.message}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  notificationCard: {
    borderRadius: 12,
    boxShadow: `0 1px 2px ${Colors.blackShadow}`,
    minHeight: 100,
  },
  cardContent: {
    flexDirection: "row",
    padding: 13,
  },
  iconContainer: {
    height: 48,
    width: 48,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    backgroundColor: Colors.transparency.darkBlue,
    borderRadius: 24,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.dark,
  },
  notificationTime: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
    alignSelf: "center",
  },
  notificationMessage: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.gray,
  },
});

// Optimize memo comparison to only re-render when necessary props change
export default memo(NotificationCard, (prevProps, nextProps) => {
  return (
    prevProps.notification.id === nextProps.notification.id &&
    prevProps.notification.isRead === nextProps.notification.isRead &&
    prevProps.notification.sentAt === nextProps.notification.sentAt &&
    prevProps.notification.title === nextProps.notification.title &&
    prevProps.notification.message === nextProps.notification.message &&
    prevProps.notification.type === nextProps.notification.type &&
    prevProps.onMarkAsRead === nextProps.onMarkAsRead
  );
});
