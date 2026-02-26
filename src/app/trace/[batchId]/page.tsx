"use client";
import { motion } from "framer-motion";
import { MOCK_BATCHES, BatchEvent } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import Header from "@/components/Header";
import Link from "next/link";
import {
    ShieldCheck, Award, Thermometer, MapPin, Clock,
    ExternalLink, Hash, ChevronDown, ChevronUp
} from "lucide-react";
import { useState } from "react";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { QRCodeSVG as QRCode } from "qrcode.react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

function EventCard({ event, index }: { event: BatchEvent; index: number }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.12 }}
            className="relative flex gap-4"
        >
            {/* Timeline line */}
            <div className="flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.12 + 0.1, type: "spring" }}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-700 flex items-center justify-center text-lg shadow-lg shadow-green-900/40 z-10 pulse-green"
                >
                    {event.icon}
                </motion.div>
                {/* Line to next */}
                <div className="w-0.5 flex-1 bg-gradient-to-b from-green-500 to-blue-500 opacity-30 min-h-[40px]" />
            </div>

            {/* Card */}
            <div className="flex-1 glass-card p-4 mb-4 border border-green-500/10 hover:border-green-500/30 transition-all">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3 className="font-bold text-white text-base">{event.stage}</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {formatDate(event.timestamp)}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {event.verified && (
                            <span className="badge-verified flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3" /> On-Chain
                            </span>
                        )}
                        <button onClick={() => setExpanded(!expanded)} className="p-1 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-400">
                            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><span>👤</span> {event.actor}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                </div>

                {expanded && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-3 pt-3 border-t border-white/10"
                    >
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            {Object.entries(event.details).map(([k, v]) => (
                                <div key={k} className="bg-white/5 rounded-lg p-2">
                                    <div className="text-xs text-gray-500">{k}</div>
                                    <div className="text-sm text-white font-medium">{v}</div>
                                </div>
                            ))}
                        </div>
                        {event.txHash && (
                            <div className="flex items-center gap-2 text-xs text-blue-400 bg-blue-900/10 rounded-lg p-2">
                                <Hash className="w-3 h-3" />
                                <span className="truncate">{event.txHash}</span>
                                <a href={`https://mumbai.polygonscan.com/tx/${event.txHash}`} target="_blank" rel="noreferrer" className="ml-auto">
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        )}
                        {event.gps && (
                            <a
                                href={`https://maps.google.com?q=${event.gps}`}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 text-xs text-green-400 bg-green-900/10 rounded-lg p-2 mt-1 hover:bg-green-900/20 transition-colors"
                            >
                                <MapPin className="w-3 h-3" />
                                GPS: {event.gps} — View on Maps
                                <ExternalLink className="w-3 h-3 ml-auto" />
                            </a>
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

export default function TracePage({ params }: { params: { batchId: string } }) {
    const batchId = params.batchId;
    const batch = MOCK_BATCHES[batchId] || {
        id: batchId,
        crop: "Unknown Product",
        cropTamil: "தெரியாத பொருள்",
        farmer: "Demo Farmer",
        village: "Demo Village",
        district: "Chennai",
        organic: false,
        fairTrade: false,
        weight: "N/A",
        currentStage: "Harvest",
        events: [
            {
                stage: "Harvest", icon: "🌾", timestamp: new Date().toISOString(),
                actor: "Demo Farmer", location: "Chennai, TN", gps: "13.0827,80.2707",
                details: { "Note": "This batch was created from QR scan demo" }, verified: false
            }
        ],
        tempData: [{ time: "08:00", temp: 28 }, { time: "12:00", temp: 30 }, { time: "18:00", temp: 8 }],
    };

    const chartData = {
        labels: batch.tempData.map(d => d.time),
        datasets: [
            {
                label: "Temperature (°C)",
                data: batch.tempData.map(d => d.temp),
                borderColor: "#22c55e",
                backgroundColor: "rgba(34,197,94,0.08)",
                tension: 0.4,
                fill: true,
                pointBackgroundColor: "#22c55e",
                pointRadius: 4,
                pointHoverRadius: 6,
            },
            {
                label: "Max Safe (°C)",
                data: batch.tempData.map(() => 10),
                borderColor: "rgba(239,68,68,0.4)",
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { labels: { color: "#9ca3af", font: { size: 11 } } },
            tooltip: {
                backgroundColor: "#111916",
                borderColor: "rgba(34,197,94,0.3)",
                borderWidth: 1,
                titleColor: "#f0fdf4",
                bodyColor: "#9ca3af",
            },
        },
        scales: {
            x: { ticks: { color: "#6b7280" }, grid: { color: "rgba(255,255,255,0.04)" } },
            y: { ticks: { color: "#6b7280" }, grid: { color: "rgba(255,255,255,0.04)" } },
        },
    };

    const traceUrl = typeof window !== "undefined" ? `${window.location.origin}/trace/${batchId}` : `/trace/${batchId}`;

    return (
        <div className="min-h-screen circuit-bg">
            <Header />

            {/* Hero */}
            <div className="relative overflow-hidden bg-gradient-to-b from-green-950/50 to-transparent py-12 px-4">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.08),transparent)]" />
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-6xl mb-4">
                        {batch.events[0]?.icon || "📦"}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-black text-white mb-2"
                        style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                        <span className="gradient-text">{batch.crop}</span>
                        <span className="text-gray-400 text-2xl ml-3 tamil-text">({batch.cropTamil})</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 text-lg mb-2">
                        Batch <span className="text-green-400 font-mono font-bold">{batch.id}</span> · Farm to Fork Journey
                    </motion.p>
                    <div className="flex flex-wrap justify-center gap-3 mt-4">
                        <span className="badge-verified flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> Blockchain Verified
                        </span>
                        {batch.organic && <span className="badge-organic flex items-center gap-1"><span>🌿</span> Organic Certified</span>}
                        {batch.fairTrade && <span className="badge-organic">⭐ Fair Trade</span>}
                        <span className="px-3 py-0.5 rounded-full text-xs border border-white/10 text-gray-400">{batch.weight}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 pb-12">
                <div className="grid lg:grid-cols-3 gap-6">

                    {/* Timeline - Left */}
                    <div className="lg:col-span-2">
                        <div className="glass-card p-6 mb-6">
                            <h2 className="font-bold text-white text-xl mb-6 flex items-center gap-2">
                                🗺️ Supply Chain Journey
                            </h2>
                            <div>
                                {batch.events.map((event, i) => (
                                    <EventCard key={i} event={event} index={i} />
                                ))}
                            </div>
                        </div>

                        {/* Temperature Chart */}
                        <div className="glass-card p-6">
                            <h2 className="font-bold text-white text-lg mb-4 flex items-center gap-2">
                                <Thermometer className="w-5 h-5 text-blue-400" /> Temperature Monitoring
                            </h2>
                            <Line data={chartData} options={chartOptions as any} />
                            <p className="text-xs text-gray-500 mt-2">
                                Cold chain maintained at 6-8°C during transport. Red dashed line = max safe temp for cold chain.
                            </p>
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="space-y-4">
                        {/* Batch Info */}
                        <div className="glass-card p-5">
                            <h3 className="font-semibold text-white mb-3">📋 Batch Details</h3>
                            <div className="space-y-2">
                                {[
                                    ["Farmer", batch.farmer],
                                    ["Village", batch.village],
                                    ["District", batch.district],
                                    ["Weight", batch.weight],
                                    ["Stage", batch.currentStage],
                                ].map(([k, v]) => (
                                    <div key={k} className="flex justify-between text-sm border-b border-white/5 pb-1.5">
                                        <span className="text-gray-500">{k}</span>
                                        <span className="text-white font-medium">{v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Certifications */}
                        <div className="glass-card p-5">
                            <h3 className="font-semibold text-white mb-3">🏆 Certifications</h3>
                            <div className="space-y-2">
                                {batch.organic && (
                                    <div className="flex items-center gap-2 p-2 rounded-lg bg-green-900/20 border border-green-500/20">
                                        <span className="text-xl">🌿</span>
                                        <div>
                                            <div className="text-sm font-medium text-green-400">APEDA Organic</div>
                                            <div className="text-xs text-gray-500">Certificate #TN2026-4521</div>
                                        </div>
                                        <ShieldCheck className="w-4 h-4 text-green-400 ml-auto" />
                                    </div>
                                )}
                                {batch.fairTrade && (
                                    <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-900/20 border border-amber-500/20">
                                        <Award className="w-5 h-5 text-amber-400" />
                                        <div>
                                            <div className="text-sm font-medium text-amber-400">Fair Trade Certified</div>
                                            <div className="text-xs text-gray-500">Fair Wage Guarantee</div>
                                        </div>
                                    </div>
                                )}
                                {!batch.organic && !batch.fairTrade && (
                                    <div className="text-sm text-gray-500">No special certifications for this batch</div>
                                )}
                            </div>
                        </div>

                        {/* QR Code */}
                        <div className="glass-card p-5 text-center">
                            <h3 className="font-semibold text-white mb-3">📱 Share This Journey</h3>
                            <div className="flex justify-center mb-3">
                                <div className="bg-white p-3 rounded-xl">
                                    <QRCode value={traceUrl} size={140} level="H" />
                                </div>
                            </div>
                            <p className="text-xs text-gray-500">Scan to view the complete farm-to-fork journey</p>
                        </div>

                        {/* AI Fraud Detection */}
                        <div className="glass-card p-5 border border-blue-500/20">
                            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                                🤖 AI Integrity Score
                            </h3>
                            <div className="text-center mb-3">
                                <div className="text-5xl font-black gradient-text">98%</div>
                                <div className="text-xs text-gray-400 mt-1">No anomalies detected</div>
                            </div>
                            <div className="space-y-2">
                                {[
                                    { label: "GPS consistency", score: "✅ Valid" },
                                    { label: "Temp chain", score: "✅ Maintained" },
                                    { label: "Time gaps", score: "✅ Normal" },
                                    { label: "Actor roles", score: "✅ Verified" },
                                ].map((check, i) => (
                                    <div key={i} className="flex justify-between text-xs text-gray-400">
                                        <span>{check.label}</span>
                                        <span className="text-green-400">{check.score}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <Link href="/scan">
                            <button className="w-full btn-glow text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                                📷 Scan Another Product
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
