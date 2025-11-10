import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';


/**
 * Authentication utilities for API routes
 */

import { NextRequest, NextResponse } from 'next/server';
import { PrivateSupabaseClient } from '@/app/lib/api/privateSupabaseClient';
import logger from '@/app/core/logger';

export interface AuthenticatedUser {
  id: string;
}

/**
 * Get user_id from request (query param or body)
 */
export function getUserIdFromRequest(request: NextRequest, body?: any): string | null {
  // Try query parameter first
  const userId = request.nextUrl.searchParams.get('user_id');
  if (userId) return userId;
  
  // Try request body
  if (body?.user_id) return body.user_id;
  
  return null;
}

/**
 * Verify if user owns the business
 */
export async function verifyBusinessOwnership(
  userId: string, 
  businessId: number
): Promise<boolean> {
  try {
    const { data, error } = await PrivateSupabaseClient
      .from('business')
      .select('name')
      .eq('author_id', userId)
      .eq('id', businessId)
      .single();

    logger.info('Business ownership verified:', data);

    if (error || !data) {
      logger.error('Error verifying business ownership:', error);
      return false;
    }

    return true;
  } catch (error) {
    logger.error('Error verifying business ownership:', error);
    return false;
  }
}

/**
 * Simple authentication middleware - verify user owns business
 */
export async function withBusinessAuth<T extends any[]>(
  request: NextRequest,
  userId: string,
  businessId: number,
  handler: (userId: string, ...args: T) => Promise<NextResponse>,
  body?: any,
  ...args: T
): Promise<NextResponse> {
  
  if (!userId) {
    return NextResponse.json(
      { error: 'user_id is required' },
      { status: 400 }
    );
  }

  const isOwner = await verifyBusinessOwnership(userId, businessId);
  
  if (!isOwner) {
    return NextResponse.json(
      { error: 'Forbidden - You do not own this business' },
      { status: 403 }
    );
  }

  return handler(userId, ...args);
}



export const CheckAuth = async (
    request: NextRequest,
    response: NextResponse,
) : Promise<boolean>  => {
  // Throws an error
    const supabase = createMiddlewareClient({
        req: request,
        res: response,
    },{
        supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
        supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    });

    logger.info("Authenticating request in CopilotMiddleware");

    const { 
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {    
        logger.error("Unauthorized access attempt - no user found");
        return false
    }
    return true;
};


