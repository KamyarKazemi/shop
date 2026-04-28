import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../contexts/cartContext";
import { FaStar, FaArrowLeft, FaShoppingCart, FaCheck } from "react-icons/fa";
import { useAnimationOptimization } from "../hooks/useAnimationOptimization";

import img1 from "../assets/gb3.jpg";
import img2 from "../assets/gw6.jpg";
import img3 from "../assets/ip17.webp";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleCart, cartItems } = useContext(CartContext);
  const { reduceAnimations, isMobile } = useAnimationOptimization();

  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  // const [selectedComment, setSelectedComment] = useState(null);

  // STATIC PRODUCT LIST — SAME AS ProductCard
  const products = [
    {
      id: 1,
      title: "Static Product One",
      price: 19.99,
      image: img1,
      caption: "A nice static product",
      details: "This is a fixed product with no dynamic data.",
      stock: 10,
      comments: [
        { user: "Alice", rating: 5, text: "Amazing quality!" },
        { user: "Bob", rating: 4, text: "Pretty good overall." },
      ],
    },
    {
      id: 2,
      title: "Static Product Two",
      price: 29.99,
      image: img2,
      caption: "Simple, clean and static.",
      details: "Useful example product with static attributes.",
      stock: 4,
      comments: [{ user: "Sarah", rating: 5, text: "Perfect for my needs!" }],
    },
    {
      id: 3,
      title: "Static Product Three",
      price: 9.99,
      image: img3,
      caption: "Affordable and static.",
      details: "Completely hardcoded product card data.",
      stock: 0,
      comments: [],
    },
  ];

  // FIND CURRENT PRODUCT
  const product = products.find((p) => p.id === Number(id));

  // Load cart quantity
  useEffect(() => {
    if (id && cartItems[Number(id)]) {
      setQuantity(cartItems[Number(id)]);
    }
  }, [id, cartItems]);

  // If invalid ID
  if (!product) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center min-h-screen"
      >
        <p className="text-xl text-gray-600">Product not found</p>
      </motion.div>
    );
  }

  // Add multiple items to cart
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      handleCart(product.id);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  // const ratingAvg =
  //   product.comments.length > 0
  //     ? (
  //         product.comments.reduce((sum, c) => sum + c.rating, 0) /
  //         product.comments.length
  //       ).toFixed(1)
  //     : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      {/* Background animation */}
      {!reduceAnimations && (
        <>
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 left-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl -z-10"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl -z-10"
          />
        </>
      )}

      {/* BACK BUTTON */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 py-4 px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 font-semibold"
        >
          <FaArrowLeft size={20} />
          Back
        </button>
      </div>

      {/* MAIN CONTENT */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto px-4 py-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT – IMAGE */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square bg-gray-200">
              <motion.img
                key={activeImageIndex}
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* RIGHT – INFO */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">
              {product.caption}
            </p>

            {/* PRICE */}
            <div className="mb-6">
              <span className="text-5xl font-bold text-blue-600">
                ${product.price}
              </span>
              <span className="ml-3 text-xl line-through text-gray-400">
                ${(product.price * 1.2).toFixed(2)}
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-700 dark:text-gray-300 mb-10 text-lg">
              {product.details}
            </p>

            {/* QUANTITY */}
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border mb-6">
              <label className="block mb-3 font-semibold">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-slate-700 font-bold"
                >
                  −
                </button>

                <input
                  type="number"
                  min={1}
                  max={product.stock}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.min(
                        Math.max(1, Number(e.target.value)),
                        product.stock,
                      ),
                    )
                  }
                  className="w-20 text-center text-2xl bg-transparent font-bold"
                />

                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-slate-700 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* ADD TO CART */}
            <AnimatePresence mode="wait">
              {!isAdded ? (
                <motion.button
                  key="add"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`w-full py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 ${
                    product.stock > 0
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-500"
                  }`}
                >
                  <FaShoppingCart />
                  Add to Cart
                </motion.button>
              ) : (
                <motion.button
                  key="added"
                  disabled
                  className="w-full py-5 rounded-2xl text-xl font-bold bg-green-500 text-white flex items-center justify-center gap-3"
                >
                  <FaCheck />
                  Added to Cart!
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* REVIEWS */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>

          {product.comments.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {product.comments.map((comment, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <FaStar
                        key={j}
                        className={
                          j < comment.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>

                  <p className="font-semibold">{comment.user}</p>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    {comment.text}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet.</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default ProductPage;
