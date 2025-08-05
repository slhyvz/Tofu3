-- RLS'yi Geçici Olarak Kapat
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;

SELECT 'RLS geçici olarak kapatıldı!' as status; 