-- RLS'yi Güvenli Şekilde Aç (Final)
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. RLS'yi etkinleştir
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- 2. Basit ve güvenli politikalar oluştur
DROP POLICY IF EXISTS "Users can manage their own profile" ON profiles;
CREATE POLICY "Users can manage their own profile" ON profiles
    FOR ALL USING (auth.uid() = id);

-- 3. Başarı mesajı
SELECT 'RLS güvenli şekilde açıldı! Artık giriş işlemleri çalışmalı.' as status; 