// API Route: GET /api/idx/stock-summary
import { NextRequest, NextResponse } from 'next/server';
import {
    getStockSummary,
    getTopGainers,
    getTopLosers,
    getMostActiveByVolume,
    getMostActiveByValue,
    getForeignNetBuy,
    getForeignNetSell,
    getStockByCode
} from '@/lib/idx/stockSummary';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const date = searchParams.get('date') || '';
        const type = searchParams.get('type') || 'all';
        const limit = parseInt(searchParams.get('limit') || '10');
        const code = searchParams.get('code') || '';

        let data;

        // If specific stock code is requested
        if (code) {
            data = await getStockByCode(code, date);
            return NextResponse.json({
                success: true,
                date: date || 'latest',
                stockCode: code.toUpperCase(),
                data,
            });
        }

        switch (type) {
            case 'top-gainers':
                data = await getTopGainers(date, limit);
                break;
            case 'top-losers':
                data = await getTopLosers(date, limit);
                break;
            case 'most-active-volume':
                data = await getMostActiveByVolume(date, limit);
                break;
            case 'most-active-value':
                data = await getMostActiveByValue(date, limit);
                break;
            case 'foreign-buy':
                data = await getForeignNetBuy(date, limit);
                break;
            case 'foreign-sell':
                data = await getForeignNetSell(date, limit);
                break;
            case 'all':
            default:
                data = await getStockSummary(date);
                break;
        }

        return NextResponse.json({
            success: true,
            date: date || 'latest',
            type,
            data,
        });
    } catch (error) {
        console.error('[API] Stock summary error:', error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Failed to fetch stock summary',
            },
            { status: 500 }
        );
    }
}
