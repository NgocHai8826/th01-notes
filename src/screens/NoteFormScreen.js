import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function NoteFormScreen({ initialNote, onSave, onCancel }) {
  const [title, setTitle] = useState(initialNote ? initialNote.title : "");
  const [content, setContent] = useState(initialNote ? initialNote.content : "");
  const [error, setError] = useState("");

  const isEditing = Boolean(initialNote);

  const handleSave = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      setError("Vui lòng nhập đầy đủ cả tiêu đề và nội dung ghi chú.");
      return;
    }

    setError("");
    onSave({
      id: initialNote ? initialNote.id : Date.now().toString(),
      title: cleanTitle,
      content: cleanContent,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.navBar}>
        <Pressable style={styles.cancelBtn} onPress={onCancel} accessibilityRole="button">
          <Text style={styles.cancelBtnText}>← Hủy</Text>
        </Pressable>
        <Text style={styles.heading}>
          {isEditing ? "Sửa ghi chú" : "Tạo ghi chú mới"}
        </Text>
        <Pressable style={styles.saveBtn} onPress={handleSave} accessibilityRole="button">
          <Text style={styles.saveBtnText}>Lưu</Text>
        </Pressable>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled">
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Text style={styles.label}>Tiêu đề</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError("");
          }}
          placeholder="Nhập tiêu đề ghi chú..."
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Nội dung</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={content}
          onChangeText={(text) => {
            setContent(text);
            if (error) setError("");
          }}
          placeholder="Nhập nội dung chi tiết..."
          placeholderTextColor="#94a3b8"
          multiline
          textAlignVertical="top"
        />
      </ScrollView>
    </KeyboardAvoidingView>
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
    marginBottom: 16,
  },
  heading: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0f172a",
  },
  cancelBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
  },
  saveBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: "#2563eb",
  },
  saveBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
  },
  errorText: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    color: "#b91c1c",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 13,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: "#0f172a",
    marginBottom: 14,
  },
  textArea: {
    minHeight: 160,
  },
});
