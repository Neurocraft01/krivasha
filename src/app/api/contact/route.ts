import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Simulate sending email (Console Log)
    console.log(`[Email Service] Sending email to ${email}...`);
    console.log(`Subject: Re: ${subject}`);
    console.log(`Body: Hi ${name}, thanks for contacting us. We have received your message: "${message}". We will get back to you shortly.`);

    // Return the message data so it can be stored client-side
    return NextResponse.json({ 
      message: 'Message sent successfully!',
      data: {
        id: Date.now().toString(),
        name,
        email,
        subject,
        message,
        status: 'new',
        createdAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
