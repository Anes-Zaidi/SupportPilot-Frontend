/**
 * Email Service using Resend
 * Handles all email operations for the application
 */

import { Resend } from 'resend';
import { config } from '@/app/core';

// Initialize Resend client
const resend = new Resend(config.RESEND_API_KEY);

// Email templates and types
export interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

export interface EmailOptions {
  to: string | string[];
  from?: string;
  replyTo?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: Array<{
    filename: string;
    content: Buffer | string;
    contentType?: string;
  }>;
}

export interface WaitlistEmailData {
  name: string;
  email: string;
  businessType?: string;
  expectedConversations?: string;
}

export interface WelcomeEmailData {
  name: string;
  email: string;
}

export interface AffiliateEmailData {
  name: string;
  email: string;
  affiliateLink: string;
  referralCount: number;
}

export interface PasswordResetEmailData {
  name: string;
  email: string;
  resetLink: string;
}

export interface DemoRequestEmailData {
  name: string;
  email: string;
  company: string;
  businessType?: string;
  expectedConversations?: string;
  preferredTime?: string;
  message?: string;
}

export interface EmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

class EmailService {
  private defaultFrom: string;
  private supportEmail: string;

  constructor() {
    this.defaultFrom =  'noreply@ecomcopilot.net';
    this.supportEmail = 'support@ecomcopilot.net';
  }

