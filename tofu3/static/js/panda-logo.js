// 4Artı4 Panda Logo Sistemi
function createPandaLogo(size = 'w-8 h-8') {
  return `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="${size}">
      <!-- Panda yüzü -->
      <circle cx="32" cy="32" r="28" fill="white" stroke="#333" stroke-width="2"/>
      
      <!-- Panda kulakları -->
      <circle cx="18" cy="18" r="10" fill="#333"/>
      <circle cx="46" cy="18" r="10" fill="#333"/>
      
      <!-- Panda göz çevreleri -->
      <circle cx="24" cy="28" r="8" fill="#333"/>
      <circle cx="40" cy="28" r="8" fill="#333"/>
      
      <!-- Panda gözleri -->
      <circle cx="24" cy="28" r="4" fill="white"/>
      <circle cx="40" cy="28" r="4" fill="white"/>
      
      <!-- Panda göz bebekleri -->
      <circle cx="24" cy="26" r="2" fill="#333"/>
      <circle cx="40" cy="26" r="2" fill="#333"/>
      
      <!-- Panda göz parıltıları -->
      <circle cx="22" cy="24" r="1" fill="white"/>
      <circle cx="38" cy="24" r="1" fill="white"/>
      
      <!-- Panda burnu -->
      <ellipse cx="32" cy="36" rx="3" ry="2" fill="#333"/>
      
      <!-- Panda ağzı -->
      <path d="M 28 40 Q 32 44 36 40" stroke="#333" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>
  `;
}

// Tüm baykuş emoji'lerini panda logosu ile değiştir
function replaceAllOwlLogos() {
  // Tüm HTML içeriğini tara ve baykuş emoji'lerini değiştir
  const allElements = document.querySelectorAll('*');
  
  allElements.forEach(element => {
    if (element.innerHTML && element.innerHTML.includes('🦉')) {
      element.innerHTML = element.innerHTML.replace(/🦉/g, createPandaLogo('w-6 h-6'));
    }
  });
  
  // Span elementlerini özel olarak kontrol et
  const spans = document.querySelectorAll('span');
  spans.forEach(span => {
    if (span.textContent && span.textContent.includes('🦉')) {
      span.innerHTML = createPandaLogo('w-6 h-6');
    }
  });
  
  // Div elementlerini özel olarak kontrol et
  const divs = document.querySelectorAll('div');
  divs.forEach(div => {
    if (div.innerHTML && div.innerHTML.includes('🦉')) {
      div.innerHTML = div.innerHTML.replace(/🦉/g, createPandaLogo('w-8 h-8'));
    }
  });
}

// Sayfa yüklendiğinde çalıştır
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(() => {
    replaceAllOwlLogos();
  }, 100);
});

// Console'a bilgi ver
console.log('🐼 4Artı4 Panda Logo Sistemi yüklendi!');
console.log('Kullanım: createPandaLogo("w-8 h-8")'); 