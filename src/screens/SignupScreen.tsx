import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../utils/firebase";
import { storeUser } from "../utils/storage";

type Props = NativeStackScreenProps<RootStackParamList, "Signup">;

export default function SignupScreen({ navigation }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const validateEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) return Alert.alert("Error", "Sab fields fill karo!");
    if (!validateEmail(email)) return Alert.alert("Error", "Valid email daalo!");
    if (password.length < 6) return Alert.alert("Error", "Password 6+ characters hona chahiye");
    if (password !== confirmPassword) return Alert.alert("Error", "Passwords match nahi karte!");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await storeUser({ name, email });
      Alert.alert("Success", "Signup Successful!");
      navigation.replace("MainTabs");
    } catch (err) {
      console.log("Signup Error:", err);
      Alert.alert("Error", "Signup failed! Check credentials.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Signup</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
      <TextInput placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} style={styles.input} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={handleSignup}><Text style={styles.buttonText}>Signup</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate("Login")}><Text style={styles.link}>Already have an account? Login</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  input: { width: "100%", borderWidth: 1, borderColor: "#ccc", padding: 12, marginVertical: 10, borderRadius: 8 },
  button: { width: "100%", backgroundColor: "#6200ee", padding: 15, borderRadius: 8, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  link: { color: "blue", marginTop: 15 },
});
