import { NextRequest, NextResponse } from 'next/server';
import { emailService, WelcomeEmailData } from '@/services/emailService';
import { config } from '@/app/core';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, userId } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Prepare email data
    const emailData: WelcomeEmailData = {
      name,
      email
    };

    // Send welcome email
    const result = await emailService.sendUserWelcome(emailData);

    if (result.success) {
      console.log(`Welcome email sent successfully to ${email} for user ${userId}`);
      
      // Uncomment this when we are on the paid plan 
    //   await emailService.sendAdminNotification(
    //     'New User Signup',
    //     `A new user has signed up: ${name} (${email})`,
    //     email
    //   );

      return NextResponse.json({
        success: true,
        message: 'Welcome email sent successfully',
        messageId: result.messageId
      });
    } else {
      console.error(`Failed to send welcome email to ${email}:`, result.error);
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error('Error in welcome email API:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
