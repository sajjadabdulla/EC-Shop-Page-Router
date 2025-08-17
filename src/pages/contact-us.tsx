import Head from "next/head";
import React from "react";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Page</title>
        <meta
          name="description"
          content="Best E-commerce store for fashion & electronics"
        />
        <link rel="icon" href="/EC Logo.png" />
      </Head>
      <div className="min-h-screen flex  flex-col gap-4 bg-amber-100 py-12 px-6 lg:px-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="text-gray-600 mt-3">
            We’d love to hear from you! Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-amber-50   rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Send us a Message
            </h2>
            <form className="space-y-5 text-black ">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message..."
                  className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center bg-amber-50 rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Get in Touch
            </h2>
            <ul className="space-y-5 text-gray-700">
              <li>
                📧 <span className="font-medium">Email:</span>{" "}
                support@ecshop.com
              </li>
              <li>
                ☎️ <span className="font-medium">Phone:</span> +91 98765 43210
              </li>
              <li>
                📍 <span className="font-medium">Address:</span> Kochi, Kerala,
                India
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-8 ">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                Follow Us
              </h3>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-blue-600 hover:text-blue-800 text-xl"
                >
                  🌐
                </a>
                <a
                  href="#"
                  className="text-pink-600 hover:text-pink-800 text-xl"
                >
                  📸
                </a>
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-600 text-xl"
                >
                  🐦
                </a>
                <a
                  href="#"
                  className="text-green-600 hover:text-green-800 text-xl"
                >
                  💬
                </a>
              </div>
            </div>

            {/* Map (Optional) */}
            <div className="mt-10 ">
              <iframe
                src="https://www.google.com/maps?q=kannur&output=embed"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="EC SHOPE Location Map"
                className="rounded mb-4"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
