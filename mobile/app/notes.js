import { View, FlatList, Button } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

import { getNotes, deleteNote } from "../services/api";
import NoteItem from "../components/NoteItem";

export default function Notes() {

  const [notes, setNotes] = useState([]);

  const router = useRouter();

  const fetchNotes = async () => {

    const token = await AsyncStorage.getItem("token");

    const res = await getNotes(token);

    setNotes(res.data);

  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {

    const token = await AsyncStorage.getItem("token");

    await deleteNote(id, token);

    fetchNotes();

  };

  return (
    <View style={{ flex: 1 }}>

      <Button title="Add Note" onPress={() => router.push("/addNote")} />

      <Button title="Profile" onPress={() => router.push("/profile")} />

      <FlatList
        data={notes || []}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <NoteItem note={item} onDelete={handleDelete} />
        )}
      />

    </View>
  );
}