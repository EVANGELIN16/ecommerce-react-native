import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
} from "react-native";

import { useCartStore } from "../store/cartStore";

export default function CartScreen() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartStore();

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <View className="flex-1 bg-zinc-100">
      {/* Header */}
      <View className="px-5 pt-14 pb-5">
        <Text className="text-3xl font-bold text-black">
          My Cart
        </Text>

        <Text className="mt-1 text-base text-zinc-500">
          {cart.length} items in cart
        </Text>
      </View>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-2xl font-bold text-black">
            Your cart is empty 🛒
          </Text>
        </View>
      ) : (
        <>
          {/* Cart Items */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 px-5"
          >
            {cart.map((item) => (
              <View
                key={item.id}
                className="mb-4 flex-row rounded-3xl bg-white p-4"
              >
                <Image
                  source={{ uri: item.image }}
                  className="h-28 w-28 rounded-2xl bg-zinc-100"
                  resizeMode="contain"
                />

                <View className="ml-4 flex-1 justify-between">
                  <View>
                    <Text
                      numberOfLines={2}
                      className="text-lg font-bold text-black"
                    >
                      {item.title}
                    </Text>

                    <Text className="mt-2 text-base font-semibold text-zinc-500">
                      ${item.price}
                    </Text>
                  </View>

                  {/* Quantity */}
                  <View className="flex-row items-center">
                    <Pressable
                      onPress={() =>
                        decreaseQuantity(item.id)
                      }
                      className="h-9 w-9 items-center justify-center rounded-full bg-zinc-200"
                    >
                      <Text className="text-xl font-bold text-black">
                        -
                      </Text>
                    </Pressable>

                    <Text className="mx-4 text-lg font-bold text-black">
                      {item.quantity}
                    </Text>

                    <Pressable
                      onPress={() =>
                        increaseQuantity(item.id)
                      }
                      className="h-9 w-9 items-center justify-center rounded-full bg-black"
                    >
                      <Text className="text-xl font-bold text-white">
                        +
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))}

            <View className="h-32" />
          </ScrollView>

          {/* Bottom Summary */}
          <View className="rounded-t-[35px] bg-white px-5 py-6">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg text-zinc-500">
                Subtotal
              </Text>

              <Text className="text-2xl font-bold text-black">
                ${subtotal.toFixed(2)}
              </Text>
            </View>

            <Pressable className="mt-6 rounded-2xl bg-black py-5">
              <Text className="text-center text-lg font-bold text-white">
                Proceed To Checkout
              </Text>
            </Pressable>
          </View>
        </>
      )}
    </View>
  );
}