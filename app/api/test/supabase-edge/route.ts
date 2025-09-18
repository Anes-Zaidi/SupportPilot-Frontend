import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, userId } = body;

    console.log('Testing Edge Function with:', { name, email, userId });

    // Test the Edge Function directly
    const edgeFunctionUrl = `https://trcxsqptndycoibdpcot.supabase.co/functions/v1/send-welcome-email`;
    
    const response = await fetch(edgeFunctionUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user: {
          id: userId || 'test-user-123',
          email: email || 'test@example.com',
          user_metadata: {
            full_name: name || 'Test User'
          }
        }
      })
    });

    const result = await response.json();
    
    console.log('Edge Function Response:', {
      status: response.status,
      result
    });

    return NextResponse.json({
      success: response.ok,
      status: response.status,
      result
    });

  } catch (error :any) {
    console.error('Error testing Edge Function:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}