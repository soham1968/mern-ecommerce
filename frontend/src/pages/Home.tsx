import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { FiShoppingCart, FiStar, FiArrowRight, FiTruck, FiRefreshCw, FiShield, FiHeadphones } from "react-icons/fi";

const categories = [
  { name: "Electronics", emoji: "💻", image: "https://picsum.photos/seed/electronics/600/400", slug: "electronics", count: "240+ items" },
  { name: "Fashion", emoji: "👗", image: "https://picsum.photos/seed/fashion2/600/400", slug: "fashion", count: "580+ items" },
  { name: "Home & Living", emoji: "🏠", image: "https://picsum.photos/seed/homeliving2/600/400", slug: "home", count: "320+ items" },
  { name: "Sports", emoji: "⚽", image: "https://picsum.photos/seed/sports2/600/400", slug: "sports", count: "190+ items" },
];

const featured = [
  { id: "1", name: "Wireless Headphones", price: 79.99, oldPrice: 99.99, rating: 4.5, reviews: 128, image: "https://picsum.photos/seed/headphones/400/400", category: "Electronics", badge: "Best Seller" },
  { id: "2", name: "Running Sneakers", price: 59.99, oldPrice: 79.99, rating: 4.2, reviews: 94, image: "https://picsum.photos/seed/sneakers/400/400", category: "Fashion", badge: "Sale" },
  { id: "3", name: "Smart Watch", price: 129.99, oldPrice: null, rating: 4.8, reviews: 213, image: "https://picsum.photos/seed/smartwatch/400/400", category: "Electronics", badge: "New" },
  { id: "4", name: "Desk Lamp", price: 34.99, oldPrice: null, rating: 4.0, reviews: 67, image: "https://picsum.photos/seed/desklamp/400/400", category: "Home", badge: null },
  { id: "5", name: "Backpack", price: 49.99, oldPrice: 65.00, rating: 4.6, reviews: 156, image: "https://picsum.photos/seed/backpack/400/400", category: "Fashion", badge: "Sale" },
  { id: "6", name: "Coffee Maker", price: 89.99, oldPrice: null, rating: 4.3, reviews: 88, image: "https://picsum.photos/seed/coffeemaker/400/400", category: "Home", badge: null },
  { id: "7", name: "Yoga Mat", price: 24.99, oldPrice: null, rating: 4.7, reviews: 201, image: "https://picsum.photos/seed/yogamat/400/400", category: "Sports", badge: "Best Seller" },
  { id: "8", name: "Sunglasses", price: 39.99, oldPrice: 55.00, rating: 4.1, reviews: 73, image: "https://picsum.photos/seed/sunglasses/400/400", category: "Fashion", badge: "Sale" },
];

const badgeColor: Record<string, string> = {
  "Best Seller": "bg-amber-100 text-amber-700",
  "Sale": "bg-red-100 text-red-600",
  "New": "bg-green-100 text-green-700",
};

const trustFeatures = [
  { icon: FiTruck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: FiRefreshCw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: FiShield, title: "Secure Payment", desc: "100% protected" },
  { icon: FiHeadphones, title: "24/7 Support", desc: "Always here to help" },
];

export default function Home() {
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-sm px-4 py-1.5 rounded-full mb-6 border border-white/20">
              🔥 New Arrivals Every Week
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
              Shop Smarter,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">Live Better</span>
            </h1>
            <p className="text-indigo-100 text-lg mb-8 max-w-lg leading-relaxed">
              Discover thousands of products from verified sellers. Fast delivery, hassle-free returns, and unbeatable prices.
            </p>
            <div className="flex gap-4 justify-center md:justify-start flex-wrap">
              <Link to="/products" className="bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-2xl hover:bg-indigo-50 transition shadow-lg flex items-center gap-2">
                Shop Now <FiArrowRight />
              </Link>
              <Link to="/register" className="border-2 border-white/50 text-white font-semibold px-7 py-3.5 rounded-2xl hover:bg-white/10 transition backdrop-blur-sm">
                Become a Seller
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10 justify-center md:justify-start">
              <div className="text-center">
                <p className="text-2xl font-bold">50K+</p>
                <p className="text-indigo-200 text-xs">Happy Customers</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-bold">10K+</p>
                <p className="text-indigo-200 text-xs">Products</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-bold">500+</p>
                <p className="text-indigo-200 text-xs">Sellers</p>
              </div>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-3 max-w-xs md:max-w-sm">
            {featured.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-2xl overflow-hidden shadow-xl border border-white/10">
                <img src={p.image} alt={p.name} className="w-full h-32 md:h-40 object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {trustFeatures.map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
                <f.icon size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{f.title}</p>
                <p className="text-xs text-gray-400">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-indigo-600 text-sm font-semibold mb-1">Browse by</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Shop Categories</h2>
          </div>
          <Link to="/products" className="text-indigo-600 hover:underline text-sm font-medium flex items-center gap-1">
            All categories <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link key={cat.slug} to={`/products?category=${cat.slug}`} className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
              <img src={cat.image} alt={cat.name} className="w-full h-44 object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-lg leading-tight">{cat.name}</p>
                <p className="text-white/70 text-xs mt-0.5">{cat.count}</p>
              </div>
              <div className="absolute top-3 right-3 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-lg">
                {cat.emoji}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-indigo-600 text-sm font-semibold mb-1">Hand-picked for you</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Featured Products</h2>
          </div>
          <Link to="/products" className="text-indigo-600 hover:underline text-sm font-medium flex items-center gap-1">
            View all <FiArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {featured.map((product) => (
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
                <p className="text-xs text-indigo-500 font-medium mb-1">{product.category}</p>
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-semibold text-gray-800 hover:text-indigo-600 transition line-clamp-1 text-sm">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-1 mt-1.5">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={11} className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
                  ))}
                  <span className="text-gray-400 text-xs ml-1">({product.reviews})</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-indigo-600 font-bold text-base">${product.price}</span>
                  {product.oldPrice && <span className="text-gray-400 text-xs line-through">${product.oldPrice}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-6 mb-16 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-700 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-8 py-16 text-center">
          <span className="bg-white/20 text-white text-sm px-4 py-1.5 rounded-full mb-4 inline-block">🏪 For Sellers</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Start Selling on ShopZone Today</h2>
          <p className="text-indigo-100 mb-8 max-w-xl mx-auto text-lg">
            Join 500+ sellers already growing their business. Zero listing fees for the first 3 months.
          </p>
          <Link to="/register" className="bg-white text-indigo-700 font-bold px-8 py-3.5 rounded-2xl hover:bg-indigo-50 transition shadow-lg inline-flex items-center gap-2">
            Open Your Store <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
