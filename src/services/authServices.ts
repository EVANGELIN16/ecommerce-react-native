import AsyncStorage from "@react-native-async-storage/async-storage";

export const registerUser = async (
  name: string,
  email: string,
  password: string
) => {
  const user = {
    name,
    email: email.trim().toLowerCase(),
    password,
  };

  await AsyncStorage.setItem("user", JSON.stringify(user));
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const stored = await AsyncStorage.getItem("user");

  if (!stored) {
    throw new Error("No user found. Please register first.");
  }

  const user = JSON.parse(stored);

  if (
    user.email !== email.trim().toLowerCase() ||
    user.password !== password
  ) {
    throw new Error("Invalid credentials");
  }

  return user;
};