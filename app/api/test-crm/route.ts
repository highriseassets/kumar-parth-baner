import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    // Check if API key is available
    const apiKey = process.env.SELLDO_API_KEY;
    
    return NextResponse.json({
      hasApiKey: !!apiKey,
      apiKeyLength: apiKey ? apiKey.length : 0,
      environment: process.env.NODE_ENV,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Test failed', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name = 'Test User', phone = '9999999999' } = body;

    console.log('TEST CRM API - Testing with data:', { name, phone });

    // Check if API key is available
    const apiKey = process.env.SELLDO_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'SELLDO_API_KEY is not set in environment variables' },
        { status: 500 }
      );
    }

    // Test different API endpoint formats
    const endpoints = [
      'https://app.sell.do/api/leads/create',
      'https://app.sell.do/api/leads/create.json',
      'https://api.sell.do/leads/create',
    ];

    const results = [];

    for (const endpoint of endpoints) {
      try {
        console.log(`TEST CRM API - Testing endpoint: ${endpoint}`);
        
        const payload = {
          'sell_do[form][lead][name]': name,
          'sell_do[form][lead][phone]': phone,
          'api_key': apiKey,
        };

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams(payload),
        });

        const responseText = await response.text();
        
        results.push({
          endpoint,
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries()),
          body: responseText,
          success: response.ok,
        });

        console.log(`TEST CRM API - ${endpoint} responded with:`, {
          status: response.status,
          body: responseText.substring(0, 200) + (responseText.length > 200 ? '...' : '')
        });

      } catch (error) {
        results.push({
          endpoint,
          error: error instanceof Error ? error.message : String(error),
          success: false,
        });
      }
    }

    return NextResponse.json({
      message: 'CRM API test completed',
      results,
      testData: { name, phone },
    });

  } catch (error) {
    console.error('TEST CRM API - Error:', error);
    return NextResponse.json(
      { error: 'Test failed', details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
