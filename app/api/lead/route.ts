import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, ip_address } = body;

    console.log('CRM API - Received data:', { name, phone, email, ip_address });

    if (!name || !phone) {
      console.log('CRM API - Missing required fields:', { name: !!name, phone: !!phone });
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

    console.log('CRM API - API key found, length:', apiKey.length);

    // Prepare payload for Sell.do CRM
    const payload = {
      'sell_do[form][lead][name]': name,
      'sell_do[form][lead][phone]': phone,
      'sell_do[form][lead][project_id]':'Kumar Parth',
      'sell_do[form][lead][project_name]':'Kumar Parth',
      'sell_do[form][lead][source]':'Website',
      'sell_do[form][lead][sub_source]':'Google Ads',
      'sell_do[form][srd]':'695b2cb62f31c683e1e53d4b',
      ...(email && { 'sell_do[form][lead][email]': email }),
      api_key: apiKey,
    };

    console.log('CRM API - Sending payload to Sell.do:', {
      ...payload,
      api_key: '[REDACTED]' // Don't log the actual API key
    });

    // Create lead in Sell.do CRM
    const sellDoResponse = await fetch('https://app.sell.do/api/leads/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams(payload),
    });

    console.log('CRM API - Response status:', sellDoResponse.status);
    console.log('CRM API - Response headers:', Object.fromEntries(sellDoResponse.headers.entries()));

    const responseText = await sellDoResponse.text();
    console.log('CRM API - Response body:', responseText);

    if (!sellDoResponse.ok) {
      console.error('CRM API - Sell.do API error. Status:', sellDoResponse.status, 'Response:', responseText);
      return NextResponse.json(
        { error: 'Failed to create lead in CRM', details: responseText, status: sellDoResponse.status },
        { status: 500 }
      );
    }

    let sellDoData;
    try {
      sellDoData = JSON.parse(responseText);
    } catch (parseError) {
      console.log('CRM API - Response is not JSON, treating as success. Response:', responseText);
      sellDoData = { message: responseText };
    }

    console.log('CRM API - Lead created successfully:', sellDoData);

    return NextResponse.json({
      success: true,
      message: 'Lead created successfully',
      data: sellDoData,
    });
  } catch (error) {
    console.error('CRM API - Lead creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
