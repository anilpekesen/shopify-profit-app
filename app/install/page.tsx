export default function InstallPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full mx-4">
        {/* Logo / Başlık */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">NetProfit</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Shopify mağazanızın gerçek kârını görün
          </p>
        </div>

        {/* Özellikler */}
        <ul className="space-y-2 mb-8 text-sm text-gray-600">
          {[
            'Gerçek zamanlı kâr ve zarar analizi',
            'Sipariş başına net kazanç hesabı',
            'Shopify komisyon ve kargo düşümü',
            'PDF fatura oluşturma (Pro)',
          ].map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        {/* Form */}
        <form action="/api/auth" method="GET">
          <label htmlFor="shop" className="block text-sm font-medium text-gray-700 mb-1">
            Mağaza Adresiniz
          </label>
          <div className="flex gap-2">
            <input
              id="shop"
              type="text"
              name="shop"
              placeholder="maganiz.myshopify.com"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              Bağlan
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Örnek: my-store.myshopify.com
          </p>
        </form>
      </div>
    </main>
  )
}
