import {
  View,
  Text,
  Image,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import { useCartStore } from "../../store/cartStore";
import { useWishlistStore } from "../../store/wishlistStore";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export default function ProductCard({
  id,
  title,
  price,
  image,
  category,
  description,
}: ProductCardProps) {
  const navigation = useNavigation<any>();

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isInWishlist = useWishlistStore(
    (state) => state.isInWishlist(id)
  );

  return (
    <Pressable
      onPress={() =>
        navigation.navigate(
          "ProductDetails",
          {
            product: {
              id,
              title,
              price,
              image,
              category,
              description,
            },
          }
        )
      }
      className="mb-5 w-[48%] rounded-3xl bg-white p-3"
    >
      {/* Wishlist */}
      <Pressable
        onPress={() =>
          toggleWishlist({
            id,
            title,
            price,
            image,
            category,
          })
        }
        className="absolute right-3 top-3 z-10 h-10 w-10 items-center justify-center rounded-full bg-white"
      >
        <Ionicons
          name={
            isInWishlist
              ? "heart"
              : "heart-outline"
          }
          size={22}
          color={
            isInWishlist
              ? "red"
              : "black"
          }
        />
      </Pressable>

      {/* Product Image */}
      <Image
        source={{ uri: image }}
        className="h-40 w-full rounded-2xl bg-zinc-200"
        resizeMode="contain"
      />

      {/* Title */}
      <Text
        numberOfLines={1}
        className="mt-3 text-lg font-bold text-black"
      >
        {title}
      </Text>

      {/* Category */}
      <Text
        numberOfLines={1}
        className="mt-1 text-sm capitalize text-zinc-500"
      >
        {category}
      </Text>

      {/* Bottom */}
      <View className="mt-3 flex-row items-center justify-between">
        <Text className="text-lg font-bold text-black">
          ${price}
        </Text>

        <Pressable
          onPress={() =>
            addToCart({
              id,
              title,
              price,
              image,
              quantity: 1,
            })
          }
          className="h-9 w-9 items-center justify-center rounded-full bg-black"
        >
          <Text className="text-lg text-white">
            +
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}