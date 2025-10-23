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
  