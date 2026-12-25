# Portföy AI Asistan — Cloudflare Worker Kurulum Rehberi

Bu klasördeki `worker.js`, Google Cloud kredinizi kullanan **Gemini API (`gemini-helium`)** ile siteniz (`https://goktani.github.io`) arasında güvenli bir köprü görevi görür. API anahtarınız **asla** tarayıcıda veya GitHub'da görünmez; yalnızca Cloudflare sunucusunda şifreli olarak saklanır.

---

## Adım 1: Google Cloud Kredili Projenizden Gemini API Anahtarı Alın

1. [Google AI Studio — API Keys](https://aistudio.google.com/apikey) sayfasına gidin.
2. **Create API Key** butonuna tıklayın ve açılan listeden **₺4.054 kredinizin bulunduğu Google Cloud projenizi** seçin (veya projeyi bağlayın).
3. Oluşan API anahtarını kopyalayın.
4. *(Önerilen)* Google Cloud Console → **Billing → Budgets & alerts** bölümünden örneğin **₺500** için e-posta uyarısı kurabilirsiniz.

---

## Adım 2: Cloudflare Worker Oluşturun (Ücretsiz)

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) hesabınıza giriş yapın.
2. Sol menüden **Compute (Workers) → Workers & Pages → Create** yolunu izleyin ve **Start with Hello World!** (Create Worker) seçeneğini seçin.
3. Worker'a bir isim verin (ör. `goktani-portfolio-ai`) ve **Deploy** butonuna basın.
4. **Edit Code** butonuna tıklayın, mevcut örnek kodu silip bu klasördeki `worker.js` dosyasının **tamamını** yapıştırın ve sağ üstten **Deploy** edin.
5. Worker sayfasında **Settings → Variables and Secrets → + Add** bölümüne gidin:
   - **Type:** `Secret` seçin (kesinlikle Plaintext değil).
   - **Variable name:** `GEMINI_API_KEY`
   - **Value:** Adım 1'de aldığınız Gemini API anahtarını yapıştırıp **Save / Deploy** deyin.

---

## Adım 3: Portföy Sitenize Bağlayın

1. Cloudflare Worker ekranının üst kısmında görünen adresinizi kopyalayın (ör. `https://goktani-portfolio-ai.kullanici.workers.dev`).
2. `js/data.js` dosyasındaki `chatbotWorkerUrl` satırına bu adresi yapıştırın:
   ```javascript
   chatbotWorkerUrl: "https://goktani-portfolio-ai.kullanici.workers.dev",
   ```
3. Değişikliği GitHub'a gönderin:
   ```powershell
   git add js/data.js
   git commit -m "Connect Gemini AI chatbot via Cloudflare Worker"
   git push
   ```

Yaklaşık 30 saniye içinde `https://goktani.github.io` üzerindeki **AI Asistan** doğrudan **Gemini AI** ile canlı yanıt vermeye başlayacaktır.

---

## Dahili Güvenlik Önlemleri
- **CORS Kilidi:** Yalnızca `https://goktani.github.io` adresinden gelen isteklere izin verir.
- **Hız Sınırı (Rate Limit):** IP başına dakikada en fazla **10** istek kabul eder.
- **Kısa & Odaklı Yanıt:** `max_output_tokens: 450` sınırı ve sistem talimatı sayesinde bot yalnızca Göktan İren'in CV'si, projeleri ve uzmanlığı hakkında konuşur.
