
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import BackButton from "@/components/ui/BackButton";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const handleRemove = (index: number) => {
    const item = cart[index];

    removeFromCart(index);

    toast.error(
      item.type === "discover"
        ? "Discover Collection removed from cart"
        : `${item.product.name} removed from cart`,
      {
        description:
          item.type === "discover"
            ? "4 perfumes • 3 ML each"
            : `${item.size}${item.scent ? ` • ${item.scent}` : ""}`,
      }
    );
  };

  return (
    <main className="min-h-screen bg-velvet-cream px-6 py-12 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <BackButton />

        <h1 className="mb-10 text-3xl font-semibold text-velvet-dark md:text-4xl">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="py-20 text-center">
            <p className="mb-6 text-xl text-gray-600">
              Your cart is empty.
            </p>

            <Link
              href="/shop"
              className="inline-block rounded-md bg-[#8B1E1E] px-8 py-4 text-white transition hover:bg-[#6F1515]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="w-full">
            <div className="space-y-6">
              {cart.map((item, index) => {
                const isDiscover = item.type === "discover";
                const itemTotal = isDiscover
                  ? 120
                  : item.price * item.quantity;

                return (
                  <div
                    key={`${item.type}-${item.product._id}-${index}`}
                    className="flex flex-col gap-5 rounded-xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                  >
                    <Image
                      src={
                        item.product.images?.[0] ||
                        "/images/placeholder.png"
                      }
                      alt={
                        isDiscover
                          ? "Discover Collection"
                          : item.product.name
                      }
                      width={120}
                      height={120}
                      className="h-[120px] w-[120px] rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      {isDiscover ? (
                        <>
                          <h2 className="text-xl font-semibold text-[#8B1E1E]">
                            Discover Collection
                          </h2>

                          <p className="mt-2 text-sm text-gray-500">
                            Your selected 4 perfumes:
                          </p>

                          <div className="mt-3 space-y-2">
                            {item.discoverProducts?.map((product) => (
                              <div
                                key={product._id}
                                className="flex items-center gap-2 text-gray-700"
                              >
                                <span className="text-[#D8B46A]">✦</span>
                                <span>{product.name}</span>
                                <span className="text-sm text-gray-400">
                                  3 ML
                                </span>
                              </div>
                            ))}
                          </div>

                          <p className="mt-3 text-sm font-medium text-[#8B1E1E]">
                            4 Perfumes • 3 ML each
                          </p>
                        </>
                      ) : (
                        <>
                          <h2 className="text-xl font-semibold text-[#8B1E1E]">
                            {item.product.name}
                          </h2>

                          {item.scent && (
                            <p className="mt-2 text-sm font-medium text-[#8B1E1E]">
                              Scent: {item.scent}
                            </p>
                          )}

                          <p className="mt-2 text-gray-600">
                            Size: {item.size}
                          </p>

                          <p className="mt-2 text-gray-500">
                            Price: {item.price} LE
                          </p>

                          <div className="mt-4 flex w-fit items-center overflow-hidden rounded-md border">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(index)}
                              className="px-4 py-2 text-xl transition hover:bg-gray-100"
                            >
                              −
                            </button>

                            <span className="border-x px-6 py-2">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => increaseQuantity(index)}
                              className="px-4 py-2 text-xl transition hover:bg-gray-100"
                            >
                              +
                            </button>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="flex flex-row items-center justify-between gap-5 sm:flex-col sm:items-end">
                      <p className="text-2xl font-bold text-[#8B1E1E]">
                        {itemTotal.toFixed(2)} LE
                      </p>

                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="rounded-md bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/checkout"
                className="block w-full rounded-md bg-[#8B1E1E] py-4 text-center font-medium text-white transition hover:bg-[#6F1515]"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/shop"
                className="block w-full rounded-md border border-[#8B1E1E] py-4 text-center font-medium text-[#8B1E1E] transition hover:bg-[#8B1E1E] hover:text-white"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
