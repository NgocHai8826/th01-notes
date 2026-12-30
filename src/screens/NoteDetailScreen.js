import React from "react";
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  if (!note) {
    return (
      <View style={styles.container}>
        <Text style={styles.missingText}>Không tìm thấy ghi chú.</Text>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← Quay lại danh sách</Text>
        </Pressable>
      </View>
    );
  }

  const confirmDelete = () => {
    if (Platform.OS === "web") {
      if (window.confirm(`Bạn có chắc muốn xóa "${note.title}"?`)) {
        onDelete(note.id);
      }
      return;
    }
    Alert.alert("Xóa ghi chú", `Bạn có chắc muốn xóa "${note.title}"?`, [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", style: "destructive", onPress: () => onDelete(note.id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        <Pressable style={styles.backBtn} onPress={onBack} accessibilityRole="button">
          <Text style={styles.backBtnText}>← Quay lại</Text>
        </Pressable>
        <View style={styles.actions}>
          <Pressable style={styles.editBtn} onPress={() => onEdit(note)} accessibilityRole="button">
            <Text style={styles.editBtnText}>Sửa</Text>
          </Pressable>
          <Pressable style={styles.deleteBtn} onPress={confirmDelete} accessibilityRole="button">
            <Text style={styles.deleteBtnText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.card} contentContainerStyle={styles.cardContent}>
        <Text style={styles.title}>{note.title}</Text>
        <View style={styles.divider} />
        <Text style={styles.content}>{note.content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  backBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },
  editBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#2563eb",
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
  },
  deleteBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#dc2626",
  },
  deleteBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
  },
  card: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  cardContent: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 12,
  },
  content: {
    fontSize: 15,
    color: "#334155",
    lineHeight: 22,
  },
  missingText: {
    fontSize: 15,
    color: "#64748b",
    marginBottom: 12,
  },
});
