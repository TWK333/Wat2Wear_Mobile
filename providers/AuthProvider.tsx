import { useSegments } from "expo-router";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, createStructuredSelector } from "reselect";
import { AsyncStorageKey } from "../config/AsyncStorageKey";
import { SecureStorageKey } from "../config/SecureStorageKey";
import { RootState } from "../redux";
import { setLogout } from "../redux/common";
import { clearData, getData, setData } from "../services/AsyncStorageService";
import { getSecureData, setSecureData } from "../services/SecureStorageService";
import { navigation } from "../util/navigation";
import { OneSignal } from "react-native-onesignal";
import { User } from "../types/UserType";
import { useToast } from "./ToastProvider";

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (
    accessToken: string,
    refreshToken: string,
    user: any
  ) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

const authSelector = createStructuredSelector(
  {
    isLogout: (state: RootState) => state.common.isLogout,
  },
  createSelector
);

export default function AuthProvider({ children }: { children: ReactNode }) {
  // Provider
  const { handleErrorResponse, handleSuccessResponse } = useToast();

  // Redux
  const dispatch = useDispatch();

  // State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const segments = useSegments();

  // Listen to Redux logout state
  const { isLogout } = useSelector(authSelector);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      const token = await getSecureData(SecureStorageKey.ACCESS_TOKEN);
      const user = await getData(AsyncStorageKey.USER);

      if (token && user) {
        setIsAuthenticated(true);

        // Login user with external ID
        OneSignal.login(user.id.toString());
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      handleErrorResponse(error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (
    accessToken: string,
    refreshToken: string,
    user: User
  ) => {
    try {
      await setSecureData(SecureStorageKey.ACCESS_TOKEN, accessToken);
      await setSecureData(SecureStorageKey.REFRESH_TOKEN, refreshToken);
      await setData(AsyncStorageKey.USER, user);

      // Login user with external ID
      OneSignal.login(user.id.toString());
      handleSuccessResponse("Login Successful");
      setIsAuthenticated(true);
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  const logout = async () => {
    try {
      await setSecureData(SecureStorageKey.ACCESS_TOKEN, null);
      await setSecureData(SecureStorageKey.REFRESH_TOKEN, null);
      await clearData();
      dispatch(setLogout(true));

      OneSignal.logout();
      handleSuccessResponse("Logout Successful");

      setIsAuthenticated(false);

      // Navigate to auth
      return navigation.auth.login();
    } catch (error) {
      handleErrorResponse(error);
    }
  };

  //    Check Auth Status
  useEffect(() => {
    checkAuthStatus();
  }, [isLogout]);

  // Handle navigation based on auth state
  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === "(auth)";
    if (!isAuthenticated && !inAuthGroup) {
      navigation.auth.login();
    } else if (isAuthenticated && inAuthGroup) {
      navigation.app.tabs();
    }
  }, [isAuthenticated, segments]);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        login,
        logout,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
