import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { AUTH_COOKIE_NAME, verifyAuthToken } from '@/lib/auth';

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Belum login atau sesi telah berakhir.' },
        { status: 401 }
      );
    }

    const user = await verifyAuthToken(token);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Sesi tidak valid.' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Gagal mengambil data sesi.' },
      { status: 500 }
    );
  }
}
