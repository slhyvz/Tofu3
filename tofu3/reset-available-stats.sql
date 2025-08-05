-- Mevcut İstatistikleri Sıfırla
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Kullanıcı profillerini sıfırla (puanlar ve seviyeler)
UPDATE profiles 
SET 
    points = 0,
    level = 1,
    updated_at = NOW()
WHERE user_type = 'student';

-- 2. Başarı mesajı
SELECT 'Mevcut istatistikler sıfırlandı!' as status; 