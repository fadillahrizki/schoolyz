import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image } from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();

  const handleLogin = () => {
    console.log("Username:", username);
    console.log("Password:", password);

    navigation.replace('Home')
  };

  return (
    <View className="flex-1 bg-white justify-center items-center px-6">
      {/* Logo */}
      <Image
        source={require("../assets/logo.png")}
        className="w-40 h-40 mb-8"
        resizeMode="contain"
      />

      {/* Username Input */}
      <View className="w-full mb-4">
        <Text className="text-gray-700 mb-1">Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="Masukkan username"
          className="border border-gray-300 rounded-md px-3 py-2 text-base"
        />
      </View>

      {/* Password Input */}
      <View className="w-full mb-6">
        <Text className="text-gray-700 mb-1">Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Masukkan password"
          secureTextEntry
          className="border border-gray-300 rounded-md px-3 py-2 text-base"
        />
      </View>

      {/* Button */}
      <TouchableOpacity
        onPress={handleLogin}
        className="bg-blue-600 w-full py-3 rounded-lg shadow-md"
      >
        <Text className="text-center text-white font-semibold text-base">
          Masuk
        </Text>
      </TouchableOpacity>
    </View>
  );
}
