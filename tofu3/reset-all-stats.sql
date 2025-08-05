-- Tüm İstatistikleri Sıfırla
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Kullanıcı profillerini sıfırla
UPDATE profiles 
SET 
    points = 0,
    level = 1,
    updated_at = NOW()
WHERE user_type = 'student';

-- 2. Kullanıcı ilerlemelerini sil
DELETE FROM user_progress;

-- 3. Kullanıcı başarılarını sil
DELETE FROM user_achievements;

-- 4. Günlük görevleri sil
DELETE FROM daily_tasks;

-- 5. Bildirimleri sil
DELETE FROM notifications;

-- 6. Başarı mesajı
SELECT 'Tüm istatistikler sıfırlandı!' as status; 