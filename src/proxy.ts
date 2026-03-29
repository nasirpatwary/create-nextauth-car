import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
const privateRoutes = ["/dashboard", "/services"]
export async function proxy(req: NextRequest) {
  
  const {pathname} = req.nextUrl
  const token = req.cookies.get('next-auth.session-token') 
    || req.cookies.get('__Secure-next-auth.session-token');
  
  const isAuthenticate = !!token
  const secureRoute = privateRoutes.some(route => pathname.startsWith(route)) 

  if (secureRoute && !isAuthenticate) {
    return NextResponse.redirect(new URL(`/login?callbackUrl=${pathname}`, req.url))
  }
  return NextResponse.next()
}
 
export const config = {
  matcher: ["/dashboard/:path*", "/services/:path*"],
}