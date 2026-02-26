"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRole } from "@/lib/role-context";
import Header from "@/components/Header";
import toast from "react-hot-toast";
import { Loader2, FlaskConical, CheckCircle } from "lucide-react";
import Link from "next/link";

const mockBatches = [
    { id: "TN-DEMO001", crop: "Tomato", from: "Murugesan Pillai, Dindigul", status: "Awaiting Processing", weight: "500 kg" },
    { id: "TN-DEMO002", crop: "Banana", from: "Lakshmi Devi, Theni", status: "Processing", weight: "800 kg" },
];

export default function ProcessorDashboard() {
    const { user, isAuthenticated } = useRole();
    const [selectedBatch, setSelectedBatch] = useState<string>("TN-DEMO001");
    const [tests, setTests] = useState({ ph: "", pesticide: "", brix: "", grade: "A", certify: false });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!isAuthenticated || user?.role !== "processor") {
        return (
            <div className="min-h-screen circuit-bg flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <div className="glass-card p-8 text-center">
                        <div className="text-4xl mb-4">🔒</div>
                        <h2 className="text-xl font-bold text-white mb-2">Processor Access Required</h2>
                        <Link href="/login?role=processor"><button className="btn-glow text-white mt-4 px-6 py-2 rounded-xl">Login as Processor</button></Link>
                    </div>
                </div>
            </div>
        );
    }

    const handleSubmit = async () => {
        if (!tests.ph || !tests.pesticide) { toast.error("Fill pH and pesticide results"); return; }
        setLoading(true);
        await new Promise(r => setTimeout(r, 1500));
        toast.success("🧪 Quality test results recorded on blockchain!");
        setSubmitted(true);
        setLoading(false);
    };

    return (
        <div className="min-h-screen circuit-bg">
            <Header />
            <div className="max-w-4xl mx-auto px-4 py-8">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>🏭 Processing Dashboard</h1>
                    <p className="text-gray-400">Welcome, <span className="text-blue-400">{user?.name}</span></p>
                </motion.div>

                {/* Incoming Batches */}
                <div className="glass-card p-5 mb-6">
                    <h2 className="font-semibold text-white mb-3">📦 Incoming Batches</h2>
                    <div className="space-y-2">
                        {mockBatches.map(b => (
                            <button
                                key={b.id}
                                onClick={() => setSelectedBatch(b.id)}
                                className={`w-full flex items-center justify-between p-3 rounded-xl border text-sm transition-all ${selectedBatch === b.id ? "border-blue-500/60 bg-blue-900/10" : "border-white/10 bg-white/5 hover:border-white/20"}`}
                            >
                                <div className="text-left">
                                    <div className="font-medium text-white">{b.id} · {b.crop}</div>
                                    <div className="text-gray-500 text-xs">{b.from} · {b.weight}</div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full ${b.status === "Processing" ? "badge-organic" : "border border-white/10 text-gray-400"}`}>
                                    {b.status}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quality Test Form */}
                {!submitted ? (
                    <div className="glass-card p-6">
                        <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <FlaskConical className="w-5 h-5 text-blue-400" />
                            Quality Test Entry — {selectedBatch}
                        </h2>
                        <div className="grid md:grid-cols-2 gap-4 mb-6">
                            {[
                                { label: "pH Level", key: "ph", placeholder: "e.g. 6.5", type: "number" },
                                { label: "Pesticide Result", key: "pesticide", placeholder: "e.g. NIL / 0.02 ppm", type: "text" },
                                { label: "Brix (Sugar %)", key: "brix", placeholder: "e.g. 4.8", type: "number" },
                            ].map(f => (
                                <div key={f.key}>
                                    <label className="block text-sm text-gray-400 mb-1.5">{f.label}</label>
                                    <input value={(tests as any)[f.key]} onChange={e => setTests(t => ({ ...t, [f.key]: e.target.value }))} placeholder={f.placeholder} type={f.type} className="agri-input" />
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm text-gray-400 mb-1.5">Visual Grade</label>
                                <select value={tests.grade} onChange={e => setTests(t => ({ ...t, grade: e.target.value }))} className="agri-select">
                                    {["A+", "A", "B+", "B", "C"].map(g => <option key={g}>{g}</option>)}
                                </select>
                            </div>
                        </div>
                        <label className="flex items-center gap-3 mb-6 cursor-pointer">
                            <input type="checkbox" checked={tests.certify} onChange={e => setTests(t => ({ ...t, certify: e.target.checked }))} className="w-4 h-4 accent-blue-500" />
                            <span className="text-sm text-white">✅ Certify this batch as quality-passed</span>
                        </label>
                        <button onClick={handleSubmit} disabled={loading} className="w-full btn-blue-glow text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2">
                            {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Recording...</> : "🔬 Submit Quality Test Results"}
                        </button>
                    </div>
                ) : (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-8 text-center">
                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-white mb-2">Quality Test Recorded!</h2>
                        <p className="text-gray-400 mb-6">pH: {tests.ph} · Pesticide: {tests.pesticide} · Grade: {tests.grade}</p>
                        <div className="flex gap-3 justify-center">
                            <Link href={`/trace/${selectedBatch}`}>
                                <button className="btn-glow text-white px-6 py-3 rounded-xl">View Full Journey →</button>
                            </Link>
                            <button onClick={() => setSubmitted(false)} className="border border-white/10 text-gray-400 px-6 py-3 rounded-xl hover:bg-white/5 transition-colors">
                                Next Batch
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
