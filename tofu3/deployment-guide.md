# 🌐 Domain ve Hosting Rehberi

## 🎯 Yöntem 1: Netlify (En Kolay) - ÜCRETSİZ

### **Adım 1: Netlify Hesabı**
1. https://netlify.com adresine gidin
2. **"Sign up"** → GitHub ile giriş yapın
3. **"New site from Git"** tıklayın

### **Adım 2: GitHub'a Yükleme**
```bash
# GitHub'da yeni repo oluşturun
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/kullaniciadi/tofu3.git
git push -u origin main
```

### **Adım 3: Netlify'da Deploy**
1. **GitHub repo'nuzu** seçin
2. **Build settings:**
   - Build command: `(boş bırakın)`
   - Publish directory: `.`
3. **"Deploy site"** tıklayın

### **Adım 4: Domain Ayarları**
1. **Site Settings** → **Domain management**
2. **"Add custom domain"** → `tofutr.com`
3. **DNS ayarlarını** yapın

---

## 🎯 Yöntem 2: Vercel (Hızlı) - ÜCRETSİZ

### **Adım 1: Vercel Hesabı**
1. https://vercel.com adresine gidin
2. **GitHub ile** giriş yapın
3. **"New Project"** tıklayın

### **Adım 2: Deploy**
1. **GitHub repo'nuzu** seçin
2. **Framework Preset:** `Other`
3. **"Deploy"** tıklayın

### **Adım 3: Domain**
1. **Settings** → **Domains**
2. **"Add Domain"** → `tofutr.com`

---

## 🎯 Yöntem 3: GitHub Pages (Ücretsiz)

### **Adım 1: GitHub Repo**
```bash
# Repo'yu public yapın
# Settings → Pages → Source: Deploy from a branch
# Branch: main, folder: / (root)
```

### **Adım 2: Domain**
1. **Settings** → **Pages**
2. **Custom domain:** `tofutr.com`
3. **DNS ayarlarını** yapın

---

## 🎯 Yöntem 4: Traditional Hosting

### **Hosting Sağlayıcıları:**
- **Hostinger:** ~3$/ay
- **Namecheap:** ~3$/ay
- **GoDaddy:** ~5$/ay
- **Bluehost:** ~3$/ay

### **Adım 1: Hosting Satın Alın**
1. Hosting planı seçin
2. Domain satın alın (`tofutr.com`)
3. **cPanel** erişimi alın

### **Adım 2: Dosyaları Yükleyin**
1. **File Manager** açın
2. **public_html** klasörüne dosyaları yükleyin
3. **Supabase ayarlarını** güncelleyin

---

## 🔧 Supabase Production Ayarları

### **Adım 1: Supabase'de Domain Ekleme**
1. **Supabase Dashboard** → **Settings** → **API**
2. **URL Configuration** → **Site URL**
3. `https://tofutr.com` ekleyin

### **Adım 2: CORS Ayarları**
```javascript
// supabase-config.js güncelleme
const SUPABASE_URL = 'https://your-project.supabase.co'
const SUPABASE_ANON_KEY = 'your-anon-key'
```

---

## 📋 Domain Satın Alma

### **Domain Sağlayıcıları:**
- **Namecheap:** ~10$/yıl
- **GoDaddy:** ~12$/yıl
- **Google Domains:** ~12$/yıl
- **Cloudflare:** ~10$/yıl

### **DNS Ayarları:**
```
Type: A
Name: @
Value: [Hosting IP adresi]

Type: CNAME
Name: www
Value: tofutr.com
```

---

## 🚀 Önerilen Yol

### **1. Netlify (Ücretsiz):**
- Kolay deploy
- Otomatik HTTPS
- CDN
- Ücretsiz

### **2. Domain Satın Alın:**
- Namecheap'tan `tofutr.com`
- ~10$/yıl

### **3. Supabase Ayarları:**
- Production domain ekleyin
- CORS ayarlarını güncelleyin

### **4. Test Edin:**
- `https://tofutr.com` çalışıyor mu?
- PWA özellikleri aktif mi?

---

## 💰 Maliyetler

### **Netlify:** ÜCRETSİZ
### **Domain:** ~10$/yıl
### **Supabase:** ÜCRETSİZ (başlangıç)
### **Toplam:** ~10$/yıl

---

## 🎯 Sonraki Adımlar

1. **GitHub repo oluşturun**
2. **Netlify'da deploy edin**
3. **Domain satın alın**
4. **DNS ayarlarını yapın**
5. **Supabase'i güncelleyin**

**Başarılı web sitesi yayını!** 🌐🚀 