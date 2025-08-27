export const API = {
  // Authentication endpoints
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    refresh: "/auth/refresh",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    logout: "/auth/logout",
    googleLogin: "/auth/google/login",
    facebookLogin: "/auth/facebook/login",
  },

  // User management
  users: {
    list: "/users",
    create: "/users",
    getById: "/users/profiles",
    update: "/users",
    delete: "/users/delete-account",
  },

  // Clothing items management
  clothingItems: {
    list: "/clothing-items",
    create: "/clothing-items",
    getById: "/clothing-items/:id",
    update: "/clothing-items/:id",
    delete: "/clothing-items/:id",
    totals: "/clothing-items/totals",
  },

  // Outfits management
  outfits: {
    list: "/outfits",
    create: "/outfits",
    getById: "/outfits/:id",
    update: "/outfits/:id",
    delete: "/outfits/:id",
    totals: "/outfits/totals",
  },

  // Outfit schedules
  outfitSchedules: {
    list: "/outfit-schedules",
    create: "/outfit-schedules/:outfitId",
    getById: "/outfit-schedules/:id",
    getByUser: "/outfit-schedules/user/all",
    getByUserAndDate: "/outfit-schedules/user/:date",
    update: "/outfit-schedules/:id/update/:outfitId",
    delete: "/outfit-schedules/:id",
  },

  // Weather forecasts
  weatherForecasts: {
    getDaily: "/weather-forecasts",
  },

  // User settings
  userSettings: {
    getById: "/user-settings",
    update: "/user-settings",
  },

  // Notifications
  notifications: {
    list: "/notifications",
    create: "/notifications",
    getById: "/notifications/:id",
    markAsRead: "/notifications/:id",
    cancelNotification: "/notifications/cancelNotification",
  },

  // File upload
  upload: {
    uploadImage: "/upload",
    replaceImage: "/upload/replace/:fileId",
    deleteImage: "/upload/delete/:fileId",
  },

  // Background removal
  backgroundRemoval: {
    removeBackground: "/background-removal",
  },

  // Vision/AI
  vision: {
    detect: "/vision/detect",
  },

  // Enums
  enums: {
    list: "/enums",
  },
};
