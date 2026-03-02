# 🚀 Shopify Profit App — Proje Yol Haritası

## 📋 Proje Özeti
Shopify mağaza sahipleri için **kâr analizi + PDF fatura + satış trendleri** sunan hibrit ürün.
- **Shopify App** → Ödeme + temel dashboard
- **Chrome Extension** → Gerçek zamanlı overlay
- **Backend** → Next.js 14 + Supabase

---

## ✅ TAMAMLANDI

### 1. Supabase Kurulum
- [x] Proje oluşturuldu: `shopify-profit-app`
- [x] Bölge: West EU (Frankfurt)
- [x] URL: `https://qtslwrgjt ldnsgrtuhuu.supabase.co`

### 2. Veritabanı Tabloları
- [x] `stores` — Mağaza bilgileri + access token
- [x] `orders` — Siparişler + hesaplanmış kâr
- [x] `product_costs` — Ürün maliyetleri (satıcı girer)
- [x] `store_settings` — Kargo, komisyon ayarları
- [x] `invoices` — PDF fatura kayıtları

### 3. Next.js Kurulum
- [x] `create-next-app@16.1.6` — TypeScript + Tailwind + App Router
- [x] `@shopify/shopify-api` kuruldu
- [x] `@supabase/supabase-js` kuruldu

---

## 🔄 YAPILACAKLAR

### ADIM 1 — Environment Variables ✅
```bash
# .env.local dosyası oluştur
NEXT_PUBLIC_SUPABASE_URL=https://qtslwrgjtldnsgrtuhuu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
SHOPIFY_API_KEY=           # Shopify Partner'dan alınacak
SHOPIFY_API_SECRET=        # Shopify Partner'dan alınacak
SHOPIFY_SCOPES=read_orders,read_products,read_customers
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### ADIM 2 — Shopify Partner App Oluştur
1. https://partners.shopify.com git
2. Apps → Create App → Public App
3. App adı: `Profit Kit` (veya başka isim)
4. App URL: `http://localhost:3000`
5. Redirect URL: `http://localhost:3000/api/auth/callback`
6. API Key ve Secret'ı `.env.local`'a yaz

### ADIM 3 — Shopify OAuth Kurulum ✅
Dosyalar:
```
app/
├── api/
│   ├── auth/
│   │   ├── route.ts          # OAuth başlat
│   │   └── callback/
│   │       └── route.ts      # Token al, DB'ye kaydet
│   ├── orders/
│   │   └── route.ts          # Siparişleri çek + kâr hesapla
│   └── webhooks/
│       └── route.ts          # Shopify webhook'ları
├── dashboard/
│   └── page.tsx              # Ana dashboard
└── layout.tsx
```

### ADIM 4 — Shopify API Entegrasyonu
- [x] OAuth flow (install → token al) → `app/api/auth/route.ts` + `app/api/auth/callback/route.ts`
- [x] Sipariş çekme (`/admin/api/orders.json`) → `app/api/orders/route.ts`
- [x] Kâr hesaplama motoru → `lib/profit.ts`
- [x] Webhook: `orders/create`, `orders/updated`, `app/uninstalled` → `app/api/webhooks/route.ts`

### ADIM 5 — Dashboard UI
- [x] Kâr özeti kartları → `app/dashboard/DashboardClient.tsx`
- [x] Sipariş listesi + net kâr kolonu
- [ ] Ürün maliyet girişi formu (sonraki adım)
- [ ] Satış trendi grafiği (sonraki adım)

### ADIM 6 — PDF Fatura
- [ ] `pdfkit` veya `puppeteer` kur
- [ ] Fatura template'i
- [ ] Otomatik oluşturma (sipariş gelince)
- [ ] Email gönderme (opsiyonel)

### ADIM 7 — Chrome Extension
```
extension/
├── manifest.json
├── background.js
├── content.js          # admin.shopify.com'da çalışır
├── popup/
│   ├── index.html
│   └── App.tsx         # React + Vite
└── icons/
```
- [ ] Vite + React kurulum
- [ ] manifest.json (Manifest V3)
- [ ] Backend'den veri çekme
- [ ] Sipariş sayfasında overlay gösterme

### ADIM 8 — Shopify Billing
- [ ] Subscription plan oluştur ($19/ay)
- [ ] Free trial (14 gün)
- [ ] Plan kontrolü (aktif mi?)

### ADIM 9 — Deploy
- [ ] Vercel'e deploy
- [ ] `.env` production değerleri
- [ ] Shopify App URL'lerini güncelle
- [ ] App Store submission

---

## 💰 Fiyatlandırma Planı
| Plan | Fiyat | Özellikler |
|------|-------|------------|
| Free | $0 | 50 sipariş/ay, temel kâr |
| Pro | $19/ay | Sınırsız sipariş, PDF fatura, trend analizi |

---

## 🛠 Tech Stack
| Katman | Teknoloji |
|--------|-----------|
| Frontend | Next.js 14 (App Router) |
| Backend | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth | Shopify OAuth |
| Extension | React + Vite |
| PDF | pdfkit |
| Deploy | Vercel |
| Ödeme | Shopify Billing API |

---

## 📁 Klasör Yapısı (Hedef)
```
shopify-profit-app/
├── app/
│   ├── api/
│   │   ├── auth/route.ts
│   │   ├── auth/callback/route.ts
│   │   ├── orders/route.ts
│   │   ├── dashboard/route.ts
│   │   └── webhooks/route.ts
│   ├── dashboard/page.tsx
│   ├── install/page.tsx
│   └── layout.tsx
├── lib/
│   ├── shopify.ts        # Shopify API client
│   ├── supabase.ts       # Supabase client
│   └── profit.ts         # Kâr hesaplama fonksiyonları
├── extension/            # Chrome Extension
│   ├── manifest.json
│   ├── src/
│   └── dist/
├── .env.local
├── ROADMAP.md            # Bu dosya
└── package.json
```

---

## 🔑 Önemli Linkler
- Supabase Dashboard: https://supabase.com/dashboard/project/qtslwrgjt ldnsgrtuhuu
- Shopify Partners: https://partners.shopify.com
- Dev Store: https://admin.shopify.com/store/whanotify-dev

---

## 📝 Notlar
- Shopify ilk $1M gelire kadar **%0 komisyon** alıyor
- Extension DOM'a bağımlı değil — tüm veri Supabase'den geliyor
- RLS şimdilik kapalı, production'da açılacak
- WhatsApp bildirimi şimdilik kapsam dışı
