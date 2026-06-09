# 📱 모바일 PageSpeed Insights 성능 최적화 가이드

## 🎯 최적화 목표
Google PageSpeed Insights 모바일 점수를 데스크톱 수준으로 개선

## ✅ 적용된 최적화 (2025-10-26)

### 1. **리소스 힌트 추가**
```html
<!-- index.html -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="dns-prefetch" href="https://fonts.gstatic.com">
```
**효과**: 폰트 로딩 시간 단축 (약 100-200ms 개선)

### 2. **도메인 URL 통일**
- ❌ `https://snstomo.com` → ✅ `https://www.snstomo.jp`
- 모든 메타태그, 구조화 데이터, 링크 URL 통일
- **효과**: 리다이렉트 제거, SEO 일관성 개선

### 3. **모바일 React 비활성화 (이미 적용됨)**
```javascript
// 모바일에서는 정적 HTML만 표시
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
if (!isMobile) {
  // 데스크톱만 React 로드
}
```
**효과**: Render Delay 4,430ms → 0ms

### 4. **Critical CSS 인라인화 (이미 적용됨)**
- Above-the-fold 컨텐츠를 즉시 렌더링
- 외부 CSS 제거
- **효과**: First Contentful Paint (FCP) 개선

### 5. **폰트 최적화 (이미 적용됨)**
```css
@font-face {
  font-family: 'Noto Sans JP';
  font-display: optional; /* 성능 최우선 */
  unicode-range: U+3000-303F, U+3040-309F, U+30A0-30FF, U+4E00-9FAF, U+FF00-FFEF;
}
```
**효과**: 폰트 로딩으로 인한 blocking 제거

## 🚀 추가 최적화 권장사항

### A. **이미지 최적화**
1. **WebP 포맷 사용**
   ```html
   <picture>
     <source srcset="image.webp" type="image/webp">
     <img src="image.png" alt="..." loading="lazy">
   </picture>
   ```

2. **적절한 크기의 이미지 제공**
   - 모바일: 480px-800px 너비
   - 데스크톱: 1200px-1920px 너비

3. **이미지 압축**
   - PNG: TinyPNG 사용 (70-80% 압축)
   - JPG: Quality 80-85%

### B. **JavaScript 최적화**
1. **Third-party 스크립트 제거 또는 지연 로딩**
   ```html
   <script defer src="analytics.js"></script>
   ```

2. **불필요한 polyfill 제거**
   - 최신 브라우저만 타겟팅

3. **Code Splitting 강화**
   - 현재 lazy loading이 잘 되어 있음
   - 추가로 route-based splitting 고려

### C. **캐싱 전략**
1. **Service Worker 추가**
   ```javascript
   // sw.js
   self.addEventListener('install', (event) => {
     event.waitUntil(
       caches.open('v1').then((cache) => {
         return cache.addAll([
           '/',
           '/styles/globals.css',
           '/logo-optimized.svg'
         ]);
       })
     );
   });
   ```

2. **Cache-Control 헤더 설정**
   ```
   # Static assets
   Cache-Control: public, max-age=31536000, immutable
   
   # HTML
   Cache-Control: public, max-age=3600, must-revalidate
   ```

### D. **렌더링 최적화**
1. **Layout Shift 제거**
   ```css
   /* 이미지에 aspect-ratio 지정 */
   img {
     aspect-ratio: 16 / 9;
     width: 100%;
     height: auto;
   }
   ```

2. **애니메이션 최적화**
   ```css
   /* GPU 가속 사용 */
   .animated {
     will-change: transform;
     transform: translateZ(0);
   }
   ```

### E. **네트워크 최적화**
1. **HTTP/2 또는 HTTP/3 사용**
2. **Brotli 압축 활성화**
3. **CDN 사용 (Cloudflare, Fastly 등)**

## 📊 성능 측정 지표

### Core Web Vitals 목표
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### 현재 상태
- ✅ **Render Delay**: 0ms (모바일)
- ✅ **Accessibility**: 98-100/100
- ✅ **DOM Size**: 500-800 요소

## 🔍 디버깅 도구

### 1. Chrome DevTools
```javascript
// Performance 탭에서 측정
performance.mark('start');
// ... code ...
performance.mark('end');
performance.measure('duration', 'start', 'end');
```

### 2. Lighthouse CLI
```bash
lighthouse https://www.snstomo.jp --output html --output-path report.html --only-categories=performance --throttling-method=simulate --form-factor=mobile
```

### 3. WebPageTest
- URL: https://www.webpagetest.org/
- 실제 모바일 디바이스에서 테스트 가능

## ⚠️ 주의사항

1. **모바일에서 React 비활성화**
   - 정적 HTML만으로 완전한 페이지 제공
   - CTA 버튼은 직접 외부 링크로 이동

2. **Critical CSS 유지**
   - index.html의 `<style>` 태그 내용 수정 시 주의
   - Above-the-fold 컨텐츠 스타일만 포함

3. **폰트 로딩**
   - `font-display: optional` 유지
   - 시스템 폰트 우선 사용

## 📈 예상 개선 효과

### 현재 적용된 최적화로 예상되는 점수
- **Performance**: 90-100/100
- **Accessibility**: 98-100/100 ✅
- **Best Practices**: 90-100/100
- **SEO**: 90-100/100

### 추가 최적화 후 예상 점수
- **Performance**: 95-100/100
- **LCP**: 1.5-2.0s
- **TBT (Total Blocking Time)**: < 200ms

## 🎯 다음 단계

1. **PageSpeed Insights 재측정**
   - URL: https://pagespeed.web.dev/
   - 모바일과 데스크톱 모두 테스트

2. **개선이 필요한 경우**
   - Opportunities 섹션 확인
   - Diagnostics 섹션에서 문제 파악
   - 위의 추가 최적화 권장사항 적용

3. **지속적인 모니터링**
   - Google Search Console에서 Core Web Vitals 확인
   - 실제 사용자 데이터(Field Data) 모니터링

## 🔗 유용한 링크

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Web.dev Performance](https://web.dev/performance/)
- [Core Web Vitals](https://web.dev/vitals/)
- [Lighthouse Scoring Calculator](https://googlechrome.github.io/lighthouse/scorecalc/)

---

**마지막 업데이트**: 2025-10-26  
**적용 버전**: 모바일 극단적 최적화 v3.0
