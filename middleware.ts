import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  // Get IP address using the same method as the lead form
  let ip = "unknown";
  
  // First try headers (for server-side detection)
  const forwardedFor = req.headers.get("x-forwarded-for");
  const realIp = req.headers.get("x-real-ip");
  const cfConnectingIp = req.headers.get("cf-connecting-ip");
  
  if (forwardedFor) {
    ip = forwardedFor.split(",")[0].trim();
  } else if (realIp) {
    ip = realIp.trim();
  } else if (cfConnectingIp) {
    ip = cfConnectingIp.trim();
  }
  
  // Log the detected IP for debugging
  console.log(`Middleware detected IP: ${ip} from headers:`, {
    'x-forwarded-for': forwardedFor,
    'x-real-ip': realIp,
    'cf-connecting-ip': cfConnectingIp
  });

  // Load blocked IPs from file
  let blockedIps: string[] = [];
  try {
    const fs = require('fs');
    const path = require('path');
    const blockedIpsFile = path.join(process.cwd(), 'lib', 'blocked-ips.json');
    const fileContent = fs.readFileSync(blockedIpsFile, 'utf-8');
    const blockedData = JSON.parse(fileContent);
    blockedIps = blockedData.blocked_ips || [];
  } catch (error) {
    // Fallback to hardcoded list if file doesn't exist
    blockedIps = ["122.170.195.33"];
    console.log('Could not load blocked IPs file, using fallback list');
  }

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
