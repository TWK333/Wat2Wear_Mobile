import { Tabs } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import Header from "../../../components/Header/Header";
import Colors from "../../../constants/Colors";
import Fonts from "../../../constants/Fonts";
import { getTabIcon } from "../../../util/getTabIcon";

export default function TabLayout() {
  return (
    <>
      <Header />
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabContainer,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.neutralGray,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarHideOnKeyboard: true,
          tabBarIcon: ({ focused, color }) => {
            return getTabIcon(route.name, focused, color);
          },
          tabBarButton: (props: any) => (
            <TouchableOpacity {...props} style={props.style} />
          ),
        })}>
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="WardrobeScreen" options={{ title: "Wardrobe" }} />
        <Tabs.Screen
          name="OutfitPlannerScreen"
          options={{
            title: "",
          }}
        />
        <Tabs.Screen
          name="FavouritesScreen"
          options={{ title: "Favourites" }}
        />
        <Tabs.Screen name="ProfilesScreen" options={{ title: "Profiles" }} />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    height: 110,
    paddingTop: 24,
    paddingHorizontal: 16,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    boxShadow: `0 -4px 10px ${Colors.blackShadow}`,
  },
  tabBarLabel: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 10,
  },
});
