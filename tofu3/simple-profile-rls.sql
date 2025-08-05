-- Basit Profil RLS Politikası
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Tüm profil politikalarını kaldır
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;

-- 2. Çok basit politikalar oluştur
-- Herkes kendi profilini yönetebilir
CREATE POLICY "Users can manage their own profile" ON profiles
    FOR ALL USING (auth.uid() = id);

-- 3. Başarı mesajı
SELECT 'Basit profil RLS politikası eklendi!' as status; 