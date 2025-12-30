// IDX Fetch Utility with caching, rate limiting, and retry logic
// Ported from idx-bei library

interface CacheEntry {
    data: unknown;
    expiry: number;
}

// In-memory cache with TTL
const cache = new Map<string, CacheEntry>();
const DEFAULT_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Rate limiting configuration
const rateLimitConfig = {
    maxRequests: 5,
    timeWindow: 1000, // 1 second
    requestQueue: Array<() => void>(),
    processing: false,
    lastRequestTime: 0,
};

/**
 * Sleep utility
 */
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Generate cache key from URL
 */
function generateCacheKey(url: string): string {
    return url;
}

/**
 * Calculate exponential backoff with jitter
 */
function calculateBackoff(retryCount: number, baseDelay: number): number {
    const expBackoff = baseDelay * Math.pow(2, retryCount);
    const jitter = Math.random() * 0.5 * expBackoff;
    return Math.min(expBackoff + jitter, 30000); // Cap at 30 seconds
}

/**
 * Wait for rate limit queue
 */
async function waitForRateLimit(): Promise<void> {
    const now = Date.now();
    const timeSinceLastRequest = now - rateLimitConfig.lastRequestTime;

    if (timeSinceLastRequest < rateLimitConfig.timeWindow / rateLimitConfig.maxRequests) {
        await sleep(rateLimitConfig.timeWindow / rateLimitConfig.maxRequests - timeSinceLastRequest);
    }

    rateLimitConfig.lastRequestTime = Date.now();
}

/**
 * Default headers for IDX requests - must mimic real browser
 */
const DEFAULT_HEADERS = {
    "accept": "application/json, text/plain, */*",
    "accept-language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "origin": "https://www.idx.co.id",
    "sec-ch-ua": '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"Windows"',
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
};

/**
 * Perform fetch request to IDX API
 */
async function performFetch(url: string, referrer: string): Promise<unknown> {
    const response = await fetch(url, {
        method: "GET",
        headers: {
            ...DEFAULT_HEADERS,
            "referer": referrer,
        },
        cache: "no-store",
    });

    if (!response.ok) {
        const error = new Error(`IDX API error: ${response.status} ${response.statusText}`);
        (error as Error & { status: number }).status = response.status;
        throw error;
    }

    return response.json();
}

/**
 * Enhanced fetch utility with caching, retry logic, and rate limiting
 */
export async function fetchIDX(
    url: string,
    referrer: string,
    options: {
        useCache?: boolean;
        ttl?: number;
        maxRetries?: number;
        baseDelay?: number;
    } = {}
): Promise<unknown> {
    const {
        useCache = true,
        ttl = DEFAULT_CACHE_TTL,
        maxRetries = 3,
        baseDelay = 1000,
    } = options;

    const cacheKey = generateCacheKey(url);

    // Check cache
    if (useCache && cache.has(cacheKey)) {
        const entry = cache.get(cacheKey)!;
        if (entry.expiry > Date.now()) {
            console.log(`[IDX] Cache hit: ${url}`);
            return entry.data;
        }
        cache.delete(cacheKey);
    }

    // Wait for rate limit
    await waitForRateLimit();

    // Retry loop
    let retryCount = 0;
    let lastError: Error | null = null;

    while (retryCount <= maxRetries) {
        try {
            console.log(`[IDX] Fetching: ${url}`);
            const data = await performFetch(url, referrer);

            // Cache successful response
            if (useCache) {
                cache.set(cacheKey, {
                    data,
                    expiry: Date.now() + ttl,
                });
            }

            return data;
        } catch (error) {
            lastError = error as Error;
            const status = (error as Error & { status?: number }).status;

            // Don't retry client errors except 429
            if (status && status >= 400 && status < 500 && status !== 429) {
                break;
            }

            if (retryCount >= maxRetries) {
                break;
            }

            const delay = calculateBackoff(retryCount, baseDelay);
            console.warn(`[IDX] Retry ${retryCount + 1}/${maxRetries} after ${delay}ms`);
            await sleep(delay);
            retryCount++;
        }
    }

    console.error(`[IDX] Failed after ${retryCount} retries:`, lastError);
    throw lastError;
}

/**
 * Clear the cache
 */
export function clearCache(): void {
    cache.clear();
    console.log("[IDX] Cache cleared");
}

/**
 * Get cache stats
 */
export function getCacheStats(): { size: number; keys: string[] } {
    return {
        size: cache.size,
        keys: Array.from(cache.keys()),
    };
}
