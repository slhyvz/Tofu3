# Tofu - Eğitim Platformu (Supabase Sürümü)

## Kısa Kurulum

1. Supabase projesi oluşturun, API anahtarlarını alın.
2. `supabase-schema.sql` dosyasını Supabase SQL Editor'de çalıştırın.
3. Kullanıcılar (veli, öğrenci, öğretmen) e-posta ile üye olup giriş yapabilir.
4. Veliler çocuklarını ekleyebilir, öğretmenler sınıf ve öğrenci ekleyebilir.
5. İstatistik ve demo veri yok, sistem sıfırdan başlar.

## Temel Tablolar
- profiles
- parent_connections
- classes
- class_students

## Kullanıcı Akışı
- Kayıt → Giriş → Bağlantı kurma (veli-öğrenci, öğretmen-sınıf-öğrenci)

## Notlar
- Admin paneli, test ve demo dosyaları kaldırıldı.
- Geliştirme için Supabase Dashboard'dan kullanıcı ekleyebilirsiniz.

Sorun olursa bana iletebilirsiniz. 