import { View, Text, Button, StyleSheet } from "react-native";

export default function NoteItem({ note, onDelete }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{note.title}</Text>
      <Text>{note.content}</Text>

      <Button title="Delete" onPress={() => onDelete(note._id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    margin: 10,
    backgroundColor: "#eee",
    borderRadius: 6
  },
  title: {
    fontSize: 18,
    fontWeight: "bold"
  }
});