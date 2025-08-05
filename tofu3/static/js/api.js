// Supabase API Service
class ApiService {
    constructor() {
        // Supabase konfigürasyonu - global config'den al
        this.supabaseUrl = window.SUPABASE_CONFIG?.url || 'YOUR_SUPABASE_URL';
        this.supabaseKey = window.SUPABASE_CONFIG?.anonKey || 'YOUR_SUPABASE_ANON_KEY';
        
        // Supabase client'ı oluştur veya global'dan al
        this.supabase = window.supabaseClient || supabase.createClient(this.supabaseUrl, this.supabaseKey);
        
        // Mevcut kullanıcıyı kontrol et
        this.currentUser = this.getCurrentUser();
    }

    // Kullanıcı kayıt
    async register(userData) {
        try {
            console.log('Kayıt başlatılıyor...', userData);
            
            // Supabase Auth ile kullanıcı oluştur
            const { data: authData, error: authError } = await this.supabase.auth.signUp({
                email: userData.user.email,
                password: userData.user.password,
                options: {
                    data: {
                        first_name: userData.user.first_name,
                        last_name: userData.user.last_name,
                        user_type: userData.user.user_type,
                        grade: userData.grade || null,
                        interests: userData.interests || [],
                        points: 0,
                        level: 1
                    }
                }
            });

            if (authError) {
                console.error('Auth hatası:', authError);
                throw new Error(authError.message);
            }

            console.log('Auth başarılı, profil oluşturuluyor...', authData);

            // Kullanıcı profilini veritabanına kaydet
            const profileInsertData = {
                id: authData.user.id,
                email: userData.user.email,
                first_name: userData.user.first_name,
                last_name: userData.user.last_name,
                user_type: userData.user.user_type,
                grade: userData.grade || null,
                interests: userData.interests || [],
                points: 0,
                level: 1,
                created_at: new Date().toISOString()
            };

            console.log('Profil verisi:', profileInsertData);

            const { data: profileData, error: profileError } = await this.supabase
                .from('profiles')
                .insert([profileInsertData])
                .select()
                .single();

            if (profileError) {
                console.error('Profil hatası:', profileError);
                throw new Error(profileError.message);
            }

            console.log('Profil başarılı:', profileData);

            // Otomatik giriş yap
            this.currentUser = profileData;
            localStorage.setItem('currentUser', JSON.stringify(profileData));

            return {
                success: true,
                message: 'Kayıt başarılı!',
                user: profileData
            };
        } catch (error) {
            console.error('Genel kayıt hatası:', error);
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Kullanıcı giriş
    async login(email, password, userType = null) {
        try {
            // Supabase Auth ile giriş yap
            const { data: authData, error: authError } = await this.supabase.auth.signInWithPassword({
                email: email,
                password: password
            });

            if (authError) {
                throw new Error(authError.message);
            }

            // Kullanıcı profilini al
            const { data: profileData, error: profileError } = await this.supabase
                .from('profiles')
                .select('*')
                .eq('id', authData.user.id)
                .single();

            if (profileError) {
                throw new Error(profileError.message);
            }

            // Kullanıcı tipini kontrol et (eğer belirtilmişse)
            if (userType && profileData.user_type !== userType) {
                throw new Error(`Bu giriş sayfası ${userType === 'student' ? 'öğrenci' : userType === 'teacher' ? 'öğretmen' : 'veli'} kullanıcıları içindir. Lütfen doğru giriş sayfasını kullanın.`);
            }

            // Giriş yap
            this.currentUser = profileData;
            localStorage.setItem('currentUser', JSON.stringify(profileData));

            return {
                success: true,
                message: 'Giriş başarılı!',
                user: profileData
            };
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Öğrenci istatistiklerini sıfırla
    async resetStudentStats() {
        if (!this.currentUser) {
            throw new Error('Giriş yapılmamış!');
        }

        try {
            // 1. Profil istatistiklerini sıfırla
            const { data: profileData, error: profileError } = await this.supabase
                .from('profiles')
                .update({
                    points: 0,
                    level: 1
                })
                .eq('id', this.currentUser.id)
                .select()
                .single();

            if (profileError) {
                throw new Error(profileError.message);
            }

            // 2. Diğer tablolar henüz oluşturulmadı, sadece profil sıfırlanıyor
            console.log('Sadece profil istatistikleri sıfırlandı. Diğer tablolar henüz mevcut değil.');

            // Güncel profili kaydet
            this.currentUser = profileData;
            localStorage.setItem('currentUser', JSON.stringify(profileData));

            return profileData;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Ders ilerlemesini güncelle
    async updateCourseProgress(courseName, progress) {
        if (!this.currentUser) {
            throw new Error('Giriş yapılmamış!');
        }

        try {
            // Bu fonksiyon daha sonra veritabanı tablosu oluşturulduğunda güncellenecek
            console.log(`Ders ilerlemesi güncellendi: ${courseName} - %${progress}`);
            
            // Şimdilik sadece log yazıyor, daha sonra veritabanına kaydedeceğiz
            return { success: true, message: `${courseName} ilerlemesi güncellendi` };
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Öğrenci puanını artır
    async addStudentPoints(points) {
        if (!this.currentUser) {
            throw new Error('Giriş yapılmamış!');
        }

        try {
            const newPoints = (this.currentUser.points || 0) + points;
            const newLevel = Math.floor(newPoints / 100) + 1; // Her 100 puan = 1 seviye

            const { data, error } = await this.supabase
                .from('profiles')
                .update({
                    points: newPoints,
                    level: newLevel
                })
                .eq('id', this.currentUser.id)
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            // Güncel profili kaydet
            this.currentUser = data;
            localStorage.setItem('currentUser', JSON.stringify(data));

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Çıkış yap
    async logout() {
        try {
            const { error } = await this.supabase.auth.signOut();
            
            if (error) {
                throw new Error(error.message);
            }

            this.currentUser = null;
            localStorage.removeItem('currentUser');

            return { message: 'Çıkış başarılı!' };
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Kullanıcı profili al
    async getProfile() {
        if (!this.currentUser) {
            throw new Error('Giriş yapılmamış!');
        }

        try {
            const { data, error } = await this.supabase
                .from('profiles')
                .select('*')
                .eq('id', this.currentUser.id)
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Profil güncelle
    async updateProfile(profileData) {
        if (!this.currentUser) {
            throw new Error('Giriş yapılmamış!');
        }

        try {
            const { data, error } = await this.supabase
                .from('profiles')
                .update(profileData)
                .eq('id', this.currentUser.id)
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            // Güncel profili kaydet
            this.currentUser = data;
            localStorage.setItem('currentUser', JSON.stringify(data));

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Öğrencileri listele
    async getStudents(filters = {}) {
        try {
            let query = this.supabase
                .from('profiles')
                .select('*')
                .eq('user_type', 'student');

            // Filtreleri uygula
            if (filters.grade) {
                query = query.eq('grade', filters.grade);
            }

            const { data, error } = await query;

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Öğretmenleri listele
    async getTeachers(filters = {}) {
        try {
            let query = this.supabase
                .from('profiles')
                .select('*')
                .eq('user_type', 'teacher');

            const { data, error } = await query;

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Velileri listele
    async getParents(filters = {}) {
        try {
            let query = this.supabase
                .from('profiles')
                .select('*')
                .eq('user_type', 'parent');

            const { data, error } = await query;

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Öğrenci bağlantısı
    async connectStudent(parentCode) {
        if (!this.currentUser || this.currentUser.user_type !== 'parent') {
            throw new Error('Bu işlem sadece veliler tarafından yapılabilir!');
        }

        try {
            // Öğrenciyi kontrol et
            const { data: student, error: studentError } = await this.supabase
                .from('profiles')
                .select('*')
                .eq('id', parentCode)
                .eq('user_type', 'student')
                .single();

            if (studentError || !student) {
                throw new Error('Geçersiz bağlantı kodu!');
            }

            // Bağlantıyı kaydet
            const { data, error } = await this.supabase
                .from('parent_connections')
                .insert([
                    {
                        parent_id: this.currentUser.id,
                        student_id: student.id,
                        connected_at: new Date().toISOString()
                    }
                ])
                .select()
                .single();

            if (error) {
                throw new Error(error.message);
            }

            return { message: 'Öğrenci başarıyla bağlandı!' };
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Veli bağlantılarını al
    async getParentConnections() {
        if (!this.currentUser || this.currentUser.user_type !== 'parent') {
            throw new Error('Bu işlem sadece veliler tarafından yapılabilir!');
        }

        try {
            const { data, error } = await this.supabase
                .from('parent_connections')
                .select(`
                    *,
                    student:profiles!parent_connections_student_id_fkey(*)
                `)
                .eq('parent_id', this.currentUser.id);

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Sınıfları al
    async getClasses() {
        if (!this.currentUser || this.currentUser.user_type !== 'teacher') {
            throw new Error('Bu işlem sadece öğretmenler tarafından yapılabilir!');
        }

        try {
            const { data, error } = await this.supabase
                .from('classes')
                .select('*')
                .eq('teacher_id', this.currentUser.id);

            if (error) {
                throw new Error(error.message);
            }

            return data;
        } catch (error) {
            throw new Error(this.getErrorMessage(error.message));
        }
    }

    // Giriş durumu kontrolü
    isAuthenticated() {
        const currentUser = this.getCurrentUser();
        return currentUser !== null;
    }

    // Mevcut kullanıcıyı al
    getCurrentUser() {
        // Her seferinde localStorage'dan güncel veriyi al
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        this.currentUser = currentUser; // Instance'ı da güncelle
        return currentUser;
    }

    // Hata mesajlarını çevir
    getErrorMessage(error) {
        const errorMessages = {
            'Invalid login credentials': 'Geçersiz email veya şifre!',
            'User already registered': 'Bu email adresi zaten kullanılıyor!',
            'User not found': 'Kullanıcı bulunamadı!',
            'Not authenticated': 'Giriş yapılmamış!',
            'This operation is only available for parents': 'Bu işlem sadece veliler tarafından yapılabilir!',
            'This operation is only available for teachers': 'Bu işlem sadece öğretmenler tarafından yapılabilir!',
            'Invalid connection code': 'Geçersiz bağlantı kodu!',
            'Database error saving new user': 'Kullanıcı kaydedilirken veritabanı hatası oluştu. Lütfen tekrar deneyin.',
            'new row violates row-level security policy': 'Güvenlik politikası hatası. Lütfen tekrar deneyin.',
            'duplicate key value violates unique constraint': 'Bu email adresi zaten kullanılıyor!',
            'null value in column "id" violates not-null constraint': 'Kullanıcı ID hatası. Lütfen tekrar deneyin.'
        };

        return errorMessages[error] || error || 'Bir hata oluştu!';
    }
}

// Global API instance oluştur
const api = new ApiService(); 