import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { FiShoppingCart, FiStar, FiSearch, FiFilter, FiArrowRight } from "react-icons/fi";

const allProducts = [
  { id: "1", name: "Wireless Headphones", price: 79.99, oldPrice: 99.99, rating: 4.5, reviews: 128, image: "https://picsum.photos/seed/headphones/400/400", category: "electronics", badge: "Best Seller" },
  { id: "2", name: "Running Sneakers", price: 59.99, oldPrice: 79.99, rating: 4.2, reviews: 94, image: "https://picsum.photos/seed/sneakers/400/400", category: "fashion", badge: "Sale" },
  { id: "3", name: "Smart Watch", price: 129.99, oldPrice: null, rating: 4.8, reviews: 213, image: "https://picsum.photos/seed/smartwatch/400/400", category: "electronics", badge: "New" },
  { id: "4", name: "Desk Lamp", price: 34.99, oldPrice: null, rating: 4.0, reviews: 67, image: "https://picsum.photos/seed/desklamp/400/400", category: "home", badge: null },
  { id: "5", name: "Backpack", price: 49.99, oldPrice: 65.00, rating: 4.6, reviews: 156, image: "https://picsum.photos/seed/backpack/400/400", category: "fashion", badge: "Sale" },
  { id: "6", name: "Coffee Maker", price: 89.99, oldPrice: null, rating: 4.3, reviews: 88, image: "https://picsum.photos/seed/coffeemaker/400/400", category: "home", badge: null },
  { id: "7", name: "Yoga Mat", price: 24.99, oldPrice: null, rating: 4.7, reviews: 201, image: "https://picsum.photos/seed/yogamat/400/400", category: "sports", badge: "Best Seller" },
  { id: "8", name: "Sunglasses", price: 39.99, oldPrice: 55.00, rating: 4.1, reviews: 73, image: "https://picsum.photos/seed/sunglasses/400/400", category: "fashion", badge: "Sale" },
  { id: "9", name: "Bluetooth Speaker", price: 54.99, oldPrice: null, rating: 4.4, reviews: 112, image: "https://picsum.photos/seed/speaker/400/400", category: "electronics", badge: null },
  { id: "10", name: "Dumbbell Set", price: 69.99, oldPrice: null, rating: 4.6, reviews: 89, image: "https://picsum.photos/seed/dumbbell/400/400", category: "sports", badge: null },
  { id: "11", name: "Throw Pillow", price: 19.99, oldPrice: null, rating: 3.9, reviews: 45, image: "https://picsum.photos/seed/pillow/400/400", category: "home", badge: null },
  { id: "12", name: "Leather Wallet", price: 29.99, oldPrice: 40.00, rating: 4.5, reviews: 134, image: "https://picsum.photos/seed/wallet/400/400", category: "fashion", badge: "Sale" },
];

const categories = ["all", "electronics", "fashion", "home", "sports"];

const badgeColor: Record<string, string> = {
  "Best Seller": "bg-amber-100 text-amber-700",
  "Sale": "bg-red-100 text-red-600",
  "New": "bg-green-100 text-green-700",
};

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const dispatch = useDispatch();

  const activeCategory = searchParams.get("category") || "all";

  let filtered = allProducts
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <p className="text-indigo-600 text-sm font-medium mb-1">Explore</p>
          <h1 className="text-3xl font-extrabold text-gray-900">All Products</h1>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <FiFilter size={16} className="text-gray-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSearchParams(cat === "all" ? {} : { category: cat })}
              className={`px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 group overflow-hidden border border-gray-100">
              <div className="relative overflow-hidden">
                <Link to={`/products/${product.id}`}>
                  <img src={product.image} alt={product.name} className="w-full h-52 object-cover group-hover:scale-105 transition duration-500" />
                </Link>
                {product.badge && (
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${badgeColor[product.badge]}`}>
                    {product.badge}
                  </span>
                )}
                <button
                  onClick={() => dispatch(addToCart({ id: product.id, name: product.name, price: product.price, image: product.image }))}
                  className="absolute bottom-3 right-3 bg-indigo-600 text-white p-2.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-700"
                >
                  <FiShoppingCart size={16} />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-indigo-500 font-medium capitalize mb-1">{product.category}</p>
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-semibold text-gray-800 hover:text-indigo-600 transition line-clamp-1 text-sm">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-1 mt-1.5">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={11} className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
                  ))}
                  <span className="text-gray-400 text-xs ml-1">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-indigo-600 font-bold">${product.price}</span>
                    {product.oldPrice && <span className="text-gray-400 text-xs line-through">${product.oldPrice}</span>}
                  </div>
                  <Link to={`/products/${product.id}`} className="text-xs text-gray-400 hover:text-indigo-600 transition flex items-center gap-0.5">
                    View <FiArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-gray-700 mb-2">No products found</p>
            <p className="text-gray-400 text-sm">Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}
