"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRole } from "@/lib/role-context";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, WifiOff, Menu, X, Leaf, LogOut, User } from "lucide-react";
import toast from "react-hot-toast";
import { getPendingEvents } from "@/lib/offline-queue";

export default function Header() {
    const { user, logout, isAuthenticated } = useRole();
    const [isOnline, setIsOnline] = useState(true);
    const [pendingCount, setPendingCount] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            toast.success("🌐 Back online! Syncing events...");
        };
        const handleOffline = () => {
            setIsOnline(false);
            toast("📵 Offline mode - events will be queued", { icon: "⚠️" });
        };
        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);
        setIsOnline(navigator.onLine);

        const checkQueue = async () => {
            const events = await getPendingEvents();
            setPendingCount(events.length);
        };
        checkQueue();
        const interval = setInterval(checkQueue, 5000);
        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
            clearInterval(interval);
        };
    }, []);

    const roleColors: Record<string, string> = {
        farmer: "text-green-400",
        processor: "text-blue-400",
        retailer: "text-purple-400",
        consumer: "text-amber-400",
        regulator: "text-red-400",
    };

    const roleIcons: Record<string, string> = {
        farmer: "🌾",
        processor: "🏭",
        retailer: "🏪",
        consumer: "👤",
        regulator: "🏛️",
    };

    return (
        <header className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 glass-card border-b border-green-900/30 rounded-none">
            <Link href="/" className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-green-900/50">
                    <Leaf className="w-5 h-5 text-white" />
                </div>
                <div>
                    <span className="font-bold text-lg text-white font-outfit">AgriTrace</span>
                    <span className="gradient-text font-bold text-lg font-outfit">TN</span>
                    <div className="text-xs text-green-400/60 leading-none -mt-0.5">TNI26040 · Blockchain</div>
                </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
                <Link href="/trace/TN-DEMO001" className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                    🔍 Demo Trace
                </Link>
                {isAuthenticated && (
                    <Link href={`/dashboard/${user?.role}`} className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                        📊 Dashboard
                    </Link>
                )}
                <Link href="/scan" className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                    📷 Scan QR
                </Link>
            </nav>

            <div className="flex items-center gap-3">
                {/* Online status */}
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/30 border border-white/5">
                    {isOnline ? (
                        <><div className="status-online" /><span className="text-xs text-green-400 hidden sm:inline">Online</span></>
                    ) : (
                        <><div className="status-offline" /><span className="text-xs text-red-400 hidden sm:inline">Offline</span></>
                    )}
                    {!isOnline && <WifiOff className="w-3 h-3 text-red-400" />}
                    {isOnline && <Wifi className="w-3 h-3 text-green-400" />}
                </div>

                {/* Pending badge */}
                {pendingCount > 0 && (
                    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-900/30 border border-amber-500/30">
                        <span className="text-xs text-amber-400">{pendingCount} queued</span>
                    </div>
                )}

                {/* User info or login */}
                {isAuthenticated ? (
                    <div className="flex items-center gap-2">
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-900/20 border border-green-500/20">
                            <span className="text-sm">{roleIcons[user?.role || ""]}</span>
                            <span className={`text-sm font-medium capitalize ${roleColors[user?.role || ""]}`}>
                                {user?.role}
                            </span>
                        </div>
                        <button
                            onClick={() => { logout(); toast("Logged out"); }}
                            className="p-2 rounded-lg bg-red-900/20 border border-red-500/20 text-red-400 hover:bg-red-900/40 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <Link href="/login">
                        <button className="btn-glow text-white text-sm font-medium px-4 py-2 rounded-xl flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            <span className="hidden sm:inline">Login</span>
                        </button>
                    </Link>
                )}

                {/* Mobile menu */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 rounded-lg bg-white/5"
                >
                    {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 glass-card border-t border-green-900/20 p-4 flex flex-col gap-3"
                    >
                        <Link href="/trace/TN-DEMO001" className="text-sm text-gray-300 hover:text-green-400 py-2 border-b border-white/5">
                            🔍 Demo Trace
                        </Link>
                        {isAuthenticated && (
                            <Link href={`/dashboard/${user?.role}`} className="text-sm text-gray-300 hover:text-green-400 py-2 border-b border-white/5">
                                📊 My Dashboard
                            </Link>
                        )}
                        <Link href="/scan" className="text-sm text-gray-300 hover:text-green-400 py-2">
                            📷 Scan QR Code
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
