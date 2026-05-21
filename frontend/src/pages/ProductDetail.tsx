import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { FiStar, FiShoppingCart, FiArrowLeft, FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";

const allProducts = [
  { id: "1", name: "Wireless Headphones", price: 79.99, rating: 4.5, image: "https://picsum.photos/seed/headphones/600/600", category: "Electronics", description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound. Perfect for music lovers and remote workers alike.", seller: "TechStore Pro" },
  { id: "2", name: "Running Sneakers", price: 59.99, rating: 4.2, image: "https://picsum.photos/seed/sneakers/600/600", category: "Fashion", description: "Lightweight and breathable running sneakers with cushioned soles for maximum comfort during long runs or daily wear.", seller: "SportsFit" },
  { id: "3", name: "Smart Watch", price: 129.99, rating: 4.8, image: "https://picsum.photos/seed/smartwatch/600/600", category: "Electronics", description: "Feature-packed smartwatch with health monitoring, GPS, notifications, and a stunning AMOLED display. Water resistant up to 50m.", seller: "TechStore Pro" },
  { id: "4", name: "Desk Lamp", price: 34.99, rating: 4.0, image: "https://picsum.photos/seed/desklamp/600/600", category: "Home", description: "Adjustable LED desk lamp with 5 brightness levels, USB charging port, and eye-care technology. Perfect for your workspace.", seller: "HomeDecor Hub" },
  { id: "5", name: "Backpack", price: 49.99, rating: 4.6, image: "https://picsum.photos/seed/backpack/600/600", category: "Fashion", description: "Durable 30L backpack with laptop compartment, multiple pockets, and ergonomic shoulder straps. Great for travel or daily commute.", seller: "TravelGear" },
  { id: "6", name: "Coffee Maker", price: 89.99, rating: 4.3, image: "https://picsum.photos/seed/coffeemaker/600/600", category: "Home", description: "12-cup programmable coffee maker with built-in grinder, thermal carafe, and auto-clean function.", seller: "HomeDecor Hub" },
  { id: "7", name: "Yoga Mat", price: 24.99, rating: 4.7, image: "https://picsum.photos/seed/yogamat/600/600", category: "Sports", description: "Non-slip eco-friendly yoga mat with alignment lines, 6mm thickness for joint support, and carrying strap included.", seller: "SportsFit" },
  { id: "8", name: "Sunglasses", price: 39.99, rating: 4.1, image: "https://picsum.photos/seed/sunglasses/600/600", category: "Fashion", description: "UV400 polarized sunglasses with lightweight frame. Stylish design suitable for driving, beach, and outdoor activities.", seller: "StyleHub" },
];

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = allProducts.find((p) => p.id === id);

  if (!product) return (
    <div className="text-center py-32 text-gray-400">
      <p className="text-xl mb-4">Product not found</p>
      <Link to="/products" className="text-indigo-600 hover:underline">Back to products</Link>
    </div>
  );

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      dispatch(addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }));
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link to="/products" className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-8 transition">
        <FiArrowLeft /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <img src={product.image} alt={product.name} className="w-full rounded-2xl shadow-lg object-cover" />

        <div>
          <span className="text-sm text-indigo-500 font-medium">{product.category}</span>
          <h1 className="text-3xl font-bold text-gray-800 mt-2 mb-2">{product.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
            ))}
            <span className="text-gray-500 text-sm">({product.rating})</span>
          </div>
          <p className="text-3xl font-bold text-indigo-600 mb-4">${product.price}</p>
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          <p className="text-sm text-gray-500 mb-6">Sold by: <span className="font-medium text-gray-700">{product.seller}</span></p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 font-medium">Quantity:</span>
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 hover:bg-gray-100 transition text-lg">−</button>
              <span className="px-4 py-2 font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 py-2 hover:bg-gray-100 transition text-lg">+</button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition ${
              added ? "bg-green-500 text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
          >
            <FiShoppingCart />
            {added ? "Added to Cart!" : "Add to Cart"}
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 mt-8 text-center text-sm text-gray-500">
            <div className="flex flex-col items-center gap-1">
              <FiTruck className="text-indigo-500" size={20} />
              Free Shipping
            </div>
            <div className="flex flex-col items-center gap-1">
              <FiRefreshCw className="text-indigo-500" size={20} />
              30-Day Returns
            </div>
            <div className="flex flex-col items-center gap-1">
              <FiShield className="text-indigo-500" size={20} />
              Secure Payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
