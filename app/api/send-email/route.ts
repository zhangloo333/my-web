import { autoReplyEmailTemplate } from '@/app/utils/emailTemplate';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: NextRequest) {
  try {
    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      console.error('❌ RESEND_API_KEY is not set in environment variables');
      return NextResponse.json(
        { 
          error: 'Email service is not configured.',
          hint: 'Please create a .env.local file with RESEND_API_KEY=your_api_key'
        },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Create HTML email content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact For the Job</h2>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 10px 0;"><strong>From:</strong> ${name}</p>
          <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
          <p style="margin: 10px 0;"><strong>Subject:</strong> ${subject}</p>
        </div>
        <div style="margin: 20px 0;">
          <h3 style="color: #333;">Message:</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
      </div>
    `;

    // Send email using Resend
    const notificationEmail = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@bright-horizons.us',
      to: process.env.RESEND_TO_EMAIL || 'zhanglee666@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: htmlContent,
    });

    // Send auto-reply to the sender (confirmation email)
    const autoReplyEmail = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@bright-horizons.us',
      to: email,
      subject: `Re: ${subject} - Message Received`,
      html: autoReplyEmailTemplate({ name, subject }),
    });

    return NextResponse.json(
      { 
        message: 'Emails sent successfully', 
        notification: notificationEmail,
        autoReply: autoReplyEmail
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

