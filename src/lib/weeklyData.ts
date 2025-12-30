// Weekly Data Types and Mock Historical Data
// This file contains interfaces for daily broker summary and 7-day historical data

export interface DailyBrokerSummary {
    date: string;                    // Format: YYYY-MM-DD
    stockCode: string;
    close: number;                   // Closing price
    high: number;
    low: number;
    volume: number;                  // dalam lot (1 lot = 100 shares)
    value: number;                   // dalam Juta Rupiah
    topBuyer: { code: string; name: string; value: number };
    topSeller: { code: string; name: string; value: number };
    foreignNetVal: number;           // dalam Juta Rupiah
}

export interface StockWeeklyHistory {
    stockCode: string;
    dailyData: DailyBrokerSummary[];  // Array 7 hari terakhir (index 0 = oldest)

    // Calculated weekly aggregates
    weeklyChange: number;              // % change dari hari pertama ke terakhir
    weeklyHigh: number;
    weeklyLow: number;
    weeklyForeignNetTotal: number;     // Total foreign flow 7 hari
    consecutiveForeignBuyDays: number; // Berapa hari berturut asing net buy
    weeklyTopBuyer: string;            // Broker code paling dominan beli
    weeklyTopBuyerConsistency: number; // Berapa hari jadi top buyer
    avgDailyVolume: number;            // Average volume 7 hari
}

// Generate dates for the last 7 trading days (excluding weekends)
function getLast7TradingDays(): string[] {
    const dates: string[] = [];
    const today = new Date('2024-12-30'); // Mock reference date
    let count = 0;
    const current = new Date(today);

    while (count < 7) {
        current.setDate(current.getDate() - 1);
        const day = current.getDay();
        // Skip weekends (0 = Sunday, 6 = Saturday)
        if (day !== 0 && day !== 6) {
            dates.unshift(current.toISOString().split('T')[0]);
            count++;
        }
    }
    return dates;
}

const TRADING_DATES = getLast7TradingDays();

