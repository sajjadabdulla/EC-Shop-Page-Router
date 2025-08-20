import React from "react";
import { productServices } from "@/services/productServices";
import { Product } from "@/type/type";
import { GetServerSideProps } from "next";
import Link from "next/link";
import Head from "next/head";

interface Props {
  category: string;
  products: Product[];
}

export default function homeCategoryPage({ category, products }: Props) {
  return (
    <>
      <Head>
        <title>{category} | EC Shop</title>
        <meta name="description" />
        <link rel="icon" href="/EC Logo.png" />
      </Head>

      <section className="text-black flex flex-col items-center bg-gray-100 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-col">
            <div className="h-1 bg-gray-300 rounded overflow-hidden">
              <div className="w-24 h-full bg-indigo-500"></div>
            </div>
            <div className="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
              <h1 className="sm:w-2/5  font-medium title-font text-2xl mb-2 sm:mb-0">
                {category}
              </h1>
              <p className="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0">
                Discover quality products, great prices, and fast delivery—only
                at EC SHOP.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                className=" w-1/2 sm:w-1/2 md:w-1/3 lg:w-1/4   border-gray-300 p-3 rounded-md 
                    overflow-hidden transform transition-transform duration-300 
                    hover:scale-105 cursor-pointer flex flex-col h-full"
              >
                <div className="rounded-lg bg-sky-200  overflow-hidden">
                  <img
                    alt="content"
                    className="object-fill object-center h-full w-full"
                    src={prod.thumbnail}
                  />
                </div>
                <h2 className="text-xl font-medium title-font text-blck mt-5">
                  {prod.title}
                </h2>
                <p className="text-base text-gray-700  leading-relaxed mt-2">
                  {prod.description}
                </p>
                <Link
                  href={`/products/${prod.id}`}
                  className="text-indigo-400 inline-flex items-center mt-3"
                >
                  More details...
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async (
  context
) => {
  const categoryParam = context.params?.homeCategoryPage;

  if (!categoryParam || Array.isArray(categoryParam)) {
    return { notFound: true };
  }

  const categoryDecoded = decodeURIComponent(categoryParam);

  const apiCategory = categoryDecoded.toLowerCase().replace(/\s+/g, "-");

  const res = await productServices.getProductCategory(apiCategory);

  return {
    props: {
      category: categoryDecoded,
      products: res?.products || [],
    },
  };
};
