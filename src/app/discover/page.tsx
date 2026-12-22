
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackButton from "@/components/ui/BackButton";
import { getDiscoverProducts } from "@/services/product.service";
import DiscoverSelector from "@/components/discover/DiscoverSelector";

export default async function DiscoverPage() {
  const products = await getDiscoverProducts();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-velvet-cream px-6 py-12 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <BackButton />

          <div className="mb-10 text-center">
            <h1 className="text-3xl font-semibold text-velvet-dark md:text-4xl">
              Discover Collection
            </h1>

            <p className="mt-3 text-gray-600">
              Choose your favorite 4 perfumes and create your own collection.
            </p>

            <p className="mt-4 text-xl font-semibold text-velvet-burgundy">
              4 Perfumes • 3 ML Each • 120 EGP
            </p>
          </div>

          {!products || products.length === 0 ? (
            <p className="py-20 text-center text-gray-500">
              No perfumes available at the moment.
            </p>
          ) : (
            <DiscoverSelector products={products} />
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