// Mock 7-day historical data for each stock
export const WEEKLY_HISTORY: Record<string, DailyBrokerSummary[]> = {
    "BBRI": [
        { date: TRADING_DATES[0], stockCode: "BBRI", close: 5500, high: 5525, low: 5450, volume: 780, value: 4290, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 75 }, topSeller: { code: "YP", name: "Mirae Asset", value: 35 }, foreignNetVal: 95 },
        { date: TRADING_DATES[1], stockCode: "BBRI", close: 5525, high: 5550, low: 5475, volume: 820, value: 4531, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 80 }, topSeller: { code: "PD", name: "Indo Premier", value: 28 }, foreignNetVal: 105 },
        { date: TRADING_DATES[2], stockCode: "BBRI", close: 5550, high: 5600, low: 5500, volume: 750, value: 4162, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 70 }, topSeller: { code: "YP", name: "Mirae Asset", value: 32 }, foreignNetVal: 80 },
        { date: TRADING_DATES[3], stockCode: "BBRI", close: 5575, high: 5625, low: 5525, volume: 890, value: 4961, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 90 }, topSeller: { code: "NI", name: "BNI Sec", value: 25 }, foreignNetVal: 110 },
        { date: TRADING_DATES[4], stockCode: "BBRI", close: 5600, high: 5650, low: 5550, volume: 800, value: 4480, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 82 }, topSeller: { code: "YP", name: "Mirae Asset", value: 30 }, foreignNetVal: 100 },
        { date: TRADING_DATES[5], stockCode: "BBRI", close: 5600, high: 5625, low: 5575, volume: 720, value: 4032, topBuyer: { code: "BK", name: "JP Morgan", value: 65 }, topSeller: { code: "PD", name: "Indo Premier", value: 35 }, foreignNetVal: 85 },
        { date: TRADING_DATES[6], stockCode: "BBRI", close: 5625, high: 5650, low: 5575, volume: 850, value: 4781, topBuyer: { code: "ZP", name: "Morgan Stanley", value: 85 }, topSeller: { code: "YP", name: "Mirae Asset", value: 30 }, foreignNetVal: 120 },
    ],
    "BBCA": [
        { date: TRADING_DATES[0], stockCode: "BBCA", close: 9750, high: 9800, low: 9700, volume: 400, value: 3900, topBuyer: { code: "KZ", name: "CLSA", value: 110 }, topSeller: { code: "PD", name: "Indo Premier", value: 45 }, foreignNetVal: 160 },
        { date: TRADING_DATES[1], stockCode: "BBCA", close: 9775, high: 9850, low: 9725, volume: 420, value: 4108, topBuyer: { code: "KZ", name: "CLSA", value: 115 }, topSeller: { code: "YP", name: "Mirae Asset", value: 40 }, foreignNetVal: 170 },
        { date: TRADING_DATES[2], stockCode: "BBCA", close: 9800, high: 9875, low: 9750, volume: 380, value: 3724, topBuyer: { code: "KZ", name: "CLSA", value: 108 }, topSeller: { code: "PD", name: "Indo Premier", value: 42 }, foreignNetVal: 165 },
        { date: TRADING_DATES[3], stockCode: "BBCA", close: 9825, high: 9900, low: 9775, volume: 450, value: 4421, topBuyer: { code: "KZ", name: "CLSA", value: 125 }, topSeller: { code: "NI", name: "BNI Sec", value: 38 }, foreignNetVal: 180 },
        { date: TRADING_DATES[4], stockCode: "BBCA", close: 9850, high: 9925, low: 9800, volume: 410, value: 4039, topBuyer: { code: "KZ", name: "CLSA", value: 120 }, topSeller: { code: "YP", name: "Mirae Asset", value: 42 }, foreignNetVal: 175 },
        { date: TRADING_DATES[5], stockCode: "BBCA", close: 9825, high: 9875, low: 9775, volume: 390, value: 3832, topBuyer: { code: "KZ", name: "CLSA", value: 112 }, topSeller: { code: "PD", name: "Indo Premier", value: 44 }, foreignNetVal: 168 },
        { date: TRADING_DATES[6], stockCode: "BBCA", close: 9850, high: 9900, low: 9800, volume: 420, value: 4137, topBuyer: { code: "KZ", name: "CLSA", value: 120 }, topSeller: { code: "PD", name: "Indo Premier", value: 40 }, foreignNetVal: 180 },
    ],
    "GOTO": [
        { date: TRADING_DATES[0], stockCode: "GOTO", close: 72, high: 74, low: 70, volume: 1100, value: 79, topBuyer: { code: "YP", name: "Mirae Asset", value: 12 }, topSeller: { code: "MG", name: "Maybank", value: 48 }, foreignNetVal: -35 },
        { date: TRADING_DATES[1], stockCode: "GOTO", close: 71, high: 73, low: 69, volume: 1300, value: 92, topBuyer: { code: "XL", name: "Stockbit", value: 8 }, topSeller: { code: "MG", name: "Maybank", value: 52 }, foreignNetVal: -42 },
        { date: TRADING_DATES[2], stockCode: "GOTO", close: 70, high: 72, low: 68, volume: 1250, value: 87, topBuyer: { code: "YP", name: "Mirae Asset", value: 10 }, topSeller: { code: "MG", name: "Maybank", value: 55 }, foreignNetVal: -45 },
        { date: TRADING_DATES[3], stockCode: "GOTO", close: 69, high: 71, low: 67, volume: 1400, value: 97, topBuyer: { code: "XL", name: "Stockbit", value: 9 }, topSeller: { code: "AK", name: "UBS", value: 60 }, foreignNetVal: -50 },
        { date: TRADING_DATES[4], stockCode: "GOTO", close: 68, high: 70, low: 66, volume: 1350, value: 92, topBuyer: { code: "YP", name: "Mirae Asset", value: 8 }, topSeller: { code: "MG", name: "Maybank", value: 58 }, foreignNetVal: -48 },
        { date: TRADING_DATES[5], stockCode: "GOTO", close: 67, high: 69, low: 65, volume: 1150, value: 77, topBuyer: { code: "XL", name: "Stockbit", value: 7 }, topSeller: { code: "MG", name: "Maybank", value: 50 }, foreignNetVal: -38 },
        { date: TRADING_DATES[6], stockCode: "GOTO", close: 68, high: 70, low: 66, volume: 1200, value: 82, topBuyer: { code: "XL", name: "Stockbit", value: 10 }, topSeller: { code: "MG", name: "Maybank", value: 55 }, foreignNetVal: -40 },
    ],
    "ANTM": [
        { date: TRADING_DATES[0], stockCode: "ANTM", close: 1520, high: 1550, low: 1500, volume: 320, value: 487, topBuyer: { code: "BK", name: "JP Morgan", value: 18 }, topSeller: { code: "CC", name: "Mandiri", value: 16 }, foreignNetVal: 3 },
        { date: TRADING_DATES[1], stockCode: "ANTM", close: 1530, high: 1560, low: 1510, volume: 340, value: 520, topBuyer: { code: "BK", name: "JP Morgan", value: 20 }, topSeller: { code: "CC", name: "Mandiri", value: 18 }, foreignNetVal: 5 },
        { date: TRADING_DATES[2], stockCode: "ANTM", close: 1525, high: 1555, low: 1505, volume: 310, value: 473, topBuyer: { code: "CC", name: "Mandiri", value: 15 }, topSeller: { code: "NI", name: "BNI Sec", value: 17 }, foreignNetVal: -2 },
        { date: TRADING_DATES[3], stockCode: "ANTM", close: 1535, high: 1565, low: 1515, volume: 360, value: 552, topBuyer: { code: "BK", name: "JP Morgan", value: 22 }, topSeller: { code: "CC", name: "Mandiri", value: 19 }, foreignNetVal: 8 },
        { date: TRADING_DATES[4], stockCode: "ANTM", close: 1530, high: 1560, low: 1510, volume: 330, value: 505, topBuyer: { code: "BK", name: "JP Morgan", value: 19 }, topSeller: { code: "YP", name: "Mirae Asset", value: 16 }, foreignNetVal: 4 },
        { date: TRADING_DATES[5], stockCode: "ANTM", close: 1540, high: 1570, low: 1520, volume: 350, value: 539, topBuyer: { code: "BK", name: "JP Morgan", value: 21 }, topSeller: { code: "CC", name: "Mandiri", value: 18 }, foreignNetVal: 6 },
        { date: TRADING_DATES[6], stockCode: "ANTM", close: 1540, high: 1565, low: 1525, volume: 350, value: 539, topBuyer: { code: "BK", name: "JP Morgan", value: 20 }, topSeller: { code: "CC", name: "Mandiri", value: 18 }, foreignNetVal: 5 },
    ],
    "TLKM": [
        { date: TRADING_DATES[0], stockCode: "TLKM", close: 3350, high: 3400, low: 3300, volume: 500, value: 1675, topBuyer: { code: "OD", name: "BRI Danareksa", value: 18 }, topSeller: { code: "AK", name: "UBS", value: 55 }, foreignNetVal: -65 },
        { date: TRADING_DATES[1], stockCode: "TLKM", close: 3325, high: 3375, low: 3275, volume: 520, value: 1729, topBuyer: { code: "PD", name: "Indo Premier", value: 15 }, topSeller: { code: "AK", name: "UBS", value: 58 }, foreignNetVal: -70 },
        { date: TRADING_DATES[2], stockCode: "TLKM", close: 3300, high: 3350, low: 3250, volume: 540, value: 1782, topBuyer: { code: "NI", name: "BNI Sec", value: 14 }, topSeller: { code: "AK", name: "UBS", value: 60 }, foreignNetVal: -72 },
        { date: TRADING_DATES[3], stockCode: "TLKM", close: 3275, high: 3325, low: 3225, volume: 510, value: 1670, topBuyer: { code: "OD", name: "BRI Danareksa", value: 16 }, topSeller: { code: "AK", name: "UBS", value: 62 }, foreignNetVal: -75 },
        { date: TRADING_DATES[4], stockCode: "TLKM", close: 3275, high: 3300, low: 3250, volume: 480, value: 1572, topBuyer: { code: "PD", name: "Indo Premier", value: 14 }, topSeller: { code: "AK", name: "UBS", value: 58 }, foreignNetVal: -68 },
        { date: TRADING_DATES[5], stockCode: "TLKM", close: 3260, high: 3290, low: 3240, volume: 490, value: 1597, topBuyer: { code: "OD", name: "BRI Danareksa", value: 15 }, topSeller: { code: "AK", name: "UBS", value: 60 }, foreignNetVal: -72 },
        { date: TRADING_DATES[6], stockCode: "TLKM", close: 3250, high: 3280, low: 3230, volume: 520, value: 1690, topBuyer: { code: "OD", name: "BRI Danareksa", value: 15 }, topSeller: { code: "AK", name: "UBS", value: 60 }, foreignNetVal: -75 },
    ],
    "ADRO": [
        { date: TRADING_DATES[0], stockCode: "ADRO", close: 2580, high: 2620, low: 2550, volume: 550, value: 1419, topBuyer: { code: "LG", name: "Trimegah", value: 35 }, topSeller: { code: "NI", name: "BNI Sec", value: 12 }, foreignNetVal: 8 },
        { date: TRADING_DATES[1], stockCode: "ADRO", close: 2600, high: 2640, low: 2570, volume: 620, value: 1612, topBuyer: { code: "LG", name: "Trimegah", value: 38 }, topSeller: { code: "CC", name: "Mandiri", value: 10 }, foreignNetVal: 12 },
        { date: TRADING_DATES[2], stockCode: "ADRO", close: 2610, high: 2650, low: 2580, volume: 680, value: 1775, topBuyer: { code: "LG", name: "Trimegah", value: 42 }, topSeller: { code: "NI", name: "BNI Sec", value: 11 }, foreignNetVal: 15 },
        { date: TRADING_DATES[3], stockCode: "ADRO", close: 2625, high: 2665, low: 2595, volume: 720, value: 1890, topBuyer: { code: "LG", name: "Trimegah", value: 45 }, topSeller: { code: "YP", name: "Mirae Asset", value: 8 }, foreignNetVal: 18 },
        { date: TRADING_DATES[4], stockCode: "ADRO", close: 2640, high: 2680, low: 2610, volume: 700, value: 1848, topBuyer: { code: "LG", name: "Trimegah", value: 43 }, topSeller: { code: "NI", name: "BNI Sec", value: 10 }, foreignNetVal: 14 },
        { date: TRADING_DATES[5], stockCode: "ADRO", close: 2645, high: 2685, low: 2615, volume: 650, value: 1719, topBuyer: { code: "LG", name: "Trimegah", value: 40 }, topSeller: { code: "CC", name: "Mandiri", value: 9 }, foreignNetVal: 10 },
        { date: TRADING_DATES[6], stockCode: "ADRO", close: 2650, high: 2690, low: 2620, volume: 680, value: 1802, topBuyer: { code: "LG", name: "Trimegah", value: 40 }, topSeller: { code: "NI", name: "BNI Sec", value: 10 }, foreignNetVal: 10 },
    ],
    "BRIS": [
        { date: TRADING_DATES[0], stockCode: "BRIS", close: 2300, high: 2350, low: 2250, volume: 750, value: 1725, topBuyer: { code: "YP", name: "Mirae Asset", value: 45 }, topSeller: { code: "PD", name: "Indo Premier", value: 18 }, foreignNetVal: -3 },
        { date: TRADING_DATES[1], stockCode: "BRIS", close: 2325, high: 2375, low: 2275, volume: 820, value: 1906, topBuyer: { code: "YP", name: "Mirae Asset", value: 48 }, topSeller: { code: "NI", name: "BNI Sec", value: 20 }, foreignNetVal: -5 },
        { date: TRADING_DATES[2], stockCode: "BRIS", close: 2350, high: 2400, low: 2300, volume: 880, value: 2068, topBuyer: { code: "YP", name: "Mirae Asset", value: 50 }, topSeller: { code: "PD", name: "Indo Premier", value: 22 }, foreignNetVal: -4 },
        { date: TRADING_DATES[3], stockCode: "BRIS", close: 2380, high: 2430, low: 2330, volume: 920, value: 2190, topBuyer: { code: "YP", name: "Mirae Asset", value: 52 }, topSeller: { code: "CC", name: "Mandiri", value: 19 }, foreignNetVal: -6 },
        { date: TRADING_DATES[4], stockCode: "BRIS", close: 2410, high: 2460, low: 2360, volume: 950, value: 2290, topBuyer: { code: "YP", name: "Mirae Asset", value: 55 }, topSeller: { code: "PD", name: "Indo Premier", value: 21 }, foreignNetVal: -5 },
        { date: TRADING_DATES[5], stockCode: "BRIS", close: 2435, high: 2480, low: 2390, volume: 900, value: 2192, topBuyer: { code: "YP", name: "Mirae Asset", value: 50 }, topSeller: { code: "NI", name: "BNI Sec", value: 18 }, foreignNetVal: -4 },
        { date: TRADING_DATES[6], stockCode: "BRIS", close: 2450, high: 2500, low: 2400, volume: 920, value: 2254, topBuyer: { code: "YP", name: "Mirae Asset", value: 50 }, topSeller: { code: "PD", name: "Indo Premier", value: 20 }, foreignNetVal: -5 },
    ],
};
