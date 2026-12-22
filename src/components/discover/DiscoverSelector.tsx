
"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

type DiscoverSelectorProps = {
  products: Product[];
};

export default function DiscoverSelector({
  products,
}: DiscoverSelectorProps) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [added, setAdded] = useState(false);

  const { addDiscoverToCart } = useCart();

  const handleSelect = (product: Product) => {
    setAdded(false);

    const isSelected = selectedProducts.some(
      (item) => item._id === product._id
    );

    if (isSelected) {
      setSelectedProducts((prev) =>
        prev.filter((item) => item._id !== product._id)
      );
      return;
    }

    if (selectedProducts.length === 4) {
      return;
    }

    setSelectedProducts((prev) => [...prev, product]);
  };

  const handleAddToCart = () => {
    if (selectedProducts.length !== 4) {
      return;
    }

    addDiscoverToCart(selectedProducts);

    setSelectedProducts([]);
    setAdded(true);
  };

  return (
    <div>
      {/* Selected Products */}
      <div className="mb-8 rounded-xl border border-velvet-gold/40 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-velvet-dark">
            Your Selection
          </h2>

          <span className="font-semibold text-velvet-burgundy">
            {selectedProducts.length} / 4
          </span>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((index) => {
            const product = selectedProducts[index];

            return (
              <div
                key={index}
                className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-velvet-cream p-2 text-center"
              >
                {product ? (
                  <div>
                    <p className="text-xs font-medium text-velvet-dark">
                      {product.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      3 ML
                    </p>
                  </div>
                ) : (
                  <span className="text-sm text-gray-400">
                    Choose
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              4 Perfumes • 3 ML Each
            </p>

            <p className="mt-1 text-xl font-semibold text-velvet-burgundy">
              120 EGP
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={selectedProducts.length !== 4}
            className="rounded-lg bg-velvet-burgundy px-5 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add to Cart
          </button>
        </div>

        {added && (
          <p className="mt-3 text-sm text-green-700">
            Discover Collection added to your cart successfully.
          </p>
        )}

        {selectedProducts.length !== 4 && (
          <p className="mt-3 text-xs text-gray-500">
            Choose 4 different perfumes to create your collection.
          </p>
        )}
      </div>

      {/* Available Perfumes */}
      <h2 className="mb-5 text-xl font-semibold text-velvet-dark">
        Choose Your 4 Perfumes
      </h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
        {products.map((product) => {
          const isSelected = selectedProducts.some(
            (item) => item._id === product._id
          );

          const image =
            product.images?.[0] || product.detailsImage || "";

          return (
            <button
              key={product._id}
              type="button"
              onClick={() => handleSelect(product)}
              className={`overflow-hidden rounded-xl border bg-white text-left transition ${
                isSelected
                  ? "border-2 border-velvet-burgundy shadow-md"
                  : "border-gray-200 hover:border-velvet-gold"
              }`}
            >
              <div className="relative aspect-[3/4] bg-gray-100">
                {image ? (
                  <Image
                    src={image}
                    alt={product.name}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-gray-400">
                    No Image
                  </div>
                )}

                {isSelected && (
                  <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-velvet-burgundy text-white">
                    ✓
                  </div>
                )}
              </div>

              <div className="p-3">
                <h3 className="font-medium text-velvet-dark">
                  {product.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  3 ML
                </p>

                <p
                  className={`mt-3 text-sm font-medium ${
                    isSelected
                      ? "text-velvet-burgundy"
                      : "text-gray-600"
                  }`}
                >
                  {isSelected ? "Selected ✓" : "Select Perfume"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
