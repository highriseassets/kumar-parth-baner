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

    // Check if API key is available
    const apiKey = process.env.SELLDO_API_KEY;
    if (!apiKey) {
      console.error('CRM API - SELLDO_API_KEY is not set in environment variables');
      return NextResponse.json(
        { error: 'CRM API key not configured' },
        { status: 500 }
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
        api_key: apiKey,
      }),
    });

    const responseText = await sellDoResponse.text();

    if (!sellDoResponse.ok) {
      console.error('Sell.do API error:', sellDoResponse.status, responseText);
      return NextResponse.json(
        { error: 'Failed to create lead in CRM', details: responseText },
        { status: 500 }
      );
    }

    let sellDoData;
    try {
      sellDoData = JSON.parse(responseText);
    } catch (parseError) {
      sellDoData = { message: responseText };
    }

    return NextResponse.json({
      success: true,
      message: 'Lead created successfully',
      data: sellDoData,
    });
  } catch (error) {
    console.error('Lead creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
