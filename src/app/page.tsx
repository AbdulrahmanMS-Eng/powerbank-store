"use client";

import { Check, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const products = [
  { src: "/products/iwalk-black.webp", name: "Black" },
  { src: "/products/iwalk-pink.webp", name: "Pink" },
  { src: "/products/iwalk-silver.webp", name: "Silver" },
  { src: "/products/iwalk-purple.webp", name: "Purple" },
  { src: "/products/iwalk-brown.webp", name: "Brown" },
];

const features = [
  "4500mAh compact emergency power",
  "Built-in connector, no cable needed",
  "Pocket-size luxury diamond design",
  "LED battery indicator lights",
  "Perfect for travel, work, and daily use",
  "Lightweight, stylish, and easy to carry",
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  function nextImage() {
    setCurrent((prev) => (prev + 1) % products.length);
  }

  function prevImage() {
    setCurrent((prev) => (prev - 1 + products.length) % products.length);
  }

  function handleTouchEnd(x: number) {
    const diff = touchStart - x;
    if (diff > 50) nextImage();
    if (diff < -50) prevImage();
  }

  return (
    <main className="min-h-screen bg-white text-black">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-black/15 bg-white/80 backdrop-blur-xl">
        <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <h1 className="absolute left-1/2 -translate-x-1/2 text-lg font-bold tracking-wide md:static md:translate-x-0 md:text-2xl">
            DIAMOND POWERBANK 💎
          </h1>

          <Link
            href="/checkout"
            aria-label="Shopping cart"
            className="relative ml-auto rounded-full border border-black/15 bg-white/60 p-3 shadow-sm backdrop-blur-xl transition hover:bg-black hover:text-white"
          >
            <ShoppingBag size={22} />

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-5 pt-32">
        <h2 className="mb-5 text-left text-4xl font-black tracking-tight md:text-6xl">
          iWALK Secret4500
        </h2>

        <div
          className="overflow-hidden rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.16)]"
          onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {products.map((item, index) => (
              <div key={item.src} className="w-full shrink-0">
                <Image
                  src={item.src}
                  alt={`iWALK Secret4500 diamond power bank in ${item.name}`}
                  width={720}
                  height={520}
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="block h-auto w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gray-500">
              Color
            </p>
            <p className="mt-1 text-xl font-bold">{products[current].name}</p>
          </div>

          <button
            onClick={() => setCartCount(1)}
            className="rounded-2xl bg-black px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-gray-800"
          >
            Order Now
          </button>
        </div>

        <div className="mt-8 rounded-[2rem] border border-black/10 bg-white/55 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl">
          <h3 className="mb-5 text-2xl font-black">Product Features</h3>

          <div className="space-y-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500 text-black">
                  <Check size={15} strokeWidth={3} />
                </span>

                <p className="text-base font-medium leading-7 text-gray-700">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
