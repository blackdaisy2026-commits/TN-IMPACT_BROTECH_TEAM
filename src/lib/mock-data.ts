export interface BatchEvent {
    stage: string;
    icon: string;
    timestamp: string;
    actor: string;
    location: string;
    gps?: string;
    details: Record<string, string>;
    txHash?: string;
    verified: boolean;
}

export interface Batch {
    id: string;
    crop: string;
    cropTamil: string;
    farmer: string;
    village: string;
    district: string;
    organic: boolean;
    fairTrade: boolean;
    weight: string;
    currentStage: string;
    events: BatchEvent[];
    tempData: { time: string; temp: number }[];
    photoUrl?: string;
}

export const MOCK_BATCHES: Record<string, Batch> = {
    "TN-DEMO001": {
        id: "TN-DEMO001",
        crop: "Tomato",
        cropTamil: "தக்காளி",
        farmer: "Murugesan Pillai",
        village: "Oddanchatram",
        district: "Dindigul",
        organic: true,
        fairTrade: true,
        weight: "500 kg",
        currentStage: "Sold",
        tempData: [
            { time: "08:00", temp: 26 },
            { time: "10:00", temp: 28 },
            { time: "12:00", temp: 30 },
            { time: "14:00", temp: 29 },
            { time: "16:00", temp: 27 },
            { time: "18:00", temp: 8 },
            { time: "20:00", temp: 6 },
            { time: "22:00", temp: 5 },
        ],
        events: [
            {
                stage: "Harvest",
                icon: "🌾",
                timestamp: "2026-02-25T05:30:00+05:30",
                actor: "Murugesan Pillai",
                location: "Oddanchatram, Dindigul",
                gps: "10.3592,77.7502",
                details: {
                    "Crop Variety": "Hybrid Local Red",
                    Weight: "500 kg",
                    "Harvest Method": "Manual Pick",
                    "Field Area": "2.5 acres",
                    "Soil Type": "Red Loam",
                    "Water Source": "Borewell",
                },
                txHash: "0x1a2b3c4d5e6f7890abcdef1234567890",
                verified: true,
            },
            {
                stage: "Quality Check",
                icon: "🔬",
                timestamp: "2026-02-25T09:00:00+05:30",
                actor: "TN Agri Testing Lab, Dindigul",
                location: "Dindigul Collection Center",
                gps: "10.3637,77.9803",
                details: {
                    "pH Level": "6.2",
                    "Pesticide Residue": "NIL - Organic Certified",
                    "Brix Level": "4.8",
                    "Visual Grade": "A+",
                    Certificate: "APEDA Organic #TN2026-4521",
                },
                txHash: "0x2b3c4d5e6f789012bcdef1234567890ab",
                verified: true,
            },
            {
                stage: "Processing",
                icon: "🏭",
                timestamp: "2026-02-25T11:30:00+05:30",
                actor: "Dindigul APC Processing Unit",
                location: "Dindigul Industrial Area",
                gps: "10.3500,77.9700",
                details: {
                    "Wash Method": "Cold Water Hydro-Cool",
                    Grading: "Machine Sorted A/B",
                    Packaging: "Ventilated Crates 25kg",
                    "Batch Split": "20 crates",
                    "Cool Store Temp": "8°C entry",
                },
                txHash: "0x3c4d5e6f78901234cdef1234567890abc",
                verified: true,
            },
            {
                stage: "Transport",
                icon: "🚚",
                timestamp: "2026-02-25T14:00:00+05:30",
                actor: "Raja Cool Chain Logistics",
                location: "Dindigul → Chennai",
                gps: "13.0827,80.2707",
                details: {
                    Vehicle: "TN45 AX 2456 (Reefer)",
                    Driver: "Selvam K.",
                    "Distance": "420 km",
                    "Temp Range": "6-8°C maintained",
                    "ETA": "2026-02-25 20:00",
                    "GPS Tracking": "Live enabled",
                },
                txHash: "0x4d5e6f78901234abcdef234567890abcd",
                verified: true,
            },
            {
                stage: "Sold",
                icon: "🏪",
                timestamp: "2026-02-25T20:30:00+05:30",
                actor: "Murugan Organic Stores, T.Nagar",
                location: "T.Nagar, Chennai",
                gps: "13.0418,80.2341",
                details: {
                    "Retailer": "Murugan Organic Stores",
                    "Invoice": "#INV-2026-8532",
                    "Price": "₹85/kg",
                    "Consumer Price": "₹95/kg",
                    "Stock": "Available",
                },
                txHash: "0x5e6f78901234abcdef34567890abcde1",
                verified: true,
            },
        ],
    },
    "TN-DEMO002": {
        id: "TN-DEMO002",
        crop: "Banana",
        cropTamil: "வாழை",
        farmer: "Lakshmi Devi",
        village: "Theni",
        district: "Theni",
        organic: false,
        fairTrade: true,
        weight: "800 kg",
        currentStage: "Transport",
        tempData: [
            { time: "06:00", temp: 24 },
            { time: "09:00", temp: 27 },
            { time: "12:00", temp: 14 },
            { time: "15:00", temp: 13 },
            { time: "18:00", temp: 12 },
        ],
        events: [
            {
                stage: "Harvest",
                icon: "🌾",
                timestamp: "2026-02-24T06:00:00+05:30",
                actor: "Lakshmi Devi",
                location: "Theni",
                gps: "10.0104,77.4770",
                details: {
                    "Variety": "Grand Naine",
                    Weight: "800 kg",
                    "Ripeness": "75% - Green",
                },
                txHash: "0xa1b2c3d4e5f678901234567890abcdef",
                verified: true,
            },
            {
                stage: "Transport",
                icon: "🚚",
                timestamp: "2026-02-24T10:00:00+05:30",
                actor: "Kumaran Transports",
                location: "Theni → Madurai",
                gps: "9.9252,78.1198",
                details: {
                    Vehicle: "TN58 BH 3421",
                    "Temp Range": "12-14°C",
                    "Humidity": "85%",
                },
                txHash: "0xb2c3d4e5f6789012345678901bcdef90",
                verified: true,
            },
        ],
    },
};

export const CROPS = [
    { value: "tomato", label: "Tomato / தக்காளி" },
    { value: "banana", label: "Banana / வாழை" },
    { value: "rice", label: "Rice / அரிசி" },
    { value: "mango", label: "Mango / மாம்பழம்" },
    { value: "onion", label: "Onion / வெங்காயம்" },
    { value: "chilli", label: "Chilli / மிளகாய்" },
    { value: "brinjal", label: "Brinjal / கத்திரிக்காய்" },
    { value: "potato", label: "Potato / உருளைக்கிழங்கு" },
    { value: "coconut", label: "Coconut / தேங்காய்" },
    { value: "turmeric", label: "Turmeric / மஞ்சள்" },
];

export const TN_DISTRICTS = [
    "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
    "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram",
    "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai",
    "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai",
    "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi",
    "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli",
    "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur",
    "Vellore", "Viluppuram", "Virudhunagar"
];
