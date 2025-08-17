import { useState, useEffect } from "react";
import { CartItem } from "@/type/type";
import IndianRupees from "@/components/ProductDetails/IndianPupees";
import Head from "next/head";

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem("EC_cart");
    if (storedCart) {
      setCartItems(JSON.parse(storedCart) as CartItem[]);
    }
    setLoading(false);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Order placed successfully!");
    // you could clear cart here if needed:
    // localStorage.removeItem("EC_cart");
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  if (loading) {
    return <div className="p-6 text-center">Loading checkout...</div>;
  }

  return (
    <>
      <Head>
        <title>Checkout Page</title>
        <meta
          name="description"
          content="Best E-commerce store for fashion & electronics"
        />
        <link rel="icon" href="/EC Logo.png" />
      </Head>

      <div className="bg-amber-100 text-black min-h-screen p-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left - Shipping Form */}
          <div className="md:col-span-2 bg-amber-50 p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-4">Shipping Information</h2>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 flex flex-col gap-6"
            >
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Street Address"
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3"
                required
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3"
                  required
                />
                <input
                  type="text"
                  name="zip"
                  placeholder="ZIP Code"
                  value={formData.zip}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg p-3"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* Right - Order Summary */}
          <div className="bg-amber-50 flex flex-col gap-3 p-6 rounded-2xl  shadow">
            <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-4 flex flex-col gap-3 ">
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty</p>
              ) : (
                <>
                  <div className="h-80 flex flex-col gap-2 overflow-y-scroll">
                    {cartItems.map((prod) => (
                      <div key={prod.id}>
                        <div className="max-w-xs mx-auto  bg-amber-200 rounded-lg shadow-md overflow-hidden mb-6">
                          <div className="flex flex-col md:flex-row">
                            <div className="md:w-1/3 w-full">
                              <img
                                src={prod.thumbnail}
                                alt="..."
                                className="h-full w-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                              />
                            </div>
                            <div className="md:w-2/3 p-4">
                              <h5 className=" font-semibold text-black mb-2">
                                {prod.title}
                              </h5>
                              <div className="flex justify-between">
                                <p className="text-green-600">
                                  <IndianRupees price={prod.price} />
                                </p>
                                <p>Quantity: {prod.quantity}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between font-bold text-lg pt-2">
                    <p>Total</p>
                    <p>
                      <IndianRupees price={totalPrice} />
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
