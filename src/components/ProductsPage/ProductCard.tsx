import React from "react";
import Link from "next/link";
import { Product } from "@/type/type";
import PrizeSection from "@/components/ProductDetails/PrizeSection";
import AddToCartButton from "../ProductDetails/AddToCartButton";

export default function ProductCard({ prod }: { prod: Product }) {
  const discountPercentage = Math.round(prod.discountPercentage);

  return (
    <div className="lg:w-1/4 md:w-1/2  p-3  w-full flex flex-wrap -m-4 justify-center ">
      <div className="bg-amber-100 border shadow-lg border-gray-300  p-3 rounded-md overflow-hidden transform transition-transform duration-300 hover:scale-105 max-w-xs cursor-pointer">
        <a className="block relative h-48 rounded overflow-hidden">
          <img
            alt="ecommerce"
            className="object-fill object-center bg-amber-50 w-full h-full block "
            src={prod.thumbnail}
          />
        </a>
        <div className="mt-4 h-45 flex flex-col justify-between">
          <h2 className="text-black title-font  font-medium">{prod.title}</h2>
          <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">
            {prod.category}
          </h3>
          <div className="flex justify-between">
            <PrizeSection
              discountPercentage={discountPercentage}
              price={prod.price}
              mainText="text-xl"
              secText="text-lg"
            />
          </div>
          <p className="mt-1 text-gray-500 ">⭐⭐{prod.rating}%</p>
          <div className="flex gap-2 justify-between">
            <Link
              href={`/products/${prod.id}`}
              className="bg-amber-300 text-white font-semibold py-2 px-8 rounded-lg 
                   hover:bg-amber-500 hover:scale-105 hover:shadow-lg 
                   transition-all duration-300"
            >
              Details
            </Link>
            <div
              className="bg-amber-300 text-white font-semibold py-2 px-5 rounded-lg 
                   hover:bg-amber-500 hover:scale-105 hover:shadow-lg 
                   transition-all duration-300"
            >
              <AddToCartButton key={prod.id} product={prod} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
