"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useRole } from "@/lib/role-context";
import toast from "react-hot-toast";
import { Leaf, Wallet, User } from "lucide-react";
import Link from "next/link";

const roles = [
    { role: "farmer" as const, label: "Farmer", tamil: "விவசாயி", icon: "🌾", desc: "Record harvests, get QR codes, voice input" },
    { role: "processor" as const, label: "Processor", tamil: "பதப்படுத்துபவர்", icon: "🏭", desc: "Add quality tests, processing events" },
    { role: "retailer" as const, label: "Retailer", tamil: "சில்லறை வணிகர்", icon: "🏪", desc: "Scan QR, view batch details, inventory" },
    { role: "consumer" as const, label: "Consumer", tamil: "நுகர்வோர்", icon: "👤", desc: "Scan product QR, view full journey" },
    { role: "regulator" as const, label: "Regulator", tamil: "ஒழுங்குமுறையாளர்", icon: "🏛️", desc: "Monitor all batches, compliance audit" },
];

const names: Record<string, string[]> = {
    farmer: ["Murugesan Pillai", "Lakshmi Devi", "Rajan Selvam", "Annamalai K."],
    processor: ["Dindigul APC Unit", "Coimbatore FPC", "Salem Processing Ltd"],
    retailer: ["Murugan Organic Stores", "GreenFresh Chennai", "Pondy Bazaar Mart"],
    consumer: ["Priya Rajan", "Arun Kumar", "Senthil Nathan"],
    regulator: ["APMC Tamil Nadu", "FSSAI TN Division", "AgriDept Inspector"],
};

export default function LoginContent() {
    const searchParams = useSearchParams();
    const defaultRole = searchParams.get("role") || "farmer";
    const [selectedRole, setSelectedRole] = useState<string>(defaultRole);
    const [mockMode, setMockMode] = useState(true);
    const { setUser } = useRole();
    const router = useRouter();

    const handleLogin = () => {
        const roleNames = names[selectedRole];
        const name = roleNames[Math.floor(Math.random() * roleNames.length)];
        setUser({ role: selectedRole as any, name, walletAddress: "0x" + Math.random().toString(16).substr(2, 40) });
        toast.success(`Welcome, ${name}! 🎉`);
        router.push(`/dashboard/${selectedRole}`);
    };

    return (
        <div className="min-h-screen circuit-bg flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-green-900/20">
                <Link href="/" className="flex items-center gap-2">
                    <Leaf className="w-6 h-6 text-green-400" />
                    <span className="font-bold text-white">AgriTraceTN</span>
                </Link>
                <Link href="/trace/TN-DEMO001" className="text-sm text-gray-500 hover:text-green-400 transition-colors">
                    🔍 Try Without Login
                </Link>
            </div>

            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-2xl">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
                        <div className="text-5xl mb-4">🔐</div>
                        <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
                            Select Your Role
                        </h1>
                        <p className="text-gray-400">நீங்கள் யார்? Choose your stakeholder type</p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
                        {roles.map((r, i) => (
                            <motion.button
                                key={r.role}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.06 }}
                                onClick={() => setSelectedRole(r.role)}
                                className={`p-4 rounded-xl border text-left transition-all ${selectedRole === r.role
                                        ? "border-green-500/60 bg-green-900/20 shadow-lg shadow-green-900/20"
                                        : "border-white/10 bg-white/5 hover:border-white/20"
                                    }`}
                            >
                                <div className="text-3xl mb-2">{r.icon}</div>
                                <div className="font-semibold text-white text-sm">{r.label}</div>
                                <div className="text-xs text-green-400/60 tamil-text mb-1">{r.tamil}</div>
                                <div className="text-xs text-gray-500 leading-snug">{r.desc}</div>
                                {selectedRole === r.role && <div className="mt-2 text-xs text-green-400 font-medium">✓ Selected</div>}
                            </motion.button>
                        ))}
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex gap-3 mb-6">
                            <button
                                onClick={() => setMockMode(true)}
                                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${mockMode ? "btn-glow text-white" : "border border-white/10 text-gray-400"
                                    }`}
                            >
                                <User className="w-4 h-4" /> Demo Mode (No Wallet)
                            </button>
                            <button
                                onClick={() => setMockMode(false)}
                                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${!mockMode ? "btn-blue-glow text-white" : "border border-white/10 text-gray-400"
                                    }`}
                            >
                                <Wallet className="w-4 h-4" /> MetaMask Wallet
                            </button>
                        </div>

                        {mockMode ? (
                            <div className="space-y-4">
                                <div className="p-3 rounded-lg bg-green-900/10 border border-green-500/20 text-xs text-green-400">
                                    ✅ Demo mode: A random {selectedRole} profile will be created. All data is pre-loaded.
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleLogin}
                                    className="w-full btn-glow text-white font-semibold py-4 rounded-xl text-lg"
                                >
                                    Enter as {roles.find(r => r.role === selectedRole)?.icon} {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
                                </motion.button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="p-3 rounded-lg bg-blue-900/10 border border-blue-500/20 text-xs text-blue-400">
                                    🦊 MetaMask integration: Connect wallet for live Polygon Mumbai transactions.
                                </div>
                                <button
                                    onClick={() => { toast("MetaMask requires deployed contract. Using demo mode.", { icon: "ℹ️" }); setMockMode(true); }}
                                    className="w-full btn-blue-glow text-white font-semibold py-4 rounded-xl text-lg"
                                >
                                    🦊 Connect MetaMask
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
