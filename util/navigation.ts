import { router } from "expo-router";

export const navigation = {
  // Authentication Routes
  auth: {
    login: () => router.replace("/(auth)"),
    register: () => router.replace("/(auth)/Register"),
    forgotPassword: () => router.replace("/(auth)/ForgotPassword"),
    resetPassword: () => router.replace("/(auth)"),
    logout: () => router.replace("../(auth)"),
  },

  // Main App Routes
  app: {
    home: () => router.replace("/"),
    tabs: () => router.replace("../(tabs)"),
    profile: () => router.replace("/(app)/(tabs)/ProfilesScreen"),
    wardrobe: () => router.replace("/(app)/(tabs)/WardrobeScreen"),
    outfitPlanner: () => router.replace("/(app)/(tabs)/OutfitPlannerScreen"),
    favourites: () => router.replace("/(app)/(tabs)/FavouritesScreen"),
  },

  // Push Navigation
  push: {
    home: () => router.push("/"),
    notifications: () => router.push("../../../(app)/notifications"),
    wardrobeDetails: (id: string) => router.push(`../../(app)/wardrobe/${id}`),
  },

  // Utility Methods
  goBack: () => router.back(),

  // Conditional Navigation
  navigateAfterAuth: (isAuthenticated: boolean) => {
    if (isAuthenticated) {
      router.replace("../(tabs)");
    } else {
      router.replace("../(auth)");
    }
  },
};
