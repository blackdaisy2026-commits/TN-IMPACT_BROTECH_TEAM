"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "@/lib/role-context";
import Header from "@/components/Header";
import Link from "next/link";
import { QrCode, ShieldCheck, Leaf } from "lucide-react";

export default function ConsumerDashboard() {
    const { user, isAuthenticated } = useRole();
    const [scanInput, setScanInput] = useState("");
    const recentScans = [
        { id: "TN-DEMO001", crop: "Tomato 🍅", from: "Oddanchatram", organic: true, date: "Today" },
    ];

    if (!isAuthenticated || user?.role !== "consumer") {
        return (
            <div className="min-h-screen circuit-bg flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="glass-card p-8 text-center">
                        <h2 className="text-xl font-bold text-white mb-2">Consumer Access Required</h2>
                        <Link href="/login?role=consumer"><button className="btn-glow text-white mt-4 px-6 py-2 rounded-xl">Login as Consumer</button></Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen circuit-bg">
            <Header />
            <div className="max-w-xl mx-auto px-4 py-8">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 text-center">
                    <div className="text-6xl mb-4">👤</div>
                    <h1 className="text-3xl font-bold text-white mb-1">Know Your Food</h1>
                    <p className="text-gray-400">Scan QR code on your product to trace its journey</p>
                </motion.div>

                {/* Scan Box */}
                <div className="glass-card p-6 mb-6">
                    <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                        <QrCode className="w-5 h-5 text-amber-400" /> Scan Product QR Code
                    </h2>
                    <Link href="/scan">
                        <motion.button whileTap={{ scale: 0.97 }} className="w-full py-6 rounded-2xl border-2 border-dashed border-amber-500/40 text-center hover:border-amber-500/80 transition-all mb-4 group">
                            <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">📷</div>
                            <div className="text-white font-medium">Open Camera Scanner</div>
                            <div className="text-xs text-gray-500 mt-1">Point at product QR code</div>
                        </motion.button>
                    </Link>
                    <div className="flex gap-2">
                        <input value={scanInput} onChange={e => setScanInput(e.target.value)} placeholder="Or type batch ID..." className="agri-input" />
                        <Link href={`/trace/${scanInput || "TN-DEMO001"}`}>
                            <button className="px-4 py-2.5 btn-glow text-white rounded-xl text-sm">Go →</button>
                        </Link>
                    </div>
                </div>

                {/* What to look for */}
                <div className="glass-card p-5 mb-6">
                    <h2 className="font-semibold text-white mb-3">What You Can Verify</h2>
                    <div className="space-y-2">
                        {[
                            { icon: <ShieldCheck className="w-4 h-4 text-green-400" />, text: "Organic certification & fair trade" },
                            { icon: <Leaf className="w-4 h-4 text-emerald-400" />, text: "Farm origin, farmer name, GPS" },
                            { icon: "🌡️", text: "Cold chain temperature history" },
                            { icon: "🔬", text: "Pesticide & quality test results" },
                            { icon: "🔗", text: "Blockchain verified, tamper-proof" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                {typeof item.icon === "string" ? <span>{item.icon}</span> : item.icon}
                                <span>{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Scans */}
                {recentScans.length > 0 && (
                    <div className="glass-card p-5">
                        <h2 className="font-semibold text-white mb-3">🕒 Recent Scans</h2>
                        {recentScans.map(s => (
                            <Link key={s.id} href={`/trace/${s.id}`}>
                                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                                    <div>
                                        <div className="font-medium text-white text-sm">{s.crop}</div>
                                        <div className="text-xs text-gray-400">{s.from} · {s.date}</div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {s.organic && <span className="badge-organic">🌿 Organic</span>}
                                        <span className="text-blue-400 text-xs">View →</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
