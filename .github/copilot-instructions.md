# NestJS SMTP Email Integration Project

A complete NestJS application demonstrating Google SMTP email functionality using @nestjs-modules/mailer and nodemailer.

## Project Features
✅ Gmail SMTP configuration with App Password authentication
✅ Mail service with multiple email types (welcome, password reset, custom)
✅ Handlebars email templates with responsive design
✅ Authentication controller with email integration examples
✅ Environment-based configuration
✅ Comprehensive error handling
✅ Email attachments support

## Project Structure
- `src/mail/` - Mail module and service for email operations
- `src/auth/` - Authentication controller with email integration examples
- `templates/` - Handlebars email templates (welcome, password reset)
- Environment configuration for Gmail SMTP (.env.example)
- Complete documentation and setup instructions

## Development Guidelines
- Use Gmail App Password for authentication (not regular password)
- Follow NestJS best practices for modules and services
- Implement proper error handling for email operations
- Use environment variables for sensitive configuration
- Test email functionality with provided API endpoints

## Setup Requirements
1. Enable 2-Factor Authentication on Gmail account
2. Generate Gmail App Password 
3. Copy .env.example to .env and configure credentials
4. Install dependencies with `npm install`
5. Run with `npm run start:dev`

## API Endpoints Available
- POST /auth/register - Register user and send welcome email
- POST /auth/forgot-password - Send password reset email
- POST /auth/send-welcome-template - Send template-based welcome email
- POST /auth/send-password-reset-template - Send template-based reset email
- POST /auth/send-custom-email - Send custom HTML email
- POST /auth/send-email-with-attachment - Send email with attachment