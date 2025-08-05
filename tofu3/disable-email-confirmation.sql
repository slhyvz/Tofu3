-- E-posta Doğrulamasını Kapat
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- Auth ayarlarını güncelle (e-posta doğrulamasını kapat)
UPDATE auth.config 
SET confirm_email_change = false,
    enable_signup = true,
    enable_confirmations = false;

SELECT 'E-posta doğrulaması kapatıldı!' as status; 