# 🐯 Kaplan Oyunu - Platform Oyunu

Google Dino oyununa benzer şekilde tasarlanmış, son derece detaylı ve eğlenceli bir platform oyunu!

## 🎮 Oyun Özellikleri

- **Detaylı Kaplan Karakteri**: 
  - Gerçekçi görünümlü kaplan şekli
  - Koşma animasyonu (bacak hareketi)
  - Kuyruk sallanma animasyonu
  - Kaplan deseni ve pençeler
  - İfadeli gözler ve kaslı görünüm

- **Gelişmiş Kaya Engelleri**:
  - 3D dönme animasyonu
  - Gradient doku ve daha gerçekçi tasarım
  - Detaylı çatlak ve kaya dokusu efektleri

- **Güzel Orman Arka Planı**:
  - Gradient gökyüzü
  - Dağ silueti
  - Detaylı, kat kat ağaçlar
  - Hareket eden bulutlar
  - Doku detayları

- **Dinamik Zorluk Sistemi**:
  - 7 farklı zorluk seviyesi (Level 0-6)
  - Skor tabanlı otomatik zorluk artışı
  - Kayaların hızı ve spawn oranı artış gösterir
  - Ekranda zorluk göstergesi

- **Grafik ve Animasyonlar**:
  - Smooth kaplan koşma animasyonu
  - Kuyruk sallanma efekti
  - Bacak hareketi senkronizasyonu
  - Kaya dönme animasyonu

- **Skor Sistemi**: Yüksek skor kaydedilir
- **Duraklat/Devam Et**: Oyun sırasında duraklatabilirsiniz
- **Responsive Tasarım**: Masaüstü ve mobil cihazlarda oynanabilir

## 🎯 Zorluk Seviyeleri

| Level | Skor | Hız Çarpanı | Spawn Oranı |
|-------|------|------------|------------|
| 0 | 0-79 | 1.0x | 110 frame |
| 1 | 80-149 | 1.3x | 90 frame |
| 2 | 150-249 | 1.6x | 70 frame |
| 3 | 250-379 | 2.0x | 50 frame |
| 4 | 380-549 | 2.4x | 30 frame |
| 5 | 550-749 | 2.8x | 10 frame |
| 6 | 750+ | 3.2x | Ekstrem |

## 🎮 Nasıl Oynanır?

1. **Oyunu Başlat** butonuna tıklayın
2. **SPACE** veya **YUKARI OK** tuşu ile zıplayın
3. Kayalardan kaçın
4. Mümkün olduğunca yüksek skor almaya çalışın
5. Oyun ilerledikçe zorluk otomatik olarak artar

## 📊 Oyun Mekanikleri

- **Skor Sistemi**: Geçilen her kaya için 10 puan × zorluk seviyesi
- **Fizik**: Gerçekçi yerçekimi ve zıplama mekanik
- **Animasyonlar**: Smooth 60 FPS animasyonlar
- **Rastgele Engel Aralığı**: Kayaların spawn olma aralığı her zaman değişiyor (%70-%130 varyasyon)
  - Oyunu daha unpredictable ve zorlayıcı yapıyor
- **Hız**: Zorluk seviyesi arttıkça kayaların ve spawn oranının hızı artar

## 📁 Dosya Yapısı

```
platformoyunu/
├── index.html      # Ana HTML dosyası (UI ve butonlar)
├── styles.css      # Stil dosyası (tasarım ve responsive)
├── game.js         # Oyun mantığı (sınıflar ve mekanik)
└── README.md       # Bu dosya
```

## 🛠️ Teknolojiler

- **HTML5**: Sayfa yapısı
- **CSS3**: Stil ve tasarım (gradients, flexbox, responsive)
- **Canvas API**: Tüm grafiklerin programatik çizimi
- **Vanilla JavaScript**: Oyun mekanik ve fizik
  - Nesne yönelimli programlama
  - requestAnimationFrame animasyonları
  - localStorage skor saklama

## 🚀 Nasıl Başlanır?

1. Dosyaları bilgisayarınıza indirin
2. `index.html` dosyasını bir web tarayıcısında açın
3. Oyunu oynayın!

## 💾 Özellikler

- Yüksek skor localStorage'de otomatik olarak kaydedilir
- Oyun duraklatılabilir ve devam edilebilir
- Smooth animasyonlar ve fizik sistemi
- Çeşitli görsel efektler (ağaçlar, dağlar, bulutlar, doku)
- Ekranda canlı zorluk göstergesi (Level, Speed, Time)
- Mobil dostu tasarım

## 🎨 Tasarım Özellikleri

- **Kaplan**: 60+ piksel detaylı çizim
  - Gövde, kafa, kulaklar, gözler, burun
  - Bacak ve pençeler
  - Koşma animasyonu
  - Kaplan deseni

- **Çevre**: Üç katmanlı arka plan
  - Gradient gökyüzü
  - Dağ silueti
  - Detaylı ağaç sistemi

- **UI**: Modern gradient tasarımı
  - Renk şeması: Purple-Blue gradyent
  - Responsive butonlar
  - Skor paneli

## 📝 Notlar

- Oyun tamamen HTML5 Canvas ile çizilmektedir
- Hiçbir harici kütüphane kullanılmamaktadır (saf vanilla JavaScript)
- Tüm grafiklerin programatik olarak oluşturulması sağlanmıştır
- Oyun 60 FPS'de çalışır ve smooth animasyonlar sunar

## 🎯 Tips & Tricks

- Kayaları tahmin ederek önceden zıplayın
- Hızlı bir ritim geliştirin
- Zorluk ne kadar yüksekse, o kadar uzun oynanamaz!
- En yüksek skorunuzu geçmeye çalışın 🏆

Eğlenceli oyunlar! 🎮

---

**Geliştirici**: AI Assistant  
**Tarih**: 2025  
**Versiyon**: 2.0 (Geliştirilmiş Grafik ve Zorluk Sistemi)
