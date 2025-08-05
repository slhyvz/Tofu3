-- RLS Politikalarını Ekleyin
-- Bu dosyayı Supabase SQL Editor'de çalıştırın

-- 1. RLS'yi etkinleştir
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parent_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE class_students ENABLE ROW LEVEL SECURITY;

-- 2. Profiles tablosu için basit politikalar
DROP POLICY IF EXISTS "Users can view their own profile" ON profiles;
CREATE POLICY "Users can view their own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
CREATE POLICY "Users can insert their own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
CREATE POLICY "Users can update their own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- 3. Parent Connections için politikalar
DROP POLICY IF EXISTS "Parents can manage their connections" ON parent_connections;
CREATE POLICY "Parents can manage their connections" ON parent_connections
    FOR ALL USING (auth.uid() = parent_id OR auth.uid() = student_id);

-- 4. Classes için politikalar
DROP POLICY IF EXISTS "Teachers can manage their classes" ON classes;
CREATE POLICY "Teachers can manage their classes" ON classes
    FOR ALL USING (auth.uid() = teacher_id);

DROP POLICY IF EXISTS "Everyone can view active classes" ON classes;
CREATE POLICY "Everyone can view active classes" ON classes
    FOR SELECT USING (is_active = true);

-- 5. Class Students için politikalar
DROP POLICY IF EXISTS "Class members can view class students" ON class_students;
CREATE POLICY "Class members can view class students" ON class_students
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM classes c 
            WHERE c.id = class_students.class_id 
            AND (c.teacher_id = auth.uid() OR student_id = auth.uid())
        )
    );

DROP POLICY IF EXISTS "Teachers can manage class students" ON class_students;
CREATE POLICY "Teachers can manage class students" ON class_students
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM classes c 
            WHERE c.id = class_students.class_id 
            AND c.teacher_id = auth.uid()
        )
    );

-- 6. Başarı mesajı
SELECT 'RLS politikaları eklendi!' as status; 