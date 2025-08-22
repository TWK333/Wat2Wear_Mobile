import * as SecureStore from "expo-secure-store";

export async function getSecureData(key: string) {
  try {
    return await SecureStore.getItemAsync(key);
  } catch (error) {
    console.log("Error getting secure data", error);
    return null;
  }
}

export async function setSecureData(key: string, value: any) {
  try {
    return await SecureStore.setItemAsync(
      key,
      typeof value === "string" ? value : JSON.stringify(value)
    );
  } catch (error) {
    console.log("Error storing secure data", error);
    throw error;
  }
}

export async function removeSecureData(key: string) {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.log("Error removing secure data", error);
    throw error;
  }
}
