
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
  const [showProducts, setShowProducts] = useState(false);
  const [added, setAdded] = useState(false);

  const { addDiscoverToCart } = useCart();

  const handleSelect = (product: Product) => {
    if (selectedProducts.length >= 4) return;

    setSelectedProducts((prev) => [...prev, product]);
    setAdded(false);
  };

  const handleRemove = (index: number) => {
    setSelectedProducts((prev) =>
      prev.filter((_, i) => i !== index)
    );
    setAdded(false);
  };

  const handleAddToCart = () => {
    if (selectedProducts.length !== 4) return;

    addDiscoverToCart(selectedProducts);

    setSelectedProducts([]);
    setShowProducts(false);
    setAdded(true);
  };

  return (
    <div>
      {/* Discover Collection */}
      <div className="mb-8 rounded-xl border border-velvet-gold/40 bg-white p-5">
        <h2 className="text-xl font-semibold text-velvet-dark">
          Discover Collection
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Choose any 4 perfumes. You can select the same perfume more than once.
        </p>

        <p className="mt-3 text-sm text-gray-500">
          4 Perfumes • 3 ML Each
        </p>

        <p className="mt-1 text-2xl font-semibold text-velvet-burgundy">
          120 EGP
        </p>

        {/* Selected Products */}
        <div className="mt-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-velvet-dark">
              Your Selection
            </h3>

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
                  className="relative flex min-h-24 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-velvet-cream p-2 text-center"
                >
                  {product ? (
                    <>
                      <div>
                        <p className="text-xs font-medium text-velvet-dark">
                          {product.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          3 ML
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="absolute -right-1 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-velvet-burgundy text-white"
                        aria-label={`Remove ${product.name}`}
                      >
                        ×
                      </button>
                    </>
                  ) : (
                    <span className="text-sm text-gray-400">
                      Choose
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Show / Hide Perfumes */}
        <button
          type="button"
          onClick={() => setShowProducts((prev) => !prev)}
          className="mt-5 w-full rounded-lg border border-velvet-burgundy px-5 py-3 font-medium text-velvet-burgundy transition hover:bg-velvet-burgundy hover:text-white"
        >
          {showProducts ? "Hide Perfumes" : "Choose Perfumes"}
        </button>

        {/* Add To Cart */}
        {selectedProducts.length === 4 && (
          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-3 w-full rounded-lg bg-[#8B1E1E] px-5 py-3 font-medium text-white transition hover:bg-[#721818]"
          >
            Add to Cart - 120 EGP
          </button>
        )}

        {added && (
          <p className="mt-3 text-center text-sm text-green-700">
            Discover Collection added to your cart successfully.
          </p>
        )}

        {selectedProducts.length < 4 && (
          <p className="mt-3 text-center text-xs text-gray-500">
            Choose {4 - selectedProducts.length} more perfume(s).
          </p>
        )}
      </div>

      {/* Available Perfumes */}
      {showProducts && (
        <div>
          <h2 className="mb-5 text-xl font-semibold text-velvet-dark">
            Choose Your 4 Perfumes
          </h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {products.map((product) => {
              const selectedCount = selectedProducts.filter(
                (item) => item._id === product._id
              ).length;

              const isSelected = selectedCount > 0;

              const image =
                product.images?.[0] || product.detailsImage || "";

              return (
                <button
                  key={product._id}
                  type="button"
                  onClick={() => handleSelect(product)}
                  disabled={selectedProducts.length === 4}
                  className={`overflow-hidden rounded-xl border text-left transition disabled:cursor-not-allowed ${
                    isSelected
                      ? "border-2 border-[#8B1E1E] bg-[#8B1E1E] text-white shadow-md"
                      : "border-gray-200 bg-white hover:border-velvet-gold"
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
                      <div className="absolute right-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-full bg-white px-2 text-[#8B1E1E] font-semibold">
                        {selectedCount}
                      </div>
                    )}
                  </div>

                  <div className="p-3">
                    <h3
                      className={`font-medium ${
                        isSelected
                          ? "text-white"
                          : "text-velvet-dark"
                      }`}
                    >
                      {product.name}
                    </h3>

                    <p
                      className={`mt-1 text-xs ${
                        isSelected
                          ? "text-white/80"
                          : "text-gray-500"
                      }`}
                    >
                      3 ML
                    </p>

                    <p
                      className={`mt-3 text-sm font-medium ${
                        isSelected
                          ? "text-white"
                          : "text-velvet-burgundy"
                      }`}
                    >
                      {isSelected
                        ? `Selected ${selectedCount} time(s)`
                        : "Select Perfume"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
