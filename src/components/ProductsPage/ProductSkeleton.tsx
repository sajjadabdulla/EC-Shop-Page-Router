import React from "react";

export default function ProductSkeleton() {
  return (
    <div className="w-64 h-80 bg-gray-200 rounded-xl shadow-md animate-pulse p-4 flex flex-col gap-4">
      <div className="h-40 bg-gray-300 rounded-lg"></div>
      <div className="h-6 bg-gray-300 rounded-md"></div>
      <div className="h-4 bg-gray-300 rounded-md w-3/4"></div>
      <div className="h-8 bg-gray-400 rounded-lg mt-auto"></div>
    </div>
  );
}
