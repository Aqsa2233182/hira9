import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      {/* Hero Image */}
      <div className="relative w-full h-64 md:h-96 mb-8 rounded-2xl overflow-hidden shadow-xl">
        <Image
          src="/hero.jpg" // yahan apni image ka naam dalen
          alt="Hero image"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold">
            Welcome to My Amazing Site ✨
          </h1>
        </div>
      </div>

      <p className="text-lg text-gray-700">
        Build cool apps with Next.js 15 + TailwindCSS.
      </p>
    </div>
  );
}
