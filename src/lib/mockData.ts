export interface StockData {
    name: string;
    price: number;
    change: number;
    bandarStatus: 'ACCUMULATION' | 'DISTRIBUTION' | 'MARK-UP' | 'MARK-DOWN' | 'NEUTRAL';
    topBuyer: { code: string; val: number; name: string };
    topSeller: { code: string; val: number; name: string };
    accumVal: number;
    distVal: number;
    insight: string;
    details: Array<{ label: string; value: string; status: 'good' | 'bad' | 'neutral' | 'warning' }>;
    foreignHistory: number[];
    riskLevel: 'Low' | 'Medium' | 'Medium-High' | 'High';
    riskReason: string;
    patterns: string[];
    // New fields for screening
    sector: 'Finance' | 'Energy' | 'Tech' | 'Infra' | 'Mining' | 'Consumer' | 'Property';
    volume: number;      // in millions
    avgVolume: number;   // average volume in millions
    lq45: boolean;       // is LQ45 member
    foreignNetFlow: number;  // in millions (positive = net buy)

    // Weekly metrics (H+1 data - 7 hari)
    weeklyChange?: number;              // % change 7 hari
    weeklyHigh?: number;                // Highest price minggu ini
    weeklyLow?: number;                 // Lowest price minggu ini
    weeklyForeignNetFlow?: number;      // Total foreign flow 7 hari
    consecutiveForeignBuyDays?: number; // Hari berturut foreign net buy
    weeklyTopBuyer?: string;            // Top buyer code minggu ini
    weeklyTopBuyerConsistency?: number; // Berapa hari jadi top buyer
    avgWeeklyVolume?: number;           // Average volume 7 hari
    weeklyVolumeRatio?: number;         // Today's volume / avg weekly
}

export interface MarketData {
    mood: {
        status: string;
        desc: string;
        color: string;
    };
    sectorFlow: Array<{
        name: string;
        net: number;
        status: 'inflow' | 'outflow';
    }>;
    unusual: Array<{
        code: string;
        broker: string;
        action: string;
        signal: 'bullish' | 'bearish' | 'warning';
        desc: string;
    }>;
    stocks: Record<string, StockData>;
}

