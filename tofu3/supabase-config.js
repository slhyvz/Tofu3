// Supabase Konfigürasyon Dosyası
// Bu dosyayı Supabase projenizden aldığınız bilgilerle güncelleyin

const SUPABASE_CONFIG = {
    // Supabase proje URL'inizi buraya yazın
    url: 'https://vupfctdewwbelrpslaqk.supabase.co',
    
    // Supabase anonim anahtarınızı buraya yazın
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1cGZjdGRld3diZWxycHNsYXFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMzM1NjQsImV4cCI6MjA2OTkwOTU2NH0.jdTXJ99OZfkPCtEwKHo7oyjnAAjgR-PUVBZ6tHdvKQk',
    
    // Supabase service role key (sadece güvenli ortamlarda kullanın)
    serviceRoleKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1cGZjdGRld3diZWxycHNsYXFrIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NDMzMzU2NCwiZXhwIjoyMDY5OTA5NTY0fQ.Rq80gX-IAttCqR2eGpcXC9vTBKeZmkoMX-HFKogtbNk'
};

// Supabase client'ı oluştur
const supabase = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);

// Konfigürasyonu dışa aktar
window.SUPABASE_CONFIG = SUPABASE_CONFIG;
window.supabaseClient = supabase;

// API servisini güncelle
if (window.api) {
    window.api.supabaseUrl = SUPABASE_CONFIG.url;
    window.api.supabaseKey = SUPABASE_CONFIG.anonKey;
    window.api.supabase = supabase;
}

console.log('Supabase konfigürasyonu yüklendi'); 