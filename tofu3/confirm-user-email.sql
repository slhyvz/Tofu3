-- Kullanıcı E-postasını Manuel Doğrula
-- Bu dosyayı Supabase SQL Editor'de çalıştırın
-- EMAIL_ADRESI kısmını doğrulamak istediğiniz e-posta ile değiştirin

UPDATE auth.users 
SET email_confirmed_at = NOW(),
    updated_at = NOW()
WHERE email = 'salihyavuz1907@gmail.com';

SELECT 'E-posta doğrulandı!' as status; 