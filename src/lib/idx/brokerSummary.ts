// Broker Summary API - Fetch broker trading data from IDX
import { fetchIDX } from './fetchUtil';

export interface BrokerSummaryItem {
    Date: string;
    BrokerCode: string;
    BrokerName: string;
    BuyValue: number;
    SellValue: number;
    BuyVolume: number;
    SellVolume: number;
    BuyFrequency: number;
    SellFrequency: number;
    NetValue: number;
    NetVolume: number;
}

export interface BrokerSummaryResponse {
    recordsTotal: number;
    recordsFiltered: number;
    data: BrokerSummaryItem[];
}

/**
 * Get broker summary for a specific date
 * @param date - Date in format YYYYMMDD (e.g., "20241227"). Empty = latest
 */
export async function getBrokerSummary(date: string = ''): Promise<BrokerSummaryResponse> {
    const baseUrl = "https://www.idx.co.id/primary/TradingSummary/GetBrokerSummary";
    const queryParams = new URLSearchParams({
        length: "9999",
        start: "0",
        date,
    }).toString();

    const url = `${baseUrl}?${queryParams}`;
    const referrer = "https://www.idx.co.id/en/market-data/trading-summary/broker-summary/";

    const response = await fetchIDX(url, referrer);
    return response as BrokerSummaryResponse;
}

/**
 * Get top buyers for a specific date
 */
export async function getTopBuyers(date: string = '', limit: number = 10): Promise<BrokerSummaryItem[]> {
    const data = await getBrokerSummary(date);
    return data.data
        .sort((a, b) => b.BuyValue - a.BuyValue)
        .slice(0, limit);
}

/**
 * Get top sellers for a specific date
 */
export async function getTopSellers(date: string = '', limit: number = 10): Promise<BrokerSummaryItem[]> {
    const data = await getBrokerSummary(date);
    return data.data
        .sort((a, b) => b.SellValue - a.SellValue)
        .slice(0, limit);
}

/**
 * Get net buyers (positive net value) for a specific date
 */
export async function getNetBuyers(date: string = '', limit: number = 10): Promise<BrokerSummaryItem[]> {
    const data = await getBrokerSummary(date);
    return data.data
        .filter(b => b.NetValue > 0)
        .sort((a, b) => b.NetValue - a.NetValue)
        .slice(0, limit);
}

/**
 * Get net sellers (negative net value) for a specific date
 */
export async function getNetSellers(date: string = '', limit: number = 10): Promise<BrokerSummaryItem[]> {
    const data = await getBrokerSummary(date);
    return data.data
        .filter(b => b.NetValue < 0)
        .sort((a, b) => a.NetValue - b.NetValue)
        .slice(0, limit);
}
