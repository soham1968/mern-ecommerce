import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Navigate } from "react-router-dom";
import { FiPackage, FiUser, FiHeart, FiMapPin } from "react-icons/fi";

const mockOrders = [
  { id: "ORD-001", date: "2025-01-10", status: "Delivered", total: 159.98, items: 2 },
  { id: "ORD-002", date: "2025-01-18", status: "Shipped", total: 79.99, items: 1 },
  { id: "ORD-003", date: "2025-01-25", status: "Processing", total: 49.99, items: 1 },
];

const statusColor: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

const tabs = [
  { id: "orders", label: "My Orders", icon: FiPackage },
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "wishlist", label: "Wishlist", icon: FiHeart },
  { id: "addresses", label: "Addresses", icon: FiMapPin },
];

export default function UserDashboard() {
  const { user, isAuthenticated } = useSelector((s: RootState) => s.auth);
  const [activeTab, setActiveTab] = useState("orders");

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Account</h1>
        <p className="text-gray-500 mt-1">Welcome back, {user?.name}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl shadow p-4 h-fit">
          <div className="flex items-center gap-3 p-3 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
          </div>
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                  activeTab === tab.id ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          {activeTab === "orders" && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">My Orders</h2>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div key={order.id} className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-gray-800">{order.id}</p>
                      <p className="text-sm text-gray-400">{order.date} · {order.items} item(s)</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColor[order.status]}`}>{order.status}</span>
                      <span className="font-bold text-gray-800">${order.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1">Full Name</label>
                  <input defaultValue={user?.name} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1">Email</label>
                  <input defaultValue={user?.email} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                </div>
                <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition font-medium">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Wishlist</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {["headphones", "sneakers", "smartwatch"].map((seed) => (
                  <div key={seed} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow transition">
                    <img src={`https://picsum.photos/seed/${seed}/300/200`} alt={seed} className="w-full h-32 object-cover" />
                    <div className="p-3">
                      <p className="text-sm font-medium text-gray-700 capitalize">{seed}</p>
                      <button className="mt-2 text-xs text-indigo-600 hover:underline">Add to Cart</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Saved Addresses</h2>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center text-gray-400">
                <FiMapPin size={32} className="mx-auto mb-2" />
                <p>No addresses saved yet</p>
                <button className="mt-4 text-sm text-indigo-600 hover:underline">+ Add Address</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
