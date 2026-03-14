import { View, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { createNote } from "../services/api";

export default function AddNote() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleCreate = async () => {

    const token = await AsyncStorage.getItem("token");

    await createNote({ title, content }, token);

    router.replace("/notes");

  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Title"
        style={styles.input}
        onChangeText={setTitle}
      />

      <TextInput
        placeholder="Content"
        style={styles.input}
        onChangeText={setContent}
      />

      <Button title="Create Note" onPress={handleCreate} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10
  }
});