import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import NoteCard from "../components/NoteCard";

export default function NotesListScreen({ notes, onSelectNote, onAddNote }) {
  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.heading}>Ghi chú của tôi</Text>
          <Text style={styles.subtext}>{notes.length} ghi chú</Text>
        </View>
        <Pressable
          style={({ pressed }) => [styles.addBtn, pressed && styles.addBtnPressed]}
          onPress={onAddNote}
          accessibilityRole="button"
        >
          <Text style={styles.addBtnText}>+ Thêm</Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={onSelectNote} />
        )}
        contentContainerStyle={notes.length === 0 ? styles.emptyContainer : styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Chưa có ghi chú nào</Text>
            <Text style={styles.emptyDesc}>
              Nhấn nút "+ Thêm" ở góc trên để tạo ghi chú đầu tiên.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtext: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 2,
  },
  addBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  addBtnPressed: {
    backgroundColor: "#1d4ed8",
  },
  addBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  emptyBox: {
    alignItems: "center",
    padding: 24,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 6,
  },
  emptyDesc: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
  },
});
