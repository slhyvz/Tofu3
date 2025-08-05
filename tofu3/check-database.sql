-- Veritabanı Durumu Kontrolü
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Mevcut tabloları listele
SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;

-- 2. Mevcut fonksiyonları listele
SELECT 
    routine_name,
    routine_type
FROM information_schema.routines 
WHERE routine_schema = 'public'
ORDER BY routine_name;

-- 3. Mevcut trigger'ları listele
SELECT 
    trigger_name,
    event_object_table
FROM information_schema.triggers 
WHERE trigger_schema = 'public'
ORDER BY trigger_name;

-- 4. Durum mesajı
SELECT 
    CASE 
        WHEN COUNT(*) = 0 THEN 'Veritabanı boş, supabase-schema.sql çalıştırılabilir'
        ELSE 'Veritabanında ' || COUNT(*) || ' tablo var'
    END as status
FROM information_schema.tables 
WHERE table_schema = 'public'; 