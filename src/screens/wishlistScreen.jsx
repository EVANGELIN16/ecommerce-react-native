import {
  View,
  Text,
  Image,
  ScrollView,
} from "react-native";

import { useWishlistStore } from "../store/wishlistStore";

export default function WishlistScreen() {
  const wishlist = useWishlistStore(
    (state) => state.wishlist
  );

  return (
    <View className="flex-1 bg-zinc-100 px-5 pt-14">
      <Text className="text-3xl font-bold text-black">
        Wishlist ❤️
      </Text>

      {wishlist.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-xl text-zinc-500">
            No wishlist items
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          className="mt-6"
        >
          {wishlist.map((item) => (
            <View
              key={item.id}
              className="mb-4 flex-row rounded-3xl bg-white p-4"
            >
              <Image
                source={{ uri: item.image }}
                className="h-24 w-24 rounded-2xl bg-zinc-100"
                resizeMode="contain"
              />

              <View className="ml-4 flex-1 justify-center">
                <Text
                  numberOfLines={2}
                  className="text-lg font-bold text-black"
                >
                  {item.title}
                </Text>

                <Text className="mt-2 text-lg font-semibold text-black">
                  ${item.price}
                </Text>

                <Text className="mt-1 text-sm capitalize text-zinc-500">
                  {item.category}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}