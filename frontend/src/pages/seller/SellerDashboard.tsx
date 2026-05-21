import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Navigate } from "react-router-dom";
import { FiPackage, FiDollarSign, FiShoppingBag, FiPlus, FiEdit2, FiTrash2, FiTrendingUp } from "react-icons/fi";

const stats = [
  { label: "Total Revenue", value: "$4,280", icon: FiDollarSign, color: "bg-green-100 text-green-600" },
  { label: "Products Listed", value: "12", icon: FiShoppingBag, color: "bg-blue-100 text-blue-600" },
  { label: "Orders Received", value: "38", icon: FiPackage, color: "bg-purple-100 text-purple-600" },
  { label: "This Month", value: "+$820", icon: FiTrendingUp, color: "bg-orange-100 text-orange-600" },
];

const myProducts = [
  { id: "1", name: "Wireless Headphones", price: 79.99, stock: 24, sales: 18, image: "https://picsum.photos/seed/headphones/80/80" },
  { id: "2", name: "Smart Watch", price: 129.99, stock: 10, sales: 9, image: "https://picsum.photos/seed/smartwatch/80/80" },
  { id: "3", name: "Bluetooth Speaker", price: 54.99, stock: 35, sales: 22, image: "https://picsum.photos/seed/speaker/80/80" },
];

const recentOrders = [
  { id: "ORD-101", product: "Wireless Headphones", buyer: "Alice M.", date: "2025-01-28", status: "Shipped", amount: 79.99 },
  { id: "ORD-102", product: "Smart Watch", buyer: "Bob K.", date: "2025-01-27", status: "Processing", amount: 129.99 },
  { id: "ORD-103", product: "Bluetooth Speaker", buyer: "Carol T.", date: "2025-01-26", status: "Delivered", amount: 54.99 },
];

const statusColor: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
};

const tabs = ["Overview", "Products", "Orders"];

export default function SellerDashboard() {
  const { user, isAuthenticated } = useSelector((s: RootState) => s.auth);
  const [activeTab, setActiveTab] = useState("Overview");

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user?.role !== "seller" && user?.role !== "admin") return <Navigate to="/account" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Seller Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage your store, {user?.name}</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl hover:bg-indigo-700 transition font-medium">
          <FiPlus size={16} /> Add Product
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition -mb-px ${
              activeTab === tab ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Overview" && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${s.color}`}><s.icon size={20} /></div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="text-left text-gray-400 border-b">
                  <th className="pb-3">Order</th><th className="pb-3">Product</th><th className="pb-3">Buyer</th><th className="pb-3">Status</th><th className="pb-3 text-right">Amount</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td className="py-3 font-medium text-gray-700">{o.id}</td>
                      <td className="py-3 text-gray-600">{o.product}</td>
                      <td className="py-3 text-gray-600">{o.buyer}</td>
                      <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[o.status]}`}>{o.status}</span></td>
                      <td className="py-3 text-right font-bold text-gray-800">${o.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Products" && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">My Products</h2>
          <div className="space-y-4">
            {myProducts.map((p) => (
              <div key={p.id} className="flex items-center gap-4 border border-gray-100 rounded-xl p-4">
                <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{p.name}</p>
                  <p className="text-sm text-gray-400">Stock: {p.stock} · Sales: {p.sales}</p>
                </div>
                <p className="font-bold text-indigo-600">${p.price}</p>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-indigo-600 transition"><FiEdit2 size={16} /></button>
                  <button className="p-2 text-gray-400 hover:text-red-500 transition"><FiTrash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Orders" && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">All Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-400 border-b">
                <th className="pb-3">Order ID</th><th className="pb-3">Product</th><th className="pb-3">Buyer</th><th className="pb-3">Date</th><th className="pb-3">Status</th><th className="pb-3 text-right">Amount</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 font-medium">{o.id}</td>
                    <td className="py-3 text-gray-600">{o.product}</td>
                    <td className="py-3 text-gray-600">{o.buyer}</td>
                    <td className="py-3 text-gray-400">{o.date}</td>
                    <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[o.status]}`}>{o.status}</span></td>
                    <td className="py-3 text-right font-bold">${o.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
