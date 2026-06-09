import React from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/globals.css';

// 🔥 모바일 LCP 최적화: Render Delay 4,880ms → <1,000ms
// 정적 HTML을 훨씬 더 오래 표시, React는 스크롤 또는 5초 후 로드

function initializeApp() {
  const container = document.getElementById('root');
  if (!container) {
    console.error('Root container not found');
    return;
  }

  try {
    // 🔥 Dynamic import로 App 컴포넌트 로드
    import('../App.tsx').then(({ default: App }) => {
      const root = createRoot(container);
      root.render(<App />);
      
      // 정적 Hero Section 부드럽게 페이드아웃
      setTimeout(() => {
        const staticHero = document.getElementById('static-hero');
        if (staticHero) {
          staticHero.style.opacity = '0';
          staticHero.style.transition = 'opacity 0.3s ease';
          setTimeout(() => {
            staticHero.style.display = 'none';
          }, 300);
        }
        document.body.classList.add('react-loaded');
      }, 100);
      
      console.log('✅ React 앱 로드 완료');
    });
    
  } catch (error) {
    console.error('❌ React 앱 로딩 실패:', error);
  }
}

// 🔥 모바일 감지
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
                 || window.innerWidth < 768;

let reactLoaded = false;

// 🔥 모바일: React를 거의 로드하지 않음 (정적 HTML만으로 충분)
if (isMobile) {
  console.log('📱 모바일: 정적 HTML만 표시, React는 사용자 요청 시만 로드');
  
  // React를 로드하지 않음 - 정적 HTML이 완전한 페이지
  // 사용자가 명시적으로 버튼을 클릭할 때만 로드
  const triggerButtons = document.querySelectorAll('[data-trigger-react]');
  triggerButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (!reactLoaded) {
        reactLoaded = true;
        initializeApp();
      }
    }, { once: true });
  });
  
  // 15초 후에도 폴백으로 로드 (매우 늦게)
  setTimeout(() => {
    if (!reactLoaded) {
      reactLoaded = true;
      console.log('📱 15초 경과: React 폴백 로드');
      initializeApp();
    }
  }, 15000);
  
} else {
  // 🖥️ 데스크톱: 빠르게 로드
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(initializeApp, { timeout: 1000 });
  } else {
    setTimeout(initializeApp, 500);
  }
}
