// Utility functions for calculating weekly metrics from historical data
import { DailyBrokerSummary, StockWeeklyHistory, WEEKLY_HISTORY } from './weeklyData';

/**
 * Calculate percentage change from first day to last day of the week
 */
export function calculateWeeklyChange(history: DailyBrokerSummary[]): number {
    if (history.length < 2) return 0;
    const firstPrice = history[0].close;
    const lastPrice = history[history.length - 1].close;
    return Number((((lastPrice - firstPrice) / firstPrice) * 100).toFixed(2));
}

/**
 * Count consecutive days of foreign net buy (from most recent)
 */
export function calculateConsecutiveForeignBuyDays(history: DailyBrokerSummary[]): number {
    let count = 0;
    // Start from the most recent day and go backwards
    for (let i = history.length - 1; i >= 0; i--) {
        if (history[i].foreignNetVal > 0) {
            count++;
        } else {
            break; // Stop counting when we hit a non-buy day
        }
    }
    return count;
}

/**
 * Find the broker that was top buyer most frequently
 */
export function getWeeklyTopBuyer(history: DailyBrokerSummary[]): { code: string; days: number } {
    const buyerCount: Record<string, number> = {};

    history.forEach(day => {
        const code = day.topBuyer.code;
        buyerCount[code] = (buyerCount[code] || 0) + 1;
    });

    let maxBuyer = { code: '', days: 0 };
    Object.entries(buyerCount).forEach(([code, days]) => {
        if (days > maxBuyer.days) {
            maxBuyer = { code, days };
        }
    });

    return maxBuyer;
}

/**
 * Calculate weekly volume ratio (today's volume vs weekly average)
 */
export function calculateWeeklyVolumeRatio(history: DailyBrokerSummary[], todayVolume: number): number {
    if (history.length === 0) return 1;
    const avgVolume = history.reduce((sum, day) => sum + day.volume, 0) / history.length;
    return Number((todayVolume / avgVolume).toFixed(2));
}

/**
 * Get total foreign net flow for the week
 */
export function getWeeklyForeignTotal(history: DailyBrokerSummary[]): number {
    return history.reduce((sum, day) => sum + day.foreignNetVal, 0);
}

/**
 * Get weekly high price
 */
export function getWeeklyHigh(history: DailyBrokerSummary[]): number {
    return Math.max(...history.map(day => day.high));
}

/**
 * Get weekly low price
 */
export function getWeeklyLow(history: DailyBrokerSummary[]): number {
    return Math.min(...history.map(day => day.low));
}

/**
 * Calculate average daily volume over the week
 */
export function getAvgDailyVolume(history: DailyBrokerSummary[]): number {
    if (history.length === 0) return 0;
    return Math.round(history.reduce((sum, day) => sum + day.volume, 0) / history.length);
}

/**
 * Build complete weekly history object for a stock
 */
export function buildWeeklyHistory(stockCode: string): StockWeeklyHistory | null {
    const dailyData = WEEKLY_HISTORY[stockCode];
    if (!dailyData || dailyData.length === 0) return null;

    const topBuyer = getWeeklyTopBuyer(dailyData);

    return {
        stockCode,
        dailyData,
        weeklyChange: calculateWeeklyChange(dailyData),
        weeklyHigh: getWeeklyHigh(dailyData),
        weeklyLow: getWeeklyLow(dailyData),
        weeklyForeignNetTotal: getWeeklyForeignTotal(dailyData),
        consecutiveForeignBuyDays: calculateConsecutiveForeignBuyDays(dailyData),
        weeklyTopBuyer: topBuyer.code,
        weeklyTopBuyerConsistency: topBuyer.days,
        avgDailyVolume: getAvgDailyVolume(dailyData),
    };
}

/**
 * Get all weekly metrics for all stocks
 */
export function getAllWeeklyMetrics(): Record<string, StockWeeklyHistory> {
    const result: Record<string, StockWeeklyHistory> = {};

    Object.keys(WEEKLY_HISTORY).forEach(stockCode => {
        const history = buildWeeklyHistory(stockCode);
        if (history) {
            result[stockCode] = history;
        }
    });

    return result;
}

// Pre-computed weekly metrics for all stocks
export const STOCK_WEEKLY_METRICS = getAllWeeklyMetrics();
