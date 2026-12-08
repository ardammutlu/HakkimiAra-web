// HakkımıAra Worker'ına eklenecek CORS kodu
// Web sitesinin adresini buraya yaz (yayınladıktan sonra). Test için "*" kullanabilirsin.
const IZINLI_ADRESLER = [
  "https://hakkimiara.pages.dev",   // Cloudflare Pages adresin (kendi adresinle değiştir)
];

function corsBasliklari(istek) {
  const origin = istek.headers.get("Origin") || "";
  const izinli = IZINLI_ADRESLER.includes("*") || IZINLI_ADRESLER.includes(origin);
  return {
    "Access-Control-Allow-Origin": izinli ? origin : IZINLI_ADRESLER[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-uygulama-anahtari",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

export default {
  async fetch(istek, env, ctx) {
    // 1) Tarayıcının ön kontrol (preflight) isteğine cevap ver
    if (istek.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsBasliklari(istek) });
    }

    // 2) Mevcut kodunu çalıştır (şu anki fetch fonksiyonunun içeriğini eskiFetch'e taşı)
    const cevap = await eskiFetch(istek, env, ctx);

    // 3) Her cevaba CORS başlıklarını ekle
    const yeni = new Response(cevap.body, cevap);
    for (const [k, v] of Object.entries(corsBasliklari(istek))) yeni.headers.set(k, v);
    return yeni;
  },
};

// Buraya Worker'ının ŞU ANKİ fetch fonksiyonunun içini yapıştır:
async function eskiFetch(istek, env, ctx) {
  // ... mevcut kodun (sorular / sonuc / devam yolları) ...
}
