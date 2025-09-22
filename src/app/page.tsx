import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-indigo-600 text-center mb-10">
      Welcome to ArtSpace
    </h1>
    <p className="text-lg text-gray-700 text-center mb-16">
      Explore a curated collection of modern and contemporary artworks.
    </p>

    <div className="grid md:grid-cols-2 gap-10">
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <Image src="/abstract.jpg" alt="Abstract Art" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Abstract Expression</h2>
        <p className="text-gray-600">
          A bold play of colors and textures to inspire creativity.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <Image src="/sculpture.jpg" alt="Sculpture" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Modern Sculpture</h2>
        <p className="text-gray-600">
          Contemporary sculpture blending tradition with innovation.
        </p>
      </div>
    </div>
  </main>
);

export default Home;
