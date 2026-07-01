import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useState } from "react";
import { registerUser } from "../services/authServices";

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

 const handleRegister = async () => {
  if (!name || !email || !password) {
    Alert.alert("Error", "Please fill all fields");
    return;
  }

  try {
    setLoading(true);

    await registerUser(name, email, password);

    navigation.goBack();

  } catch (error: any) {
    Alert.alert("Registration Failed", error.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <View className="flex-1 justify-center bg-white px-6">

      {/* Title */}
      <Text className="text-4xl font-bold text-center mb-10">
        Register
      </Text>

      {/* Name */}
      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
      />

      {/* Email */}
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
      />

      {/* Password */}
     <View className="flex-row items-center border border-gray-300 rounded-xl px-4 py-3 mb-6">
  
  <TextInput
    placeholder="Password"
    value={password}
    onChangeText={setPassword}
    secureTextEntry={!showPassword}
    className="flex-1"
  />

  <Pressable onPress={() => setShowPassword(!showPassword)}>
    <Text className="text-gray-600 ml-2">
      {showPassword ? "🙈" : "👁️"}
    </Text>
  </Pressable>

</View>

      {/* Register Button */}
      <Pressable
        onPress={handleRegister}
        className="bg-black py-4 rounded-xl"
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-bold">
            Create Account
          </Text>
        )}
      </Pressable>

      {/* Login Link */}
      <Pressable
        onPress={() => navigation.navigate("Login")}
        className="mt-6"
      >
        <Text className="text-center text-gray-600">
          Already have an account?{" "}
          <Text className="text-black font-bold">
            Login
          </Text>
        </Text>
      </Pressable>

    </View>
  );
}