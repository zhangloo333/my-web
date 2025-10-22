# Resend Email Integration Setup

This guide will help you set up the Resend API for the contact form email functionality.

## Prerequisites

1. Sign up for a free account at [Resend](https://resend.com)
2. Get your API key from the [API Keys page](https://resend.com/api-keys)

## Environment Variables Setup

Create a `.env.local` file in the root directory of your project with the following variables:

```env
# Resend API Configuration
RESEND_API_KEY=your_resend_api_key_here

# Email Configuration
RESEND_FROM_EMAIL=onboarding@resend.dev
RESEND_TO_EMAIL=zhangloo333@gmail.com
```

### Variable Descriptions

- **RESEND_API_KEY**: Your Resend API key (get it from https://resend.com/api-keys)
- **RESEND_FROM_EMAIL**: The email address you want to send from (must be verified in Resend)
  - For testing, you can use `onboarding@resend.dev` (Resend's default test email)
  - For production, you'll need to verify your own domain
- **RESEND_TO_EMAIL**: Your email address where you want to receive contact form submissions

## Domain Verification (For Production)

To use your own email domain instead of `onboarding@resend.dev`:

1. Go to [Resend Domains](https://resend.com/domains)
2. Click "Add Domain"
3. Follow the instructions to verify your domain via DNS records
4. Once verified, update the `RESEND_FROM_EMAIL` in your `.env.local` file

Example:
```env
RESEND_FROM_EMAIL=noreply@yourdomain.com
```

## Testing

1. Make sure your `.env.local` file is created with the correct values
2. Restart your development server: `npm run dev`
3. Navigate to the contact page
4. Fill out the form and submit
5. Check your email inbox (the one specified in `RESEND_TO_EMAIL`)

## API Route

The email sending functionality is handled by the API route at:
```
/app/api/send-email/route.ts
```

## Features

- ✅ HTML formatted emails with contact form data
- ✅ Reply-to field set to the sender's email for easy responses
- ✅ Error handling and validation
- ✅ Environment variable configuration
- ✅ Secure API key management

## Troubleshooting

### Email not sending?
1. Check that your `.env.local` file exists and has the correct API key
2. Restart your development server after adding/updating environment variables
3. Check the browser console and terminal for error messages
4. Verify your API key is valid at [Resend API Keys](https://resend.com/api-keys)

### Using the test email domain
- The `onboarding@resend.dev` email can only send to verified email addresses during development
- For production, you must verify your own domain

### Rate limits
- Free tier: 100 emails per day
- Check [Resend Pricing](https://resend.com/pricing) for more details

## Security Notes

- Never commit your `.env.local` file to git (it's already in `.gitignore`)
- Never expose your API key in client-side code
- The API route runs server-side, keeping your API key secure

