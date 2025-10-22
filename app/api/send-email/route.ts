import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

interface AutoReplyEmailTemplateProps {
  name: string;
  subject: string;
}

export const autoReplyEmailTemplate = ({name, subject}: AutoReplyEmailTemplateProps)=>{
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #f5f5f5;">
      <div style="font-family: 'Arial', 'Helvetica', sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #2981E3, #8033CC); padding: 40px 30px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 600;">Message Received!</h1>
        </div>
        
        <!-- Content -->
        <div style="padding: 40px 30px;">
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
            Hi <strong>${name}</strong>,
          </p>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
            Thank you for reaching out! I've received your message regarding "<strong>${subject}</strong>" and I appreciate you taking the time to contact me.
          </p>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
            I'll review your message and get back to you as soon as possible. Typically, I respond within 24-48 hours.
          </p>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
            If your matter is urgent, you can also reach me directly at <a href="mailto:zhanglee666@gmail.com" style="color: #2981E3; text-decoration: none;">zhanglee666@gmail.com</a>.
          </p>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 30px 0 0 0;">
            Best regards,<br>
            <strong style="color: #2981E3;">Lei Zhang</strong>
          </p>
        </div>
        
        <!-- Footer -->
        <div style="background-color: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
          <p style="color: #6c757d; font-size: 14px; margin: 0 0 10px 0;">
            This is an automated confirmation email.
          </p>
          <p style="color: #6c757d; font-size: 12px; margin: 0;">
            © ${new Date().getFullYear()} Lei Zhang. All rights reserved.
          </p>
        </div>
        
      </div>
    </body>
    </html>
  `
};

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
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
      to: process.env.RESEND_TO_EMAIL || 'zhanglee666@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: htmlContent,
      replyTo: email, // Allow replying directly to the sender
    });

    // Send auto-reply to the sender (confirmation email)
    const autoReplyEmail = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev',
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

