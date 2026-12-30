import React, { useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import NotesListScreen from "./src/screens/NotesListScreen";
import NoteDetailScreen from "./src/screens/NoteDetailScreen";
import NoteFormScreen from "./src/screens/NoteFormScreen";

const INITIAL_NOTES = [
  {
    id: "1",
    title: "Ôn tập React Native Bài 1",
    content: "Tổ chức component tái sử dụng, props, state với useState và hiển thị danh sách bằng FlatList.",
  },
  {
    id: "2",
    title: "Checklist nộp bài TH01",
    content: "Kiểm tra đủ 3 màn hình, test nhập chuỗi rỗng, chạy thử trên Expo Go và cập nhật README.md trước khi push GitHub.",
  },
];

export default function App() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [currentScreen, setCurrentScreen] = useState("list");
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [editingNote, setEditingNote] = useState(null);

  const selectedNote = notes.find((item) => item.id === selectedNoteId) || null;

  const handleSelectNote = (noteId) => {
    setSelectedNoteId(noteId);
    setCurrentScreen("detail");
  };

  const handleOpenCreateForm = () => {
    setEditingNote(null);
    setCurrentScreen("form");
  };

  const handleOpenEditForm = (note) => {
    setEditingNote(note);
    setCurrentScreen("form");
  };

  const handleSaveNote = (savedNote) => {
    if (editingNote) {
      setNotes((prev) =>
        prev.map((item) => (item.id === savedNote.id ? savedNote : item))
      );
      setSelectedNoteId(savedNote.id);
      setEditingNote(null);
      setCurrentScreen("detail");
    } else {
      setNotes((prev) => [savedNote, ...prev]);
      setCurrentScreen("list");
    }
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prev) => prev.filter((item) => item.id !== noteId));
    setSelectedNoteId(null);
    setCurrentScreen("list");
  };

  const handleCancelForm = () => {
    setCurrentScreen(editingNote ? "detail" : "list");
    setEditingNote(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      {currentScreen === "list" && (
        <NotesListScreen
          notes={notes}
          onSelectNote={handleSelectNote}
          onAddNote={handleOpenCreateForm}
        />
      )}
      {currentScreen === "detail" && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setCurrentScreen("list")}
          onEdit={handleOpenEditForm}
          onDelete={handleDeleteNote}
        />
      )}
      {currentScreen === "form" && (
        <NoteFormScreen
          initialNote={editingNote}
          onSave={handleSaveNote}
          onCancel={handleCancelForm}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
});
