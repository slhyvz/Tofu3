# 📱 PWA Kurulum Rehberi

## 🎯 Mobil Uygulama Haline Getirme

### 1. **Ana Ekrana Ekleme (En Kolay)**

#### **Chrome'da:**
1. `http://192.168.1.100:8000` adresini açın
2. **Üç nokta** (⋮) → **"Ana ekrana ekle"**
3. **"Ekle"** butonuna tıklayın
4. App ana ekranınızda görünecek!

#### **Safari'de:**
1. `http://192.168.1.100:8000` adresini açın
2. **Paylaş** butonu (□↑) → **"Ana Ekrana Ekle"**
3. **"Ekle"** butonuna tıklayın
4. App ana ekranınızda görünecek!

### 2. **App Store'a Yükleme (Gelişmiş)**

#### **PWA Builder ile:**
1. https://www.pwabuilder.com/ adresine gidin
2. `http://192.168.1.100:8000` URL'sini girin
3. **Build** butonuna tıklayın
4. **Android APK** veya **iOS** paketini indirin

#### **Bubblewrap ile (Android):**
```bash
# Android Studio gerekli
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://192.168.1.100:8000/manifest.json
bubblewrap build
```

### 3. **Özellikler**

✅ **App gibi çalışır:**
- Ana ekranda icon
- Tam ekran modu
- Offline çalışma
- Push bildirimler

✅ **Native uygulama özellikleri:**
- Splash screen
- App shortcuts
- Background sync
- Camera/Microphone erişimi

### 4. **Test Etme**

#### **Offline Test:**
1. App'i açın
2. **Uçak modu** açın
3. App hala çalışmalı!

#### **Push Notification Test:**
1. App'i açın
2. Console'da: `navigator.serviceWorker.ready.then(sw => sw.showNotification('Test', {body: 'Test mesajı'}))`

### 5. **Geliştirme**

#### **Yeni özellikler eklemek için:**
- `manifest.json` güncelleyin
- `sw.js` service worker'ı geliştirin
- Yeni sayfalar ekleyin

#### **App icon değiştirmek için:**
- `logo/tofutr.jpeg` dosyasını değiştirin
- `manifest.json`'da icon yollarını güncelleyin

## 🚀 Başarılı PWA Dönüşümü! 