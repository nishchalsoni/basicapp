import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useAuth } from "../navigation/AppNavigator";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { auth } from "../utils/firebase";

export default function ProfileScreen() {
  const { logout } = useAuth();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      const userData = await AsyncStorage.getItem("userDetails");
      if (userData) {
        const parsed = JSON.parse(userData);
        setUser(parsed);
        setName(parsed.name);
        setEmail(parsed.email);
      } else if (auth.currentUser) {
        setEmail(auth.currentUser.email || "");
      }
    };
    loadUser();
  }, []);

  const handleSave = async () => {
    if (!name || !email) return Alert.alert("Error", "Name aur Email required!");
    try {
      const updatedUser = { name, email };
      await AsyncStorage.setItem("userDetails", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setIsEditing(false);
      Alert.alert("Success", "Profile updated!");
    } catch (error) {
      console.log("Error saving user:", error);
      Alert.alert("Error", "Failed to save profile!");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      Alert.alert("Success", "Logged out successfully!");
    } catch {
      Alert.alert("Error", "Logout failed!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>
      {isEditing ? (
        <>
          <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Enter Name" />
          <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Enter Email" keyboardType="email-address" />
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}><Text style={styles.buttonText}>Save</Text></TouchableOpacity>
          <TouchableOpacity style={styles.cancelButton} onPress={() => setIsEditing(false)}><Text style={styles.buttonText}>Cancel</Text></TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.info}>Name: {user?.name || "N/A"}</Text>
          <Text style={styles.info}>Email: {user?.email || "N/A"}</Text>
          <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}><Text style={styles.buttonText}>Edit Profile</Text></TouchableOpacity>
        </>
      )}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.buttonText}>Logout</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  info: { fontSize: 18, marginVertical: 5 },
  input: { width: "100%", borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8, marginVertical: 8 },
  editButton: { backgroundColor: "#6200ee", padding: 12, borderRadius: 8, marginTop: 15 },
  saveButton: { backgroundColor: "#28a745", padding: 12, borderRadius: 8, marginTop: 10, width: "100%", alignItems: "center" },
  cancelButton: { backgroundColor: "#999", padding: 12, borderRadius: 8, marginTop: 10, width: "100%", alignItems: "center" },
  logoutButton: { backgroundColor: "#ff4d4d", padding: 12, borderRadius: 8, marginTop: 30, width: "100%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
