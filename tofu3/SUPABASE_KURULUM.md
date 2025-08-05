# SUPABASE KURULUMU (GÜNCEL)

## 1. Supabase Projesi Oluşturma
- https://app.supabase.com adresinden yeni bir proje oluşturun.
- Proje ayarlarından API anahtarlarınızı alın.

## 2. Veritabanı Şeması
- `supabase-schema.sql` dosyasını Supabase SQL Editor'de çalıştırın.
- Sadece şu tablolar kalacak:
  - `profiles` (kullanıcılar: veli, öğrenci, öğretmen)
  - `parent_connections` (veli-öğrenci bağlantısı)
  - `classes` (sınıflar)
  - `class_students` (sınıf-öğrenci bağlantısı)

## 3. Kimlik Doğrulama
- Supabase Auth ile kullanıcılar (veli, öğrenci, öğretmen) e-posta ile üye olabilir ve giriş yapabilir.
- Kayıt sırasında kullanıcı tipi seçimi yapılmalı (ör: "user_type": "parent", "student", "teacher").

## 4. Bağlantı Kurma
- Veliler çocuklarını ekleyebilir (parent_connections).
- Öğretmenler sınıf oluşturup öğrenci ekleyebilir (classes, class_students).
- Veliler ve öğretmenler, ilişkili öğrencileri görebilir.

## 5. Gereksiz Dosyalar
- Admin paneli, test ve demo dosyaları kaldırıldı.

## 6. Kullanıcı Akışı
- Kayıt → Giriş → Bağlantı kurma (veli-öğrenci, öğretmen-sınıf-öğrenci)

## 7. Notlar
- İstatistik ve demo verisi yoktur, sistem sıfırdan başlar.
- Geliştirme/test için Supabase Dashboard'dan kullanıcı ekleyebilirsiniz.

---
Sorun yaşarsanız bana iletebilirsiniz. 