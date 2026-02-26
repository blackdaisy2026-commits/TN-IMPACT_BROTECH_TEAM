"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/Header";
import { useRole } from "@/lib/role-context";
import { useRouter } from "next/navigation";
import { Shield, Mic, QrCode, Wifi, Users, Brain, Leaf } from "lucide-react";

const features = [
  {
    icon: <Mic className="w-7 h-7" />,
    title: "Tamil Voice Input",
    tamil: "குரல் உள்ளீடு",
    desc: "Speak in Tamil to record your harvest details hands-free",
    color: "from-green-500 to-emerald-400",
    glow: "rgba(34,197,94,0.3)",
    bg: "rgba(34,197,94,0.08)",
    border: "rgba(34,197,94,0.25)",
  },
  {
    icon: <QrCode className="w-7 h-7" />,
    title: "QR Scan & Trace",
    tamil: "QR ஸ்கேன்",
    desc: "Scan any product QR to see the complete supply chain journey",
    color: "from-blue-500 to-cyan-400",
    glow: "rgba(59,130,246,0.3)",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Blockchain Verified",
    tamil: "பிளாக்செயின்",
    desc: "Every event is recorded immutably on Polygon Mumbai blockchain",
    color: "from-purple-500 to-violet-400",
    glow: "rgba(168,85,247,0.3)",
    bg: "rgba(168,85,247,0.08)",
    border: "rgba(168,85,247,0.25)",
  },
  {
    icon: <Wifi className="w-7 h-7" />,
    title: "Offline PWA",
    tamil: "ஆஃப்லைன்",
    desc: "Works without internet — events sync automatically when connected",
    color: "from-amber-500 to-orange-400",
    glow: "rgba(245,158,11,0.3)",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.25)",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "5-Role Dashboards",
    tamil: "5 பாத்திரங்கள்",
    desc: "Farmer, Processor, Retailer, Consumer & Regulator panels",
    color: "from-pink-500 to-rose-400",
    glow: "rgba(236,72,153,0.3)",
    bg: "rgba(236,72,153,0.08)",
    border: "rgba(236,72,153,0.25)",
  },
  {
    icon: <Brain className="w-7 h-7" />,
    title: "AI Fraud Detection",
    tamil: "AI முறைகேடு",
    desc: "Real-time integrity scoring detects anomalies across the chain",
    color: "from-teal-500 to-cyan-400",
    glow: "rgba(20,184,166,0.3)",
    bg: "rgba(20,184,166,0.08)",
    border: "rgba(20,184,166,0.25)",
  },
];

const chain = [
  { icon: "🌾", label: "Farm", sub: "Harvest & GPS", color: "#22c55e" },
  { icon: "🔬", label: "Quality", sub: "Lab Tests", color: "#3b82f6" },
  { icon: "🏭", label: "Process", sub: "Cold Chain", color: "#a855f7" },
  { icon: "🚛", label: "Transport", sub: "Real-time Track", color: "#f59e0b" },
  { icon: "🏪", label: "Retail", sub: "QR Display", color: "#ec4899" },
  { icon: "🍽️", label: "Consumer", sub: "Scan & Trust", color: "#06b6d4" },
];

const stats = [
  { value: "1,247+", label: "Farmers Onboarded", color: "#22c55e", icon: "👨‍🌾" },
  { value: "< 2s", label: "Trace Time", color: "#3b82f6", icon: "⚡" },
  { value: "100%", label: "Tamper Proof", color: "#a855f7", icon: "🔒" },
  { value: "38", label: "TN Districts", color: "#f59e0b", icon: "🗺️" },
];

const roles = [
  { role: "farmer", label: "Farmer", tamil: "விவசாயி", icon: "🌾", color: "#22c55e", glow: "rgba(34,197,94,0.35)" },
  { role: "processor", label: "Processor", tamil: "பதப்படுத்துபவர்", icon: "🏭", color: "#3b82f6", glow: "rgba(59,130,246,0.35)" },
  { role: "retailer", label: "Retailer", tamil: "சில்லறை வணிகர்", icon: "🏪", color: "#a855f7", glow: "rgba(168,85,247,0.35)" },
  { role: "consumer", label: "Consumer", tamil: "நுகர்வோர்", icon: "👤", color: "#f59e0b", glow: "rgba(245,158,11,0.35)" },
  { role: "regulator", label: "Regulator", tamil: "ஒழுங்குமுறையாளர்", icon: "🏛️", color: "#ec4899", glow: "rgba(236,72,153,0.35)" },
];

