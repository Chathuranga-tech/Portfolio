# EmailJS Setup Instructions

To make the contact form work, you need to set up EmailJS:

## 1. Create EmailJS Account
- Go to [EmailJS](https://www.emailjs.com/) and create a free account
- Verify your email address

## 2. Create Email Service
- In EmailJS dashboard, go to "Email Services"
- Add a new service (Gmail, Outlook, or other email provider)
- Note down the Service ID

## 3. Create Email Template
- Go to "Email Templates"
- Create a new template with variables:
  - `{{from_name}}` - Sender's name
  - `{{from_email}}` - Sender's email
  - `{{message}}` - Sender's message
- Note down the Template ID

## 4. Get User ID
- In EmailJS dashboard, go to "Account" → "API Keys"
- Copy your Public Key (User ID)

## 5. Set Environment Variables
Create a `.env` file in your project root with:

```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_USER_ID=your_user_id_here
```

## 6. For Vercel Deployment
Add these environment variables in your Vercel project settings:
- Go to your project in Vercel dashboard
- Settings → Environment Variables
- Add each variable with the same names

## 7. Test the Form
- Start your development server
- Fill out the contact form
- Submit and check if you receive the email

## Important Notes
- Never commit your `.env` file to version control
- The `.env` file should be in your `.gitignore`
- Environment variables must start with `REACT_APP_` to work in Create React App

