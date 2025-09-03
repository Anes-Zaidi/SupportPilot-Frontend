import { NextResponse } from 'next/server';
import { getUserBusinesses } from '@/app/lib/api/getUserBusinesses';
import { ApiResponse } from '@/app/lib/api/response';

export async function GET(
  _req: Request,
  { params }: { params: { user_id?: string } }
) {
  try {
    const user_id = params.user_id

    if (!user_id) {
      return NextResponse.json(
        ApiResponse.error('userId parameter is required'),
        { status: 400 }
      );
    }

    const businesses = await getUserBusinesses(user_id);

    return NextResponse.json(
      ApiResponse.success({ businesses }, 'User businesses fetched'),
      { status: 200 }
    );
  } catch (err: any) {
    return NextResponse.json(
      ApiResponse.error(err.message || String(err)),
      { status: 500 }
    );
  }
}
