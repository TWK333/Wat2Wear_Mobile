import { useSegments } from "expo-router";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { getSecureData, setSecureData } from "../services/SecureStorageService";
import { SecureStorageKey } from "../config/SecureStorageKey";
import { clearData, getData, setData } from "../services/AsyncStorageService";
import { AsyncStorageKey } from "../config/AsyncStorageKey";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux";
import { createSelector, createStructuredSelector } from "reselect";
import handleErrorResponse from "../util/handleErrorResponse";
import { navigation } from "../util/navigation";
import { setLogout } from "../redux/common";
import { User } from "@react-native-google-signin/google-signin";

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
  const dispatch = useDispatch();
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

      setIsAuthenticated(!!(token && user));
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
  }, []);

  //   Logout
  useEffect(() => {
    if (!isLogout) {
      return;
    }
    setIsAuthenticated(false);
  }, [isLogout]);

  // Handle navigation based on auth state
  useEffect(() => {
    if (isLoading) {
      return;
    }

    const inAuthGroup = segments[0] === "(auth)";

    if (!isAuthenticated) {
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
