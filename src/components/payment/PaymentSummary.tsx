
"use client";

import { useCart } from "@/context/CartContext";
import { calculateCartPricing } from "@/utils/pricing";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velvet-backend-production-48685757.up.railway.app";

const SHIPPING_PRICES: Record<string, number> = {
  monufia: 50,
  cairo: 70,
  giza: 70,
  sharqia: 80,
  gharbia: 80,
  dakahlia: 80,
  qalyubia: 80,
  kafr_elsheikh: 80,
  beheira: 80,
  damietta: 80,
  port_said: 80,
  ismailia: 80,
  suez: 80,
  alexandria: 80,
  fayoum: 90,
  beni_suef: 90,
  minya: 90,
  assiut: 90,
  sohag: 90,
  qena: 90,
  luxor: 90,
  aswan: 90,
  south_sinai: 120,
  red_sea: 120,
  hurghada: 120,
  matrouh: 120,
  sharm_elsheikh: 120,
  new_valley: 120,
};

type OrderItemPayload = {
  product: string;
  quantity: number;
  size: string;
  itemType: "discover" | "regular";
  discoverGroupId?: string;
  scent?: string;
};

export default function PaymentSummary() {
  const { cart, clearCart } = useCart();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [governorate, setGovernorate] = useState("");

  const pricing = calculateCartPricing(cart);

  useEffect(() => {
    const updateGovernorate = () => {
      const savedData = localStorage.getItem("checkoutData");

      if (savedData) {
        const customerData = JSON.parse(savedData);
        setGovernorate(customerData.governorate || "");
      } else {
        setGovernorate("");
      }
    };

    updateGovernorate();

    window.addEventListener(
      "checkoutDataUpdated",
      updateGovernorate
    );

    return () => {
      window.removeEventListener(
        "checkoutDataUpdated",
        updateGovernorate
      );
    };
  }, []);

  const shippingPrice = SHIPPING_PRICES[governorate] ?? 0;
  const total = pricing.subtotal + shippingPrice;

  const handleOrder = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      if (cart.length === 0) {
        setError("Your cart is empty.");
        return;
      }

      const checkoutDataString =
        localStorage.getItem("checkoutData");

      if (!checkoutDataString) {
        setError(
          "Please complete your checkout information first."
        );
        router.push("/checkout");
        return;
      }

      const customerData = JSON.parse(checkoutDataString);

      const isEmpty = Object.values(customerData).some(
        (value) => !String(value ?? "").trim()
      );

      if (isEmpty) {
        setError("Please complete all checkout information.");
        router.push("/checkout");
        return;
      }

      if (
        SHIPPING_PRICES[customerData.governorate] === undefined
      ) {
        setError("Please select a valid governorate.");
        router.push("/checkout");
        return;
      }

      // Convert cart items into backend order items
      const orderItems = cart.flatMap<OrderItemPayload>((item) => {
        // Discover Collection
        if (item.type === "discover") {
          if (
            !item.discoverProducts ||
            item.discoverProducts.length !== 4 ||
            !item.discoverGroupId
          ) {
            throw new Error(
              "Invalid Discover Collection. Please select 4 perfumes again."
            );
          }

          const uniqueIds = new Set(
            item.discoverProducts.map((product) => product._id)
          );

          if (uniqueIds.size !== 4) {
            throw new Error(
              "Discover Collection must contain 4 different perfumes."
            );
          }

          return item.discoverProducts.map((product) => ({
            product: product._id,
            quantity: 1,
            size: "3 ML",
            itemType: "discover" as const,
            discoverGroupId: item.discoverGroupId,
          }));
        }

        // Regular Product
        return [
          {
            product: item.product._id,
            quantity: item.quantity,
            size: item.size,
            itemType: "regular" as const,
            ...(item.scent && { scent: item.scent }),
          },
        ];
      });

      const hasDiscover = orderItems.some(
        (item) => item.itemType === "discover"
      );

      const hasRegular = orderItems.some(
        (item) => item.itemType === "regular"
      );

      let orderType = "regular";

      if (hasDiscover && hasRegular) {
        orderType = "mixed";
      } else if (hasDiscover) {
        orderType = "discover";
      }

      const orderData = {
        ...customerData,
        orderType,
        items: orderItems,
      };

      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Failed to place order"
        );
        return;
      }

      clearCart();
      localStorage.removeItem("checkoutData");

      router.push(`/order-success?id=${data._id}`);
    } catch (error) {
      console.error("ORDER ERROR:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="mb-8 text-3xl font-semibold text-[#8B1E1E]">
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{pricing.subtotal.toFixed(2)} LE</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>
            {governorate
              ? shippingPrice > 0
                ? `${shippingPrice} LE`
                : "Unavailable"
              : "Select governorate"}
          </span>
        </div>
      </div>

      <div className="my-8 border-t" />

      <div className="flex justify-between text-xl font-bold">
        <span>Total</span>

        <span className="text-[#8B1E1E]">
          {total.toFixed(2)} LE
        </span>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        onClick={handleOrder}
        disabled={loading || cart.length === 0}
        className="mt-8 w-full rounded-lg bg-[#8B1E1E] py-4 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Placing Order..." : "Confirm Order"}
      </button>
    </div>
  );
}
