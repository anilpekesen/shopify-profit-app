# Proje İlerleme Durumu

## Tamamlananlar

- [x] Supabase kurulum (qtslwrgjtldnsgrtuhuu, West EU)
- [x] Tablolar: stores, orders, product_costs, store_settings, invoices
- [x] Next.js 14 + TypeScript + Tailwind kurulum
- [x] Shopify OAuth flow (install → callback → token kayıt)
- [x] Siparişleri çekme + kâr hesaplama (lib/profit.ts)
- [x] Dashboard UI (özet kartlar + sipariş tablosu)
- [x] Webhook endpoint
- [x] GitHub repo oluşturuldu: github.com/anilpekesen/shopify-profit-app
- [x] Git commit yapıldı

---

## Bekleyen Adımlar

### 1. GitHub Push
```bash
git config --global credential.helper osxkeychain
git push -u origin main
```

### 2. Vercel Deploy
1. vercel.com → New Project → shopify-profit-app reposunu import et
2. Environment Variables ekle:
   - NEXT_PUBLIC_SUPABASE_URL
   - NEXT_PUBLIC_SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY
   - SHOPIFY_API_KEY
   - SHOPIFY_API_SECRET
   - SHOPIFY_SCOPES
   - NEXT_PUBLIC_APP_URL = https://[vercel-domain]
3. Deploy et

### 3. Shopify Partners Güncelle
- App URL: https://[vercel-domain]
- Redirect URL: https://[vercel-domain]/api/auth/callback

### 4. Yeniden Install
- Supabase → stores tablosu → whanotify-dev kaydını sil
- https://[vercel-domain]/install → whanotify-dev.myshopify.com ile bağlan

---

## Sonraki Geliştirmeler
- [ ] Ürün maliyet girişi formu
- [ ] Satış trendi grafiği
- [ ] PDF fatura (pdfkit)
- [ ] Chrome Extension
- [ ] Shopify Billing API ($19/ay)
- [ ] Vercel production deploy

---

## Bilinen Sorunlar
- 403 hatası → eski token, Supabase'den sil + yeniden install
- localhost:3000 Shopify admin'de açılmıyor → Vercel URL ile çözülecek
