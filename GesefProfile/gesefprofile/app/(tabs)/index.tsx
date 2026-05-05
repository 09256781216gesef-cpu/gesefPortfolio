// index.tsx
// Changes comment: Added Profile photo, name, course, and bio
// Date: 2026-05-05
// Author: Your Name Here

import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header background */}
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={{
            uri: "https://64.media.tumblr.com/15e816d0a83fe33db4f58b340a54c7e5/e190d2ff34c6c941-8b/s400x600/af8a8396fa30af18a338cee3c1142d8d79aa3215.jpg",
          }}
        />
      </View>

      {/* Name */}
      <Text style={styles.name}>Gesef Mari M. Depra</Text>

      {/* Course */}
      <Text style={styles.course}>Bachelor of Multimedia Arts</Text>

      {/* Bio */}
      <View style={styles.bioCard}>
        <Text style={styles.bio}>
          A current multimedia artist and developer, passionate about creating
          engaging digital experiences.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    paddingBottom: 40,
  },
  header: {
    width: "100%",
    height: 160,
    backgroundColor: "#1D9E75",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 0,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#fff",
    marginBottom: -50,
  },
  name: {
    marginTop: 64,
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C2C2A",
  },
  course: {
    marginTop: 6,
    fontSize: 14,
    color: "#0F6E56",
    fontWeight: "500",
  },
  bioCard: {
    marginTop: 20,
    marginHorizontal: 24,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
  },
  bio: {
    fontSize: 14,
    color: "#5F5E5A",
    textAlign: "center",
    lineHeight: 22,
  },
});
