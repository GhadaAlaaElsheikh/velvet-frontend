
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Categories from "@/components/home/Categories";
import BestSellers from "@/components/home/BestSellers";
import WhyChoose from "@/components/home/WhyChoose";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Categories />

      {/* Discover Collection Section */}
      <section className="bg-[#F8F2EA] px-6 py-20 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#2B1B18] px-8 py-14 text-center md:px-16 md:py-20">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#D8B46A]">
            Explore Your Favorites
          </p>

          <h2 className="mb-5 text-3xl font-semibold text-white md:text-5xl">
            Discover Collection
          </h2>

          <p className="mx-auto mb-4 max-w-2xl text-base leading-8 text-gray-200 md:text-lg">
            Explore your favorite fragrances and create your own collection.
          </p>

          <p className="mb-8 text-sm font-medium tracking-wide text-[#D8B46A]">
            4 Perfumes • 3 ML Each • 120 EGP
          </p>

          <Link
            href="/discover"
            className="inline-block rounded-md bg-[#D8B46A] px-10 py-4 font-semibold text-[#2B1B18] transition hover:bg-[#c6a253]"
          >
            Create Your Collection
          </Link>
        </div>
      </section>

      <BestSellers />
      <WhyChoose />
    </>
  );
}
