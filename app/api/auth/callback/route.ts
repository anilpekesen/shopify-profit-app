import { NextRequest, NextResponse } from 'next/server'
import { verifyHmac, exchangeCodeForToken } from '@/lib/shopify'
import { createServiceClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const shop = searchParams.get('shop')
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const storedState = request.cookies.get('shopify_oauth_state')?.value

  // State doğrulama (CSRF koruması)
  if (!state || !storedState || state !== storedState) {
    return NextResponse.json({ error: 'State doğrulaması başarısız' }, { status: 403 })
  }

  // HMAC imza doğrulaması
  if (!verifyHmac(searchParams)) {
    return NextResponse.json({ error: 'Geçersiz HMAC imzası' }, { status: 403 })
  }

  if (!shop || !code) {
    return NextResponse.json({ error: 'Eksik parametreler' }, { status: 400 })
  }

  try {
    // Code → Access Token değişimi
    const accessToken = await exchangeCodeForToken(shop, code)

    // Supabase'e kaydet
    const supabase = createServiceClient()
    const { error: dbError } = await supabase
      .from('stores')
      .upsert(
        {
          shop_domain: shop,
          access_token: accessToken,
          installed_at: new Date().toISOString(),
        },
        { onConflict: 'shop_domain' }
      )

    if (dbError) throw dbError

    // Varsayılan store settings oluştur (yoksa)
    await supabase
      .from('store_settings')
      .upsert(
        {
          shop_domain: shop,
          shopify_commission: 0.03,
          shipping_cost: 0,
        },
        { onConflict: 'shop_domain' }
      )

    // Dashboard'a yönlendir
    const dashboardUrl = new URL('/dashboard', process.env.NEXT_PUBLIC_APP_URL)
    dashboardUrl.searchParams.set('shop', shop)

    const response = NextResponse.redirect(dashboardUrl.toString())
    response.cookies.delete('shopify_oauth_state')

    return response
  } catch (err) {
    console.error('OAuth callback hatası:', err)
    return NextResponse.json({ error: 'Yetkilendirme başarısız' }, { status: 500 })
  }
}
