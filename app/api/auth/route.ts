import { NextRequest, NextResponse } from 'next/server'
import { buildAuthUrl } from '@/lib/shopify'
import crypto from 'crypto'

export async function GET(request: NextRequest) {
  const shop = request.nextUrl.searchParams.get('shop')

  if (!shop) {
    return NextResponse.json({ error: 'shop parametresi gerekli' }, { status: 400 })
  }

  // Basit shop domain doğrulaması
  const shopRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/
  if (!shopRegex.test(shop)) {
    return NextResponse.json({ error: 'Geçersiz shop adresi' }, { status: 400 })
  }

  // CSRF koruması için rastgele state üret
  const state = crypto.randomBytes(16).toString('hex')
  const authUrl = buildAuthUrl(shop, state)

  const response = NextResponse.redirect(authUrl)

  // State'i cookie'de sakla (5 dakika geçerli)
  response.cookies.set('shopify_oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 5,
    path: '/',
  })

  return response
}
