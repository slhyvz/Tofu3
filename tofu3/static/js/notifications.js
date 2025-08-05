// 4Artı4 Notification Sistemi
class NotificationSystem {
  constructor() {
    this.createNotificationContainer();
  }

  // Notification container oluştur
  createNotificationContainer() {
    if (!document.getElementById('notification-container')) {
      const container = document.createElement('div');
      container.id = 'notification-container';
      container.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-[9999] space-y-3';
      document.body.appendChild(container);
    }
  }

  // Notification göster
  show(message, type = 'info', duration = 5000) {
    const container = document.getElementById('notification-container');
    const notification = this.createNotificationElement(message, type);
    
    container.appendChild(notification);
    
    // Animasyon
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    // Otomatik kapatma
    if (duration > 0) {
      setTimeout(() => {
        this.hide(notification);
      }, duration);
    }
    
    return notification;
  }

  // Notification elementi oluştur
  createNotificationElement(message, type) {
    const notification = document.createElement('div');
    
    const typeConfig = {
      success: {
        icon: '✅',
        bgColor: 'bg-green-500',
        borderColor: 'border-green-600',
        textColor: 'text-white',
        shadowColor: 'shadow-green-500/20'
      },
      error: {
        icon: '❌',
        bgColor: 'bg-red-500',
        borderColor: 'border-red-600',
        textColor: 'text-white',
        shadowColor: 'shadow-red-500/20'
      },
      warning: {
        icon: '⚠️',
        bgColor: 'bg-yellow-500',
        borderColor: 'border-yellow-600',
        textColor: 'text-white',
        shadowColor: 'shadow-yellow-500/20'
      },
      info: {
        icon: 'ℹ️',
        bgColor: 'bg-blue-500',
        borderColor: 'border-blue-600',
        textColor: 'text-white',
        shadowColor: 'shadow-blue-500/20'
      },
      game: {
        icon: '🎮',
        bgColor: 'bg-purple-500',
        borderColor: 'border-purple-600',
        textColor: 'text-white',
        shadowColor: 'shadow-purple-500/20'
      },
      celebration: {
        icon: '🎉',
        bgColor: 'bg-gradient-to-r from-green-500 to-blue-500',
        borderColor: 'border-green-600',
        textColor: 'text-white',
        shadowColor: 'shadow-green-500/20'
      }
    };
    
    const config = typeConfig[type] || typeConfig.info;
    
    notification.className = `
      ${config.bgColor} ${config.borderColor} ${config.textColor} ${config.shadowColor}
      border-2 rounded-2xl px-6 py-4 shadow-2xl
      transform translate-x-full opacity-0 transition-all duration-500 ease-out
      max-w-sm w-full backdrop-blur-sm
      flex items-start space-x-3
    `;
    
    notification.innerHTML = `
      <div class="flex-shrink-0 text-2xl">${config.icon}</div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium leading-relaxed">${message}</p>
      </div>
      <button class="flex-shrink-0 text-white/80 hover:text-white transition-colors text-lg font-bold" onclick="this.parentElement.remove()">
        ✕
      </button>
    `;
    
    return notification;
  }

  // Notification gizle
  hide(notification) {
    notification.classList.remove('show');
    notification.classList.add('translate-x-full', 'opacity-0');
    setTimeout(() => {
      if (notification.parentElement) {
        notification.parentElement.removeChild(notification);
      }
    }, 500);
  }

  // Başarı notification'ı
  success(message, duration = 5000) {
    return this.show(message, 'success', duration);
  }

  // Hata notification'ı
  error(message, duration = 7000) {
    return this.show(message, 'error', duration);
  }

  // Uyarı notification'ı
  warning(message, duration = 6000) {
    return this.show(message, 'warning', duration);
  }

  // Bilgi notification'ı
  info(message, duration = 5000) {
    return this.show(message, 'info', duration);
  }

  // Oyun notification'ı
  game(message, duration = 5000) {
    return this.show(message, 'game', duration);
  }

