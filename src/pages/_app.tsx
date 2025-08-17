import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Navbar from "../components/Header/Navigation"
import Footer from "@/components/Footer/Footer";
import Head from "next/head";

export default function App({ Component, pageProps }: AppProps) {
  return  (
    <>
    <Head>
        <title>EC Shop</title>
        <meta
          name="description"
          content="Best E-commerce store for fashion & electronics"
        />
        <link rel="icon" href="/EC Logo.png" />
      </Head>
      <Navbar/>
      <Component {...pageProps} />
      <Footer/>
    </>
  );
}