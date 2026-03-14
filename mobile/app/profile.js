import { View, Text, Button } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { getProfile } from "../services/api";

export default function Profile() {

  const [user, setUser] = useState(null);

  const fetchProfile = async () => {

    const token = await AsyncStorage.getItem("token");

    const res = await getProfile(token);

    setUser(res.data);

  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const logout = async () => {

    await AsyncStorage.removeItem("token");

    router.replace("/");

  };

  return (
    <View style={{ padding: 20 }}>

      {user && (
        <>
          <Text>Name: {user.name}</Text>
          <Text>Email: {user.email}</Text>
        </>
      )}

      <Button title="Logout" onPress={logout} />

    </View>
  );
}