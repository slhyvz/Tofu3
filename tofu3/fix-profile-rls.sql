-- Profil RLS Politikasını Düzelt
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Mevcut profil politikalarını kaldır
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;

-- 2. Yeni, daha esnek politikalar oluştur
-- Herkes kendi profilini görebilir
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

-- Kullanıcılar kendi profilini oluşturabilir (kayıt sırasında)
CREATE POLICY "Users can insert their own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Kullanıcılar kendi profilini güncelleyebilir
CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- 3. Başarı mesajı
SELECT 'Profil RLS politikaları düzeltildi!' as status; 