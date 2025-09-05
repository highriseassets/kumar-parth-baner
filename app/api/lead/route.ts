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

    // Try multiple payload formats - Sell.do API might expect different parameter names
    const payloadFormats = [
      // Format 1: Original nested format
      {
        'sell_do[form][lead][name]': name,
        'sell_do[form][lead][phone]': phone,
        ...(email && { 'sell_do[form][lead][email]': email }),
        api_key: apiKey,
      },
      // Format 2: Simple format
      {
        name: name,
        phone: phone,
        ...(email && { email: email }),
        api_key: apiKey,
      },
      // Format 3: Lead object format
      {
        lead: {
          name: name,
          phone: phone,
          ...(email && { email: email }),
        },
        api_key: apiKey,
      }
    ];

    const endpoints = [
      'https://app.sell.do/api/leads/create',
      'https://app.sell.do/api/leads/create.json'
    ];

    let sellDoResponse;
    let lastError;

    // Try different combinations of endpoints and payload formats
    for (const endpoint of endpoints) {
      for (let i = 0; i < payloadFormats.length; i++) {
        const payload = payloadFormats[i];
        
        console.log(`CRM API - Trying endpoint: ${endpoint}, format ${i + 1}:`, {
          ...payload,
          api_key: '[REDACTED]' // Don't log the actual API key
        });

        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(i === 2 ? { 
              ...payload.lead, 
              api_key: payload.api_key 
            } : payload as Record<string, string>),
          });

          if (response.ok) {
            sellDoResponse = response;
            console.log(`CRM API - Success with endpoint: ${endpoint}, format ${i + 1}`);
            break;
          } else {
            const errorText = await response.text();
            console.log(`CRM API - Failed with endpoint: ${endpoint}, format ${i + 1}, status: ${response.status}, response: ${errorText}`);
            lastError = { endpoint, format: i + 1, status: response.status, response: errorText };
          }
        } catch (error) {
          console.log(`CRM API - Error with endpoint: ${endpoint}, format ${i + 1}:`, error);
          lastError = { endpoint, format: i + 1, error: error instanceof Error ? error.message : String(error) };
        }
      }
      
      if (sellDoResponse?.ok) break;
    }

    // If no successful response, use the last attempted response for error handling
    if (!sellDoResponse) {
      console.error('CRM API - All endpoint/format combinations failed. Last error:', lastError);
      return NextResponse.json(
        { 
          error: 'Failed to create lead in CRM - all formats tried',
          details: lastError
        },
        { status: 500 }
      );
    }

    console.log('CRM API - Sell.do response status:', sellDoResponse.status);
    console.log('CRM API - Sell.do response headers:', Object.fromEntries(sellDoResponse.headers.entries()));

    const responseText = await sellDoResponse.text();
    console.log('CRM API - Sell.do response body:', responseText);

    if (!sellDoResponse.ok) {
      console.error('CRM API - Sell.do API error. Status:', sellDoResponse.status, 'Response:', responseText);
      return NextResponse.json(
        { 
          error: 'Failed to create lead in CRM',
          details: responseText,
          status: sellDoResponse.status
        },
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
