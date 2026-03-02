export interface ShopifyOrder {
  id: string
  order_number: number
  total_price: string
  subtotal_price: string
  total_discounts: string
  line_items: ShopifyLineItem[]
  shipping_lines: ShopifyShippingLine[]
  financial_status: string
  created_at: string
}

export interface ShopifyLineItem {
  product_id: string | null
  quantity: number
  price: string
  title: string
}

export interface ShopifyShippingLine {
  price: string
}

export interface ProductCost {
  product_id: string
  cost: number
}

export interface StoreSettings {
  shopify_commission: number  // Örnek: 0.03 = %3
  shipping_cost: number       // 0 = gerçek Shopify kargo ücreti kullan
}

export interface ProfitResult {
  orderId: string
  orderNumber: number
  revenue: number
  cogs: number
  shippingCost: number
  shopifyFee: number
  netProfit: number
  margin: number
  financialStatus: string
  createdAt: string
}

export function calculateProfit(
  order: ShopifyOrder,
  productCosts: ProductCost[],
  settings: StoreSettings
): ProfitResult {
  const revenue = parseFloat(order.total_price)
  const subtotal = parseFloat(order.subtotal_price)

  // Ürün maliyetleri hesabı
  const costsMap = new Map(productCosts.map((p) => [p.product_id, p.cost]))
  const cogs = order.line_items.reduce((sum, item) => {
    const costPerUnit = item.product_id ? (costsMap.get(item.product_id) ?? 0) : 0
    return sum + costPerUnit * item.quantity
  }, 0)

  // Kargo maliyeti
  const actualShipping = order.shipping_lines.reduce(
    (sum, line) => sum + parseFloat(line.price),
    0
  )
  const shippingCost = settings.shipping_cost > 0 ? settings.shipping_cost : actualShipping

  // Shopify işlem ücreti
  const shopifyFee = subtotal * settings.shopify_commission

  const netProfit = revenue - cogs - shippingCost - shopifyFee
  const margin = revenue > 0 ? (netProfit / revenue) * 100 : 0

  return {
    orderId: order.id,
    orderNumber: order.order_number,
    revenue,
    cogs,
    shippingCost,
    shopifyFee,
    netProfit,
    margin,
    financialStatus: order.financial_status,
    createdAt: order.created_at,
  }
}

export function aggregateProfits(profits: ProfitResult[]) {
  const totals = profits.reduce(
    (acc, p) => ({
      revenue: acc.revenue + p.revenue,
      cogs: acc.cogs + p.cogs,
      shippingCost: acc.shippingCost + p.shippingCost,
      shopifyFee: acc.shopifyFee + p.shopifyFee,
      netProfit: acc.netProfit + p.netProfit,
    }),
    { revenue: 0, cogs: 0, shippingCost: 0, shopifyFee: 0, netProfit: 0 }
  )

  return {
    ...totals,
    margin: totals.revenue > 0 ? (totals.netProfit / totals.revenue) * 100 : 0,
    orderCount: profits.length,
  }
}