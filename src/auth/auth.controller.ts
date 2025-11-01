import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from '../mail/mail.service';

export class RegisterDto {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export class ForgotPasswordDto {
  email: string;
}

export class TestEmailDto {
  to: string;
  subject: string;
  content: string;
  useTemplate?: boolean;
}

@Controller('auth')
export class AuthController {
  constructor(private readonly mailService: MailService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    try {
      // Your registration logic here
      const user = await this.createUser(registerDto);
      
      // Send welcome email
      await this.mailService.sendWelcomeEmail(
        user.email,
        user.firstName,
      );

      return { 
        message: 'User registered successfully',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
        }
      };
    } catch (error) {
      return {
        message: 'Registration failed',
        error: error.message,
      };
    }
  }

  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    try {
      // Generate reset token logic
      const resetToken = this.generateResetToken();
      
      // Send password reset email
      await this.mailService.sendPasswordResetEmail(
        forgotPasswordDto.email,
        resetToken,
      );

      return { message: 'Password reset email sent successfully' };
    } catch (error) {
      return {
        message: 'Failed to send password reset email',
        error: error.message,
      };
    }
  }

  @Post('send-welcome-template')
  async sendWelcomeWithTemplate(@Body() body: { email: string; name: string }) {
    try {
      await this.mailService.sendWelcomeEmailWithTemplate(
        body.email,
        body.name,
      );

      return { message: 'Welcome email with template sent successfully' };
    } catch (error) {
      return {
        message: 'Failed to send welcome email with template',
        error: error.message,
      };
    }
  }

  @Post('send-password-reset-template')
  async sendPasswordResetWithTemplate(@Body() body: { email: string; name: string }) {
    try {
      const resetToken = this.generateResetToken();
      
      await this.mailService.sendPasswordResetEmailWithTemplate(
        body.email,
        body.name,
        resetToken,
      );

      return { message: 'Password reset email with template sent successfully' };
    } catch (error) {
      return {
        message: 'Failed to send password reset email with template',
        error: error.message,
      };
    }
  }

  @Post('send-custom-email')
  async sendCustomEmail(@Body() testEmailDto: TestEmailDto) {
    try {
      if (testEmailDto.useTemplate) {
        // If you want to use template, you would need to create the template first
        return { message: 'Template-based custom emails not implemented in this example' };
      } else {
        await this.mailService.sendCustomEmail(
          testEmailDto.to,
          testEmailDto.subject,
          testEmailDto.content,
          true, // isHtml
        );
      }

      return { message: 'Custom email sent successfully' };
    } catch (error) {
      return {
        message: 'Failed to send custom email',
        error: error.message,
      };
    }
  }

  @Post('send-email-with-attachment')
  async sendEmailWithAttachment(@Body() body: {
    to: string;
    subject: string;
    content: string;
    attachmentName?: string;
  }) {
    try {
      const attachments = [];
      
      // Example attachment (you would typically get this from file upload)
      if (body.attachmentName) {
        attachments.push({
          filename: body.attachmentName,
          content: 'Hello World!', // This would be actual file content
          contentType: 'text/plain',
        });
      }

      await this.mailService.sendEmailWithAttachment(
        body.to,
        body.subject,
        body.content,
        attachments,
      );

      return { message: 'Email with attachment sent successfully' };
    } catch (error) {
      return {
        message: 'Failed to send email with attachment',
        error: error.message,
      };
    }
  }

  private async createUser(registerDto: RegisterDto) {
    // Mock user creation - replace with your actual user creation logic
    return {
      id: Math.floor(Math.random() * 1000),
      email: registerDto.email,
      firstName: registerDto.firstName,
      lastName: registerDto.lastName,
      createdAt: new Date(),
    };
  }

  private generateResetToken(): string {
    // Mock token generation - replace with your actual token generation logic
    return Math.random().toString(36).substring(2, 15) + 
           Math.random().toString(36).substring(2, 15);
  }
}