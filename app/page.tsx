"use client";

import { useState, useEffect } from "react";
import { products } from "../data/products";

export default function Home() {
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  useEffect(() => {
  if (showCart) {
    setIsProcessing(false);

    const timer = setTimeout(() => {
      setIsProcessing(true);
    }, 2500);

    return () => clearTimeout(timer);
  }
}, [showCart]);

  const addToCart = (id: number) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decreaseQty = (id: number) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const filteredProducts = products.filter((product) => {
    const productName = product.name.toLowerCase();
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      productName.includes(searchTerm) ||
      productName.includes(searchTerm + "s") ||
      searchTerm.includes(productName);

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const cartItems = Object.entries(cart);

  const totals = cartItems.reduce(
    (acc, [id, quantity]) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return acc;

      acc.zepto += product.prices.zepto * quantity;
      acc.blinkit += product.prices.blinkit * quantity;
      acc.instamart += product.prices.instamart * quantity;

      return acc;
    },
    { zepto: 0, blinkit: 0, instamart: 0 }
  );

  const highestTotal = Math.max(
    totals.zepto,
    totals.blinkit,
    totals.instamart
  );

  const lowestTotal = Math.min(
    totals.zepto,
    totals.blinkit,
    totals.instamart
  );

  const handleCheckout = () => {
  setIsOrdering(true);

  setTimeout(() => {
    setIsOrdering(false);
    setOrderPlaced(true);
  }, 2000);
};

  const redirectToPlatform = () => {
  const links: { [key: string]: string } = {
    Zepto: "https://www.zepto.com",
    Blinkit: "https://www.blinkit.com",
    Instamart: "https://www.swiggy.com/instamart",
  };

  window.open(links[cheapestPlatform], "_blank");
};

  const cheapestPlatform =
    lowestTotal === totals.zepto
      ? "Zepto"
      : lowestTotal === totals.blinkit
      ? "Blinkit"
      : "Instamart";

  const savings = highestTotal - lowestTotal;

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-800 font-semibold">
            📍 Pincode: 411057
          </div>

          <h1 className="text-4xl font-extrabold text-emerald-700">
            Smart Cart
          </h1>

          <button
            onClick={() => setShowCart(!showCart)}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700"
          >
            {showCart ? "Close Cart" : "Go to Cart"}
          </button>
        </div>

        {/* PRODUCT VIEW */}
        {!showCart && (
          <>
            {/* Search */}
            <div className="flex justify-center mb-6">
              <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full max-w-2xl p-4 rounded-xl shadow-md border border-gray-400 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-emerald-800 border border-emerald-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const cheapest = Math.min(
                  product.prices.zepto,
                  product.prices.blinkit,
                  product.prices.instamart
                );

                const quantity = cart[product.id] || 0;

                const healthierProduct =
                  product.healthierAlt &&
                  products.find((p) => p.id === product.healthierAlt);

                return (
                  <div key={product.id}>
                    <div className="bg-white rounded-xl shadow-md p-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-32 object-contain bg-gray-50 rounded-lg p-2"


                      />

                      <h2 className="mt-3 font-semibold text-lg text-gray-900">
                        {product.name}
                      </h2>

                      <p className="text-sm text-gray-600 mb-2">
                        Category: {product.category}
                      </p>

                      <p className="text-emerald-700 font-bold text-lg">
                        Starting at ₹{cheapest}
                      </p>

                      {quantity === 0 ? (
                        <button
                          onClick={() => addToCart(product.id)}
                          className="mt-3 w-full bg-emerald-600 text-white py-2 rounded-lg"
                        >
                          Add to Cart
                        </button>
                      ) : (
                        <div className="flex justify-between items-center mt-3 bg-emerald-100 border border-emerald-400 rounded-lg p-2">
                          <button
                            onClick={() => decreaseQty(product.id)}
                            className="px-3 py-1 bg-emerald-700 text-white rounded-md"
                          >
                            -
                          </button>

                          <span className="font-bold text-lg text-emerald-900">
                            {quantity}
                          </span>

                          <button
                            onClick={() => addToCart(product.id)}
                            className="px-3 py-1 bg-emerald-700 text-white rounded-md"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>

                    {/* INLINE HEALTH RECOMMENDATION */}
                    {quantity > 0 && healthierProduct && (
                      <div className="mt-3 bg-emerald-50 border border-emerald-400 rounded-lg p-4">
                        <p className="text-sm font-semibold text-emerald-800 mb-2">
                          You might prefer a healthier alternative:
                        </p>

                        <h3 className="font-medium text-gray-900">
                          {healthierProduct.name}
                        </h3>

                        <button
                          onClick={() => addToCart(healthierProduct.id)}
                          className="w-full bg-emerald-600 text-white py-2 rounded-lg mt-2"
                        >
                          Add Instead
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* CART VIEW */}
{showCart && (
  <div className="bg-white shadow-xl rounded-xl p-6 border border-emerald-300">

    <h2 className="text-2xl font-bold text-emerald-800 mb-4">
      Cart Summary
    </h2>

    {/* Product List */}
    {cartItems.map(([id, quantity]) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return null;

      return (
        <div
          key={id}
          className="flex justify-between border-b border-gray-300 py-3"
        >
          <div>
            <p className="font-semibold text-gray-900">
              {product.name}
            </p>
            <p className="text-sm text-gray-700">
              Quantity: {quantity}
            </p>
          </div>

          <div className="font-bold text-emerald-800 text-lg">
            ₹{product.prices.zepto * quantity}
          </div>
        </div>
      );
    })}

    {/* Platform Totals */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-lg mt-6">

      {/* Zepto */}
      <div className="bg-purple-100 p-4 rounded-lg text-center border border-purple-400">
        {isProcessing && cheapestPlatform === "Zepto" && (
          <div className="mb-2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block animate-fade-in">
            BEST VALUE
          </div>
        )}
        <img src="/zepto.png" className="h-10 mx-auto mb-2" />
        <p className="font-semibold text-purple-800">Zepto Total</p>
        <p className="font-extrabold text-purple-900 text-2xl">
          ₹{totals.zepto}
        </p>
        <p className="text-sm text-purple-700">Delivery in 10 mins</p>
      </div>

      {/* Blinkit */}
      <div className="bg-yellow-100 p-4 rounded-lg text-center border border-yellow-400">
        {isProcessing && cheapestPlatform === "Blinkit" && (
          <div className="mb-2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block animate-fade-in">
            BEST VALUE
          </div>
        )}
        <img src="/blinkit.png" className="h-10 mx-auto mb-2" />
        <p className="font-semibold text-yellow-800">Blinkit Total</p>
        <p className="font-extrabold text-yellow-900 text-2xl">
          ₹{totals.blinkit}
        </p>
        <p className="text-sm text-yellow-700">Delivery in 12 mins</p>
      </div>

      {/* Instamart */}
      <div className="bg-orange-100 p-4 rounded-lg text-center border border-orange-400">
        {isProcessing && cheapestPlatform === "Instamart" && (
          <div className="mb-2 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full inline-block animate-fade-in">
            BEST VALUE
          </div>
        )}
        <img src="/instamart.png" className="h-10 mx-auto mb-2" />
        <p className="font-semibold text-orange-800">Instamart Total</p>
        <p className="font-extrabold text-orange-900 text-2xl">
          ₹{totals.instamart}
        </p>
        <p className="text-sm text-orange-700">Delivery in 15 mins</p>
      </div>

    </div>

    <div className="mt-6 text-emerald-900 font-semibold text-lg">
      Cheapest Platform: {cheapestPlatform}
    </div>

    <div className="text-green-700 font-bold mt-2 text-lg">
      You save ₹{savings} compared to the highest platform.
    </div>

    {/* Checkout Section */}
    <div className="mt-8 text-center">

      {!orderPlaced && (
        <button
          onClick={handleCheckout}
          className="bg-emerald-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-emerald-700 transition"
        >
          Proceed to Checkout
        </button>
      )}

      {isOrdering && (
        <div className="mt-4 text-emerald-700 font-semibold animate-pulse">
          Placing your order...
        </div>
      )}

      {orderPlaced && (
        <div className="mt-6">
          <div className="text-green-700 font-bold text-xl mb-4">
            ✅ Order Successfully Prepared!
          </div>

          <button
            onClick={redirectToPlatform}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Continue to {cheapestPlatform}
          </button>
        </div>
      )}

    </div>

  </div>
)}


      </div>
    </main>
  );
}
