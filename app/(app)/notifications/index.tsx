import { SectionList, StyleSheet, Text, View } from "react-native";
import Colors from "../../../constants/Colors";
import Fonts from "../../../constants/Fonts";
import { useCallback, useMemo } from "react";
import { API } from "../../../config/API";
import { apiService } from "../../../services/APIService";
import NotificationCard from "../../../components/NotificationCard";
import HeaderWithTitle from "../../../components/Header/HeaderWithTitle";
import { RootState } from "../../../redux";
import { createSelector } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { createStructuredSelector } from "reselect";
import { setNotifications } from "../../../redux/notifications";
import { NotificationType } from "../../../types/NotificationType";
import { useToast } from "../../../providers/ToastProvider";

const notificationSelector = createStructuredSelector(
  {
    notificationData: (state: RootState) =>
      state.notifications?.notificationValues ?? [],
  },
  createSelector
);

// Helper function to check if a date is today
const isToday = (date: Date | string) => {
  const d = new Date(date);
  const today = new Date();
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
};

// Section data interface for SectionList
interface NotificationSection {
  title: string;
  data: NotificationType[];
}

const NotificationsScreen = () => {
  // Provider
  const { handleErrorResponse } = useToast();

  // Redux
  const dispatch = useDispatch();
  const { notificationData } = useSelector(notificationSelector);

  // Optimized update function that only updates the specific notification
  const updateNotificationRedux = useCallback(
    (notificationId: number, isRead: boolean) => {
      const updatedNotifications = notificationData.map((notification) =>
        +notification.id === notificationId
          ? { ...notification, isRead: isRead }
          : notification
      );
      dispatch(setNotifications(updatedNotifications));
    },
    [dispatch, notificationData]
  );

  const markAsRead = useCallback(
    (notificationId: number) => {
      // Optimistic update
      updateNotificationRedux(notificationId, true);

      apiService
        .patch(
          API.notifications.markAsRead.replace(
            ":id",
            notificationId.toString()
          ),
          {}
        )
        .catch((error) => {
          // Rollback on error
          updateNotificationRedux(notificationId, false);
          handleErrorResponse(error);
        });
    },
    [updateNotificationRedux]
  );

  // Memoized sections data for SectionList
  const sections = useMemo((): NotificationSection[] => {
    const todayNotifications = notificationData.filter((n) =>
      isToday(n.sentAt)
    );
    const previousNotifications = notificationData.filter(
      (n) => !isToday(n.sentAt)
    );

    const sectionsData: NotificationSection[] = [];

    if (todayNotifications.length > 0) {
      sectionsData.push({
        title: "Today",
        data: todayNotifications,
      });
    }

    if (previousNotifications.length > 0) {
      sectionsData.push({
        title: "Previous",
        data: previousNotifications,
      });
    }

    return sectionsData;
  }, [notificationData]);

  // Render item function for SectionList
  const renderItem = useCallback(
    ({ item }: { item: NotificationType }) => (
      <NotificationCard notification={item} onMarkAsRead={markAsRead} />
    ),
    [markAsRead]
  );

  // Render section header
  const renderSectionHeader = useCallback(
    ({ section }: { section: NotificationSection }) => (
      <Text style={styles.sectionHeader}>{section.title}</Text>
    ),
    []
  );

  // Key extractor for better performance
  const keyExtractor = useCallback((item: NotificationType) => item.id, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <HeaderWithTitle title={"Notifications"} />
      </View>

      <SectionList
        sections={sections}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={keyExtractor}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        stickySectionHeadersEnabled={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={10}
        getItemLayout={(data, index) => ({
          length: 112, // Approximate height of NotificationCard (100 + 12 gap)
          offset: 112 * index,
          index,
        })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 13,
  },
  listContent: {
    paddingHorizontal: 13,
    paddingBottom: 20,
  },
  sectionHeader: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.neutralGray,
    marginBottom: 8,
    marginTop: 16,
    backgroundColor: Colors.background,
  },
  separator: {
    height: 12,
  },
});

export default NotificationsScreen;
