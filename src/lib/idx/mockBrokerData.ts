// Mock broker data for demo/fallback when IDX API is blocked
// This provides sample data to demonstrate the broker map functionality

export interface MockBrokerData {
    BrokerCode: string;
    BrokerName: string;
    BuyValue: number;
    SellValue: number;
    NetValue: number;
    BuyVolume: number;
    SellVolume: number;
}

export const MOCK_BROKER_DATA: MockBrokerData[] = [
    // Foreign Brokers - Net Buyers
    { BrokerCode: "ZP", BrokerName: "Morgan Stanley Asia", BuyValue: 1250000000000, SellValue: 850000000000, NetValue: 400000000000, BuyVolume: 2500000, SellVolume: 1700000 },
    { BrokerCode: "KZ", BrokerName: "Credit Suisse (CLSA)", BuyValue: 980000000000, SellValue: 620000000000, NetValue: 360000000000, BuyVolume: 1960000, SellVolume: 1240000 },
    { BrokerCode: "BK", BrokerName: "JP Morgan Securities", BuyValue: 850000000000, SellValue: 520000000000, NetValue: 330000000000, BuyVolume: 1700000, SellVolume: 1040000 },
    { BrokerCode: "RX", BrokerName: "Macquarie Capital", BuyValue: 720000000000, SellValue: 450000000000, NetValue: 270000000000, BuyVolume: 1440000, SellVolume: 900000 },
    { BrokerCode: "AK", BrokerName: "UBS Securities", BuyValue: 680000000000, SellValue: 480000000000, NetValue: 200000000000, BuyVolume: 1360000, SellVolume: 960000 },

    // Local Brokers - Net Buyers  
    { BrokerCode: "YP", BrokerName: "Mirae Asset Sekuritas", BuyValue: 920000000000, SellValue: 780000000000, NetValue: 140000000000, BuyVolume: 1840000, SellVolume: 1560000 },
    { BrokerCode: "PD", BrokerName: "Indo Premier Securities", BuyValue: 650000000000, SellValue: 550000000000, NetValue: 100000000000, BuyVolume: 1300000, SellVolume: 1100000 },
    { BrokerCode: "OD", BrokerName: "BRI Danareksa Sekuritas", BuyValue: 480000000000, SellValue: 420000000000, NetValue: 60000000000, BuyVolume: 960000, SellVolume: 840000 },
    { BrokerCode: "LG", BrokerName: "Trimegah Sekuritas", BuyValue: 380000000000, SellValue: 340000000000, NetValue: 40000000000, BuyVolume: 760000, SellVolume: 680000 },
    { BrokerCode: "NI", BrokerName: "BNI Sekuritas", BuyValue: 320000000000, SellValue: 290000000000, NetValue: 30000000000, BuyVolume: 640000, SellVolume: 580000 },

    // Net Neutral
    { BrokerCode: "CC", BrokerName: "Mandiri Sekuritas", BuyValue: 550000000000, SellValue: 545000000000, NetValue: 5000000000, BuyVolume: 1100000, SellVolume: 1090000 },
    { BrokerCode: "EP", BrokerName: "MNC Sekuritas", BuyValue: 280000000000, SellValue: 278000000000, NetValue: 2000000000, BuyVolume: 560000, SellVolume: 556000 },

    // Net Sellers
    { BrokerCode: "MG", BrokerName: "Maybank Kim Eng", BuyValue: 420000000000, SellValue: 580000000000, NetValue: -160000000000, BuyVolume: 840000, SellVolume: 1160000 },
    { BrokerCode: "GR", BrokerName: "Panin Sekuritas", BuyValue: 350000000000, SellValue: 480000000000, NetValue: -130000000000, BuyVolume: 700000, SellVolume: 960000 },
    { BrokerCode: "XL", BrokerName: "Stockbit Sekuritas", BuyValue: 280000000000, SellValue: 400000000000, NetValue: -120000000000, BuyVolume: 560000, SellVolume: 800000 },
    { BrokerCode: "AF", BrokerName: "Sinarmas Sekuritas", BuyValue: 220000000000, SellValue: 320000000000, NetValue: -100000000000, BuyVolume: 440000, SellVolume: 640000 },
    { BrokerCode: "KS", BrokerName: "Kresna Sekuritas", BuyValue: 180000000000, SellValue: 270000000000, NetValue: -90000000000, BuyVolume: 360000, SellVolume: 540000 },
    { BrokerCode: "TP", BrokerName: "Philip Sekuritas", BuyValue: 150000000000, SellValue: 230000000000, NetValue: -80000000000, BuyVolume: 300000, SellVolume: 460000 },
    { BrokerCode: "AI", BrokerName: "Ajaib Sekuritas", BuyValue: 120000000000, SellValue: 190000000000, NetValue: -70000000000, BuyVolume: 240000, SellVolume: 380000 },
    { BrokerCode: "DR", BrokerName: "RHB Sekuritas", BuyValue: 100000000000, SellValue: 160000000000, NetValue: -60000000000, BuyVolume: 200000, SellVolume: 320000 },

    // More Foreign Sellers
    { BrokerCode: "CS", BrokerName: "CGS-CIMB Sekuritas", BuyValue: 380000000000, SellValue: 620000000000, NetValue: -240000000000, BuyVolume: 760000, SellVolume: 1240000 },
    { BrokerCode: "DX", BrokerName: "Deutsche Bank", BuyValue: 280000000000, SellValue: 480000000000, NetValue: -200000000000, BuyVolume: 560000, SellVolume: 960000 },
    { BrokerCode: "GS", BrokerName: "Goldman Sachs", BuyValue: 250000000000, SellValue: 420000000000, NetValue: -170000000000, BuyVolume: 500000, SellVolume: 840000 },

    // Additional Brokers
    { BrokerCode: "KB", BrokerName: "KB Valbury Sekuritas", BuyValue: 85000000000, SellValue: 120000000000, NetValue: -35000000000, BuyVolume: 170000, SellVolume: 240000 },
    { BrokerCode: "SC", BrokerName: "Samuel Sekuritas", BuyValue: 75000000000, SellValue: 105000000000, NetValue: -30000000000, BuyVolume: 150000, SellVolume: 210000 },
];

export function getMockBrokerSummary() {
    return {
        recordsTotal: MOCK_BROKER_DATA.length,
        recordsFiltered: MOCK_BROKER_DATA.length,
        data: MOCK_BROKER_DATA,
    };
}
