import Image from "next/image";
import Head from "next/head";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Page</title>
        <meta
          name="description"
          content="Best E-commerce store for fashion & electronics"
        />
        <link rel="icon" href="/EC Logo.png" />
      </Head>

      <div className="bg-amber-50 min-h-screen flex flex-col items-center">
        {/* Hero Section */}
        <section className="relative w-full h-[60vh]">
          <Image
            src="/about Banner.png"
            alt="EC Shop Banner"
            layout="fill"
            objectFit="cover"
            className="rounded-b-2xl shadow-lg"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h1 className="text-white text-5xl md:text-6xl font-bold text-center">
              Welcome to EC Shop
            </h1>
          </div>
        </section>

        {/* About Text Section */}
        <section className="container mx-auto flex flex-col md:flex-row gap-10 py-12 px-6">
          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">
              Who We Are
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              At <strong>EC Shop</strong>, we believe shopping should be more
              than just a transaction — it should be an experience. From fashion
              to electronics, we bring you the best products at unbeatable
              prices.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our mission is to create a trusted e-commerce platform that
              combines convenience, quality, and affordability for customers
              everywhere.
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/about-1.png"
              alt="Shopping Experience"
              width={600}
              height={400}
              className="rounded-xl shadow-lg"
            />
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-12">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Why Shop With Us?
            </h2>
            <div className="grid grid-cols-1 text-black md:grid-cols-4 gap-8">
              <div className="p-6 rounded-xl shadow-md bg-amber-100">
                <span className="text-4xl">🚚</span>
                <h3 className="font-semibold mt-4">Fast & Free Shipping</h3>
                <p className="text-gray-600 mt-2">
                  Get your products delivered quickly and securely.
                </p>
              </div>
              <div className="p-6 rounded-xl shadow-md bg-amber-100">
                <span className="text-4xl">💳</span>
                <h3 className="font-semibold mt-4">Secure Payments</h3>
                <p className="text-gray-600 mt-2">
                  Safe checkout with multiple payment options.
                </p>
              </div>
              <div className="p-6 rounded-xl shadow-md bg-amber-100">
                <span className="text-4xl">⭐</span>
                <h3 className="font-semibold mt-4">Quality Products</h3>
                <p className="text-gray-600 mt-2">
                  Handpicked items from trusted brands.
                </p>
              </div>
              <div className="p-6 rounded-xl shadow-md bg-amber-100">
                <span className="text-4xl">📞</span>
                <h3 className="font-semibold mt-4">24/7 Support</h3>
                <p className="text-gray-600 mt-2">
                  Always here to help you with your queries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <section className="container flex gap-5 flex-col items-center mx-auto py-12 px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Thank You for Choosing EC Shop
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            We’re not just an online store — we’re a growing community of smart
            shoppers who value convenience, quality, and great deals. Let’s make
            shopping better, together!
          </p>
          <Image
            src="/about-2.png"
            alt="EC Shop Customers"
            width={700}
            height={400}
            className="rounded-xl shadow-lg mx-auto"
          />
        </section>
      </div>
    </>
  );
}
