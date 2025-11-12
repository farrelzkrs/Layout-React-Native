import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";

const orders = [
  { id: 1, name: "Order 001", tipe: "URide", status: "Selesai" },
  { id: 2, name: "Order 002", tipe: "UCar", status: "Menunggu" },
  { id: 3, name: "Order 003", tipe: "UFood", status: "Gagal" },
  { id: 4, name: "Order 004", tipe: "USend", status: "Gagal" },
  { id: 5, name: "Order 005", tipe: "UMart", status: "Menunggu" },
  { id: 6, name: "Order 006", tipe: "UPulsa", status: "Selesai" },
];

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#009966",
  },
  card: {
    margin: 10,
    padding: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    borderLeftWidth: 4,
  },
  cardFailed: { borderLeftColor: "red" },
  cardWaiting: { borderLeftColor: "orange" },
  cardDone: { borderLeftColor: "#009966" },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  statusBadge: {
    display: "flex",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    alignSelf: "flex-start",
  },
  statusText: {
    fontSize: 11,
    color: "#009966",
    fontWeight: "600",
  },
  badgeFailed: {
    backgroundColor: "#ffe5ec",
  },
  badgeWaiting: {
    backgroundColor: "#fff4e6",
  },
  badgeDone: {
    backgroundColor: "#e6f7f3",
  },
  statusFailedText: {
    color: "red",
  },
  statusWaitingText: {
    color: "orange",
  },
  statusDoneText: {
    color: "#009966",
  },
  listItem: { justifyContent: "center", width: "100%" },
});

export default function OrderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Pesanan Saya</Text>
      <FlatList
        data={orders}
        numColumns={1}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <TouchableOpacity
              style={[
                styles.card,
                item.status === "Gagal"
                  ? styles.cardFailed
                  : item.status === "Menunggu"
                  ? styles.cardWaiting
                  : item.status === "Selesai" && styles.cardDone,
              ]}
            >
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>Tipe: {item.tipe}</Text>
              <View
                style={[
                  styles.statusBadge,
                  item.status === "Gagal"
                    ? styles.badgeFailed
                    : item.status === "Menunggu"
                    ? styles.badgeWaiting
                    : item.status === "Selesai" && styles.badgeDone,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === "Gagal"
                      ? styles.statusFailedText
                      : item.status === "Menunggu"
                      ? styles.statusWaitingText
                      : item.status === "Selesai" && styles.statusDoneText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
