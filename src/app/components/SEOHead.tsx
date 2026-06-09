import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  canonical?: string;
}

// 🔥 메타 태그 업데이트 헬퍼 함수 - 성능 최적화
const updateMetaTag = (selector: string, attribute: string, content: string) => {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute.includes(':') ? 'property' : 'name', attribute);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

/**
 * SEO Head コンポーネント - 각 페이지의 메타태그를 동적으로 관리
 * 🔥 성능 최적화: requestIdleCallback 활용
 */
export default function SEOHead({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  canonical
}: SEOHeadProps) {
  const location = useLocation();
  
  useEffect(() => {
    // 🔥 메타태그 업데이트 함수
    const updateMeta = () => {
      // Title 設定
      if (title) {
        document.title = title;
      }
      
      // Description 設定
      if (description) {
        updateMetaTag('meta[name="description"]', 'description', description);
      }
      
      // Keywords 設定
      if (keywords) {
        updateMetaTag('meta[name="keywords"]', 'keywords', keywords);
      }
      
      // OG Title 設定
      if (ogTitle) {
        updateMetaTag('meta[property="og:title"]', 'og:title', ogTitle);
      }
      
      // OG Description 設定
      if (ogDescription) {
        updateMetaTag('meta[property="og:description"]', 'og:description', ogDescription);
      }
      
      // Canonical URL 設定
      const baseUrl = 'https://snstomo.com';
      const canonicalUrl = canonical || `${baseUrl}${location.pathname}`;
      
      let canonicalTag = document.querySelector('link[rel="canonical"]');
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', canonicalUrl);
      
      // OG URL 設定
      updateMetaTag('meta[property="og:url"]', 'og:url', canonicalUrl);
      
      // 🔥 Twitter Card 설정 추가
      if (title) {
        updateMetaTag('meta[name="twitter:title"]', 'twitter:title', title);
      }
      if (description) {
        updateMetaTag('meta[name="twitter:description"]', 'twitter:description', description);
      }
    };
    
    // 🔥 성능 최적화: requestIdleCallback 사용 (지원하는 경우)
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(updateMeta);
    } else {
      // 폴백: setTimeout으로 메인 스레드 양보
      setTimeout(updateMeta, 0);
    }
    
  }, [title, description, keywords, ogTitle, ogDescription, canonical, location.pathname]);
  
  return null;
}
