
import Link from "next/link";
import Image from "next/image";

export default function DiscoverSection() {
  return (
    <section className="bg-[#F8F2EA] px-6 py-16 md:px-10 md:py-24 lg:px-16">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-[#2B1B18] md:grid-cols-2">

        {/* Image */}
        <div className="relative min-h-[320px] md:min-h-[480px]">
          <Image
            src="/images/discover-collection.jpeg"
            alt="Velvet Discover Collection"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-start justify-center px-8 py-12 md:px-12 lg:px-16 lg:py-20">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-[#D8B46A]">
            A Journey of Fragrance
          </p>

          <h2 className="max-w-md text-3xl font-semibold leading-tight text-[#F8F2EA] md:text-4xl lg:text-5xl">
            Discover Your Signature Scent
          </h2>

          <p className="mt-6 max-w-md text-sm leading-8 text-gray-300 md:text-base">
            Explore different fragrances, find the ones you love,
            and create a collection that reflects your personality.
          </p>

          <div className="my-8 border-y border-[#D8B46A]/30 py-5">
            <p className="text-sm tracking-wide text-[#F8F2EA]">
              YOUR COLLECTION INCLUDES
            </p>

            <p className="mt-3 text-[#D8B46A]">
              04 Perfumes <span className="mx-2">•</span> 3 ML Each
            </p>

            <p className="mt-3 text-2xl font-semibold text-[#D8B46A]">
              120 EGP
            </p>
          </div>

          <Link
            href="/discover"
            className="inline-flex items-center justify-center rounded-md bg-[#D8B46A] px-9 py-4 text-sm font-semibold text-[#2B1B18] transition duration-300 hover:bg-[#F0D18B]"
          >
            Create Your Collection
            <span className="ml-3">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
