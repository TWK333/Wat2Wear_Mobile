import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { NotificationCardProps } from "../../types/NotificationType";
import Fonts from "../../constants/Fonts";
import IconNotificationsCategory from "../../assets/icons/IconNotificationCategory";
import Colors from "../../constants/Colors";
import { memo } from "react";

const NotificationCard = ({
  notification,
  onMarkAsRead,
}: NotificationCardProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        {
          backgroundColor: notification.isRead
            ? Colors.white
            : Colors.transparency.lightBlue,
        },
      ]}
      onPress={() => onMarkAsRead(notification.id)}>
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <IconNotificationsCategory type={notification.type} />
        </View>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.notificationTitle}>{notification.title}</Text>
            <Text style={styles.notificationTime}>
              {/* {notification.sentAt.toString()} */}
              8.00 am
            </Text>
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

export default memo(NotificationCard);
