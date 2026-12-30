import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(note.id)}
      accessibilityRole="button"
      accessibilityLabel={`Mở ghi chú ${note.title}`}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {note.content}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardPressed: {
    backgroundColor: "#f1f5f9",
  },
  header: {
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  preview: {
    fontSize: 14,
    color: "#475569",
    lineHeight: 20,
  },
});
