// Stock Summary API - Fetch stock trading data from IDX
import { fetchIDX } from './fetchUtil';

export interface StockSummaryItem {
    Date: string;
    StockCode: string;
    StockName: string;
    Remarks: string;
    Previous: number;
    OpenPrice: number;
    FirstTrade: number;
    High: number;
    Low: number;
    Close: number;
    Change: number;
    Volume: number;
    Value: number;
    Frequency: number;
    IndexIndividual: number;
    Offer: number;
    OfferVolume: number;
    Bid: number;
    BidVolume: number;
    ListedShares: number;
    TradebleShares: number;
    WeightForIndex: number;
    ForeignSell: number;
    ForeignBuy: number;
    DelistingDate: string | null;
    NonRegularVolume: number;
    NonRegularValue: number;
    NonRegularFrequency: number;
}

export interface StockSummaryResponse {
    recordsTotal: number;
    recordsFiltered: number;
    data: StockSummaryItem[];
}

/**
 * Get stock summary for a specific date
 * @param date - Date in format YYYYMMDD (e.g., "20241227"). Empty = latest
 */
export async function getStockSummary(date: string = ''): Promise<StockSummaryResponse> {
    const baseUrl = "https://www.idx.co.id/primary/TradingSummary/GetStockSummary";
    const queryParams = new URLSearchParams({
        length: "9999",
        start: "0",
        date,
    }).toString();

    const url = `${baseUrl}?${queryParams}`;
    const referrer = "https://www.idx.co.id/en/market-data/trading-summary/stock-summary/";

    const response = await fetchIDX(url, referrer);
    return response as StockSummaryResponse;
}

/**
 * Get top gainers for a specific date
 */
export async function getTopGainers(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .filter(s => s.Change > 0)
        .sort((a, b) => b.Change - a.Change)
        .slice(0, limit);
}

/**
 * Get top losers for a specific date
 */
export async function getTopLosers(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .filter(s => s.Change < 0)
        .sort((a, b) => a.Change - b.Change)
        .slice(0, limit);
}

/**
 * Get most active by volume
 */
export async function getMostActiveByVolume(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .sort((a, b) => b.Volume - a.Volume)
        .slice(0, limit);
}

/**
 * Get most active by value
 */
export async function getMostActiveByValue(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .sort((a, b) => b.Value - a.Value)
        .slice(0, limit);
}

/**
 * Get stocks with foreign net buy
 */
export async function getForeignNetBuy(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .filter(s => s.ForeignBuy > s.ForeignSell)
        .map(s => ({ ...s, ForeignNet: s.ForeignBuy - s.ForeignSell }))
        .sort((a, b) => (b as StockSummaryItem & { ForeignNet: number }).ForeignNet - (a as StockSummaryItem & { ForeignNet: number }).ForeignNet)
        .slice(0, limit);
}

/**
 * Get stocks with foreign net sell
 */
export async function getForeignNetSell(date: string = '', limit: number = 10): Promise<StockSummaryItem[]> {
    const data = await getStockSummary(date);
    return data.data
        .filter(s => s.ForeignSell > s.ForeignBuy)
        .map(s => ({ ...s, ForeignNet: s.ForeignSell - s.ForeignBuy }))
        .sort((a, b) => (b as StockSummaryItem & { ForeignNet: number }).ForeignNet - (a as StockSummaryItem & { ForeignNet: number }).ForeignNet)
        .slice(0, limit);
}

/**
 * Get a specific stock's summary
 */
export async function getStockByCode(stockCode: string, date: string = ''): Promise<StockSummaryItem | null> {
    const data = await getStockSummary(date);
    return data.data.find(s => s.StockCode === stockCode.toUpperCase()) || null;
}
