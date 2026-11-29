import { NextRequest, NextResponse } from 'next/server'

// 사이트 점검 모드: true로 켜면 모든 페이지가 점검 안내 화면으로 이동합니다.
// 점검이 끝나면 false로 바꾸고 다시 배포하세요.
const MAINTENANCE_MODE = true

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isBypassed =
    pathname.startsWith('/maintenance') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    /\.(png|jpg|jpeg|svg|gif|webp|ico|css|js|map)$/.test(pathname)

  if (MAINTENANCE_MODE && !isBypassed) {
    const url = request.nextUrl.clone()
    url.pathname = '/maintenance'
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/:path*',
}
