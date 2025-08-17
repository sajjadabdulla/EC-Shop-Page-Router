import React from "react";
import { CartItem, Product } from "@/type/type";
import { useState } from "react";

type Props = {
  product: Product;
};

export default function AddToCartButton({ product }: Props) {
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    const existingCart: CartItem[] = JSON.parse(
      localStorage.getItem("EC_cart") || "[]"
    );

    const itemInCart = existingCart.find((item) => item.id === product.id);

    let updatedCart: CartItem[];
    if (itemInCart) {
      updatedCart = existingCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...existingCart, { ...product, quantity: 1 } as CartItem];
    }

    localStorage.setItem("EC_cart", JSON.stringify(updatedCart));

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000); // Hide after 2s
  };

  return (
    <div>
      <button onClick={handleAddToCart}>Add to Cart</button>
      {showToast && (
          <div className="fixed top-10 left-0 w-full flex justify-center  text-white text-center px-5  z-50">
          <div className="w-150 text-center bg-green-500 py-4 rounded-lg opacity-70 h-full">
            ✅ {product.title} added to cart!
          </div>
        </div>
      )}
    </div>
  );
}
