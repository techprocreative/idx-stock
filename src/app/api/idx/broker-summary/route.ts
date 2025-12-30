// API Route: GET /api/idx/broker-summary
import { NextRequest, NextResponse } from 'next/server';
import { getBrokerSummary, getTopBuyers, getTopSellers, getNetBuyers, getNetSellers } from '@/lib/idx/brokerSummary';
import { getMockBrokerSummary, MOCK_BROKER_DATA } from '@/lib/idx/mockBrokerData';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date') || '';
    const type = searchParams.get('type') || 'all';
    const limit = parseInt(searchParams.get('limit') || '10');
    const useMock = searchParams.get('mock') === 'true';

    // If mock mode is explicitly requested
    if (useMock) {
        return respondWithMock(date, type, limit, true);
    }

    try {
        let data;

        switch (type) {
            case 'top-buyers':
                data = await getTopBuyers(date, limit);
                break;
            case 'top-sellers':
                data = await getTopSellers(date, limit);
                break;
            case 'net-buyers':
                data = await getNetBuyers(date, limit);
                break;
            case 'net-sellers':
                data = await getNetSellers(date, limit);
                break;
            case 'all':
            default:
                data = await getBrokerSummary(date);
                break;
        }

        return NextResponse.json({
            success: true,
            date: date || 'latest',
            type,
            source: 'idx',
            data,
        });
    } catch (error) {
        console.error('[API] Broker summary error, falling back to mock:', error);

        // Fallback to mock data when IDX API fails (403, network error, etc.)
        return respondWithMock(date, type, limit, false);
    }
}

function respondWithMock(date: string, type: string, limit: number, explicitMock: boolean) {
    let data;
    const mockData = MOCK_BROKER_DATA;

    switch (type) {
        case 'top-buyers':
            data = mockData.filter(b => b.NetValue > 0)
                .sort((a, b) => b.BuyValue - a.BuyValue)
                .slice(0, limit);
            break;
        case 'top-sellers':
            data = mockData.sort((a, b) => b.SellValue - a.SellValue)
                .slice(0, limit);
            break;
        case 'net-buyers':
            data = mockData.filter(b => b.NetValue > 0)
                .sort((a, b) => b.NetValue - a.NetValue)
                .slice(0, limit);
            break;
        case 'net-sellers':
            data = mockData.filter(b => b.NetValue < 0)
                .sort((a, b) => a.NetValue - b.NetValue)
                .slice(0, limit);
            break;
        case 'all':
        default:
            data = getMockBrokerSummary();
            break;
    }

    return NextResponse.json({
        success: true,
        date: date || 'demo',
        type,
        source: 'mock',
        note: explicitMock
            ? 'Using demo data as requested'
            : 'IDX API unavailable, showing demo data',
        data,
    });
}
