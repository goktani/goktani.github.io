# Göktan İren — Kişisel Portföy Web Uygulaması

Çift dilli (**TR / EN**, tarayıcı diline göre otomatik açılan), **Koyu / Açık** tema destekli, sıfır bağımlılıklı kişisel portföy web sitesi.

## Özellikler
- **Otomatik Dil Algılama & Tek Tıkla Geçiş:** Ziyaretçinin tarayıcı dili Türkçe ise `TR`, diğer dillerde `EN` açılır; üst menüden anında değiştirilebilir.
- **Akıllı CV İndirme:** Aktif dile göre otomatik olarak `Goktan-Iren-CV-TR.pdf` veya `Goktan-Iren-CV-EN.pdf` dosyasını indirir.
- **Koyu & Açık Tema:** Varsayılan modern koyu tema + `localStorage` ile hatırlanan açık tema geçişi.
- **Canlı GitHub Repoları:** `api.github.com/users/goktani/repos` üzerinden güncel repoları otomatik çeker (`sessionStorage` önbellekli).
- **Sunucusuz İletişim Formu:** İsteğe bağlı ücretsiz Web3Forms anahtarı veya otomatik `mailto:` taslağı ile çalışır.

---

## 1. GitHub Pages (`https://goktani.github.io`) Üzerinde Ücretsiz Yayınlama

1. GitHub'da **`goktani.github.io`** adıyla **Public** bir repo oluşturun (README veya lisans eklemeden boş oluşturun).
2. Bu klasörde terminali açıp aşağıdaki komutları çalıştırın:

```powershell
git init
git branch -M main
git add .
git commit -m "Initial portfolio release"
git remote add origin https://github.com/goktani/goktani.github.io.git
git push -u origin main
```

3. GitHub'da reponuzun **Settings → Pages → Build and deployment → Source** kısmından **GitHub Actions** seçeneğini seçin.
4. Yaklaşık 30–60 saniye içinde siteniz **`https://goktani.github.io`** adresinde yayına girecektir. Bundan sonra yaptığınız her `git push` otomatik olarak siteyi günceller.

---

## 2. İçerik Güncelleme Rehberi

- **Deneyim, Proje, Yetenek, Yazı veya Sertifika Ekleme:** Yalnızca `js/data.js` dosyasındaki ilgili listeyi düzenlemeniz yeterlidir (`tr` ve `en` blokları).
- **CV Güncelleme:** Yeni PDF'leri aynı isimlerle `assets/cv/Goktan-Iren-CV-TR.pdf` ve `assets/cv/Goktan-Iren-CV-EN.pdf` üzerine kaydedin.
- **Fotoğraf Güncelleme:** Yeni fotoğrafınızı `assets/img/profile.jpg` olarak kaydedin.

---

## 3. İletişim Formunu Doğrudan E-posta Gönderecek Şekilde Aktifleştirme (İsteğe Bağlı)

Form şu an ziyaretçinin e-posta uygulamasını hazır dolu taslakla açar. Ziyaretçilerin form üzerinden doğrudan size e-posta göndermesini isterseniz:
1. [Web3Forms](https://web3forms.com/) adresine girip `34goktan60@gmail.com` ile ücretsiz bir **Access Key** alın (kayıt gerektirmez).
2. `js/data.js` içindeki `web3formsAccessKey: ""` satırına bu anahtarı yapıştırın ve `git push` yapın.
