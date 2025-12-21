/**
 * Email Service using Resend
 * Handles all email operations for the application
 * Theme: Dark Mode / SaaS / Builder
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
  // Brand colors matched to your React theme
  private colors = {
    bg: '#020617', // slate-950
    card: '#0f172a', // slate-900
    border: '#1e293b', // slate-800
    textMain: '#f8fafc', // slate-50
    textMuted: '#94a3b8', // slate-400
    primary: '#4f46e5', // indigo-600
    primaryHover: '#4338ca', // indigo-700
    accentCyan: '#22d3ee', // cyan-400
  };

  constructor() {
    this.defaultFrom = 'noreply@supportpilot.cc';
    this.supportEmail = 'support@supportpilot.cc';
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

  // ==========================================
  // EMAIL TEMPLATES
  // ==========================================

  private getWaitlistWelcomeTemplate(data: WaitlistEmailData): EmailTemplate {
    return {
      subject: 'You\'re on the list. The future of automation awaits. 🚀',
      html: this.getEmailFrame(
        'Waitlist Confirmed',
        `Welcome to the inner circle, ${data.name}.`,
        'You have successfully secured your spot. Stop settling for passive support—get ready to build active AI agents that actually resolve tickets.',
        [
          'Priority access to the builder platform',
          'Exclusive early-bird pricing protocols',
          'Direct launch notification signal',
          'Access to our builder community'
        ],
        'System Status: Standby',
        'Join Builder Community',
        config.DISCORD_COMMUNITY_URL,
        'Join the Discord to chat with the engineering team.',
        data.businessType ? `Business Sector: ${this.formatBusinessType(data.businessType)}` : ''
      ),
      text: `Welcome to the inner circle, ${data.name}. You have secured your spot on the SupportPilot waitlist. Join the community: ${config.DISCORD_COMMUNITY_URL}`,
    };
  }

  private getUserWelcomeTemplate(data: WelcomeEmailData): EmailTemplate {
    return {
      subject: 'System Initialized: Start Building Your Copilot ⚡',
      html: this.getEmailFrame(
        'Account Active',
        `System Initialized for ${data.name}`,
        'Your environment is ready. It\'s time to stop manually handling support and start building intelligent workflows.',
        [
          'Initialize your first AI Copilot',
          'Integrate your business APIs',
          'Train the neural knowledge base',
          'Deploy automated resolution workflows'
        ],
        'Action Required',
        'Enter Console',
        config.CLIENT_URL,
        'Log in now to configure your first agent.',
        'We will notify you here when the platform hits v1.0.'
      ),
      text: `System Initialized. Your SupportPilot account is active. Log in to start building: ${config.CLIENT_URL}`,
    };
  }

  private getPasswordResetTemplate(data: PasswordResetEmailData): EmailTemplate {
    return {
      subject: 'Security Alert: Password Reset Request',
      html: this.getEmailFrame(
        'Security Alert',
        'Password Reset Requested',
        `We received a signal to reset the credentials for ${data.name}. If this was you, proceed below.`,
        [
          'Link expires in 60 minutes',
          'Single-use secure token',
          'Ignore if you did not initiate this request'
        ],
        'Authentication',
        'Reset Credentials',
        data.resetLink,
        'For security, do not share this link.'
      ),
      text: `Password reset requested. Use this link to reset your credentials: ${data.resetLink}`,
    };
  }

  private getAdminNotificationTemplate(subject: string, message: string, userEmail?: string): EmailTemplate {
    return {
      subject: `[System Alert] ${subject}`,
      html: this.getEmailFrame(
        'System Notification',
        subject,
        message,
        [
          userEmail ? `User Identity: ${userEmail}` : '',
          `Timestamp: ${new Date().toISOString()}`,
          'Action may be required'
        ].filter(Boolean),
        'Log Details',
        'Open Admin Console',
        `${config.CLIENT_URL}/admin`
      ),
      text: `System Notification: ${subject}. ${message}`,
    };
  }

  private getDemoRequestConfirmationTemplate(data: DemoRequestEmailData): EmailTemplate {
    return {
      subject: 'Demo Request Received. Analyzing Requirements. 🔍',
      html: this.getEmailFrame(
        'Request Received',
        `Hello ${data.name}`,
        'We have received your request. Our team is analyzing your business profile to prepare a tailored demonstration of our AI capabilities.',
        [
          'Request status: Processing',
          'SLA: Response within 24 hours',
          'Goal: Showcase automated resolution',
          'Next step: Personal outreach'
        ],
        'Status Report',
        'View Documentation',
        config.CLIENT_URL,
        `Target Entity: ${data.company}`,
        data.businessType ? `Sector: ${this.formatBusinessType(data.businessType)}` : ''
      ),
      text: `Demo request received for ${data.company}. We will be in touch within 24 hours to schedule your demo.`,
    };
  }

  private getDemoRequestNotificationTemplate(data: DemoRequestEmailData): EmailTemplate {
    const businessDetails = [
      data.businessType ? `Sector: ${this.formatBusinessType(data.businessType)}` : '',
      data.expectedConversations ? `Volume: ${data.expectedConversations}` : '',
      data.preferredTime ? `Time Slot: ${this.formatPreferredTime(data.preferredTime)}` : '',
      data.message ? `Payload: ${data.message}` : ''
    ].filter(Boolean);

    return {
      subject: `New Lead: ${data.name} @ ${data.company}`,
      html: this.getEmailFrame(
        'New Lead Detected',
        `Demo Request: ${data.company}`,
        'A prospective client has requested a system demonstration. Review the payload below.',
        [
          `Contact: ${data.name}`,
          `Email: ${data.email}`,
          ...businessDetails
        ],
        'Lead Intelligence',
        'Initiate Contact',
        `mailto:${data.email}?subject=Re: SupportPilot Demo Request`,
        'Reply immediately to secure the lead.',
        `Raw Data: \nName: ${data.name}\nEmail: ${data.email}`
      ),
      text: `New Lead: ${data.name} from ${data.company} requested a demo. Email: ${data.email}`,
    };
  }

  /**
   * The Master Frame
   */
  private getEmailFrame(
    badgeText: string,
    title: string,
    description: string,
    listItems: string[],
    listTitle: string,
    buttonText: string,
    buttonLink: string,
    extraInfo1: string = '',
    extraInfo2: string = ''
  ): string {
    
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          
          /* Reset */
          body { margin: 0; padding: 0; width: 100%; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
          table, td { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
          img { border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
        </style>
      </head>
      <body style="background-color: ${this.colors.bg}; margin: 0; padding: 0; font-family: 'Inter', Helvetica, Arial, sans-serif; color: ${this.colors.textMain};">
        
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: ${this.colors.bg}; width: 100%;">
          <tr>
            <td align="center" style="padding: 40px 10px;">
              
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: ${this.colors.card}; border: 1px solid ${this.colors.border}; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5);">
                
                <tr>
                  <td style="padding: 32px 32px 0 32px;">
                    <span style="display: inline-block; background-color: rgba(79, 70, 229, 0.1); border: 1px solid rgba(79, 70, 229, 0.2); color: ${this.colors.accentCyan}; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.05em;">
                      ${badgeText}
                    </span>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 24px 32px;">
                    <h1 style="margin: 0; font-size: 32px; font-weight: 700; color: #ffffff; line-height: 1.2; letter-spacing: -0.02em;">
                      ${title}
                    </h1>
                    <p style="margin: 16px 0 0 0; font-size: 16px; line-height: 1.6; color: ${this.colors.textMuted};">
                      ${description}
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 0 32px;">
                    <div style="height: 1px; background-color: ${this.colors.border}; width: 100%;"></div>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 32px;">
                    <p style="margin: 0 0 20px 0; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: ${this.colors.textMain};">
                      ${listTitle}
                    </p>
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0" width="100%">
                      ${listItems.map(item => `
                        <tr>
                          <td valign="top" style="padding-bottom: 12px; width: 24px;">
                            <span style="color: ${this.colors.primary}; font-size: 18px;">›</span>
                          </td>
                          <td valign="top" style="padding-bottom: 12px; color: ${this.colors.textMuted}; font-size: 15px;">
                            ${item}
                          </td>
                        </tr>
                      `).join('')}
                    </table>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 0 32px 40px 32px;">
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="left" style="border-radius: 8px; background-color: ${this.colors.primary}; box-shadow: 0 0 20px rgba(79, 70, 229, 0.3);">
                          <a href="${buttonLink}" target="_blank" style="display: inline-block; padding: 14px 32px; font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1);">
                            ${buttonText} &rarr;
                          </a>
                        </td>
                      </tr>
                    </table>

                    ${extraInfo1 ? `
                      <div style="margin-top: 32px; padding: 16px; background-color: rgba(2, 6, 23, 0.5); border: 1px solid ${this.colors.border}; border-radius: 6px;">
                        <p style="margin: 0; font-family: 'Monaco', 'Menlo', monospace; font-size: 12px; color: ${this.colors.textMuted}; word-break: break-all;">
                          ${extraInfo1}
                        </p>
                        ${extraInfo2 ? `
                        <p style="margin: 8px 0 0 0; font-size: 13px; font-weight: 500; color: ${this.colors.textMain};">
                          ${extraInfo2}
                        </p>` : ''}
                      </div>
                    ` : ''}
                  </td>
                </tr>

                <tr>
                  <td style="background-color: rgba(2, 6, 23, 0.5); border-top: 1px solid ${this.colors.border}; padding: 24px 32px; text-align: center;">
                    <p style="margin: 0; font-size: 12px; color: ${this.colors.border}; color: #475569;">
                      Questions? Contact <a href="mailto:${this.supportEmail}" style="color: ${this.colors.textMuted}; text-decoration: underline;">support</a>
                    </p>
                    <p style="margin: 8px 0 0 0; font-size: 12px; color: #475569;">
                      © ${new Date().getFullYear()} SupportPilot. Automated Systems.
                    </p>
                  </td>
                </tr>

              </table>
              
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px;">
                <tr>
                  <td align="center" style="padding-top: 24px;">
                     <p style="margin: 0; font-size: 12px; color: #334155;">
                       Ref ID: ${Math.random().toString(36).substring(7).toUpperCase()}
                     </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }

  // Helpers
  private formatBusinessType(businessType: string): string {
    const types: Record<string, string> = {
      ecommerce: 'E-commerce',
      saas: 'SaaS Protocol',
      agency: 'Agency',
      consulting: 'Consulting',
      retail: 'Retail',
      other: 'Unclassified',
    };
    return types[businessType] || businessType;
  }

  private formatPreferredTime(preferredTime: string): string {
    const times: Record<string, string> = {
      morning: '0900 - 1200',
      afternoon: '1200 - 1700',
      evening: '1700 - 2000',
      flexible: 'Asynchronous / Any'
    };
    return times[preferredTime] || preferredTime;
  }
}

// Export singleton instance
export const emailService = new EmailService();