"use client";
import Image from "next/image";
import Link from "next/link";

export default function FounderSection() {
  // Replace this URL with your real founder photo (can also use /founder.jpg from /public)
  const founderImg =
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2"; // portrait placeholder

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
      {/* subtle decorative blob */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl"></div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        {/* Founder image */}
        <div className="relative order-1 aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl md:order-none md:h-[560px] md:aspect-auto">
          <Image
            src={founderImg}
            alt="Portrait of our founder"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-flex w-fit items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            Our Founder
          </span>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Sowing opportunity where it’s needed most
          </h2>

          <p className="mt-5 text-base leading-relaxed text-gray-600 md:text-lg">
            Our founder, <span className="font-semibold text-gray-900">[Founder Name]</span>, started this foundation to ensure
            that every child has access to education, healthcare, and dignity.
            What began as a small neighborhood initiative now supports families
            across multiple regions with scholarships, medical aid, and livelihood programs.
          </p>

          {/* Short quote */}
          <blockquote className="mt-6 border-l-4 border-blue-600 pl-4 italic text-gray-700">
            “We don’t just fund needs—we build futures.”
          </blockquote>

          {/* Bullets: useful, not fluffy */}
          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex gap-3">
              <span className="mt-1 text-blue-600">•</span>
              Direct education support: fees, books, mentorship.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-blue-600">•</span>
              Healthcare help: critical care funding & rural health camps.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-blue-600">•</span>
              Community uplift: skill training & micro-enterprise support.
            </li>
          </ul>

          {/* Quick stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white p-4 text-center shadow">
              <div className="text-2xl font-bold text-gray-900 md:text-3xl">12k+</div>
              <div className="text-xs text-gray-500">Students helped</div>
            </div>
            <div className="rounded-2xl bg-white p-4 text-center shadow">
              <div className="text-2xl font-bold text-gray-900 md:text-3xl">350+</div>
              <div className="text-xs text-gray-500">Surgeries funded</div>
            </div>
            <div className="rounded-2xl bg-white p-4 text-center shadow">
              <div className="text-2xl font-bold text-gray-900 md:text-3xl">80+</div>
              <div className="text-xs text-gray-500">Villages reached</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/donate"
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              aria-label="Donate now"
            >
              Donate Now
            </Link>
            <Link
              href="/about/founder"
              className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-100"
              aria-label="Read founder story"
            >
              Read Founder’s Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
