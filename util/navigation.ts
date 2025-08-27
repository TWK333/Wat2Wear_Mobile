import { router } from "expo-router";

export const navigation = {
  // Authentication Routes
  auth: {
    login: () => router.replace("/(auth)"),
    register: () => router.replace("/(auth)/Register"),
    forgotPassword: () => router.replace("/(auth)/ForgotPassword"),
    resetPassword: (token: string) =>
      router.push(`/(auth)/ResetPassword?token=${token}`),
    logout: () => router.replace("/(auth)"),
  },

  // Main App Routes
  app: {
    home: () => router.replace("/(app)/(tabs)"),
    tabs: () => router.replace("/(app)/(tabs)"),
    profile: () => router.replace("/(app)/(tabs)/ProfilesScreen"),
    wardrobe: () => router.replace("/(app)/(tabs)/WardrobeScreen"),
    outfitPlanner: () => router.replace("/(app)/(tabs)/OutfitPlannerScreen"),
    favourites: () => router.replace("/(app)/(tabs)/FavouritesScreen"),
  },

  // Push Navigation
  push: {
    home: () => router.push("/(app)/(tabs)"),
    notifications: () => router.push("/(app)/notifications"),
    wardrobeDetails: (id: string, isOutfit?: boolean) =>
      router.push(`/(app)/wardrobe/${id}?isOutfit=${isOutfit ?? false}`),
  },

  // Utility Methods
  goBack: () => router.back(),

  // Conditional Navigation
  navigateAfterAuth: (isAuthenticated: boolean) => {
    if (isAuthenticated) {
      router.replace("/(app)/(tabs)");
    } else {
      router.replace("/(auth)");
    }
  },
};
