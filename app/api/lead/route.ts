import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, ip_address } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // Create lead in Sell.do CRM
    const sellDoResponse = await fetch('https://app.sell.do/api/leads/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'sell_do[form][lead][name]': name,
        'sell_do[form][lead][phone]': phone,
        ...(email && { 'sell_do[form][lead][email]': email }),
        api_key: process.env.SELLDO_API_KEY || '',
      }),
    });

    if (!sellDoResponse.ok) {
      console.error('Sell.do API error:', await sellDoResponse.text());
      return NextResponse.json(
        { error: 'Failed to create lead in CRM' },
        { status: 500 }
      );
    }

    const sellDoData = await sellDoResponse.json();

    return NextResponse.json({
      success: true,
      message: 'Lead created successfully',
      data: sellDoData,
    });
  } catch (error) {
    console.error('Lead creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
