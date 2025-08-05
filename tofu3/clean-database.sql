-- Veritabanını Tamamen Temizle ve Yeniden Oluştur
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. Mevcut RLS politikalarını sil
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON profiles;

DROP POLICY IF EXISTS "Parents can view own connections" ON parent_connections;
DROP POLICY IF EXISTS "Parents can create connections" ON parent_connections;

DROP POLICY IF EXISTS "Teachers can manage own classes" ON classes;
DROP POLICY IF EXISTS "Students can view active classes" ON classes;

DROP POLICY IF EXISTS "Everyone can view active lessons" ON lessons;
DROP POLICY IF EXISTS "Admins can manage lessons" ON lessons;

DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can create own progress" ON user_progress;

DROP POLICY IF EXISTS "Users can view own tasks" ON daily_tasks;
DROP POLICY IF EXISTS "Users can update own tasks" ON daily_tasks;

DROP POLICY IF EXISTS "Users can view own notifications" ON notifications;
DROP POLICY IF EXISTS "Users can update own notifications" ON notifications;

-- 2. Mevcut tabloları sil (bağımlılık sırasına göre)
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS daily_tasks CASCADE;
DROP TABLE IF EXISTS user_achievements CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;
DROP TABLE IF EXISTS user_progress CASCADE;
DROP TABLE IF EXISTS lessons CASCADE;
DROP TABLE IF EXISTS class_students CASCADE;
DROP TABLE IF EXISTS classes CASCADE;
DROP TABLE IF EXISTS parent_connections CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- 3. Mevcut fonksiyonları sil
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- 4. Mevcut trigger'ları sil
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_classes_updated_at ON classes;
DROP TRIGGER IF EXISTS update_lessons_updated_at ON lessons;

-- 5. Başarı mesajı
SELECT 'Veritabanı tamamen temizlendi! Şimdi supabase-schema.sql dosyasını çalıştırın.' as status; 