<div align="center">
  <img src="public/icons/mark.png" width="72" alt="Lexi logosu">
  <h1>Lexi</h1>
  <p>İngilizce–Türkçe kelime kartları, kısa testler ve Android ana ekranında günlük tekrar.</p>
  <p><strong>893 hazır kart</strong> · A1–C2 · 6 renk teması · Android ve web</p>
  <p><a href="#ilk-tur">İlk tur</a> · <a href="#android">Android</a> · <a href="#gelistirme">Geliştirme</a> · <a href="#yedek">Yedekleme</a></p>
</div>

| Kelime kartları | Çoklu kategori seçimi | Widget ayarları |
| :---: | :---: | :---: |
| ![İngilizce kart ve gizli Türkçe yanıt](docs/kartlar.png) | ![A1 ve A2 birlikte seçiliyken 200 kart](docs/secim.png) | ![Büyük widget ve dil yönü seçenekleri](docs/widget.png) |

Lexi ile birden fazla seviye ve konuyu tek destede çalışabilirsin. Kartlar, testler ve ilerleme kaydı çevrimdışı çalışır. Çevrimiçi sözlük için internet gerekir.

<a id="ilk-tur"></a>
## İlk tur

1. **Kartlar** ekranında **Tüm kelimeler** düğmesine dokun. Örneğin A1 ve A2’yi seçip **Uygula** ile 200 kartlık bir deste oluştur.
2. Anlamı hatırlamaya çalış. İpucu için ampule, yanıtı görmek için puslu metne dokun.
3. Bildiğin kartı sağa kaydır. Sola kaydırdığın kart aynı turda tekrar karşına çıkar.
4. **Test** sekmesinde **Tekrar listem** seçeneğiyle zorlandığın kelimelerden en fazla 10 soruluk bir test başlat.

600 kart altı seviyeye eşit dağıtılmıştır. Seviye etiketleri yaklaşık çalışma düzeyini gösterir. Diğer 293 kart konu listelerini ve 78 düzensiz fiili içerir. Aynı kelime farklı anlam veya çekimlerle birden fazla kartta bulunabilir.

<a id="android"></a>
## Android

**Widget** · Ana ekrana Lexi widget’ını ekle. Boyutunu değiştirdiğinde mini, kompakt veya büyük yerleşim otomatik seçilir. **Ayarlar → Widget** bölümünde uygulamadan bağımsız renk, dil yönü ve yanıt gizleme seçeneklerini bulabilirsin.

**Hatırlatmalar** · Zil simgesinden saat aralığını, sessiz saatleri ve kelime havuzunu seç. “Kelime ve anlam” seçildiğinde yanıt bildirimin içinde görünür. Uygulama bir seferde en fazla 60 bildirim planlar ve açıldıkça planı yeniler. Açılır bildirimler telefonun izinlerine ve kanal ayarlarına bağlıdır.

### Deneme APK’sı

[Build APK iş akışında](https://github.com/bamsii1/Lexi/actions/workflows/build.yml) başarılı bir çalıştırmayı aç. **Artifacts → Lexi** arşivini indirip içindeki `app-debug.apk` dosyasını çıkar. Bu paket geliştirme ve cihaz testleri içindir. Üzerine güncelleme için kurulu sürümle aynı imza gerekir.

<a id="gelistirme"></a>
## Geliştirme

React 19, TypeScript, Vite 7 ve Capacitor 8 kullanılır. Node.js 24 ve npm ile proje kökünde çalıştır:

```sh
npm ci
npm run dev
```

| Komut | Sonuç |
| --- | --- |
| `npm test` | Kart kimlikleri, seviye filtreleri ve bildirim içeriğini kontrol eder. |
| `npm run build` | TypeScript kontrolünü yapar ve web sürümünü `dist/` altında üretir. |
| `npm run preview` | Derlenmiş web sürümünü yerelde açar. |
| `npm run android` | Web sürümünü derler, Android projesini hazırlar ve yerel kaynakları eşitler. |

### Yerel APK derleme

Linux veya WSL’de Bash, Python 3, JDK 21 ve Android SDK 36 gerekir. Android SDK yolunu tanımladıktan sonra proje kökünde çalıştır:

```sh
npm ci
npm test
npm run android
cd android
bash gradlew assembleDebug
```

Çıktı proje köküne göre `android/app/build/outputs/apk/debug/app-debug.apk` yolundadır. Web önizlemesi bildirim ve widget tasarımını gösterir. Gerçek bildirim teslimini ve ana ekran davranışını Android cihazda kontrol et.

### Kod haritası

| Konum | İçerik |
| --- | --- |
| `src/words.ts`, `src/levels.ts` | Kartlar, sabit kimlikler ve filtreler |
| `src/cards.ts`, `src/categories.ts`, `src/quiz.ts` | Çalışma akışı ve testler |
| `src/settings.ts`, `src/style.css` | Temalar ve widget önizlemesi |
| `src/platform.ts`, `src/notifications.ts` | Bildirim planı ve Android bağlantısı |
| `native/` | Widget kaynakları, simgeler ve Android kurulum betiği |

<a id="yedek"></a>
## Veriler ve yedekleme

İlerleme ve tercihler cihazda `efv1` anahtarıyla saklanır. Uygulamayı kaldırmadan veya tarayıcı verilerini temizlemeden önce **Kütüphane → Dışa Aktar** ile kişisel kartlarını ve ilerlemeni JSON olarak kaydet. Geri yüklemek için JSON metnini aynı bölümdeki alana yapıştırıp **İçe Aktar** düğmesine dokun. Tema ve widget tercihleri bu yedeğe dahil değildir.

Sözlükte aranan kelime [Free Dictionary API](https://dictionaryapi.dev/) hizmetine gönderilir. Yerleşik kartlarla çalışmak için hesap gerekmez.
