import AsyncStorage from "@react-native-async-storage/async-storage";

// ======================
// 🔹 Auth Token Helpers
// ======================

export const storeToken = async (token: string) => {
  try { await AsyncStorage.setItem("userToken", token); } 
  catch (e) { console.log("Error storing token", e); }
};

export const getToken = async (): Promise<string | null> => {
  try { return await AsyncStorage.getItem("userToken"); } 
  catch (e) { console.log("Error getting token", e); return null; }
};

export const removeToken = async () => {
  try { await AsyncStorage.removeItem("userToken"); } 
  catch (e) { console.log("Error removing token", e); }
};

// ======================
// 🔹 User Details Helpers
// ======================

export const storeUser = async (user: { name: string; email: string }) => {
  try { await AsyncStorage.setItem("userDetails", JSON.stringify(user)); } 
  catch (e) { console.log("Error storing user details", e); }
};

export const getUser = async (): Promise<{ name: string; email: string } | null> => {
  try {
    const user = await AsyncStorage.getItem("userDetails");
    return user ? JSON.parse(user) : null;
  } catch (e) { console.log("Error getting user details", e); return null; }
};

export const removeUser = async () => {
  try { await AsyncStorage.removeItem("userDetails"); } 
  catch (e) { console.log("Error removing user details", e); }
};
