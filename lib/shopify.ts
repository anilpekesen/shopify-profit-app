import crypto from 'crypto'

const SHOPIFY_API_VERSION = '2024-10'

/**
 * Shopify'dan gelen query string'deki HMAC imzasını doğrular
 */
export function verifyHmac(query: URLSearchParams): boolean {
  const hmac = query.get('hmac')
  if (!hmac) return false

  const params = new URLSearchParams()
  query.forEach((value, key) => {
    if (key !== 'hmac') params.append(key, value)
  })

  const sortedParams = Array.from(params.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('&')

  const expectedHmac = crypto
    .createHmac('sha256', process.env.SHOPIFY_API_SECRET!)
    .update(sortedParams)
    .digest('hex')

  try {
    return crypto.timingSafeEqual(
      Buffer.from(hmac, 'utf8'),
      Buffer.from(expectedHmac, 'utf8')
    )
  } catch {
    return false
  }
}

/**
 * Shopify OAuth yetkilendirme URL'i oluşturur
 */
export function buildAuthUrl(shop: string, state: string): string {
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`
  const scopes = process.env.SHOPIFY_SCOPES || 'read_orders,read_products,read_customers'

  return `https://${shop}/admin/oauth/authorize?` + new URLSearchParams({
    client_id: process.env.SHOPIFY_API_KEY!,
    scope: scopes,
    redirect_uri: redirectUri,
    state,
  }).toString()
}

/**
 * OAuth code'u access token ile değiştirir
 */
export async function exchangeCodeForToken(shop: string, code: string): Promise<string> {
  const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.SHOPIFY_API_KEY,
      client_secret: process.env.SHOPIFY_API_SECRET,
      code,
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Token exchange failed: ${text}`)
  }

  const data = await response.json()
  return data.access_token
}

/**
 * Shopify Admin REST API'ye istek atar
 */
export async function shopifyFetch<T = unknown>(
  shop: string,
  accessToken: string,
  endpoint: string
): Promise<T> {
  const response = await fetch(
    `https://${shop}/admin/api/${SHOPIFY_API_VERSION}${endpoint}`,
    {
      headers: {
        'X-Shopify-Access-Token': accessToken,
        'Content-Type': 'application/json',
      },
    }
  )

  if (!response.ok) {
    throw new Error(`Shopify API error ${response.status}: ${endpoint}`)
  }

  return response.json() as Promise<T>
}

/**
 * Webhook imzasını doğrular
 */
export function verifyWebhookHmac(rawBody: string, hmacHeader: string): boolean {
  const expectedHmac = crypto
    .createHmac('sha256', process.env.SHOPIFY_API_SECRET!)
    .update(rawBody, 'utf8')
    .digest('base64')

  try {
    return crypto.timingSafeEqual(
      Buffer.from(hmacHeader, 'utf8'),
      Buffer.from(expectedHmac, 'utf8')
    )
  } catch {
    return false
  }
}