import { GetServerSideProps } from "next";
import { productServices } from "@/services/productServices";
import Carousel from "@/components/ProductsPage/Carousel";
import SearchBar from "@/components/ProductsPage/SearchBar";
import { Product } from "@/type/type";
import Head from "next/head";

export default function ProductPage({ prod }: { prod: Product[] }) {
  return (
    <>
      <Head>
        <title>Product List</title>
        <meta
          name="description"
          content="Best E-commerce store for fashion & electronics"
        />
        <link rel="icon" href="/EC Logo.png" />
      </Head>
      
      <section className="text-gray-600 bg-amber-50 body-font">
        <Carousel />
        <SearchBar prod={prod} />
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const res = await productServices.getProducts();
    return {
      props: {
        prod: res ?? [], // direct array assign
      },
    };
  } catch (error) {
    console.error("Failed to fetch products", error);
    return {
      props: {
        prod: [],
      },
    };
  }
};
