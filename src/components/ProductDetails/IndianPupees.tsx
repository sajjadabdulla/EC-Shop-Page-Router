import React from "react";

interface IndianRupeesProps {
  price: number;   // price in USD
  className?: string; // optional styling
}

export default function IndianRupees({ price, className }: IndianRupeesProps) {
  const conversionRate = 83; // 1 USD = 83 INR (fixed)
  const priceRupees = Math.round(price * conversionRate);

  return (
    <span className={className}>
      ₹{priceRupees.toLocaleString("en-IN")}
    </span>
  );
}
