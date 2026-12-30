import React, { useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";
import NotesListScreen from "./src/screens/NotesListScreen";
import NoteDetailScreen from "./src/screens/NoteDetailScreen";
import NoteFormScreen from "./src/screens/NoteFormScreen";

const INITIAL_NOTES = [
  {
    id: "1",
    title: "Lịch tập luyện trong tuần",
    content: "Thứ 2 & Thứ 5: Chạy bộ 5km công viên + giãn cơ 15 phút.\nThứ 3 & Thứ 6: Tập thân trên (hít đất 4 hiệp, kéo xà 4 hiệp, plank 3 phút).",
  },
  {
    id: "2",
    title: "Chuẩn bị đồ chơi thể thao",
    content: "Mang giày chạy bộ, bình nước 1 lít, khăn thấm mồ hôi, băng cổ tay và áo thay sau buổi tập.",
  },
  {
    id: "3",
    title: "Mục tiêu thể lực tháng này",
    content: "Chạy 5km dưới 28 phút, duy trì ít nhất 4 buổi tập/tuần và ngủ đủ 7 tiếng để phục hồi cơ.",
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
