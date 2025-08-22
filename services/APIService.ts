import axios from "axios";
import { getSecureData, setSecureData } from "./SecureStorageService";
import { SecureStorageKey } from "../config/SecureStorageKey";
import { API } from "../config/API";
import handleErrorResponse from "../util/handleErrorResponse";
import Constant from "expo-constants";
import { clearData } from "./AsyncStorageService";
import { router } from "expo-router";
import { setLogout } from "../redux/common";
import { store } from "../redux";
import { navigation } from "../util/navigation";

const { dispatch } = store;

const API_ENDPOINTS = Constant?.expoConfig?.extra?.apiUrl;

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_ENDPOINTS,
  headers: {
    "Content-Type": "application/json",
  },
});

const MAX_RETRY_ATTEMPTS = 3;

const logoutUser = async () => {
  // Clear all stored tokens
  await setSecureData(SecureStorageKey.ACCESS_TOKEN, null);
  await setSecureData(SecureStorageKey.REFRESH_TOKEN, null);
  await clearData();
  dispatch(setLogout(true));
  navigation.auth.login();
};

const getNewToken = async () => {
  const refreshToken = await getSecureData(SecureStorageKey.REFRESH_TOKEN);

  if (!refreshToken) throw new Error("No Authorization");

  return axios
    .post(
      API_ENDPOINTS + API.auth.refresh,
      {},
      { headers: { Authorization: `Bearer ${refreshToken}` } }
    )
    .then(async (response) => {
      if (response.status === 201) {
        await setSecureData(
          SecureStorageKey.ACCESS_TOKEN,
          response.data.data.accessToken
        );
        await setSecureData(
          SecureStorageKey.REFRESH_TOKEN,
          response.data.data.refreshToken
        );
        return response.data.data.accessToken;
      }
      throw new Error("Invalid token refresh response");
    })
    .catch((error) => {
      throw error;
    });
};

// Request interceptor
api.interceptors.request.use(async (config) => {
  const accessToken = await getSecureData(SecureStorageKey.ACCESS_TOKEN);

  if (!!accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  if (config.headers["x-has-image-upload"]) {
    config.headers["Content-Type"] = "multipart/form-data";
  }

  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 errors with token refresh and retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Initialize retry count if not present
      if (!originalRequest.retryCount) {
        originalRequest.retryCount = 0;
      }

      // Check if we've exceeded max retry attempts
      if (originalRequest.retryCount > MAX_RETRY_ATTEMPTS) {
        console.log(
          "Max retry attempts reached for 401 error - logging out user"
        );
        await logoutUser();
        return Promise.reject(error);
      }

      try {
        const token = await getNewToken();

        if (token) {
          // Increment retry count
          originalRequest.retryCount++;

          // Update authorization header
          originalRequest.headers.Authorization = `Bearer ${token}`;

          // Retry the original request
          return api.request(originalRequest);
        }
      } catch (tokenError) {
        console.log("Token refresh failed:", tokenError);
        // Handle token refresh failure (e.g., redirect to login)
        handleErrorResponse(tokenError);
        await logoutUser();
        return Promise.reject(tokenError);
      }
    }

    // Handle other errors
    handleErrorResponse(error);
    return Promise.reject(error);
  }
);

// API functions
export const apiService = {
  // GET request
  get: async (path: string, params?: any) => {
    try {
      const response = await api.get(path, { params: params || undefined });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // POST request
  post: async (path: string, data: any, params?: any, optionHeaders?: any) => {
    try {
      const response = await api.post(path, data, {
        headers: optionHeaders || undefined,
        params: params || undefined,
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // PATCH request
  patch: async (path: string, data: any, params?: any, optionHeaders?: any) => {
    try {
      const response = await api.patch(path, data, {
        headers: optionHeaders || undefined,
        params: params || undefined,
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  // DELETE request
  delete: async (path: string, params?: any, optionHeaders?: any) => {
    try {
      const response = await api.delete(path, {
        headers: optionHeaders || undefined,
        params: params || undefined,
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default api;
