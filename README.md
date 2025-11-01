# NestJS SMTP Email Integration

A complete NestJS application demonstrating Google SMTP email integration using `@nestjs-modules/mailer` and `nodemailer`.

## Features

- ✅ Gmail SMTP configuration
- ✅ Email service with multiple email types
- ✅ Handlebars email templates
- ✅ Welcome emails
- ✅ Password reset emails
- ✅ Custom HTML emails
- ✅ Email attachments support
- ✅ Environment-based configuration
- ✅ Error handling

## Project Structure

```
src/
├── auth/
│   └── auth.controller.ts      # Authentication controller with email examples
├── mail/
│   ├── mail.module.ts          # Mail module configuration
│   └── mail.service.ts         # Mail service with email methods
├── app.module.ts               # Main application module
└── main.ts                     # Application entry point

templates/
├── welcome.hbs                 # Welcome email template
└── password-reset.hbs          # Password reset email template
```

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <your-repo-url>
cd nestjs-smtp-email

# Install dependencies
npm install
```

### 2. Configure Gmail SMTP

#### Step 1: Enable 2-Factor Authentication
1. Go to your [Google Account settings](https://myaccount.google.com/)
2. Navigate to Security → 2-Step Verification
3. Enable 2-Factor Authentication if not already enabled

#### Step 2: Generate App Password
1. Go to Security → 2-Step Verification → App passwords
2. Select "Mail" as the app
3. Generate a 16-character app password
4. Copy this password (you won't see it again)

#### Step 3: Environment Configuration
1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your credentials:
   ```env
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your-16-character-app-password
   APP_PORT=3000
   NODE_ENV=development
   ```

### 3. Run the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will start on `http://localhost:3000`

## API Endpoints

### Authentication & Email Examples

#### 1. Register User (Sends Welcome Email)
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "password123"
}
```

#### 2. Forgot Password (Sends Reset Email)
```http
POST /auth/forgot-password
Content-Type: application/json

{
  "email": "user@example.com"
}
```

#### 3. Send Welcome Email with Template
```http
POST /auth/send-welcome-template
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe"
}
```

#### 4. Send Password Reset with Template
```http
POST /auth/send-password-reset-template
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "John Doe"
}
```

#### 5. Send Custom Email
```http
POST /auth/send-custom-email
Content-Type: application/json

{
  "to": "user@example.com",
  "subject": "Custom Subject",
  "content": "<h1>Hello!</h1><p>This is a custom email.</p>",
  "useTemplate": false
}
```

#### 6. Send Email with Attachment
```http
POST /auth/send-email-with-attachment
Content-Type: application/json

{
  "to": "user@example.com",
  "subject": "Email with Attachment",
  "content": "<h1>Hello!</h1><p>Please find the attachment.</p>",
  "attachmentName": "document.txt"
}
```

## Email Templates

### Welcome Email Template
- Location: `templates/welcome.hbs`
- Variables: `{{name}}`, `{{appName}}`
- Features: Responsive design, call-to-action button

### Password Reset Email Template
- Location: `templates/password-reset.hbs`
- Variables: `{{name}}`, `{{resetUrl}}`
- Features: Security notices, expiry information

## Mail Service Methods

The `MailService` provides the following methods:

```typescript
// Basic HTML emails
sendWelcomeEmail(to: string, name: string): Promise<void>
sendPasswordResetEmail(to: string, resetToken: string): Promise<void>
sendCustomEmail(to: string, subject: string, content: string, isHtml?: boolean): Promise<void>

// Template-based emails
sendWelcomeEmailWithTemplate(to: string, name: string): Promise<void>
sendPasswordResetEmailWithTemplate(to: string, name: string, resetToken: string): Promise<void>

// Emails with attachments
sendEmailWithAttachment(to: string, subject: string, content: string, attachments: any[]): Promise<void>
```

## Testing the Application

### 1. Using cURL

```bash
# Test welcome email
curl -X POST http://localhost:3000/auth/send-welcome-template \\
  -H "Content-Type: application/json" \\
  -d '{"email": "your-test@email.com", "name": "Test User"}'

# Test password reset
curl -X POST http://localhost:3000/auth/send-password-reset-template \\
  -H "Content-Type: application/json" \\
  -d '{"email": "your-test@email.com", "name": "Test User"}'
```

### 2. Using Postman

Import the following collection or create requests manually using the API endpoints above.

## Configuration Details

### SMTP Settings
- **Host**: smtp.gmail.com
- **Port**: 587
- **Security**: STARTTLS (secure: false)
- **Authentication**: OAuth2 with App Password

### Template Engine
- **Engine**: Handlebars
- **Template Directory**: `./templates`
- **Supported Features**: Layouts, partials, helpers

## Error Handling

The application includes comprehensive error handling:

- **Email Service Errors**: Logged and re-thrown with descriptive messages
- **SMTP Connection Issues**: Handled gracefully with error responses
- **Template Rendering Errors**: Caught and logged
- **Environment Configuration**: Validates required environment variables

## Development Notes

### Adding New Email Templates

1. Create a new `.hbs` file in the `templates/` directory
2. Add template variables using `{{variableName}}`
3. Update the mail service to use the new template
4. Add a new controller method to test the template

### Customizing Email Styling

Edit the CSS in the template files to match your brand:
- Colors
- Fonts
- Layout
- Responsive design

### Security Considerations

- Never commit your `.env` file
- Use App Passwords, not regular passwords
- Regularly rotate your App Passwords
- Consider using OAuth2 for production applications
- Validate email addresses before sending

## Troubleshooting

### Common Issues

1. **"Authentication failed"**
   - Verify you're using an App Password, not your regular Gmail password
   - Ensure 2-Factor Authentication is enabled

2. **"Module not found" errors**
   - Run `npm install` to install dependencies
   - Check that all imports are correct

3. **Template not found**
   - Verify template files exist in the `templates/` directory
   - Check file permissions

4. **SMTP connection timeout**
   - Check your internet connection
   - Verify Gmail SMTP settings
   - Consider firewall or antivirus blocking

### Debug Mode

Enable debug logging by setting environment variables:

```env
NODE_ENV=development
DEBUG=nodemailer*
```

## Production Deployment

### Environment Variables

For production, set these environment variables:

```env
NODE_ENV=production
GMAIL_USER=your-production-email@gmail.com
GMAIL_APP_PASSWORD=your-production-app-password
APP_PORT=3000
```

### Performance Considerations

- Consider using a dedicated email service (SendGrid, AWS SES) for high volume
- Implement email queuing for bulk operations
- Add rate limiting to prevent abuse
- Monitor email delivery rates

## License

This project is [MIT licensed](LICENSE).

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the Gmail App Password setup
3. Verify your environment configuration
4. Open an issue with detailed error messages