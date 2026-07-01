import { create } from "zustand";

interface WishlistItem {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

interface WishlistStore {
  wishlist: WishlistItem[];

  toggleWishlist: (item: WishlistItem) => void;

  isInWishlist: (id: number) => boolean;
}

export const useWishlistStore =
  create<WishlistStore>((set, get) => ({
    wishlist: [],

    toggleWishlist: (item) => {
      const exists = get().wishlist.find(
        (product) => product.id === item.id
      );

      if (exists) {
        set({
          wishlist: get().wishlist.filter(
            (product) => product.id !== item.id
          ),
        });
      } else {
        set({
          wishlist: [...get().wishlist, item],
        });
      }
    },

    isInWishlist: (id) => {
      return get().wishlist.some(
        (item) => item.id === id
      );
    },
  }));