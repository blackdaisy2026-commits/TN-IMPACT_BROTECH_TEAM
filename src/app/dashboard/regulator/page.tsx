"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "@/lib/role-context";
import Header from "@/components/Header";
import { MOCK_BATCHES } from "@/lib/mock-data";
import Link from "next/link";
import { Search, AlertTriangle, TrendingUp, Package } from "lucide-react";

const allBatches = Object.values(MOCK_BATCHES);

const alerts = [
    { type: "warning", msg: "Batch TN-DEMO002: Temperature exceeded 15°C during transport", time: "2h ago" },
    { type: "info", msg: "New organic certification submitted for Dindigul region", time: "5h ago" },
    { type: "success", msg: "25 batches successfully traced this week in Chennai market", time: "1d ago" },
];

export default function RegulatorDashboard() {
    const { user, isAuthenticated } = useRole();
    const [search, setSearch] = useState("");

    const filtered = allBatches.filter(b =>
        b.id.toLowerCase().includes(search.toLowerCase()) ||
        b.crop.toLowerCase().includes(search.toLowerCase()) ||
        b.district.toLowerCase().includes(search.toLowerCase())
    );

    if (!isAuthenticated || user?.role !== "regulator") {
        return (
            <div className="min-h-screen circuit-bg flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="glass-card p-8 text-center">
                        <h2 className="text-xl font-bold text-white mb-2">Regulator Access Required</h2>
                        <Link href="/login?role=regulator"><button className="btn-glow text-white mt-4 px-6 py-2 rounded-xl">Login as Regulator</button></Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen circuit-bg">
            <Header />
            <div className="max-w-6xl mx-auto px-4 py-8">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>🏛️ Regulator Admin Panel</h1>
                    <p className="text-gray-400">Welcome, <span className="text-red-400">{user?.name}</span> · Tamil Nadu Food Safety Overview</p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: "Total Batches", value: "1,247", icon: <Package />, col: "text-blue-400" },
                        { label: "Organic Certified", value: "324", icon: "🌿", col: "text-green-400" },
                        { label: "Active Alerts", value: "3", icon: <AlertTriangle />, col: "text-amber-400" },
                        { label: "Districts Active", value: "18", icon: "🗺️", col: "text-purple-400" },
                    ].map((s, i) => (
                        <div key={i} className="glass-card p-4 text-center">
                            <div className={`flex justify-center mb-1 ${s.col}`}>
                                {typeof s.icon === "string" ? <span className="text-xl">{s.icon}</span> : <span className="w-5 h-5">{s.icon}</span>}
                            </div>
                            <div className={`text-2xl font-bold ${s.col}`}>{s.value}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Alerts */}
                <div className="glass-card p-5 mb-6">
                    <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400" /> Compliance Alerts
                    </h2>
                    <div className="space-y-2">
                        {alerts.map((a, i) => (
                            <div key={i} className={`flex items-start gap-3 p-3 rounded-lg border text-sm ${a.type === "warning" ? "border-amber-500/20 bg-amber-900/10 text-amber-300" :
                                    a.type === "success" ? "border-green-500/20 bg-green-900/10 text-green-300" :
                                        "border-blue-500/20 bg-blue-900/10 text-blue-300"
                                }`}>
                                <span>{a.type === "warning" ? "⚠️" : a.type === "success" ? "✅" : "ℹ️"}</span>
                                <div className="flex-1">{a.msg}</div>
                                <span className="text-xs opacity-60 whitespace-nowrap">{a.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Batch Search */}
                <div className="glass-card p-5">
                    <div className="flex items-center gap-3 mb-4">
                        <h2 className="font-semibold text-white flex-1">📦 All Batches Registry</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search batch, crop, district..." className="agri-input pl-9 w-64" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        {filtered.map((b, i) => (
                            <motion.div
                                key={b.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex flex-wrap md:flex-nowrap items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 gap-2"
                            >
                                <div>
                                    <div className="font-medium text-white text-sm">{b.id}</div>
                                    <div className="text-xs text-gray-400">{b.crop} ({b.cropTamil}) · {b.farmer} · {b.district}</div>
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    {b.organic && <span className="badge-organic">🌿 Organic</span>}
                                    {b.fairTrade && <span className="badge-verified">⭐ FairTrade</span>}
                                    <span className={`text-xs px-2 py-1 rounded-full ${b.currentStage === "Sold" ? "bg-green-900/30 text-green-400" : "bg-amber-900/30 text-amber-400"}`}>
                                        {b.currentStage}
                                    </span>
                                    <Link href={`/trace/${b.id}`}>
                                        <button className="text-xs text-blue-400 hover:underline">Full Trace →</button>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                        {filtered.length === 0 && <div className="text-center text-gray-500 py-8">No batches found</div>}
                    </div>
                </div>
            </div>
        </div>
    );
}
