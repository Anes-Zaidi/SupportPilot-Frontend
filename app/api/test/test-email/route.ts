import { NextRequest, NextResponse } from 'next/server';
import { emailService } from '@/services';

export async function GET() {
  try {
    // Send welcome email to echoai30@gmail.com
    const result = await emailService.sendUserWelcome({
      name: 'Test User',
      email: 'ryderanes66@gmail.com',
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Waitlist welcome email sent successfully to echoai30@gmail.com',
        messageId: result.messageId,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          message: 'Failed to send waitlist welcome email',
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Test email error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Failed to send test email',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, name, type } = body;

    const targetEmail = email || 'echoai30@gmail.com';
    const userName = name || 'Test User';
    const emailType = type || 'welcome';

    let result;

    switch (emailType) {
      case 'welcome':
        result = await emailService.sendWaitlistWelcome({
          name: userName,
          email: targetEmail,
        });
        break;

      case 'waitlist':
        result = await emailService.sendWaitlistWelcome({
          name: userName,
          email: targetEmail,
          businessType: 'ecommerce',
          expectedConversations: '100-1000',
        });
        break;

      case 'affiliate':
        result = await emailService.sendAffiliateEmail({
          name: userName,
          email: targetEmail,
          affiliateLink: 'https://ecomcopilot.net/affiliateId=test123',
          referralCount: 5,
        });
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid email type. Use: welcome, waitlist, or affiliate' },
          { status: 400 }
        );
    }

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `${emailType} email sent successfully to ${targetEmail}`,
        messageId: result.messageId,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error,
          message: `Failed to send ${emailType} email`,
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Test email error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        message: 'Failed to send test email',
      },
      { status: 500 }
    );
  }
}