  /**
   * Send a generic email
   */
  async sendEmail(
    options: EmailOptions,
    template: EmailTemplate
  ): Promise<EmailResult> {
    try {
      const result = await resend.emails.send({
        from: options.from || this.defaultFrom,
        to: options.to,
        replyTo: options.replyTo || this.supportEmail,
        cc: options.cc,
        bcc: options.bcc,
        subject: template.subject,
        html: template.html,
        text: template.text,
        attachments: options.attachments,
      });

      return {
        success: true,
        messageId: result.data?.id,
      };
    } catch (error) {
      console.error('Email sending failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  /**
   * Send welcome email to new waitlist signup
   */
  async sendWaitlistWelcome(data: WaitlistEmailData): Promise<EmailResult> {
    const template = this.getWaitlistWelcomeTemplate(data);
    
    return this.sendEmail(
      {
        to: data.email,
        replyTo: this.supportEmail,
      },
      template
    );
  }

  /**
   * Send welcome email to new user
   */
  async sendUserWelcome(data: WelcomeEmailData): Promise<EmailResult> {
    const template = this.getUserWelcomeTemplate(data);
    
    return this.sendEmail(
      {
        to: data.email,
        replyTo: this.supportEmail,
      },
      template
    );
  }

  /**
   * Send affiliate program email
   */
  async sendAffiliateEmail(data: AffiliateEmailData): Promise<EmailResult> {
    const template = this.getAffiliateTemplate(data);
    
    return this.sendEmail(
      {
        to: data.email,
        replyTo: this.supportEmail,
      },
      template
    );
  }

  /**
   * Send password reset email
   */
  async sendPasswordReset(data: PasswordResetEmailData): Promise<EmailResult> {
    const template = this.getPasswordResetTemplate(data);
    
    return this.sendEmail(
      {
        to: data.email,
        replyTo: this.supportEmail,
      },
      template
    );
  }

  /**
   * Send notification email to admin
   */
  async sendAdminNotification(
    subject: string,
    message: string,
    userEmail?: string
  ): Promise<EmailResult> {
    const template = this.getAdminNotificationTemplate(subject, message, userEmail);
    
    return this.sendEmail(
      {
        to: this.supportEmail,
        replyTo: userEmail || this.supportEmail,
      },
      template
    );
  }

  /**
   * Send demo request confirmation email to user
   */
  async sendDemoRequestConfirmation(data: DemoRequestEmailData): Promise<EmailResult> {
    const template = this.getDemoRequestConfirmationTemplate(data);
    
    return this.sendEmail(
      {
        to: data.email,
        replyTo: this.supportEmail,
      },
      template
    );
  }

  /**
   * Send demo request notification email to support team
   */
  async sendDemoRequestNotification(data: DemoRequestEmailData): Promise<EmailResult> {
    const template = this.getDemoRequestNotificationTemplate(data);
    
    return this.sendEmail(
      {
        to: this.supportEmail,
        replyTo: data.email,
      },
      template
    );
  }

  // Email Templates

  private getWaitlistWelcomeTemplate(data: WaitlistEmailData): EmailTemplate {
    return {
      subject: 'Welcome to EcomCopilot Waitlist! 🚀',
      html: this.getEmailFrame(
        'Welcome to EcomCopilot! 🎉',
        'Hi ' + data.name + '!',
        'Thank you for joining the EcomCopilot waitlist! We\'re excited to have you on board.',
        [
          'You\'ll be among the first to access our AI-powered customer service platform',
          'Get exclusive early-bird pricing when we launch',
          'We\'ll notify you with email about the launch',
          'Join our community of forward-thinking businesses'
        ],
        'What\'s Next?',
        'Join Our Discord Community',
        config.DISCORD_COMMUNITY_URL,
        data.businessType ? `Business Type: ${this.formatBusinessType(data.businessType)}` : '',
        data.expectedConversations ? `Expected Volume: ${data.expectedConversations}` : '',
        'primary'
      ),
      text: `
        Welcome to EcomCopilot!
        
        Hi ${data.name}!
        
        Thank you for joining the EcomCopilot waitlist! We're excited to have you on board.
        
        What's Next?
        - You'll be among the first to access our AI-powered customer service platform
        - Get exclusive early-bird pricing when we launch
        - We'll notify you with this email about the launch
        - Join our community of forward-thinking businesses
        
        💬 Join our Discord community to chat with our team, get instant help, and stay updated on the latest features!
        Discord: ${config.DISCORD_COMMUNITY_URL}
        
        ${data.businessType ? `Business Type: ${this.formatBusinessType(data.businessType)}` : ''}
        ${data.expectedConversations ? `Expected Volume: ${data.expectedConversations}` : ''}
        
        Visit our website: ${config.CLIENT_URL}
        
        Questions? Contact us at ${this.supportEmail}
        
        © 2025 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getUserWelcomeTemplate(data: WelcomeEmailData): EmailTemplate {
    return {
      subject: 'Welcome to EcomCopilot! Your account is ready 🎯',
      html: this.getEmailFrame(
        'Welcome to EcomCopilot! 🎯',
        'Hi ' + data.name + '!',
        'Your EcomCopilot account is now active and ready to use! 🚀',
        [
          'Set up your first AI Copilot',
          'Connect your business channels',
          'Train your Copilot with your business knowledge',
          'Start automating customer support'
        ],
        'Get Started',
        'Join Discord Community',
        `${config.DISCORD_COMMUNITY_URL}`,
        '',
        'You will be notified with this email about the launch!',
        'primary'
      ),
      text: `
        Welcome to EcomCopilot!
        
        Hi ${data.name}!
        
        Your EcomCopilot account is now active and ready to use! 🚀
        
        You will be able to:
        1. Set up your first AI Copilot
        2. Connect your business channels
        3. Train your Copilot with your business knowledge
        4. Start automating customer support
        
        We will notify you with this email about the launch!
        
        💬 Join our Discord community for instant support and updates!
        Discord: ${config.DISCORD_COMMUNITY_URL}
        
        Need Help? Contact us at ${this.supportEmail}
        
        © 2025 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getAffiliateTemplate(data: AffiliateEmailData): EmailTemplate {
    return {
      subject: 'Your EcomCopilot Affiliate Link is Ready! 💰',
      html: this.getEmailFrame(
        'Your Affiliate Link is Ready! 💰',
        'Hi ' + data.name + '!',
        'Start earning with your EcomCopilot affiliate link!',
        [
          'Earn 20% commission on every successful referral',
          'Track your referrals in real-time',
          'Get paid monthly for your referrals',
          'Access exclusive affiliate resources'
        ],
        'Earn 20% Commission',
        'Share Your Link',
        data.affiliateLink,
        `Your Affiliate Link: ${data.affiliateLink}`,
        `Current Referrals: ${data.referralCount}`,
        'info'
      ),
      text: `
        Your Affiliate Link is Ready!
        
        Hi ${data.name}!
        
        Start earning with your EcomCopilot affiliate link!
        
        Earn 20% Commission:
        - Earn 20% commission on every successful referral
        - Track your referrals in real-time
        - Get paid monthly for your referrals
        - Access exclusive affiliate resources
        
        Your Affiliate Link: ${data.affiliateLink}
        Current Referrals: ${data.referralCount}
        
        Share Your Link: ${data.affiliateLink}
        
        💬 Join our Discord community to connect with other affiliates and get support!
        Discord: ${config.DISCORD_COMMUNITY_URL}
        
        © 2024 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getPasswordResetTemplate(data: PasswordResetEmailData): EmailTemplate {
    return {
      subject: 'Reset Your EcomCopilot Password',
      html: this.getEmailFrame(
        'Password Reset Request',
        'Hi ' + data.name + '!',
        'We received a request to reset your password for your EcomCopilot account.',
        [
          'Click the button below to reset your password',
          'This link will expire in 1 hour',
          'If you didn\'t request this reset, please ignore this email',
          'For security, never share this link with anyone'
        ],
        'Security Note',
        'Reset Password',
        data.resetLink,
        '',
        '',
        'error'
      ),
      text: `
        Password Reset Request
        
        Hi ${data.name}!
        
        We received a request to reset your password for your EcomCopilot account.
        
        Security Note:
        - Click the link below to reset your password
        - This link will expire in 1 hour
        - If you didn't request this reset, please ignore this email
        - For security, never share this link with anyone
        
        Reset Password: ${data.resetLink}
        
        © 2024 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getAdminNotificationTemplate(
    subject: string,
    message: string,
    userEmail?: string
  ): EmailTemplate {
    return {
      subject: `Admin Notification: ${subject}`,
      html: this.getEmailFrame(
        'Admin Notification',
        subject,
        message,
        [
          userEmail ? `User Email: ${userEmail}` : '',
          `Timestamp: ${new Date().toISOString()}`,
          'Please review this notification and take appropriate action',
          'Contact the development team if you need assistance'
        ].filter(Boolean),
        'Notification Details',
        'View Dashboard',
        `${config.CLIENT_URL}/admin`,
        '',
        '',
        'info'
      ),
      text: `
        Admin Notification
        
        ${subject}
        
        ${message}
        
        Notification Details:
        ${userEmail ? `- User Email: ${userEmail}` : ''}
        - Timestamp: ${new Date().toISOString()}
        - Please review this notification and take appropriate action
        - Contact the development team if you need assistance
        
        View Dashboard: ${config.CLIENT_URL}/admin
        
        © 2024 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getEmailFrame(
    title: string,
    greeting: string,
    description: string,
    listItems: string[],
    listTitle: string,
    buttonText: string,
    buttonLink: string,
    extraInfo1: string = '',
    extraInfo2: string = '',
    theme: 'primary' | 'success' | 'warning' | 'error' | 'info' = 'primary'
  ): string {
    const themes = {
      primary: {
        gradient: 'linear-gradient(135deg, #2563eb, #0891b2)',
        accent: '#2563eb',
        button: 'linear-gradient(135deg, #2563eb, #0891b2)',
        border: '#2563eb'
      },
      success: {
        gradient: 'linear-gradient(135deg, #0891b2, #0e7490)',
        accent: '#0891b2',
        button: 'linear-gradient(135deg, #0891b2, #0e7490)',
        border: '#0891b2'
      },
      warning: {
        gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
        accent: '#f59e0b',
        button: 'linear-gradient(135deg, #f59e0b, #d97706)',
        border: '#f59e0b'
      },
      error: {
        gradient: 'linear-gradient(135deg, #ef4444, #dc2626)',
        accent: '#ef4444',
        button: 'linear-gradient(135deg, #ef4444, #dc2626)',
        border: '#ef4444'
      },
      info: {
        gradient: 'linear-gradient(135deg, #2563eb, #0891b2)',
        accent: '#2563eb',
        button: 'linear-gradient(135deg, #2563eb, #0891b2)',
        border: '#2563eb'
      }
    };

    const currentTheme = themes[theme];

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        </style>
      </head>
      <body style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1f2937; margin: 0; padding: 0; background-color: #f9fafb;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          
          <!-- Header -->
          <div style="background: ${currentTheme.gradient}; padding: 40px 30px; text-align: center; border-radius: 0;">
            <div style="background: rgba(255, 255, 255, 0.1); padding: 20px; border-radius: 12px; backdrop-filter: blur(10px);">
              <!-- Logo -->
              <div style="display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; background: rgba(255, 255, 255, 0.2); border-radius: 16px; margin-bottom: 16px;">
                <svg style="width: 32px; height: 32px; color: white;" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2L3 7v11c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V7l-7-5z"/>
                </svg>
              </div>
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.025em;">${title}</h1>
            </div>
          </div>
          
          <!-- Content -->
          <div style="padding: 40px 30px;">
            <h2 style="color: #1f2937; margin: 0 0 16px 0; font-size: 24px; font-weight: 600;">${greeting}</h2>
            <p style="color: #6b7280; margin: 0 0 32px 0; font-size: 16px; line-height: 1.6;">${description}</p>
            
            <!-- List Section -->
            <div style="background: #f8fafc; padding: 24px; border-radius: 12px; margin: 24px 0; border-left: 4px solid ${currentTheme.accent};">
              <h3 style="color: #1f2937; margin: 0 0 16px 0; font-size: 18px; font-weight: 600;">${listTitle}</h3>
              <ul style="margin: 0; padding-left: 20px; color: #4b5563;">
                ${listItems.map(item => `<li style="margin-bottom: 8px;">${item}</li>`).join('')}
              </ul>
            </div>
            
            <!-- Extra Info -->
            ${extraInfo1 ? `
              <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; margin: 16px 0; font-family: 'Monaco', 'Menlo', monospace; font-size: 14px; word-break: break-all; color: #374151;">
                ${extraInfo1}
              </div>
            ` : ''}
            
            ${extraInfo2 ? `
              <p style="color: #6b7280; margin: 16px 0; font-size: 14px;"><strong>${extraInfo2}</strong></p>
            ` : ''}
            
            <!-- CTA Button -->
            <div style="text-align: center; margin: 32px 0;">
              <a href="${buttonLink}" 
                 style="background: ${currentTheme.button}; color: white; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); transition: all 0.2s;">
                ${buttonText}
              </a>
            </div>
          </div>
          
          <!-- Footer -->
          <div style="background: #f9fafb; padding: 24px 30px; border-top: 1px solid #e5e7eb;">
            <div style="text-align: center; margin-bottom: 16px;">
              <p style="color: #6b7280; margin: 0; font-size: 14px;">
                Questions? Contact us at <a href="mailto:${this.supportEmail}" style="color: ${currentTheme.accent}; text-decoration: none;">${this.supportEmail}</a>
              </p>
            </div>
            <div style="text-align: center; padding-top: 16px; border-top: 1px solid #e5e7eb;">
              <p style="color: #9ca3af; margin: 0; font-size: 12px;">
                © 2025 EcomCopilot. All rights reserved.
              </p>
              <p style="color: #9ca3af; margin: 4px 0 0 0; font-size: 12px;">
                You're receiving this email because you're part of the EcomCopilot community.
              </p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }

  private getDemoRequestConfirmationTemplate(data: DemoRequestEmailData): EmailTemplate {
    return {
      subject: 'Demo Request Successful! 🎉',
      html: this.getEmailFrame(
        'Demo Request Successful! 🎉',
        'Hi ' + data.name + '!',
        'Your demo request has been successfully submitted! We\'re excited to show you how our AI copilot can transform your customer service.',
        [
          'Your request is being processed',
          'Our team will contact you within 24 hours',
          'Get ready for a personalized demo experience',
          'See EcomCopilot in action with your business needs'
        ],
        'What Happens Next?',
        'Keep Exploring Our Website!',
        config.CLIENT_URL,
        `Company: ${data.company}`,
        data.businessType ? `Business Type: ${this.formatBusinessType(data.businessType)}` : '',
        'success'
      ),
      text: `
        Demo Request Successful! 🎉
        
        Hi ${data.name}!
        
        Your demo request has been successfully submitted! We're excited to show you how our AI copilot can transform your customer service.
        
        What Happens Next?
        - Your request is being processed
        - Our team will contact you within 24 hours
        - Get ready for a personalized demo experience
        - See EcomCopilot in action with your business needs
        
        💬 Join our Discord community to chat with our team and get instant help!
        Discord: ${config.CLIENT_URL}
        
        Company: ${data.company}
        ${data.businessType ? `Business Type: ${this.formatBusinessType(data.businessType)}` : ''}
        
        Visit our website: ${config.CLIENT_URL}
        
        Questions? Contact us at ${this.supportEmail}
        
        © 2025 EcomCopilot. All rights reserved.
      `,
    };
  }

  private getDemoRequestNotificationTemplate(data: DemoRequestEmailData): EmailTemplate {
    const businessDetails = [
      data.businessType ? `Business Type: ${this.formatBusinessType(data.businessType)}` : '',
      data.expectedConversations ? `Expected Conversations: ${data.expectedConversations}` : '',
      data.preferredTime ? `Preferred Time: ${this.formatPreferredTime(data.preferredTime)}` : '',
      data.message ? `Additional Info: ${data.message}` : ''
    ].filter(Boolean);

    return {
      subject: `New Demo Request from ${data.name} at ${data.company}`,
      html: this.getEmailFrame(
        'New Demo Request Received',
        `Demo Request from ${data.name}`,
        `A new demo request has been submitted through the website. Please follow up within 24 hours.`,
        [
          `Company: ${data.company}`,
          `Email: ${data.email}`,
          ...businessDetails
        ],
        'Contact Details',
        'Reply to Customer',
        `mailto:${data.email}?subject=Re: EcomCopilot Demo Request`,
        `Full Request Details:`,
        `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\n${businessDetails.join('\n')}`,
        'info'
      ),
      text: `
        New Demo Request Received
        
        Demo Request from ${data.name}
        
        A new demo request has been submitted through the website. Please follow up within 24 hours.
        
        Contact Details:
        - Company: ${data.company}
        - Email: ${data.email}
        ${businessDetails.map(detail => `- ${detail}`).join('\n')}
        
        Full Request Details:
        Name: ${data.name}
        Email: ${data.email}
        Company: ${data.company}
        ${businessDetails.join('\n')}
        
        Reply to Customer: mailto:${data.email}?subject=Re: EcomCopilot Demo Request
        
        © 2025 EcomCopilot. All rights reserved.
      `,
    };
  }

  private formatBusinessType(businessType: string): string {
    const types: Record<string, string> = {
      ecommerce: 'E-commerce Store',
      saas: 'SaaS Company',
      agency: 'Digital Agency',
      consulting: 'Consulting',
      retail: 'Retail Store',
      other: 'Other',
    };
    return types[businessType] || businessType;
  }

  private formatPreferredTime(preferredTime: string): string {
    const times: Record<string, string> = {
      morning: 'Morning (9 AM - 12 PM)',
      afternoon: 'Afternoon (12 PM - 5 PM)',
      evening: 'Evening (5 PM - 8 PM)',
      flexible: 'Flexible - I\'ll work with your schedule'
    };
    return times[preferredTime] || preferredTime;
  }
}

// Export singleton instance
export const emailService = new EmailService();
