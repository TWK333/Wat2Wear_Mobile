import { View, StyleSheet, TouchableOpacity } from "react-native";
import Logo from "../../assets/icons/IconLogo";
import IconNotification from "../../assets/icons/IconNotifications";
import Colors from "../../constants/Colors";
import { navigation } from "../../util/navigation";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "../../redux";
import { createStructuredSelector } from "reselect";
import { useMemo } from "react";

const notificationSelector = createStructuredSelector(
  {
    notificationData: (state: RootState) =>
      state.notifications?.notificationValues ?? [],
  },
  createSelector
);

export default function Header() {
  // Redux
  const { notificationData } = useSelector(notificationSelector);

  const isNewNotification = useMemo(() => {
    return notificationData.some((n) => !n.isRead);
  }, [notificationData]);

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.app.tabs()}>
        <Logo width={57} height={42} />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.push.notifications()}>
        <IconNotification width={24} height={22} />
        {isNewNotification && (
          <View
            style={{
              width: 10,
              height: 10,
              backgroundColor: Colors.warning,
              borderRadius: 8,
              position: "absolute",
              top: 0,
              right: 0,
            }}></View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: Colors.background,
  },
});