export default function LandingPage() {
  const { isAuthenticated, user } = useRole();
  const router = useRouter();

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Header />

      {/* ─── HERO ─── */}
      <section className="relative pt-24 pb-20 px-4 text-center overflow-hidden">
        {/* Colorful radial backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, #22c55e, transparent)" }} />
          <div className="absolute top-40 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
            style={{ background: "radial-gradient(circle, #f59e0b, transparent)" }} />
          <div className="absolute bottom-0 left-1/2 w-96 h-64 rounded-full blur-3xl opacity-10"
            style={{ background: "radial-gradient(circle, #a855f7, transparent)" }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
            style={{
              background: "rgba(34,197,94,0.12)",
              border: "1px solid rgba(34,197,94,0.4)",
              color: "#4ade80",
            }}
          >
            <Leaf className="w-4 h-4" />
            TNI26040 · TN-Hackathon 2026 · Blockchain Track
          </motion.div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6" style={{ fontFamily: "Outfit, sans-serif" }}>
            <span className="gradient-text-vibrant">Agri</span>
            <span className="text-white">Trace</span>
            <span className="gradient-text-gold">TN</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
            Blockchain-powered <span className="text-green-400 font-semibold">Farm-to-Fork</span> supply chain traceability <br className="hidden md:block" />
            for Tamil Nadu agriculture
          </p>
          <p className="text-base text-gray-500 mb-10 tamil-text">
            உணவு பாதுகாப்பு · விவசாய வெளிப்படைத்தன்மை · பிளாக்செயின் நம்பகத்தன்மை
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link href="/trace/TN-DEMO001">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-glow text-white font-bold px-8 py-4 rounded-2xl text-lg flex items-center gap-2"
              >
                🔍 Live Demo Trace
              </motion.button>
            </Link>
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-blue-glow text-white font-bold px-8 py-4 rounded-2xl text-lg flex items-center gap-2"
              >
                🚀 Try Dashboard
              </motion.button>
            </Link>
            <Link href="/scan">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="border border-amber-500/40 text-amber-400 font-bold px-8 py-4 rounded-2xl text-lg flex items-center gap-2 hover:bg-amber-900/20 transition-all"
              >
                📷 Scan QR
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ─── SUPPLY CHAIN FLOW ─── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-white mb-12"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            🌾 <span className="gradient-text">Farm to Fork</span> Journey
          </motion.h2>

          <div className="flex flex-wrap justify-center items-center gap-2 md:gap-0">
            {chain.map((step, i) => (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="flex items-center"
              >
                <div
                  className="text-center p-5 rounded-2xl transition-all hover:scale-105 cursor-default"
                  style={{
                    background: `rgba(${step.color === "#22c55e" ? "34,197,94" : step.color === "#3b82f6" ? "59,130,246" : step.color === "#a855f7" ? "168,85,247" : step.color === "#f59e0b" ? "245,158,11" : step.color === "#ec4899" ? "236,72,153" : "6,182,212"},0.10)`,
                    border: `1px solid ${step.color}40`,
                    boxShadow: `0 0 20px ${step.color}20`,
                    minWidth: "90px",
                  }}
                >
                  <div className="text-4xl mb-2">{step.icon}</div>
                  <div className="font-bold text-sm text-white">{step.label}</div>
                  <div className="text-xs mt-0.5" style={{ color: step.color }}>{step.sub}</div>
                </div>
                {i < chain.length - 1 && (
                  <div className="hidden md:flex items-center mx-1">
                    <div className="w-6 h-0.5 bg-gradient-to-r from-gray-600 to-gray-500 relative">
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gray-400" />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES GRID ─── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-white mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            ✨ Platform <span className="gradient-text">Features</span>
          </motion.h2>
          <p className="text-center text-gray-500 mb-12">Cutting-edge innovations for Tamil Nadu agriculture</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="p-6 rounded-2xl transition-all cursor-default"
                style={{
                  background: f.bg,
                  border: `1px solid ${f.border}`,
                  boxShadow: `0 0 30px ${f.glow}20`,
                }}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br ${f.color} text-white shadow-lg`}
                  style={{ boxShadow: `0 0 20px ${f.glow}` }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-1">{f.title}</h3>
                <p className="text-xs tamil-text mb-2" style={{ color: f.glow.replace("0.3", "0.9").replace("rgba(", "rgb(").split(",").slice(0, 3).join(",") + ")" }}>
                  {f.tamil}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                className="glass-card p-6 text-center"
                style={{ borderColor: `${s.color}30` }}
              >
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-3xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs text-gray-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ROLE CARDS ─── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center text-white mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            🎭 Try <span className="gradient-text">Your Role</span>
          </motion.h2>
          <p className="text-center text-gray-500 mb-10">Jump into any stakeholder dashboard instantly</p>

          <div className="flex flex-wrap justify-center gap-4">
            {roles.map((r, i) => (
              <motion.button
                key={r.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push(`/login?role=${r.role}`)}
                className="flex flex-col items-center p-5 rounded-2xl w-36 transition-all"
                style={{
                  background: `${r.color}12`,
                  border: `1px solid ${r.color}35`,
                  boxShadow: `0 0 20px ${r.glow}`,
                }}
              >
                <div
                  className="text-4xl mb-3 w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: `${r.color}20`, boxShadow: `0 0 15px ${r.glow}` }}
                >
                  {r.icon}
                </div>
                <div className="font-bold text-white text-sm">{r.label}</div>
                <div className="text-xs mt-0.5 tamil-text" style={{ color: r.color }}>{r.tamil}</div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TECH STACK ─── */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-600 text-sm mb-4">Powered by</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Next.js 14", color: "#fff" },
              { label: "Polygon Blockchain", color: "#8247e5" },
              { label: "Tamil Voice API", color: "#22c55e" },
              { label: "Three.js", color: "#f59e0b" },
              { label: "IndexedDB Offline", color: "#3b82f6" },
              { label: "wagmi + viem", color: "#a855f7" },
              { label: "TailwindCSS", color: "#06b6d4" },
            ].map((t) => (
              <span
                key={t.label}
                className="text-xs px-3 py-1.5 rounded-full border"
                style={{ borderColor: `${t.color}30`, color: t.color, background: `${t.color}10` }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="py-10 border-t border-green-900/20 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Leaf className="w-5 h-5 text-green-400" />
          <span className="font-bold text-white">AgriTraceTN</span>
        </div>
        <p className="text-gray-600 text-sm">TNI26040 · TN-Hackathon 2026 · Built with ❤️ for Tamil Nadu farmers</p>
        <p className="text-gray-700 text-xs mt-2 tamil-text">தமிழ்நாடு விவசாயிகளுக்காக</p>
      </footer>
    </div>
  );
}
