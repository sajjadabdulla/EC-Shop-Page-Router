import { useState, useEffect } from "react";
import React from "react";
import Image from "next/image";
import { CategoryCards, HomePageProps } from "@/type/type";
import Link from "next/link";

export default function Part2() {
  const [products, setProducts] = useState<CategoryCards[]>([]);

  useEffect(() => {
    fetch("/api/homeCategory")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <section className="  body-font overflow-x-hidden ">
      <div className="container px-5 py-5 mx-auto ">
        <div className="flex flex-col text-center w-full mb-20 items-center">
          <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 text-red-900">
            🛍️ EC SHOPE – Everything You Need, All in One Place
          </h1>
          <p className="lg:w-2/3  leading-relaxed text-base text-red-950 ">
            From heirloom style to modern tech, EC SHOPE has it all. ✨ Fashion,
            gadgets, accessories, home essentials & more – curated for
            trendsetters and everyday champions. Shop smart. Shop stylish. Shop
            EC SHOPE.
          </p>
        </div>

        <div className="flex flex-wrap pt-5 -m-4">
          {products.map((prod) => (
            <div
              key={prod.id}
              className=" w-1/2 sm:w-1/2 md:w-1/3 lg:w-1/4   border-gray-300 p-3 rounded-md 
                    overflow-hidden transform transition-transform duration-300 
                    hover:scale-105 cursor-pointer flex flex-col h-full"
            >
              <Link href={`/homeCategory/${encodeURIComponent(prod.title)}`}>
                <div className="relative w-full aspect-[4/3] cursor-pointer">
                  <Image
                    alt="gallery"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    src={prod.image}
                    width={800}
                    height={800}
                  />
                  <div className="px-4 py-5 relative z-10 w-full h-full border-4 border-gray-950 bg-gray-900 opacity-0 hover:opacity-70">
                    <p className="leading-relaxed text-white">
                      {prod.discription}
                    </p>
                  </div>
                </div>
                <h1 className="title-font text-center text-lg font-medium text-black mb-3">
                  {prod.title}
                </h1>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
