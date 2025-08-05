-- Tofu Eğitim Platformu Supabase Veritabanı Şeması

-- Row Level Security otomatik olarak etkinleştirilecek

-- Profiles tablosu (kullanıcı profilleri)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT,
    last_name TEXT,
    user_type TEXT CHECK (user_type IN ('student', 'teacher', 'parent', 'admin')) NOT NULL,
    grade INTEGER CHECK (grade >= 1 AND grade <= 12),
    interests TEXT[],
    points INTEGER DEFAULT 0,
    level INTEGER DEFAULT 1,
    subject TEXT,
    experience_years INTEGER,
    children_count INTEGER,
    avatar_url TEXT,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Parent Connections tablosu (veli-öğrenci bağlantıları)
CREATE TABLE parent_connections (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    parent_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    connected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(parent_id, student_id)
);

-- Classes tablosu (sınıflar)
CREATE TABLE classes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    teacher_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    grade INTEGER CHECK (grade >= 1 AND grade <= 12),
    subject TEXT,
    max_students INTEGER DEFAULT 30,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Class Students tablosu (sınıf-öğrenci ilişkisi)
CREATE TABLE class_students (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    class_id UUID REFERENCES classes(id) ON DELETE CASCADE NOT NULL,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(class_id, student_id)
);

-- Lessons tablosu (dersler)
CREATE TABLE lessons (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT,
    subject TEXT NOT NULL,
    grade INTEGER CHECK (grade >= 1 AND grade <= 12),
    difficulty_level INTEGER CHECK (difficulty_level >= 1 AND difficulty_level <= 5) DEFAULT 1,
    estimated_duration INTEGER, -- dakika cinsinden
    points_reward INTEGER DEFAULT 10,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Progress tablosu (kullanıcı ilerlemesi)
CREATE TABLE user_progress (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
    completed BOOLEAN DEFAULT false,
    score INTEGER,
    time_spent INTEGER, -- saniye cinsinden
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, lesson_id)
);

-- Achievements tablosu (başarılar/rozetler)
CREATE TABLE achievements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    points_required INTEGER DEFAULT 0,
    lessons_required INTEGER DEFAULT 0,
    days_streak_required INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Achievements tablosu (kullanıcı başarıları)
CREATE TABLE user_achievements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE NOT NULL,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Daily Tasks tablosu (günlük görevler)
CREATE TABLE daily_tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    task_type TEXT NOT NULL, -- 'lesson', 'quiz', 'practice', etc.
    task_id UUID, -- lesson_id, quiz_id, etc.
    points_reward INTEGER DEFAULT 5,
    completed BOOLEAN DEFAULT false,
    completed_at TIMESTAMP WITH TIME ZONE,
    assigned_date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications tablosu (bildirimler)
CREATE TABLE notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT CHECK (type IN ('info', 'success', 'warning', 'error')) DEFAULT 'info',
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_profiles_user_type ON profiles(user_type);
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_parent_connections_parent_id ON parent_connections(parent_id);
CREATE INDEX idx_parent_connections_student_id ON parent_connections(student_id);
CREATE INDEX idx_classes_teacher_id ON classes(teacher_id);
CREATE INDEX idx_class_students_class_id ON class_students(class_id);
CREATE INDEX idx_class_students_student_id ON class_students(student_id);
CREATE INDEX idx_lessons_subject ON lessons(subject);
CREATE INDEX idx_lessons_grade ON lessons(grade);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_progress(lesson_id);
CREATE INDEX idx_daily_tasks_user_id ON daily_tasks(user_id);
CREATE INDEX idx_daily_tasks_assigned_date ON daily_tasks(assigned_date);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- Row Level Security (RLS) Policies

-- Profiles tablosu için RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Basit RLS politikaları (test için)
-- Herkes okuyabilir
CREATE POLICY "Profiles are viewable by everyone" ON profiles
    FOR SELECT USING (true);

-- Auth kullanıcıları kendi profillerini ekleyebilir
CREATE POLICY "Users can insert own profile" ON profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Auth kullanıcıları kendi profillerini güncelleyebilir
CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

-- Parent Connections tablosu için RLS
ALTER TABLE parent_connections ENABLE ROW LEVEL SECURITY;

-- Veliler kendi bağlantılarını görebilir
CREATE POLICY "Parents can view own connections" ON parent_connections
    FOR SELECT USING (parent_id = auth.uid());

-- Veliler bağlantı oluşturabilir
CREATE POLICY "Parents can create connections" ON parent_connections
    FOR INSERT WITH CHECK (parent_id = auth.uid());

-- Classes tablosu için RLS
ALTER TABLE classes ENABLE ROW LEVEL SECURITY;

-- Öğretmenler kendi sınıflarını görebilir ve yönetebilir
CREATE POLICY "Teachers can manage own classes" ON classes
    FOR ALL USING (teacher_id = auth.uid());

-- Öğrenciler aktif sınıfları görebilir
CREATE POLICY "Students can view active classes" ON classes
    FOR SELECT USING (is_active = true);

-- Lessons tablosu için RLS
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;

-- Herkes aktif dersleri görebilir
CREATE POLICY "Everyone can view active lessons" ON lessons
    FOR SELECT USING (is_active = true);

-- Herkes aktif dersleri görebilir (admin kontrolü kaldırıldı)
CREATE POLICY "Everyone can view active lessons" ON lessons
    FOR SELECT USING (is_active = true);

-- User Progress tablosu için RLS
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Kullanıcılar kendi ilerlemelerini görebilir
CREATE POLICY "Users can view own progress" ON user_progress
    FOR SELECT USING (user_id = auth.uid());

-- Kullanıcılar kendi ilerlemelerini güncelleyebilir
CREATE POLICY "Users can update own progress" ON user_progress
    FOR UPDATE USING (user_id = auth.uid());

-- Kullanıcılar ilerleme kaydı oluşturabilir
CREATE POLICY "Users can create own progress" ON user_progress
    FOR INSERT WITH CHECK (user_id = auth.uid());

-- Daily Tasks tablosu için RLS
ALTER TABLE daily_tasks ENABLE ROW LEVEL SECURITY;

-- Kullanıcılar kendi görevlerini görebilir
CREATE POLICY "Users can view own tasks" ON daily_tasks
    FOR SELECT USING (user_id = auth.uid());

-- Kullanıcılar kendi görevlerini güncelleyebilir
CREATE POLICY "Users can update own tasks" ON daily_tasks
    FOR UPDATE USING (user_id = auth.uid());

-- Notifications tablosu için RLS
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Kullanıcılar kendi bildirimlerini görebilir
CREATE POLICY "Users can view own notifications" ON notifications
    FOR SELECT USING (user_id = auth.uid());

-- Kullanıcılar kendi bildirimlerini güncelleyebilir
CREATE POLICY "Users can update own notifications" ON notifications
    FOR UPDATE USING (user_id = auth.uid());

-- Functions

-- Kullanıcı kaydı sonrası profil oluşturma fonksiyonu
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, email, first_name, last_name, user_type)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'first_name',
        NEW.raw_user_meta_data->>'last_name',
        NEW.raw_user_meta_data->>'user_type'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user registration
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Updated at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_classes_updated_at
    BEFORE UPDATE ON classes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_lessons_updated_at
    BEFORE UPDATE ON lessons
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Demo verileri ve istatistik eklerini kaldır
-- Sadece temel kullanıcı, bağlantı ve sınıf tabloları kalsın
-- (örnek: profiles, parent_connections, classes, class_students)
-- Diğer tabloları ve demo insertlerini kaldır 