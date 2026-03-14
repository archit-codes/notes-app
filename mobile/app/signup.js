import { View, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";
import { router } from "expo-router";
import { signup } from "../services/api";

export default function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    try {

      await signup({ name, email, password });

      alert("Signup successful");

      router.replace("/");

    } catch (error) {

      alert("Signup failed");

    }

  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Name"
        style={styles.input}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <Button title="Create Account" onPress={handleSignup} />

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