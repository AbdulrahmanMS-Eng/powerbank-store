"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  "/products/iwalk-black.webp",
  "/products/iwalk-silver.webp",
  "/products/iwalk-pink.webp",
  "/products/iwalk-purple.webp",
  "/products/iwalk-brown.webp",
];

export default function Home() {
  const [current, setCurrent] = useState(0);

  return (
    <main className="min-h-screen bg-[#0b0f19] text-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-8">
        {/* الصورة */}
        <Image
          src={images[current]}
          alt="iWALK Secret4500 power bank"
          width={420}
          height={520}
          priority
          className="rounded-3xl object-contain drop-shadow-2xl transition duration-500"
        />

        {/* أزرار تغيير اللون */}
        <div className="flex gap-4">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-4 w-4 rounded-full ${
                current === i ? "bg-cyan-400" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
