# 🌾 AgriTraceTN - Blockchain Supply Chain Traceability

**TNI26040 · TN-Hackathon 2026 · Blockchain Track**

A production-ready blockchain-based agri/food supply chain traceability platform for Tamil Nadu with Tamil voice input, offline-first PWA, QR scanning, and immersive supply chain journey visualization.

---

## 🚀 Quick Start

```bash
cd agri-trace-tn
npm install --legacy-peer-deps
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 App Router, TypeScript |
| Styling | TailwindCSS, Framer Motion |
| Blockchain | Polygon Mumbai, wagmi + viem |
| Voice | Web Speech API (Tamil ta-IN) |
| Offline | IndexedDB (idb-keyval), PWA |
| Charts | Chart.js + react-chartjs-2 |
| QR | qrcode.react + html5-qrcode |

---

## 🎯 Features

### 🌾 Farmer Dashboard (`/dashboard/farmer`)
- **Tamil Voice Input**: Say "தக்காளி கோயம்புத்தூர்" → auto-fills form
- **GPS geolocation**: One tap to capture field coordinates
- **Photo upload**: Document harvest visually
- **Offline queue**: Events saved to IndexedDB when no internet
- **QR generation**: Printable QR code after harvest submission

### 🔍 Trace Page (`/trace/[batchId]`)
- **Animated blockchain timeline**: Each stage with expandable details
- **Temperature history chart**: Cold chain visualization
- **AI Integrity Score**: Anomaly detection indicators
- **On-chain links**: Polygonscan transaction hash links
- **GPS maps**: Google Maps links for each location

### 📷 QR Scanner (`/scan`)
- Camera QR scanning via html5-qrcode
- Manual batch ID lookup
- Demo batches for testing

### 🔐 5-Role System
| Role | Access |
|------|--------|
| 🌾 Farmer | Harvest entry, QR generation, voice input |
| 🏭 Processor | Quality testing, grading |
| 🏪 Retailer | Inventory view, QR scanning |
| 👤 Consumer | Product journey view |
| 🏛️ Regulator | Admin panel, compliance alerts, all batches |

---

## 🔗 Blockchain Setup (Polygon Mumbai)

### 1. Deploy Contract
1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Paste `contracts/SupplyChain.sol`
3. Compile with Solidity 0.8.20
4. Connect MetaMask to **Polygon Mumbai** (Chain ID: 80001)
5. Deploy → copy contract address

### 2. Get Test MATIC
- [Polygon Faucet](https://faucet.polygon.technology/)
- [Alchemy Mumbai Faucet](https://mumbaifaucet.com/)

### 3. Configure Environment
```env
NEXT_PUBLIC_ALCHEMY_MUMBAI_URL=https://polygon-mumbai.g.alchemy.com/v2/YOUR_KEY
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourDeployedAddress
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_name
```

---

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Add environment variables in Vercel dashboard.

---

## 📁 Project Structure

```
agri-trace-tn/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── login/page.tsx        # Role selection & auth
│   │   ├── dashboard/
│   │   │   ├── farmer/page.tsx   # 🌾 Voice + harvest form
│   │   │   ├── processor/page.tsx # 🏭 Quality tests
│   │   │   ├── retailer/page.tsx  # 🏪 Inventory + scan
│   │   │   ├── consumer/page.tsx  # 👤 QR scan view
│   │   │   └── regulator/page.tsx # 🏛️ Admin panel
│   │   ├── trace/[batchId]/      # 🔍 Journey timeline
│   │   └── scan/page.tsx         # 📷 Camera scanner
│   ├── components/
│   │   ├── Header.tsx            # Nav + online status
│   │   └── VoiceInput.tsx        # Tamil speech-to-text
│   └── lib/
│       ├── mock-data.ts          # Preloaded demo batches
│       ├── offline-queue.ts      # IndexedDB queuing
│       ├── role-context.tsx      # RBAC context
│       └── utils.ts              # Helpers
├── contracts/
│   └── SupplyChain.sol           # Solidity contract
└── public/
    └── manifest.json             # PWA manifest
```

---

## 🎬 Demo Flow (30 seconds)

1. **Landing** → Click "🌾 Farmer" role
2. **Farmer Dashboard** → Tap 🎤 mic → say "Tomato Coimbatore" → auto-fills
3. **Submit** → QR code generated
4. **Open QR URL** → Full timeline: Harvest → Quality → Transport → Retail
5. **Disconnect WiFi** → Try submitting → "Queued for sync" ✅
6. **Scan page** → Demo batch trace

---

## 🏆 Innovations

- **Tamil Voice**: First farm app with ta-IN speech recognition
- **Offline-First**: Works in rural areas without internet
- **AI Integrity**: Real-time anomaly scoring on each batch
- **QR-to-Journey**: Scan → full blockchain story in 2 seconds
- **5-Role RBAC**: Granular access for all stakeholders
- **TN-specific data**: 38 districts, local crops, APMC integration ready

---

*Built for TNI26040 · Tamil Nadu Hackathon 2026*
