import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";

export default function ProductDetailsScreen({
  route,
}: any) {
  const { product } = route.params;

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const toggleWishlist = useWishlistStore(
    (state) => state.toggleWishlist
  );

  const isInWishlist = useWishlistStore(
    (state) =>
      state.isInWishlist(product.id)
  );
  const navigation = useNavigation<any>();

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Image */}
<View className="items-center bg-zinc-100 px-5 pt-16 pb-10">
  
  {/* Back Button */}
  <Pressable
    onPress={() => navigation.goBack()}
    className="absolute left-5 top-16 z-10 h-12 w-12 items-left justify-center rounded-full bg-white"
  >
    <Ionicons
      name="arrow-back"
      size={24}
      color="black"
    />
  </Pressable>
            <Pressable
            onPress={() =>
              toggleWishlist(product)
            }
            className="absolute right-5 top-16 z-10 h-12 w-12 items-center justify-center rounded-full bg-white"
          >
            <Ionicons
              name={
                isInWishlist
                  ? "heart"
                  : "heart-outline"
              }
              size={24}
              color={
                isInWishlist
                  ? "red"
                  : "black"
              }
            />
          </Pressable>

          <Image
            source={{ uri: product.image }}
            className="h-72 w-full"
            resizeMode="contain"
          />
        </View>

        {/* Content */}
        <View className="rounded-t-[35px] bg-white px-5 pt-6">
          <Text className="text-3xl font-bold text-black">
            {product.title}
          </Text>

          <Text className="mt-3 text-base capitalize text-zinc-500">
            {product.category}
          </Text>

          {/* Rating */}
          <View className="mt-4 flex-row items-center">
            <Ionicons
              name="star"
              size={20}
              color="orange"
            />

            <Text className="ml-2 text-base font-semibold text-black">
              4.8 Rating
            </Text>
          </View>

          {/* Price */}
          <Text className="mt-5 text-4xl font-bold text-black">
            ${product.price}
          </Text>

          {/* Description */}
          <Text className="mt-6 text-base leading-7 text-zinc-600">
            {product.description}
          </Text>

          {/* Add To Cart */}
          <Pressable
            onPress={() =>
              addToCart({
                id: product.id,
                title: product.title,
                image: product.image,
                price: product.price,
                quantity: 1,
              })
            }
            className="mb-10 mt-10 rounded-3xl bg-black py-5"
          >
            <Text className="text-center text-lg font-bold text-white">
              Add To Cart
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}