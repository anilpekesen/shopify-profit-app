import { NextRequest, NextResponse } from 'next/server'
import { shopifyFetch } from '@/lib/shopify'
import { calculateProfit, aggregateProfits, ShopifyOrder, ProductCost } from '@/lib/profit'
import { createServiceClient } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const shop = request.nextUrl.searchParams.get('shop')

  if (!shop) {
    return NextResponse.json({ error: 'shop parametresi gerekli' }, { status: 400 })
  }

  const supabase = createServiceClient()

  // Mağaza access token'ını al
  const { data: store, error: storeError } = await supabase
    .from('stores')
    .select('access_token')
    .eq('shop_domain', shop)
    .single()

  if (storeError || !store) {
    return NextResponse.json({ error: 'Mağaza bulunamadı, önce kurulum yapın' }, { status: 404 })
  }

  // Ürün maliyetleri ve ayarları paralel çek
  const [{ data: productCosts }, { data: settings }] = await Promise.all([
    supabase.from('product_costs').select('product_id, cost').eq('shop_domain', shop),
    supabase.from('store_settings').select('*').eq('shop_domain', shop).single(),
  ])

  // Shopify'dan siparişleri çek
  let ordersData: { orders: ShopifyOrder[] }
  try {
    ordersData = await shopifyFetch<{ orders: ShopifyOrder[] }>(
      shop,
      store.access_token,
      '/orders.json?status=any&limit=250&fields=id,order_number,total_price,subtotal_price,total_discounts,line_items,shipping_lines,financial_status,created_at'
    )
  } catch (err) {
    console.error('Shopify API hatası:', err)
    return NextResponse.json({ error: `Shopify bağlantısı başarısız: ${err instanceof Error ? err.message : err}` }, { status: 502 })
  }

  const storeSettings = {
    shopify_commission: settings?.shopify_commission ?? 0.03,
    shipping_cost: settings?.shipping_cost ?? 0,
  }

  const profits = (ordersData.orders ?? []).map((order) =>
    calculateProfit(order, (productCosts as ProductCost[]) ?? [], storeSettings)
  )

  const summary = aggregateProfits(profits)

  return NextResponse.json({ orders: profits, summary })
}
