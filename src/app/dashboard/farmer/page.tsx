"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRole } from "@/lib/role-context";
import { generateBatchId } from "@/lib/utils";
import { CROPS, TN_DISTRICTS } from "@/lib/mock-data";
import { queueEvent } from "@/lib/offline-queue";
import VoiceInput from "@/components/VoiceInput";
import Header from "@/components/Header";
import toast from "react-hot-toast";
import { QRCodeSVG as QRCode } from "qrcode.react";
import { MapPin, Upload, CheckCircle, Loader2, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface FormData {
    batchId: string;
    crop: string;
    district: string;
    village: string;
    weight: string;
    organic: boolean;
    fairTrade: boolean;
    notes: string;
    gps: string;
    photoPreview?: string;
}

export default function FarmerDashboard() {
    const { user, isAuthenticated } = useRole();
    const router = useRouter();
    const [form, setForm] = useState<FormData>({
        batchId: generateBatchId(),
        crop: "",
        district: "",
        village: "",
        weight: "",
        organic: false,
        fairTrade: false,
        notes: "",
        gps: "",
    });
    const [qrUrl, setQrUrl] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [pendingBatches] = useState([
        { id: "TN-OLDBTCH1", crop: "Tomato", date: "2026-02-24", status: "Synced" },
        { id: "TN-OLDBTCH2", crop: "Onion", date: "2026-02-23", status: "Synced" },
    ]);

    if (!isAuthenticated || user?.role !== "farmer") {
        return (
            <div className="min-h-screen circuit-bg flex flex-col">
                <Header />
                <div className="flex-1 flex items-center justify-center text-center">
                    <div className="glass-card p-8">
                        <div className="text-4xl mb-4">🔒</div>
                        <h2 className="text-xl font-bold text-white mb-2">Farmer Access Required</h2>
                        <Link href="/login?role=farmer">
                            <button className="btn-glow text-white mt-4 px-6 py-2 rounded-xl">Login as Farmer</button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const getGPS = () => {
        if (!navigator.geolocation) { toast.error("GPS not available"); return; }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const gps = `${pos.coords.latitude.toFixed(4)},${pos.coords.longitude.toFixed(4)}`;
                setForm(f => ({ ...f, gps }));
                toast.success("📍 GPS captured!");
            },
            () => {
                const mockGps = "10.3592,77.7502";
                setForm(f => ({ ...f, gps: mockGps }));
                toast("Using demo GPS (Oddanchatram)", { icon: "📍" });
            }
        );
    };

    const handleVoice = (text: string) => {
        const lower = text.toLowerCase();
        // Auto-fill crop
        const cropMap: Record<string, string> = {
            "tomato": "tomato", "தக்காளி": "tomato",
            "banana": "banana", "வாழை": "banana",
            "rice": "rice", "அரிசி": "rice",
            "mango": "mango", "மாம்பழம்": "mango",
            "onion": "onion", "வெங்காயம்": "onion",
            "chilli": "chilli", "மிளகாய்": "chilli",
        };
        for (const [kw, val] of Object.entries(cropMap)) {
            if (lower.includes(kw)) {
                setForm(f => ({ ...f, crop: val }));
                toast.success(`🌾 Crop detected: ${val}`);
            }
        }
        // Auto-fill district
        const district = TN_DISTRICTS.find(d => lower.includes(d.toLowerCase()));
        if (district) {
            setForm(f => ({ ...f, district }));
            toast.success(`📍 District: ${district}`);
        }
        setForm(f => ({ ...f, notes: f.notes + " " + text }));
    };

    const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setForm(f => ({ ...f, photoPreview: ev.target?.result as string }));
            reader.readAsDataURL(file);
            toast.success("📸 Photo added!");
        }
    };

    const handleSubmit = async () => {
        if (!form.crop || !form.district || !form.weight) {
            toast.error("Please fill crop, district & weight");
            return;
        }
        setLoading(true);
        await new Promise(r => setTimeout(r, 1500));

        const batchUrl = `${window.location.origin}/trace/${form.batchId}`;
        if (!navigator.onLine) {
            await queueEvent("harvest", form as any, form.batchId);
            toast("📵 Offline: event queued, QR ready!", { icon: "⚠️" });
        } else {
            toast.success("✅ Harvest recorded on blockchain!");
        }
        setQrUrl(batchUrl);
        setSubmitted(true);
        setLoading(false);
    };

    const downloadQR = () => {
        const canvas = document.querySelector("#qr-canvas canvas") as HTMLCanvasElement;
        if (!canvas) return;
        const a = document.createElement("a");
        a.download = `${form.batchId}-qr.png`;
        a.href = canvas.toDataURL();
        a.click();
    };

    return (
        <div className="min-h-screen circuit-bg">
            <Header />
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Welcome */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "Outfit, sans-serif" }}>
                        🌾 விவசாயி பணிப்பலகை
                    </h1>
                    <p className="text-gray-400">Welcome, <span className="text-green-400">{user?.name}</span> · Record your harvest batch</p>
                </motion.div>

                {/* Previous Batches */}
                <div className="glass-card p-5 mb-6">
                    <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" /> Your Previous Batches
                    </h2>
                    <div className="space-y-2">
                        {pendingBatches.map(b => (
                            <div key={b.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 text-sm">
                                <div>
                                    <span className="text-white font-medium">{b.id}</span>
                                    <span className="text-gray-400 ml-2">{b.crop}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-gray-500 text-xs">{b.date}</span>
                                    <span className="badge-verified">{b.status}</span>
                                    <Link href={`/trace/${b.id}`} className="text-xs text-blue-400 hover:underline">Trace →</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {!submitted ? (
                        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <div className="glass-card p-6 space-y-6">
                                <h2 className="font-semibold text-white text-xl flex items-center gap-2">
                                    📦 New Harvest Batch
                                    <span className="text-xs font-normal text-gray-500 ml-2">{form.batchId}</span>
                                </h2>

                                {/* Voice Input */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">🎤 Voice Input (Tamil / English)</label>
                                    <VoiceInput onTranscript={handleVoice} />
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1.5">Crop Type / பயிர் வகை *</label>
                                        <select
                                            value={form.crop}
                                            onChange={e => setForm(f => ({ ...f, crop: e.target.value }))}
                                            className="agri-select"
                                        >
                                            <option value="">Select crop...</option>
                                            {CROPS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1.5">District / மாவட்டம் *</label>
                                        <select
                                            value={form.district}
                                            onChange={e => setForm(f => ({ ...f, district: e.target.value }))}
                                            className="agri-select"
                                        >
                                            <option value="">Select district...</option>
                                            {TN_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1.5">Village / கிராமம்</label>
                                        <input
                                            value={form.village}
                                            onChange={e => setForm(f => ({ ...f, village: e.target.value }))}
                                            placeholder="e.g. Oddanchatram"
                                            className="agri-input"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-400 mb-1.5">Weight / எடை (kg) *</label>
                                        <input
                                            value={form.weight}
                                            onChange={e => setForm(f => ({ ...f, weight: e.target.value }))}
                                            placeholder="e.g. 500"
                                            type="number"
                                            className="agri-input"
                                        />
                                    </div>
                                </div>

                                {/* GPS */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1.5">GPS Location / இடம்</label>
                                    <div className="flex gap-2">
                                        <input
                                            value={form.gps}
                                            onChange={e => setForm(f => ({ ...f, gps: e.target.value }))}
                                            placeholder="Lat,Long (auto-detected)"
                                            className="agri-input"
                                        />
                                        <button
                                            type="button"
                                            onClick={getGPS}
                                            className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white text-sm flex items-center gap-1 whitespace-nowrap"
                                        >
                                            <MapPin className="w-4 h-4" /> Get GPS
                                        </button>
                                    </div>
                                </div>

                                {/* Certifications */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Certifications / சான்றிதழ்கள்</label>
                                    <div className="flex gap-6">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={form.organic}
                                                onChange={e => setForm(f => ({ ...f, organic: e.target.checked }))}
                                                className="w-4 h-4 accent-green-500"
                                            />
                                            <span className="text-sm text-white">🌿 Organic</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={form.fairTrade}
                                                onChange={e => setForm(f => ({ ...f, fairTrade: e.target.checked }))}
                                                className="w-4 h-4 accent-amber-500"
                                            />
                                            <span className="text-sm text-white">⭐ Fair Trade</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Photo */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">📸 Harvest Photo</label>
                                    <label className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-green-500/30 cursor-pointer hover:border-green-500/60 transition-colors">
                                        <Upload className="w-5 h-5 text-green-400" />
                                        <span className="text-sm text-gray-400">Upload photo (optional)</span>
                                        <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
                                    </label>
                                    {form.photoPreview && (
                                        <img src={form.photoPreview} alt="Farm" className="mt-2 h-24 rounded-xl object-cover" />
                                    )}
                                </div>

                                {/* Notes */}
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1.5">Notes / குறிப்புகள்</label>
                                    <textarea
                                        value={form.notes}
                                        onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                                        rows={2}
                                        placeholder="Additional notes..."
                                        className="agri-input resize-none"
                                    />
                                </div>

                                <motion.button
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleSubmit}
                                    disabled={loading}
                                    className="w-full btn-glow text-white font-semibold py-4 rounded-xl text-lg flex items-center justify-center gap-2 disabled:opacity-60"
                                >
                                    {loading ? (
                                        <><Loader2 className="w-5 h-5 animate-spin" /> Recording on Blockchain...</>
                                    ) : (
                                        <>📱 Record Harvest & Generate QR</>
                                    )}
                                </motion.button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="qr"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            <div className="glass-card p-8 text-center">
                                <div className="text-5xl mb-4">✅</div>
                                <h2 className="text-2xl font-bold text-white mb-2">Harvest Recorded!</h2>
                                <p className="text-green-400 mb-1">{form.batchId}</p>
                                <p className="text-gray-400 text-sm mb-6">On-chain · Immutable · Timestamped</p>

                                <div id="qr-canvas" className="flex justify-center mb-6">
                                    <div className="bg-white p-4 rounded-2xl shadow-2xl shadow-green-900/30">
                                        <QRCode value={qrUrl} size={200} level="H" />
                                    </div>
                                </div>

                                <p className="text-xs text-gray-500 mb-6 break-all">{qrUrl}</p>

                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    <button onClick={downloadQR} className="btn-glow text-white px-6 py-3 rounded-xl flex items-center gap-2 justify-center">
                                        <Download className="w-4 h-4" /> Download QR
                                    </button>
                                    <Link href={`/trace/${form.batchId}`}>
                                        <button className="border border-green-500/30 text-green-400 px-6 py-3 rounded-xl hover:bg-green-900/20 transition-colors w-full">
                                            🔍 View Journey →
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => { setSubmitted(false); setForm({ ...form, batchId: generateBatchId(), crop: "", weight: "", notes: "", gps: "" }); }}
                                        className="border border-white/10 text-gray-400 px-6 py-3 rounded-xl hover:bg-white/5 transition-colors"
                                    >
                                        + New Batch
                                    </button>
                                </div>
                            </div>

                            {/* Batch Summary */}
                            <div className="glass-card p-5">
                                <h3 className="font-semibold text-white mb-3">📋 Batch Summary</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    {[
                                        ["Batch ID", form.batchId],
                                        ["Crop", form.crop],
                                        ["District", form.district],
                                        ["Weight", `${form.weight} kg`],
                                        ["GPS", form.gps || "N/A"],
                                        ["Organic", form.organic ? "✅ Yes" : "❌ No"],
                                        ["Fair Trade", form.fairTrade ? "✅ Yes" : "❌ No"],
                                        ["Farmer", user?.name || ""],
                                    ].map(([k, v]) => (
                                        <div key={k} className="flex justify-between p-2 rounded-lg bg-white/5">
                                            <span className="text-gray-400">{k}:</span>
                                            <span className="text-white font-medium">{v}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
