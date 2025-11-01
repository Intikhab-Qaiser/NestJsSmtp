import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendWelcomeEmail(to: string, name: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Welcome to Our Platform!',
        html: `
          <h1>Welcome ${name}!</h1>
          <p>Thank you for joining our platform.</p>
          <p>We're excited to have you on board!</p>
        `,
      });
    } catch (error) {
      console.error('Error sending welcome email:', error);
      throw new Error('Failed to send welcome email');
    }
  }

  async sendPasswordResetEmail(to: string, resetToken: string): Promise<void> {
    const resetUrl = `https://yourapp.com/reset-password?token=${resetToken}`;
    
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Password Reset Request',
        html: `
          <h2>Password Reset</h2>
          <p>You requested a password reset. Click the link below to reset your password:</p>
          <a href="${resetUrl}">Reset Password</a>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email.</p>
        `,
      });
    } catch (error) {
      console.error('Error sending password reset email:', error);
      throw new Error('Failed to send password reset email');
    }
  }

  async sendCustomEmail(
    to: string,
    subject: string,
    content: string,
    isHtml: boolean = true,
  ): Promise<void> {
    try {
      const mailOptions: any = {
        to,
        subject,
      };

      if (isHtml) {
        mailOptions.html = content;
      } else {
        mailOptions.text = content;
      }

      await this.mailerService.sendMail(mailOptions);
    } catch (error) {
      console.error('Error sending custom email:', error);
      throw new Error('Failed to send email');
    }
  }

  async sendEmailWithAttachment(
    to: string,
    subject: string,
    content: string,
    attachments: any[],
  ): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject,
        html: content,
        attachments,
      });
    } catch (error) {
      console.error('Error sending email with attachment:', error);
      throw new Error('Failed to send email with attachment');
    }
  }

  async sendWelcomeEmailWithTemplate(to: string, name: string): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Welcome to Our Platform!',
        template: 'welcome',
        context: {
          name,
          appName: 'NestJS SMTP App',
        },
      });
    } catch (error) {
      console.error('Error sending welcome email with template:', error);
      throw new Error('Failed to send welcome email with template');
    }
  }

  async sendPasswordResetEmailWithTemplate(to: string, name: string, resetToken: string): Promise<void> {
    const resetUrl = `https://yourapp.com/reset-password?token=${resetToken}`;
    
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Password Reset Request',
        template: 'password-reset',
        context: {
          name,
          resetUrl,
        },
      });
    } catch (error) {
      console.error('Error sending password reset email with template:', error);
      throw new Error('Failed to send password reset email with template');
    }
  }
}