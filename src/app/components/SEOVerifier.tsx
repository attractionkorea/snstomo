import { useEffect } from "react";

/**
 * 🔍 SEO Verifier: 메타태그 상태 확인 (간섭하지 않음)
 * HTML에서 설정된 메타태그들이 올바르게 로드되었는지만 확인
 */
export default function SEOVerifier() {
  useEffect(() => {
    // DOM이 완전히 로드된 후에만 확인
    const verifyAfterLoad = () => {
      setTimeout(() => {
        const verification = {
          robots: document.querySelector('meta[name="robots"]')?.getAttribute('content'),
          description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
          keywords: document.querySelector('meta[name="keywords"]')?.getAttribute('content'),
          title: document.title,
          canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href'),
          ogTags: document.querySelectorAll('meta[property^="og:"]').length,
          structuredData: document.querySelectorAll('script[type="application/ld+json"]').length
        };

        console.log('🔍 SEO 검증 결과:', {
          robots: verification.robots ? '✅ ' + verification.robots.substring(0, 30) + '...' : '❌ 누락',
          description: verification.description ? '✅ 존재' : '❌ 누락',
          keywords: verification.keywords ? '✅ 존재' : '❌ 누락',
          title: verification.title ? '✅ 존재' : '❌ 누락',
          canonical: verification.canonical ? '✅ 존재' : '❌ 누락',
          openGraph: `✅ ${verification.ogTags}개`,
          structuredData: `✅ ${verification.structuredData}개`
        });

        // Google Search Console용 완전성 체크
        const isGoogleReady = verification.robots?.includes('index') && 
                             verification.description && 
                             verification.title?.includes('SNSTOMO');
        
        console.log('🎯 Google 준비 상태:', isGoogleReady ? '✅ 완료' : '⚠️ 불완전');
      }, 2000); // 2초 후 검증
    };

    if (document.readyState === 'complete') {
      verifyAfterLoad();
    } else {
      window.addEventListener('load', verifyAfterLoad);
    }

    return () => {
      window.removeEventListener('load', verifyAfterLoad);
    };
  }, []);

  return null; // UI 렌더링 없음
}