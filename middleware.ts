import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
export function middleware(request: NextRequest){
  const { pathname } = request.nextUrl;
  if (pathname.startsWith('/api') || pathname.includes('.')) return;
  const seg = pathname.split('/')[1];
  if (['zh-CN','zh-TW','en'].includes(seg)) return;
  return NextResponse.redirect(new URL(`/zh-CN${pathname}`, request.url));
}
export const config = { matcher: ['/((?!_next).*)'] };
