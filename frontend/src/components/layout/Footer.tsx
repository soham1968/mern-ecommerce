import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-xl font-bold mb-3">ShopZone</h3>
          <p className="text-sm">Your one-stop shop for everything you need, delivered fast.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products" className="hover:text-white transition">All Products</Link></li>
            <li><Link to="/products?category=electronics" className="hover:text-white transition">Electronics</Link></li>
            <li><Link to="/products?category=fashion" className="hover:text-white transition">Fashion</Link></li>
            <li><Link to="/products?category=home" className="hover:text-white transition">Home & Living</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/account" className="hover:text-white transition">My Orders</Link></li>
            <li><Link to="/account" className="hover:text-white transition">Profile</Link></li>
            <li><Link to="/seller" className="hover:text-white transition">Sell on ShopZone</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><span className="hover:text-white transition cursor-pointer">Help Center</span></li>
            <li><span className="hover:text-white transition cursor-pointer">Contact Us</span></li>
            <li><span className="hover:text-white transition cursor-pointer">Returns</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} ShopZone. All rights reserved.
      </div>
    </footer>
  );
}
