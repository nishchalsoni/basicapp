import React, { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, RefreshControl, ActivityIndicator, Alert, StyleSheet, TouchableOpacity } from "react-native";
import { useAuth } from "../navigation/AppNavigator";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function HomeScreen() {
  const { logout } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data: Post[] = await res.json();
      if (!data || data.length === 0) Alert.alert("Notice", "No posts available!");
      setPosts(data);
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to fetch posts!");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchPosts();
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#6200ee" />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()} // ✅ Optimized keyExtractor
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  item: { padding: 15, marginBottom: 15, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  itemTitle: { fontWeight: "bold", fontSize: 16, marginBottom: 5 },
  logoutBtn: { backgroundColor: "#ff4d4d", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 10 },
  logoutText: { color: "#fff", fontWeight: "bold" },
});
