import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginUser } from "../services/authServices";

interface User {
  name: string;
  email: string;
  photo?:string;
}

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;

  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updatePhoto: (photo: string) => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set,get) => ({
  user: null,
  isAuthenticated: false,

  login: async (email, password) => {
    const user = await loginUser(email, password);


  const updatedUser = {
    ...user,
    photo: user.photo || null,
  };
    await AsyncStorage.setItem("user", JSON.stringify(user));

    set({
      user,
      isAuthenticated: true,
    });
  },

  updatePhoto: async (photo: string) => {
  const currentUser = get().user;

  if (!currentUser) return;

  const updatedUser = {
    ...currentUser,
    photo,
  };

  await AsyncStorage.setItem("user", JSON.stringify(updatedUser));

  set({ user: updatedUser });
},
  logout: async () => {
    await AsyncStorage.removeItem("user");

    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));