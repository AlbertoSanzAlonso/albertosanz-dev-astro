# EmailJS Setup Guide

This guide will help you configure EmailJS for the contact form in your portfolio.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email
5. Copy the **Service ID** (you'll need this later)

## Step 3: Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Set up your template with these variables:
   ```
   From: {{from_name}} ({{from_email}})
   
   Message:
   {{message}}
   ```
4. Set the recipient email to: `albertosanzdev@gmail.com`
5. Copy the **Template ID** (you'll need this later)

## Step 4: Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** in the API Keys section
3. Copy the **Public Key** (you'll need this later)

## Step 5: Update Contact Component

Open `src/pages/Contact.tsx` and find these lines (around line 18-20):

```typescript
const serviceId = 'YOUR_SERVICE_ID'; // Replace with your EmailJS service ID
const templateId = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS template ID
const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS public key
```

Replace the placeholder values with your actual credentials:

```typescript
const serviceId = 'service_abc123'; // Your actual service ID
const templateId = 'template_xyz789'; // Your actual template ID
const publicKey = 'your_public_key_here'; // Your actual public key
```

## Step 6: Test the Form

1. Run your development server: `npm run dev`
2. Navigate to the Contact page
3. Fill out the form and submit
4. Check your email inbox for the message

## Troubleshooting

### Form not sending
- Double-check all three credentials (Service ID, Template ID, Public Key)
- Make sure your email service is properly connected in EmailJS dashboard
- Check the browser console for error messages

### Email not received
- Check your spam folder
- Verify the recipient email in your EmailJS template
- Make sure your email service is active

### Rate limiting
- Free EmailJS accounts have a limit of 200 emails/month
- Consider upgrading if you need more

## Template Variables Reference

The contact form sends these variables to EmailJS:
- `from_name`: The sender's name from the form
- `from_email`: The sender's email from the form
- `message`: The message content from the form
- `to_email`: Your email (albertosanzdev@gmail.com)

Make sure your EmailJS template uses these variable names!

## Additional Resources

- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS React Guide](https://www.emailjs.com/docs/examples/reactjs/)
