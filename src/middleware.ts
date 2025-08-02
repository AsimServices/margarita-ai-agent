import { clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple in-memory rate limiting
const rateLimit = {
    windowMs: 60 * 1000, // 1 minute
    max: 20, // limit each IP to 20 requests per windowMs
    message: 'Too many requests, please try again later.',
};

// Store for rate limiting
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();

function customMiddleware(request: NextRequest) {
    const response = NextResponse.next();

    // Add CORS headers
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    response.headers.set(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // Handle OPTIONS request
    if (request.method === 'OPTIONS') {
        return new NextResponse(null, { status: 200, headers: response.headers });
    }

    // Only apply rate limiting to API routes
    if (request.nextUrl.pathname.startsWith('/api/')) {
        const ip = request.headers.get('x-forwarded-for') || 'unknown';
        const now = Date.now();

        // Get or initialize rate limit data for this IP
        let rateLimitData = ipRequestCounts.get(ip);
        if (!rateLimitData || rateLimitData.resetTime < now) {
            rateLimitData = { count: 0, resetTime: now + rateLimit.windowMs };
            ipRequestCounts.set(ip, rateLimitData);
        }

        // Increment request count
        rateLimitData.count++;

        // Check if rate limit exceeded
        if (rateLimitData.count > rateLimit.max) {
            return new NextResponse(JSON.stringify({ error: rateLimit.message }), {
                status: 429,
                headers: {
                    'Content-Type': 'application/json',
                    'Retry-After': String(Math.ceil((rateLimitData.resetTime - now) / 1000)),
                },
            });
        }
    }

    return response;
}

// Combine Clerk middleware with custom middleware
export default clerkMiddleware((auth, req) => {
    // Run custom middleware logic
    return customMiddleware(req);
});

export const config = {
    matcher: [
        // Skip Next.js internals and all static files, unless found in search params
        "/((?!_next|[^?]*\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
        // Always run for API routes
        "/(api|trpc)(.*)",
    ],
};