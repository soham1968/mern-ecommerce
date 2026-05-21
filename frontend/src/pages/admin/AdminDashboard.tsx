import { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Navigate } from "react-router-dom";
import { FiUsers, FiDollarSign, FiPackage, FiShoppingBag, FiTrendingUp, FiTrash2, FiEdit2 } from "react-icons/fi";

const stats = [
  { label: "Total Revenue", value: "$48,290", icon: FiDollarSign, color: "bg-green-100 text-green-600", change: "+12%" },
  { label: "Total Users", value: "1,284", icon: FiUsers, color: "bg-blue-100 text-blue-600", change: "+8%" },
  { label: "Total Orders", value: "3,920", icon: FiPackage, color: "bg-purple-100 text-purple-600", change: "+5%" },
  { label: "Active Sellers", value: "142", icon: FiShoppingBag, color: "bg-orange-100 text-orange-600", change: "+3%" },
];

const users = [
  { id: "1", name: "Alice Martin", email: "alice@example.com", role: "customer", joined: "2025-01-05", orders: 4 },
  { id: "2", name: "Bob Kumar", email: "bob@example.com", role: "seller", joined: "2025-01-08", orders: 0 },
  { id: "3", name: "Carol Tang", email: "carol@example.com", role: "customer", joined: "2025-01-12", orders: 7 },
  { id: "4", name: "David Lee", email: "david@example.com", role: "seller", joined: "2025-01-15", orders: 0 },
  { id: "5", name: "Eva Rossi", email: "eva@example.com", role: "customer", joined: "2025-01-20", orders: 2 },
];

const orders = [
  { id: "ORD-201", user: "Alice Martin", product: "Smart Watch", date: "2025-01-28", status: "Delivered", total: 129.99 },
  { id: "ORD-202", user: "Carol Tang", product: "Backpack", date: "2025-01-27", status: "Shipped", total: 49.99 },
  { id: "ORD-203", user: "Eva Rossi", product: "Yoga Mat", date: "2025-01-26", status: "Processing", total: 24.99 },
  { id: "ORD-204", user: "Alice Martin", product: "Headphones", date: "2025-01-25", status: "Delivered", total: 79.99 },
];

const statusColor: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Shipped: "bg-blue-100 text-blue-700",
  Processing: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

const roleColor: Record<string, string> = {
  customer: "bg-gray-100 text-gray-600",
  seller: "bg-indigo-100 text-indigo-600",
  admin: "bg-red-100 text-red-600",
};

const tabs = ["Overview", "Users", "Orders", "Sellers"];

export default function AdminDashboard() {
  const { user, isAuthenticated } = useSelector((s: RootState) => s.auth);
  const [activeTab, setActiveTab] = useState("Overview");

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user?.role !== "admin") return <Navigate to="/account" />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-500 mt-1">Platform overview & management</p>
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
              <div key={s.label} className="bg-white rounded-2xl shadow p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-xl ${s.color}`}><s.icon size={18} /></div>
                  <span className="text-xs text-green-500 font-medium flex items-center gap-1"><FiTrendingUp size={12} />{s.change}</span>
                </div>
                <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-bold text-gray-800 mb-4">Recent Users</h3>
              <div className="space-y-3">
                {users.slice(0, 4).map((u) => (
                  <div key={u.id} className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-sm">
                      {u.name[0]}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-800">{u.name}</p>
                      <p className="text-xs text-gray-400">{u.email}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleColor[u.role]}`}>{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow p-6">
              <h3 className="font-bold text-gray-800 mb-4">Recent Orders</h3>
              <div className="space-y-3">
                {orders.slice(0, 4).map((o) => (
                  <div key={o.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{o.id}</p>
                      <p className="text-xs text-gray-400">{o.user}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[o.status]}`}>{o.status}</span>
                      <p className="text-sm font-bold text-gray-800 mt-1">${o.total}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Users" && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">All Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-400 border-b">
                <th className="pb-3">User</th><th className="pb-3">Role</th><th className="pb-3">Joined</th><th className="pb-3">Orders</th><th className="pb-3">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs">{u.name[0]}</div>
                        <div>
                          <p className="font-medium text-gray-800">{u.name}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${roleColor[u.role]}`}>{u.role}</span></td>
                    <td className="py-3 text-gray-500">{u.joined}</td>
                    <td className="py-3 text-gray-700">{u.orders}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="p-1.5 text-gray-400 hover:text-indigo-600 transition"><FiEdit2 size={14} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-red-500 transition"><FiTrash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "Orders" && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">All Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-gray-400 border-b">
                <th className="pb-3">Order ID</th><th className="pb-3">Customer</th><th className="pb-3">Product</th><th className="pb-3">Date</th><th className="pb-3">Status</th><th className="pb-3 text-right">Total</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 font-medium text-gray-700">{o.id}</td>
                    <td className="py-3 text-gray-600">{o.user}</td>
                    <td className="py-3 text-gray-600">{o.product}</td>
                    <td className="py-3 text-gray-400">{o.date}</td>
                    <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[o.status]}`}>{o.status}</span></td>
                    <td className="py-3 text-right font-bold text-gray-800">${o.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "Sellers" && (
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-6">Active Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.filter((u) => u.role === "seller").map((s) => (
              <div key={s.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">{s.name[0]}</div>
                  <div>
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-xs text-gray-400">{s.email}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400">Joined: {s.joined}</p>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 text-xs border border-indigo-200 text-indigo-600 py-1.5 rounded-lg hover:bg-indigo-50 transition">View Store</button>
                  <button className="flex-1 text-xs border border-red-200 text-red-500 py-1.5 rounded-lg hover:bg-red-50 transition">Suspend</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