export const MARKET_DATA: MarketData = {
    mood: {
        status: "CAUTIOUSLY BULLISH",
        desc: "Asing mulai masuk agresif di sektor Banking (Big 4). Namun, waspada taking profit di sektor Energy menjelang sore.",
        color: "emerald"
    },
    sectorFlow: [
        { name: "Finance", net: 450, status: "inflow" },
        { name: "Energy", net: -120, status: "outflow" },
        { name: "Tech", net: -45, status: "outflow" },
        { name: "Infra", net: 80, status: "inflow" }
    ],
    unusual: [
        { code: "BBRI", broker: "ZP", action: "Buy Rp 150M", signal: "bullish", desc: "Akumulasi masif ZP terus berlanjut" },
        { code: "BREN", broker: "MG", action: "Sell Rp 80M", signal: "bearish", desc: "MG guyur kiri tanpa ampun" },
        { code: "BRIS", broker: "YP", action: "Vol Spike", signal: "warning", desc: "Ritel (YP) mendominasi volume (FOMO?)" }
    ],
    stocks: {
        "BBRI": {
            name: "Bank Rakyat Indonesia",
            price: 5625,
            change: 1.25,
            bandarStatus: "ACCUMULATION",
            topBuyer: { code: "ZP", val: 85, name: "Morgan Stanley" },
            topSeller: { code: "YP", val: 30, name: "Mirae Asset" },
            accumVal: 150,
            distVal: 65,
            insight: "Sangat solid. ZP dan BK (Broker Asing) kompak tampung barang dari ritel. Pola 'Mark-up' fase awal terdeteksi.",
            details: [
                { label: "Foreign Flow", value: "+Rp 120M", status: "good" },
                { label: "Bandar Vol", value: "High", status: "good" },
                { label: "Retail Action", value: "Selling", status: "good" }
            ],
            foreignHistory: [10, -5, 20, 45, 120],
            riskLevel: "Low",
            riskReason: "Bluechip defensif, flow asing deras.",
            patterns: ["Bullish Flag", "Golden Cross (Near)"],
            sector: "Finance",
            volume: 850,
            avgVolume: 600,
            lq45: true,
            foreignNetFlow: 120,
            // Weekly metrics (from 7-day history)
            weeklyChange: 2.27,
            weeklyHigh: 5650,
            weeklyLow: 5450,
            weeklyForeignNetFlow: 695,
            consecutiveForeignBuyDays: 7,
            weeklyTopBuyer: "ZP",
            weeklyTopBuyerConsistency: 5,
            avgWeeklyVolume: 801,
            weeklyVolumeRatio: 1.06
        },
        "BBCA": {
            name: "Bank Central Asia",
            price: 9850,
            change: 0.75,
            bandarStatus: "ACCUMULATION",
            topBuyer: { code: "KZ", val: 120, name: "CLSA" },
            topSeller: { code: "PD", val: 40, name: "Indo Premier" },
            accumVal: 200,
            distVal: 80,
            insight: "Defensive play. Bandar besar parkir dana di sini. Tidak agresif, tapi konsisten 'Jaga Harga'.",
            details: [
                { label: "Foreign Flow", value: "+Rp 180M", status: "good" },
                { label: "Bandar Vol", value: "Medium", status: "neutral" },
                { label: "Retail Action", value: "Mixed", status: "neutral" }
            ],
            foreignHistory: [50, 20, 30, 80, 180],
            riskLevel: "Low",
            riskReason: "Sangat likuid, volatilitas rendah.",
            patterns: ["Sideways Accumulation"],
            sector: "Finance",
            volume: 420,
            avgVolume: 400,
            lq45: true,
            foreignNetFlow: 180,
            // Weekly metrics
            weeklyChange: 1.03,
            weeklyHigh: 9925,
            weeklyLow: 9700,
            weeklyForeignNetFlow: 1198,
            consecutiveForeignBuyDays: 7,
            weeklyTopBuyer: "KZ",
            weeklyTopBuyerConsistency: 7,
            avgWeeklyVolume: 410,
            weeklyVolumeRatio: 1.02
        },
        "GOTO": {
            name: "GoTo Gojek Tokopedia",
            price: 68,
            change: -3.2,
            bandarStatus: "DISTRIBUTION",
            topBuyer: { code: "XL", val: 10, name: "Stockbit" },
            topSeller: { code: "MG", val: 55, name: "Maybank" },
            accumVal: 20,
            distVal: 90,
            insight: "Hati-hati! MG guyur barang deras banget pagi ini. Belum ada tanda reversal. Jangan tangkap pisau jatuh (Catching Falling Knife).",
            details: [
                { label: "Foreign Flow", value: "-Rp 40M", status: "bad" },
                { label: "Bandar Vol", value: "Very High", status: "bad" },
                { label: "Retail Action", value: "Buying", status: "bad" }
            ],
            foreignHistory: [-10, -20, -15, -5, -40],
            riskLevel: "High",
            riskReason: "Selling pressure masif, dekat support psikologis 50.",
            patterns: ["Falling Knife", "Bearish Engulfing"],
            sector: "Tech",
            volume: 1200,
            avgVolume: 800,
            lq45: true,
            foreignNetFlow: -40,
            // Weekly metrics
            weeklyChange: -5.56,
            weeklyHigh: 74,
            weeklyLow: 65,
            weeklyForeignNetFlow: -298,
            consecutiveForeignBuyDays: 0,
            weeklyTopBuyer: "YP",
            weeklyTopBuyerConsistency: 3,
            avgWeeklyVolume: 1243,
            weeklyVolumeRatio: 0.97
        },
        "ANTM": {
            name: "Aneka Tambang",
            price: 1540,
            change: 0.5,
            bandarStatus: "NEUTRAL",
            topBuyer: { code: "BK", val: 20, name: "JP Morgan" },
            topSeller: { code: "CC", val: 18, name: "Mandiri" },
            accumVal: 50,
            distVal: 50,
            insight: "Masih *sideways*. Bandar belum ambil posisi agresif. BK mulai nyicil tapi belum signifikan. Wait and see dulu.",
            details: [
                { label: "Foreign Flow", value: "+Rp 5M", status: "neutral" },
                { label: "Bandar Vol", value: "Low", status: "neutral" },
                { label: "Retail Action", value: "Mixed", status: "neutral" }
            ],
            foreignHistory: [-5, -2, 0, 5, 5],
            riskLevel: "Medium",
            riskReason: "Menunggu harga komoditas global.",
            patterns: ["Symmetrical Triangle"],
            sector: "Mining",
            volume: 350,
            avgVolume: 300,
            lq45: true,
            foreignNetFlow: 5,
            // Weekly metrics
            weeklyChange: 1.32,
            weeklyHigh: 1570,
            weeklyLow: 1500,
            weeklyForeignNetFlow: 29,
            consecutiveForeignBuyDays: 4,
            weeklyTopBuyer: "BK",
            weeklyTopBuyerConsistency: 5,
            avgWeeklyVolume: 337,
            weeklyVolumeRatio: 1.04
        },
        "TLKM": {
            name: "Telkom Indonesia",
            price: 3250,
            change: -1.1,
            bandarStatus: "MARK-DOWN",
            topBuyer: { code: "OD", val: 15, name: "BRI Danareksa" },
            topSeller: { code: "AK", val: 60, name: "UBS" },
            accumVal: 30,
            distVal: 110,
            insight: "Distribusi terstruktur oleh AK (UBS). Harga ditekan turun perlahan untuk memancing ritel buy on weakness. Trap!",
            details: [
                { label: "Foreign Flow", value: "-Rp 75M", status: "bad" },
                { label: "Bandar Vol", value: "Medium", status: "bad" },
                { label: "Retail Action", value: "Buying", status: "bad" }
            ],
            foreignHistory: [-20, -30, -50, -60, -75],
            riskLevel: "Medium-High",
            riskReason: "Downtrend channel belum patah.",
            patterns: ["Lower Highs", "Descending Channel"],
            sector: "Infra",
            volume: 520,
            avgVolume: 450,
            lq45: true,
            foreignNetFlow: -75,
            // Weekly metrics
            weeklyChange: -2.99,
            weeklyHigh: 3400,
            weeklyLow: 3230,
            weeklyForeignNetFlow: -497,
            consecutiveForeignBuyDays: 0,
            weeklyTopBuyer: "OD",
            weeklyTopBuyerConsistency: 4,
            avgWeeklyVolume: 509,
            weeklyVolumeRatio: 1.02
        },
        "ADRO": {
            name: "Adaro Energy",
            price: 2650,
            change: 2.1,
            bandarStatus: "ACCUMULATION",
            topBuyer: { code: "LG", val: 40, name: "Trimegah" },
            topSeller: { code: "NI", val: 10, name: "BNI Sec" },
            accumVal: 90,
            distVal: 40,
            insight: "Ada akumulasi senyap dari LG (Trimegah). Isu dividen mungkin jadi trigger. Flow sangat rapi, tidak bikin harga loncat.",
            details: [
                { label: "Foreign Flow", value: "+Rp 10M", status: "neutral" },
                { label: "Bandar Vol", value: "Medium", status: "good" },
                { label: "Retail Action", value: "Selling", status: "good" }
            ],
            foreignHistory: [0, 5, 2, 8, 10],
            riskLevel: "Medium",
            riskReason: "Sektor cyclical, tergantung harga coal.",
            patterns: ["Cup and Handle (Potential)"],
            sector: "Energy",
            volume: 680,
            avgVolume: 300,
            lq45: true,
            foreignNetFlow: 10,
            // Weekly metrics
            weeklyChange: 2.71,
            weeklyHigh: 2690,
            weeklyLow: 2550,
            weeklyForeignNetFlow: 87,
            consecutiveForeignBuyDays: 7,
            weeklyTopBuyer: "LG",
            weeklyTopBuyerConsistency: 7,
            avgWeeklyVolume: 657,
            weeklyVolumeRatio: 1.03
        },
        "BRIS": {
            name: "Bank Syariah Ind",
            price: 2450,
            change: 4.5,
            bandarStatus: "MARK-UP",
            topBuyer: { code: "YP", val: 50, name: "Mirae Asset" },
            topSeller: { code: "PD", val: 20, name: "Indo Premier" },
            accumVal: 120,
            distVal: 60,
            insight: "Harga naik tinggi tapi didominasi ritel (YP/PD). Ini 'Retail driven rally'. Hati-hati kalau bandar asli mulai guyur.",
            details: [
                { label: "Foreign Flow", value: "-Rp 5M", status: "neutral" },
                { label: "Bandar Vol", value: "High", status: "warning" },
                { label: "Retail Action", value: "Aggressive Buy", status: "warning" }
            ],
            foreignHistory: [-2, -5, -1, -5, -5],
            riskLevel: "High",
            riskReason: "Kenaikan tanpa backing institusi kuat (FOMO Ritel).",
            patterns: ["Parabolic Move"],
            sector: "Finance",
            volume: 920,
            avgVolume: 400,
            lq45: false,
            foreignNetFlow: -5,
            // Weekly metrics
            weeklyChange: 6.52,
            weeklyHigh: 2500,
            weeklyLow: 2250,
            weeklyForeignNetFlow: -32,
            consecutiveForeignBuyDays: 0,
            weeklyTopBuyer: "YP",
            weeklyTopBuyerConsistency: 7,
            avgWeeklyVolume: 877,
            weeklyVolumeRatio: 1.05
        }
    }
};
