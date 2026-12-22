
"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { Product } from "@/types/product";

export type CartItem = {
  product: Product;
  size: string;
  quantity: number;
  price: number;
  scent?: string;
  type?: "regular" | "discover";
  discoverProducts?: Product[];
  discoverGroupId?: string;
};

type CartContextType = {
  cart: CartItem[];

  addToCart: (
    product: Product,
    size: string,
    price: number,
    quantity: number,
    scent?: string
  ) => void;

  addDiscoverToCart: (products: Product[]) => void;

  removeFromCart: (index: number) => void;
  increaseQuantity: (index: number) => void;
  decreaseQuantity: (index: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (
    product: Product,
    size: string,
    price: number,
    quantity: number,
    scent?: string
  ) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.type !== "discover" &&
          item.product._id === product._id &&
          item.size === size &&
          item.scent === scent
      );

      if (existingItem) {
        return prev.map((item) =>
          item.type !== "discover" &&
          item.product._id === product._id &&
          item.size === size &&
          item.scent === scent
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          product,
          size,
          quantity,
          price,
          scent,
          type: "regular",
        },
      ];
    });
  };

  const addDiscoverToCart = (products: Product[]) => {
    if (products.length !== 4) return;

    const uniqueIds = new Set(
      products.map((product) => product._id)
    );

    if (uniqueIds.size !== 4) return;

    const discoverItem: CartItem = {
      product: products[0],
      size: "3 ML",
      quantity: 1,
      price: 120,
      type: "discover",
      discoverProducts: products,
      discoverGroupId: crypto.randomUUID(),
    };

    setCart((prev) => [...prev, discoverItem]);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const increaseQuantity = (index: number) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index && item.type !== "discover"
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (index: number) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index && item.type !== "discover"
          ? {
              ...item,
              quantity: item.quantity > 1 ? item.quantity - 1 : 1,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        addDiscoverToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
