import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useState } from "react";
import { useAuthStore } from "../store/authStore";

export default function LoginScreen({ navigation }: any) {
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
  if (!email || !password) {
    console.log("Please fill all fields");
    return;
  }

  try {
    setLoading(true);

    await login(email, password);

    console.log("Login successful");
  } catch (error: any) {
    console.log("Login Failed:", error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <View className="flex-1 justify-center bg-white px-6">

      {/* Title */}
      <Text className="text-4xl font-bold text-center mb-10">
        Login
      </Text>

      {/* Email */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
      />

      {/* Password */}
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
      />

      {/* Login Button */}
      <Pressable
        onPress={handleLogin}
        className="bg-black py-4 rounded-xl"
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-bold">
            Login
          </Text>
        )}
      </Pressable>

      {/* Register Button */}
      <Pressable
        onPress={() => navigation.navigate("Register")}
        className="mt-6"
      >
        <Text className="text-center text-gray-600">
          Don't have an account?{" "}
          <Text className="text-black font-bold">
            Register
          </Text>
        </Text>
      </Pressable>

    </View>
  );
}