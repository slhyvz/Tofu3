-- Mevcut Tabloları Kontrol Et
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- Tüm tabloları listele
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name; 