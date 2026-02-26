"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "@/lib/role-context";
import Header from "@/components/Header";
import Link from "next/link";
import { QrCode, Package, TrendingUp } from "lucide-react";

const mockInventory = [
    { id: "TN-DEMO001", crop: "Tomato 🍅", qty: "200 kg", origin: "Dindigul", grade: "A+", organic: true, price: "₹85/kg", status: "In Stock" },
    { id: "TN-DEMO002", crop: "Banana 🍌", qty: "800 kg", origin: "Theni", grade: "A", organic: false, price: "₹45/kg", status: "In Transit" },
];

export default function RetailerDashboard() {
    const { user, isAuthenticated } = useRole();
    const [scanInput, setScanInput] = useState("");

    if (!isAuthenticated || user?.role !== "retailer") {
        return (
            <div className="min-h-screen circuit-bg flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="glass-card p-8 text-center">
                        <h2 className="text-xl font-bold text-white mb-2">Retailer Access Required</h2>
                        <Link href="/login?role=retailer"><button className="btn-glow text-white mt-4 px-6 py-2 rounded-xl">Login as Retailer</button></Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen circuit-bg">
            <Header />
            <div className="max-w-5xl mx-auto px-4 py-8">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>🏪 Retailer Dashboard</h1>
                    <p className="text-gray-400">Welcome, <span className="text-purple-400">{user?.name}</span></p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                        { label: "Batches", value: "12", icon: <Package className="w-5 h-5 text-purple-400" /> },
                        { label: "In Stock", value: "8", icon: <TrendingUp className="w-5 h-5 text-green-400" /> },
                        { label: "Avg Grade", value: "A+", icon: "⭐" },
                    ].map((s, i) => (
                        <div key={i} className="glass-card p-4 text-center">
                            <div className="flex justify-center mb-1">{typeof s.icon === "string" ? <span className="text-xl">{s.icon}</span> : s.icon}</div>
                            <div className="text-2xl font-bold text-white">{s.value}</div>
                            <div className="text-xs text-gray-500">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* QR Scan */}
                <div className="glass-card p-5 mb-6">
                    <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
                        <QrCode className="w-5 h-5 text-purple-400" /> Quick QR Lookup / Camera Scan
                    </h2>
                    <div className="flex gap-2 mb-3">
                        <input
                            value={scanInput}
                            onChange={e => setScanInput(e.target.value)}
                            placeholder="Enter batch ID (e.g. TN-DEMO001) or scan QR..."
                            className="agri-input"
                        />
                        <Link href={`/trace/${scanInput || "TN-DEMO001"}`}>
                            <button className="px-4 py-2.5 btn-glow text-white rounded-xl text-sm whitespace-nowrap">Search →</button>
                        </Link>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/scan" className="flex-1">
                            <button className="w-full py-3 rounded-xl border border-purple-500/30 text-purple-400 hover:bg-purple-900/20 transition-colors text-sm flex items-center justify-center gap-2">
                                📷 Open Camera Scanner
                            </button>
                        </Link>
                        <Link href="/trace/TN-DEMO001" className="flex-1">
                            <button className="w-full py-3 rounded-xl border border-green-500/30 text-green-400 hover:bg-green-900/20 transition-colors text-sm flex items-center justify-center gap-2">
                                🔍 Demo Trace
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Inventory */}
                <div className="glass-card p-5">
                    <h2 className="font-semibold text-white mb-4">📦 Current Inventory</h2>
                    <div className="space-y-3">
                        {mockInventory.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-wrap md:flex-nowrap items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all gap-3"
                            >
                                <div>
                                    <div className="font-semibold text-white">{item.crop}</div>
                                    <div className="text-xs text-gray-400">{item.id} · {item.origin} · {item.qty}</div>
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${item.organic ? "badge-organic" : "border border-white/10 text-gray-500"}`}>
                                        {item.organic ? "🌿 Organic" : "Standard"}
                                    </span>
                                    <span className="badge-verified">Grade {item.grade}</span>
                                    <span className="text-green-400 font-semibold text-sm">{item.price}</span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${item.status === "In Stock" ? "bg-green-900/30 text-green-400" : "bg-amber-900/30 text-amber-400"}`}>
                                        {item.status}
                                    </span>
                                    <Link href={`/trace/${item.id}`}>
                                        <button className="text-xs text-blue-400 hover:underline">Trace →</button>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
