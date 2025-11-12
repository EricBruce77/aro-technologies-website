import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, companyWebsite, message } = body;

    // Validate required fields
    if (!name || !email || !companyWebsite || !message) {
      return NextResponse.json(
        { error: 'Name, email, company website, and message are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      const url = new URL(companyWebsite);
      if (!url.protocol.startsWith('http')) {
        throw new Error('Invalid protocol');
      }
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid website URL format. Please include http:// or https://' },
        { status: 400 }
      );
    }

    // Send form data to n8n webhook
    const webhookUrl = 'https://ericbruce.app.n8n.cloud/webhook/2be51dba-5655-4228-a9a6-8a34496c9d58';

    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || '',
        companyWebsite,
        message,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!webhookResponse.ok) {
      console.error('n8n webhook error:', await webhookResponse.text());
      return NextResponse.json(
        { error: 'Failed to process your request. Please try again or contact us directly.' },
        { status: 500 }
      );
    }

    console.log('Contact form submission sent to n8n:', {
      name,
      email,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: 'Thank you for your inquiry! We will get back to you shortly.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request. Please try again later.' },
      { status: 500 }
    );
  }
}
