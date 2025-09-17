import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const BLOCKED_IPS_FILE = path.join(process.cwd(), 'lib', 'blocked-ips.json');

export async function POST(request: NextRequest) {
  try {
    const { ip, reason } = await request.json();
    
    if (!ip) {
      return NextResponse.json({ error: 'IP address is required' }, { status: 400 });
    }

    // Read current blocked IPs
    let blockedData;
    try {
      const fileContent = await fs.readFile(BLOCKED_IPS_FILE, 'utf-8');
      blockedData = JSON.parse(fileContent);
    } catch (error) {
      // If file doesn't exist, create initial structure
      blockedData = { blocked_ips: [], last_updated: new Date().toISOString() };
    }

    // Add IP if not already blocked
    if (!blockedData.blocked_ips.includes(ip)) {
      blockedData.blocked_ips.push(ip);
      blockedData.last_updated = new Date().toISOString();
      
      // Write back to file
      await fs.writeFile(BLOCKED_IPS_FILE, JSON.stringify(blockedData, null, 2));
      
      console.log(`Blocked IP: ${ip} for reason: ${reason || 'fake lead'}`);
      
      return NextResponse.json({ 
        success: true, 
        message: `IP ${ip} has been blocked`,
        total_blocked: blockedData.blocked_ips.length
      });
    } else {
      return NextResponse.json({ 
        success: true, 
        message: `IP ${ip} is already blocked`,
        total_blocked: blockedData.blocked_ips.length
      });
    }
  } catch (error) {
    console.error('Error blocking IP:', error);
    return NextResponse.json({ error: 'Failed to block IP' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const fileContent = await fs.readFile(BLOCKED_IPS_FILE, 'utf-8');
    const blockedData = JSON.parse(fileContent);
    
    return NextResponse.json({
      blocked_ips: blockedData.blocked_ips,
      total_count: blockedData.blocked_ips.length,
      last_updated: blockedData.last_updated
    });
  } catch (error) {
    return NextResponse.json({ 
      blocked_ips: [], 
      total_count: 0, 
      last_updated: null 
    });
  }
}
