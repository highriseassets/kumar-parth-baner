import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // Get IP address from various headers
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() || // Vercel/Cloudflare passes this
    req.headers.get("x-real-ip") || // Some proxies use this
    req.nextUrl.searchParams.get("ip") || // Fallback option
    "unknown";

  // Your blocked IPs list - add IP addresses you want to block
  const blockedIps = [
    "203.0.113.25",
    "198.51.100.42",
    // Add more IPs here as needed
  ];

  // Check if the current IP is in the blocked list
  if (blockedIps.includes(ip)) {
    console.log(`Blocked access from IP: ${ip}`);
    return new NextResponse("Access Denied", { status: 403 });
  }

  // Log the IP for monitoring (optional - remove if not needed)
  console.log(`Access granted for IP: ${ip}`);

  // Continue with the request
  return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
