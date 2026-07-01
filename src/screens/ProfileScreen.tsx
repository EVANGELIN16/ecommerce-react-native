import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { useAuthStore } from "../store/authStore";
import { useWishlistStore } from "../store/wishlistStore";

const menuItems = [
  "Edit Profile",
  "My Orders",
  "Wishlist",
  "Shipping Address",
  "Payment Methods",
  "Notifications",
  "Settings",
  "Help Center",
];

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const updatePhoto = useAuthStore((state) => state.updatePhoto);

  const wishlist = useWishlistStore((state) => state.wishlist);

  const wishlistCount = wishlist.length;
  const ordersCount = 0;
  const reviewsCount = 0;

  // Pick image from gallery
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      await updatePhoto(result.assets[0].uri);
    }
  };

  return (
    <ScrollView className="flex-1 bg-zinc-100" showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <View className="items-center px-5 pt-16">

        {/* PROFILE IMAGE */}
        <Pressable onPress={pickImage}>
          <Image
            source={{
              uri: user?.photo || "https://i.pravatar.cc/300",
            }}
            className="h-32 w-32 rounded-full"
          />
        </Pressable>

        <Text className="mt-2 text-sm text-zinc-500">
          Tap to change photo
        </Text>

        {/* NAME */}
        <Text className="mt-5 text-3xl font-bold text-black">
          {user?.name || "Guest User"}
        </Text>

        {/* EMAIL */}
        <Text className="mt-2 text-base text-zinc-500">
          {user?.email || "No email"}
        </Text>
      </View>

      {/* STATS */}
      <View className="mx-5 mt-8 flex-row justify-between rounded-3xl bg-white p-5">

        <View className="items-center">
          <Text className="text-2xl font-bold text-black">
            {ordersCount}
          </Text>
          <Text className="mt-1 text-zinc-500">Orders</Text>
        </View>

        <View className="items-center">
          <Text className="text-2xl font-bold text-black">
            {wishlistCount}
          </Text>
          <Text className="mt-1 text-zinc-500">Wishlist</Text>
        </View>

        <View className="items-center">
          <Text className="text-2xl font-bold text-black">
            {reviewsCount}
          </Text>
          <Text className="mt-1 text-zinc-500">Reviews</Text>
        </View>

      </View>

      {/* MENU */}
      <View className="mx-5 mt-8 rounded-3xl bg-white p-3">

        {menuItems.map((item, index) => (
          <Pressable
            key={index}
            className="flex-row items-center justify-between border-b border-zinc-100 py-5"
          >
            <Text className="text-lg font-medium text-black">
              {item}
            </Text>

            <Text className="text-2xl text-zinc-400">
              ›
            </Text>
          </Pressable>
        ))}

      </View>

      {/* LOGOUT */}
      <Pressable
        onPress={async () => {
          await logout();
        }}
        className="mx-5 mb-10 mt-8 rounded-2xl bg-black py-5"
      >
        <Text className="text-center text-lg font-bold text-white">
          Logout
        </Text>
      </Pressable>

    </ScrollView>
  );
}