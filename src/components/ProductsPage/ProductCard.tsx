import React from "react";
import Link from "next/link";
import { Product } from "@/type/type";
import PrizeSection from "@/components/ProductDetails/PrizeSection";
import AddToCartButton from "../ProductDetails/AddToCartButton";

export default function ProductCard({ prod }: { prod: Product }) {
  const discountPercentage = Math.round(prod.discountPercentage);

  return (
    <div
      className=" w-1/2 sm:w-1/2 md:w-1/3 lg:w-1/5   border-gray-300 p-3 rounded-md 
                    overflow-hidden transform transition-transform duration-300 
                    hover:scale-105 cursor-pointer flex flex-col h-full"
    >
      {/* Image */}
      <Link href={`/products/${prod.id}`}>
        <div className="relative aspect-square rounded-md overflow-hidden bg-amber-100">
          <img
            alt={prod.title}
            className="object-contain w-full h-full transition-transform duration-500 hover:scale-110"
            src={prod.thumbnail}
          />
          <span className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded-md">
            -{discountPercentage}%
          </span>
        </div>

        {/* Content */}
        <div className="mt-4 flex flex-col flex-grow gap-2">
          <h2 className="text-black text-base font-medium truncate">
            {prod.title}
          </h2>
          <h3 className="text-gray-500 text-xs tracking-widest uppercase">
            {prod.category}
          </h3>

          <PrizeSection
            discountPercentage={discountPercentage}
            price={prod.price}
            mainText="text-lg "
            secText="text-sm sm:text-base"
          />

          <p className="text-gray-500 text-sm">⭐⭐⭐ {prod.rating}%</p>

          {/* Buttons */}
        </div>
      </Link>
    </div>
  );
}
