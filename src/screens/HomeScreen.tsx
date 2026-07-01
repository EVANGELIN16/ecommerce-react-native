import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import ProductCard from "../components/product/ProductCard";
import * as Notifications from "expo-notifications";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      const data = await response.json();

      setProducts(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

 return (
  <ScrollView
    className="flex-1 bg-zinc-100"
    showsVerticalScrollIndicator={false}
  >
    <View className="px-5 pt-14 pb-10">
      {/* Header */}
      <View className="flex-row items-center justify-between">
        <View>
          <Text className="text-3xl font-bold text-black">
            Discover
          </Text>

          <Text className="mt-1 text-base text-zinc-500">
            Find your favorite products
          </Text>
        </View>

        <View className="h-12 w-12 items-center justify-center rounded-full bg-black">
          <Text className="text-lg font-bold text-white">
            E
          </Text>
        </View>
      </View>

      {/* Search */}
      <TextInput
        placeholder="Search products..."
        placeholderTextColor="#71717a"
        className="mt-6 rounded-2xl bg-white px-5 py-4 text-base text-black"
      />

      {/* Banner */}
      <View className="mt-6 overflow-hidden rounded-3xl bg-black p-6">
        <Text className="text-3xl font-bold text-white">
          Mega Sale 🔥
        </Text>

        <Text className="mt-2 text-base text-zinc-300">
          Up to 50% off selected products
        </Text>

        <Pressable className="mt-5 w-32 rounded-2xl bg-white py-3">
          <Text className="text-center font-bold text-black">
            Shop Now
          </Text>
        </Pressable>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-8"
      >
        {[
          "Fashion",
          "Electronics",
          "Jewelry",
          "Shoes",
          "Beauty",
        ].map((item, index) => (
          <Pressable
            key={index}
            className="mr-3 rounded-full bg-black px-5 py-3"
          >
            <Text className="font-medium text-white">
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Product Section */}
      <View className="mt-8 flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-black">
          Popular Products
        </Text>

        <Text className="font-medium text-zinc-500">
          See All
        </Text>
      </View>

      {/* Loading */}
      {loading ? (
        <View className="mt-20 items-center justify-center">
          <ActivityIndicator
            size="large"
            color="black"
          />
        </View>
      ) : (
        <View className="mt-5 flex-row flex-wrap justify-between">
          {products.map((item) => (
            <ProductCard
  key={item.id}
  id={item.id}
  title={item.title}
  price={item.price}
  image={item.image}
  category={item.category}
  description={item.description}
/>
          ))}
        </View>
      )}
    </View>
  </ScrollView>
);
}
