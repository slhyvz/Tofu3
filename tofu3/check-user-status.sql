-- Kullanıcı Durumunu Kontrol Et
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- Tüm kullanıcıları listele
SELECT 
    id,
    email,
    email_confirmed_at,
    created_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ Doğrulanmış'
        ELSE '❌ Doğrulanmamış'
    END as status
FROM auth.users
ORDER BY created_at DESC; 