  // Kutlama notification'ı
  celebration(message, duration = 8000) {
    return this.show(message, 'celebration', duration);
  }

  // Modal tarzı notification (uzun mesajlar için)
  showModal(title, message, type = 'info') {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center p-4';
    
    const typeConfig = {
      success: { icon: '✅', bgColor: 'bg-green-500', textColor: 'text-green-600' },
      error: { icon: '❌', bgColor: 'bg-red-500', textColor: 'text-red-600' },
      warning: { icon: '⚠️', bgColor: 'bg-yellow-500', textColor: 'text-yellow-600' },
      info: { icon: 'ℹ️', bgColor: 'bg-blue-500', textColor: 'text-blue-600' },
      game: { icon: '🎮', bgColor: 'bg-purple-500', textColor: 'text-purple-600' },
      celebration: { icon: '🎉', bgColor: 'bg-gradient-to-r from-green-500 to-blue-500', textColor: 'text-green-600' }
    };
    
    const config = typeConfig[type] || typeConfig.info;
    
    modal.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full transform scale-95 opacity-0 transition-all duration-300">
        <div class="p-6">
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-12 h-12 ${config.bgColor} rounded-full flex items-center justify-center text-2xl">
              ${config.icon}
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900">${title}</h3>
            </div>
          </div>
          <p class="text-gray-700 leading-relaxed mb-6">${message}</p>
          <div class="flex justify-end">
            <button class="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors" onclick="this.closest('.fixed').remove()">
              Tamam
            </button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animasyon
    setTimeout(() => {
      modal.querySelector('.bg-white').classList.remove('scale-95', 'opacity-0');
    }, 100);
    
    // Modal dışına tıklayarak kapatma
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    
    return modal;
  }

  // Oyun sonuç modalı
  showGameResult(title, details, points = 0) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-[9999] flex items-center justify-center p-4';
    
    modal.innerHTML = `
      <div class="bg-white rounded-3xl shadow-2xl max-w-lg w-full transform scale-95 opacity-0 transition-all duration-300">
        <div class="p-8 text-center">
          <div class="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
            🎉
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">${title}</h3>
          <div class="text-gray-700 leading-relaxed mb-6">${details}</div>
          ${points > 0 ? `
            <div class="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-3 rounded-full font-bold text-lg mb-6">
              +${points} Puan Kazandınız! ⭐
            </div>
          ` : ''}
          <button class="px-8 py-4 bg-green-500 text-white rounded-xl font-bold text-lg hover:bg-green-600 transition-colors" onclick="this.closest('.fixed').remove()">
            Devam Et
          </button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animasyon
    setTimeout(() => {
      modal.querySelector('.bg-white').classList.remove('scale-95', 'opacity-0');
    }, 100);
    
    return modal;
  }
}

// Global notification instance
window.notifications = new NotificationSystem();

// Eski alert fonksiyonunu override et
window.originalAlert = window.alert;
window.alert = function(message) {
  // Mesaj tipini belirle
  let type = 'info';
  if (message.includes('❌') || message.includes('Hata') || message.includes('hatalı')) {
    type = 'error';
  } else if (message.includes('🎉') || message.includes('Tebrikler') || message.includes('başarıyla')) {
    type = 'success';
  } else if (message.includes('⚠️') || message.includes('Uyarı')) {
    type = 'warning';
  } else if (message.includes('🎮') || message.includes('Oyun')) {
    type = 'game';
  } else if (message.includes('🎉') && message.includes('puan')) {
    type = 'celebration';
  }
  
  // Emoji'leri temizle
  const cleanMessage = message.replace(/[🎉❌✅⚠️ℹ️🎮]/g, '').trim();
  
  // Notification göster
  window.notifications.show(cleanMessage, type);
};

// Console'a bilgi ver
console.log('🎉 4Artı4 Notification Sistemi yüklendi!');
console.log('Kullanım: notifications.success("Mesaj")'); 