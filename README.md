# Lexi 

İngilizce–Türkçe kelime çalışmayı pratik ve hızlı hale getiren, mobil öncelikli kelime kartı uygulaması. React ve Tailwind CSS ile geliştirilmiş olup **Capacitor** ve **GitHub Actions** üzerinden otomatik olarak Android APK formatına derlenir.

## Özellikler

- **Kaydırılabilir Kelime Kartları (Flashcards):** Dokunma ve kaydırma (swipe) hareketleriyle hızlı tekrar, blurlu Türkçe anlam gösterimi ve kart sırasını koruyan çalışma düzeni.
- **Kapsamlı Kelime Havuzu:** *English File Intermediate* (B1) kelime listesi ve düzensiz fiiller (V1 / V2 / V3).
- **Sesli Okuma (TTS):** `en-GB` aksanıyla telaffuz desteği (Android `TTS_SERVICE` izni dahil).
- **Mini Test & Kütüphane:** Sekmeler arası hızlı geçiş, kelime ekleme/sözlük arama ve **Free Dictionary API** desteği.
- **Android Native Özellikler:**
  - Ana ekran **Widget** desteği
  - Özel bildirim ikonu (`ic_stat_lexi.png`)
- **Tema & Veri Yönetimi:** Karanlık/açık tema desteği, `localStorage` ile yerel kayıt ve **JSON** yedekleme/geri yükleme.

## Kullanılan Teknolojiler

- **Arayüz:** React, Tailwind CSS
- **Mobil Paketleme:** Capacitor (Android)
- **Otomasyon (CI/CD):** GitHub Actions

## Android APK İndirme (GitHub Actions)

Projeyi bilgisayarınıza Android Studio kurmadan doğrudan GitHub üzerinden APK olarak alabilirsiniz:

1. Üst menüden **Actions** sekmesine gidin.
2. En güncel ve yeşil tikli (**Build APK**) çalıştırmaya tıklayın.
3. Sayfanın en altındaki **Artifacts** bölümünden **`EF-Words-APK`** dosyasını indirin.
4. İnen `.zip` arşivinin içindeki `app-debug.apk` dosyasını telefonunuza aktarıp kurun.

> **Not:** Güncelleme yaparken `www`, `assets`, `native`, `extra`, `package.json` ve `capacitor.config.json` dosyalarını depoya yüklemeniz yeterlidir; GitHub Actions yeni APK'yı otomatik olarak derler.

## Proje Yapısı

```text
├── .github/workflows/build.yml   # Otomatik APK derleme iş akışı
├── assets/                       # Uygulama ikon ve görselleri
├── extra/                        # Bildirim ikonu (ic_stat_lexi.png)
├── native/                       # Android widget (Java, XML, manifest patch)
├── www/                          # Web uygulaması derlenmiş dosyaları
├── capacitor.config.json         # Capacitor yapılandırması
└── package.json                  # Proje bağımlılıkları
