import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#009966",
  },
  profileSection: {
    backgroundColor: "#f2f2f2",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: "center",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  profileEmail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  editButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#009966",
    borderRadius: 5,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profil Saya</Text>
      <View style={styles.profileSection}>
        <TouchableOpacity>
          <Image
            source={require("../assets/no-anime-meme-1.jpg")}
            style={{
              width: 200,
              height: 200,
              marginBottom: 20,
              borderRadius: 100,
            }}
          />
        </TouchableOpacity>
        <Text style={styles.profileName}>Farrel Zikri Suryahadi</Text>
        <Text style={styles.profileEmail}>
          23081010213@student.upnjatim.ac.id
        </Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
