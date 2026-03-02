'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'

interface ProfitResult {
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

interface Summary {
  revenue: number
  netProfit: number
  margin: number
  orderCount: number
  cogs: number
  shopifyFee: number
  shippingCost: number
}

function fmt(n: number) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'USD' }).format(n)
}

function StatCard({
  label,
  value,
  sub,
  color,
}: {
  label: string
  value: string
  sub?: string
  color: string
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  )
}

export default function DashboardClient() {
  const searchParams = useSearchParams()
  const shop = searchParams.get('shop')

  const [orders, setOrders] = useState<ProfitResult[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!shop) return

    setLoading(true)
    setError(null)

    fetch(`/api/orders?shop=${encodeURIComponent(shop)}`)
      .then((r) => {
        if (!r.ok) return r.json().then((e: { error: string }) => Promise.reject(e.error))
        return r.json()
      })
      .then((data) => {
        setOrders(data.orders)
        setSummary(data.summary)
      })
      .catch((err: unknown) => setError(typeof err === 'string' ? err : 'Veri yüklenemedi'))
      .finally(() => setLoading(false))
  }, [shop])

  if (!shop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">
          Mağaza bağlı değil.{' '}
          <a href="/install" className="text-blue-600 underline">
            Kurulum yap
          </a>
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10" />
            </svg>
          </div>
          <span className="font-bold text-gray-900">NetProfit</span>
        </div>
        <span className="text-sm text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{shop}</span>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Kâr Analizi</h1>

        {/* Hata */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Yükleniyor */}
        {loading && (
          <div className="flex items-center gap-2 text-gray-400 mb-6 text-sm">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Siparişler yükleniyor...
          </div>
        )}

        {/* Özet Kartlar */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
              label="Toplam Ciro"
              value={fmt(summary.revenue)}
              sub={`${summary.orderCount} sipariş`}
              color="text-gray-900"
            />
            <StatCard
              label="Net Kâr"
              value={fmt(summary.netProfit)}
              sub={`%${summary.margin.toFixed(1)} marj`}
              color={summary.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}
            />
            <StatCard
              label="Shopify Ücretleri"
              value={fmt(summary.shopifyFee)}
              color="text-orange-500"
            />
            <StatCard
              label="Kargo Maliyeti"
              value={fmt(summary.shippingCost)}
              color="text-blue-500"
            />
          </div>
        )}

        {/* Sipariş Tablosu */}
        {orders.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">Son Siparişler</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-gray-400 bg-gray-50">
                    <th className="px-6 py-3 font-medium">Sipariş</th>
                    <th className="px-6 py-3 font-medium">Tarih</th>
                    <th className="px-6 py-3 font-medium text-right">Ciro</th>
                    <th className="px-6 py-3 font-medium text-right">Maliyet</th>
                    <th className="px-6 py-3 font-medium text-right">Shopify</th>
                    <th className="px-6 py-3 font-medium text-right">Net Kâr</th>
                    <th className="px-6 py-3 font-medium text-right">Marj</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-gray-50">
                      <td className="px-6 py-3 font-medium text-gray-900">
                        #{order.orderNumber}
                      </td>
                      <td className="px-6 py-3 text-gray-400">
                        {new Date(order.createdAt).toLocaleDateString('tr-TR')}
                      </td>
                      <td className="px-6 py-3 text-right">{fmt(order.revenue)}</td>
                      <td className="px-6 py-3 text-right text-gray-500">{fmt(order.cogs)}</td>
                      <td className="px-6 py-3 text-right text-orange-500">{fmt(order.shopifyFee)}</td>
                      <td className={`px-6 py-3 text-right font-semibold ${order.netProfit >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                        {fmt(order.netProfit)}
                      </td>
                      <td className={`px-6 py-3 text-right ${order.margin >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                        %{order.margin.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Ürün maliyeti uyarısı */}
        {!loading && orders.length > 0 && summary?.cogs === 0 && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded-xl px-5 py-4 text-sm">
            <strong>Ürün maliyetleri girilmemiş!</strong> Doğru kâr hesabı için her ürünün
            maliyetini girin.
          </div>
        )}

        {/* Boş durum */}
        {!loading && !error && orders.length === 0 && !summary && (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
            <p className="text-gray-400 mb-2">Henüz sipariş bulunamadı</p>
            <p className="text-sm text-gray-300">
              Shopify mağazanızda sipariş oluştuktan sonra buraya yansıyacak.
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
