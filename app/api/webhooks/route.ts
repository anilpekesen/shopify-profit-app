import { NextRequest, NextResponse } from 'next/server'
import { verifyWebhookHmac } from '@/lib/shopify'
import { createServiceClient } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  const rawBody = await request.text()
  const hmacHeader = request.headers.get('x-shopify-hmac-sha256') ?? ''
  const topic = request.headers.get('x-shopify-topic') ?? ''
  const shop = request.headers.get('x-shopify-shop-domain') ?? ''

  // Webhook imzasını doğrula
  if (!verifyWebhookHmac(rawBody, hmacHeader)) {
    return NextResponse.json({ error: 'Geçersiz webhook imzası' }, { status: 401 })
  }

  const payload = JSON.parse(rawBody)
  const supabase = createServiceClient()

  switch (topic) {
    case 'orders/create':
    case 'orders/updated': {
      await supabase.from('orders').upsert(
        {
          shop_domain: shop,
          shopify_order_id: payload.id.toString(),
          order_number: payload.order_number,
          total_price: parseFloat(payload.total_price),
          financial_status: payload.financial_status,
          created_at: payload.created_at,
        },
        { onConflict: 'shopify_order_id' }
      )
      break
    }

    case 'app/uninstalled': {
      // Mağaza token'ını sil (GDPR uyumu)
      await supabase
        .from('stores')
        .update({ access_token: null, uninstalled_at: new Date().toISOString() })
        .eq('shop_domain', shop)
      break
    }
  }

  return NextResponse.json({ success: true })
}
