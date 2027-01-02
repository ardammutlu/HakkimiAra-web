# HakkımıAra

**Canlı site:** https://ardammutlu.github.io/HakkimiAra-web/

Ayıplı ürün, kaybolan kargo ya da bankanın haksız kestiği bir ücret gibi tüketici sorunlarında ne yapılabileceğini sade bir dille anlatan ve başvuru dilekçesini hazırlayan web sitesi.

## Nasıl çalışır?

1. Kullanıcı konuyu seçer (ürün, kargo, banka) ve yaşadığını kendi cümleleriyle yazar.
2. Site, eksik bilgileri tamamlamak için en fazla 5 soru sorar. Sayfa yenilenirse anlatım, sorular ve verilen cevaplar sekme kapanana kadar durur.
3. Hakları, başvuru yeri, süreler, izlenecek adımlar ve hazır dilekçe gösterilir. Dilekçede doldurulmayı bekleyen `[Ad Soyad]` gibi yerler sayılır, tek düğmeyle sırayla gezilir. Dilekçe kopyalanabilir, `.txt` olarak indirilebilir ya da yazdırılabilir. Elle yapılan değişiklikler yalnızca tarayıcıda saklanır, sunucuya gönderilmez; istenirse ilk metne dönülür.
4. Kayıt "Gönderildi" yapılınca "Davalarım"da kaç gündür cevap beklendiği yazar; 15 gün sonrası için takvim hatırlatması (`.ics`) indirilebilir. Hatırlatmaya anlatım ya da dilekçe yazılmaz. Karşı taraf cevap verdiğinde (kabul, kısmi kabul, red ya da cevap yok) "Davalarım"daki kayıttan gelişme eklenir; bir sonraki adım ve gerekirse yeni dilekçe hazırlanır.
5. Kayıtlar yalnızca tarayıcıda tutulur. "Davalarım"dan yedek dosyası (`.json`) indirilip aynı ya da başka bir cihazda geri yüklenebilir; var olan kayıtların üstüne yazılmaz.

Yapay zekâ yalnızca kullanıcının anlattığını düzenler. Hukuki çerçeve (6502 sayılı Kanun'daki seçimlik haklar, zamanaşımı, hakem heyeti ve mahkeme yolu) `worker.js` içindeki doğrulanmış bilgilerden gelir; parasal sınırlar gibi her yıl değişen rakamlar verilmez, resmi kaynaktan kontrol edilmesi önerilir.

## Yapı

```
index.html             tek sayfalık arayüz (HTML, CSS, JavaScript)
worker.js              Cloudflare Worker: istekleri denetler, Gemini API'ye iletir
worker-cors-ekle.js    eski bir Worker'a yalnızca CORS desteği eklemek için parça
```

Gemini API anahtarı tarayıcıya hiç inmez; sayfa yalnızca Worker ile konuşur. Worker:

- Yalnızca izinli adreslerden (`IZINLI_ADRESLER`) gelen istekleri kabul eder.
- Her IP adresine günde 30 istek sınırı uygular; sayaç Türkiye saatiyle gece yarısı sıfırlanır (`LIMIT_KV` bağlıysa kalıcı, değilse bellek içi sayaç).
- Hikâyeyi 20–4000 karakterle sınırlar ve yapay zekânın yanıtını belirli alanlara süzer.

## Kurulum

Worker'ı Cloudflare'de oluşturup `worker.js`'i yapıştırın ve şu gizli değişkenleri tanımlayın:

| Değişken | Açıklama |
|---|---|
| `GEMINI_API_KEY` | Google AI Studio'dan alınan anahtar |
| `UYGULAMA_ANAHTARI` | Sayfanın `x-uygulama-anahtari` başlığında gönderdiği değer |
| `LIMIT_KV` | (isteğe bağlı) Günlük sınır için KV ad alanı |

Ardından `index.html` içindeki `SUNUCU` adresini kendi Worker adresinizle değiştirin.

Sayfayı bilgisayarda `index.html`'i açarak denerken `worker.js`'te `YEREL_TEST = true` yapın; böylece `file://` ve `localhost` kaynaklı istekler kabul edilir. Yayındaki Worker'da bu değer `false` olmalıdır.

## Uyarı

Bu site hukuki danışmanlık yerine geçmez; genel bilgi verir ve dilekçe taslağı hazırlar.
