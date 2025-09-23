import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // TODO(stagewise): Replace with real authentication check
  const isAuthenticated = request.headers.get('authorization') || request.cookies.get('admin-token');
  
  if (!isAuthenticated) {
    return NextResponse.json({
      success: false,
      error: 'Unauthorized access'
    }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/admin/:path*',
    '!/api/admin/auth/:path*' // Exclude auth endpoints
  ]
}