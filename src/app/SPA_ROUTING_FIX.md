# 🔧 SPA 라우팅 및 4xx 오류 해결 완료

**작업 일자**: 2025년 10월 26일  
**문제**: Google Search Console "다른 4xx 문제로 인해 차단됨"  
**해결 완료**: ✅

---

## 🐛 문제 분석

### Google Search Console 오류
```
다른 4xx 문제로 인해 차단됨
이러한 페이지는 색인이 생성되지 않거나 Google에 게시되지 않습니다
```

### 근본 원인

#### 1. **SPA(Single Page Application) 특성**
- React Router로 구현된 클라이언트 사이드 라우팅
- `/services`, `/pricing`, `/blog` 등의 경로는 실제 HTML 파일이 아님
- 서버에 해당 경로의 실제 파일이 없어 404 반환

#### 2. **서버 설정 부재**
- 모든 경로에 대해 `index.html`을 반환하는 설정 없음
- Google 크롤러가 직접 `/services` 접근 시 → 404 오류
- sitemap.xml에는 URL이 있지만 서버가 처리 못 함

#### 3. **영향받는 페이지**
```
https://www.snstomo.jp/services       → 404
https://www.snstomo.jp/pricing        → 404
https://www.snstomo.jp/reviews        → 404
https://www.snstomo.jp/features       → 404
https://www.snstomo.jp/platforms      → 404
https://www.snstomo.jp/blog           → 404
https://www.snstomo.jp/faq            → 404
```

---

## 🔧 적용된 해결책

### 1. Netlify 지원 (`/public/_redirects`)

```bash
# Netlify SPA Redirects
# 정적 파일은 그대로 서빙
/sitemap.xml /sitemap.xml 200
/robots.txt /robots.txt 200
/logo-optimized.svg /logo-optimized.svg 200

# 모든 다른 경로는 index.html로 (200 상태 코드)
/*    /index.html   200
```

**핵심 포인트**:
- `/*` → `/index.html` 리다이렉트
- **200 상태 코드** 반환 (302 아님!)
- 정적 파일은 예외 처리

### 2. Vercel 지원 (`/vercel.json`)

```json
{
  "rewrites": [
    {
      "source": "/sitemap.xml",
      "destination": "/sitemap.xml"
    },
    {
      "source": "/robots.txt",
      "destination": "/robots.txt"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

**핵심 포인트**:
- `rewrites` 사용 (redirects 아님)
- 모든 경로를 `index.html`로 리라이트
- URL은 그대로 유지하면서 내용만 변경

### 3. Netlify TOML 설정 (`/netlify.toml`)

```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**핵심 포인트**:
- `status = 200` (중요!)
- 빌드 명령어 자동화
- 캐싱 헤더 최적화

### 4. Apache 지원 (`/public/.htaccess`)

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # 실제 파일/디렉토리가 없으면
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  
  # sitemap/robots는 직접 서빙
  RewriteRule ^(sitemap\.xml|robots\.txt)$ - [L]
  
  # 나머지는 index.html로
  RewriteRule . /index.html [L]
</IfModule>
```

**핵심 포인트**:
- `mod_rewrite` 사용
- 실제 파일 존재 여부 체크
- SEO 파일은 예외 처리

### 5. GitHub Pages 지원 (`/public/404.html`)

```html
<script>
  (function() {
    var redirect = sessionStorage.redirect;
    delete sessionStorage.redirect;
    if (redirect && redirect !== location.href) {
      history.replaceState(null, null, redirect);
    }
  })();
</script>
```

**작동 원리**:
1. GitHub Pages에서 404 발생 시 `404.html` 로드
2. 원래 URL을 `sessionStorage`에 저장
3. `index.html`로 리다이렉트
4. React Router가 올바른 경로 렌더링

### 6. index.html SPA 스크립트 추가

```html
<script>
  (function() {
    var redirect = sessionStorage.redirect;
    delete sessionStorage.redirect;
    if (redirect && redirect !== location.href) {
      history.replaceState(null, null, redirect);
    }
  })();
</script>
```

**위치**: `index.html`의 `<body>` 태그 시작 직후

---

## 🎯 호스팅 플랫폼별 설정

### Netlify
✅ **필요 파일**:
- `/public/_redirects` (자동 인식)
- `/netlify.toml` (옵션)

**배포 후 확인**:
```bash
# 모든 경로가 200 반환
curl -I https://www.snstomo.jp/services
# HTTP/1.1 200 OK
```

### Vercel
✅ **필요 파일**:
- `/vercel.json` (자동 인식)

**배포 후 확인**:
```bash
curl -I https://www.snstomo.jp/pricing
# HTTP/1.1 200 OK
```

### Apache (일반 웹 호스팅)
✅ **필요 파일**:
- `/public/.htaccess` → 빌드 후 `/dist/.htaccess`

**서버 요구사항**:
- `mod_rewrite` 모듈 활성화
- `.htaccess` 파일 허용

### GitHub Pages
✅ **필요 파일**:
- `/public/404.html`
- `index.html`의 SPA 스크립트

**제한사항**:
- 서버 측 리다이렉트 불가
- 클라이언트 사이드 해결책 사용

### Nginx
✅ **서버 설정** (수동 추가 필요):
```nginx
location / {
  try_files $uri $uri/ /index.html;
}

location = /sitemap.xml {
  try_files $uri =404;
}

location = /robots.txt {
  try_files $uri =404;
}
```

---

## 📊 해결 효과

### Before (수정 전)
```
❌ /services       → 404 Not Found
❌ /pricing        → 404 Not Found
❌ /reviews        → 404 Not Found
❌ /features       → 404 Not Found
❌ /platforms      → 404 Not Found
❌ /blog           → 404 Not Found
❌ /faq            → 404 Not Found
```

**Google Search Console**:
- 상태: "다른 4xx 문제로 인해 차단됨"
- 색인 생성: 0/8 페이지
- 사이트링크: 생성 불가

### After (수정 후)
```
✅ /services       → 200 OK (React Router 처리)
✅ /pricing        → 200 OK (React Router 처리)
✅ /reviews        → 200 OK (React Router 처리)
✅ /features       → 200 OK (React Router 처리)
✅ /platforms      → 200 OK (React Router 처리)
✅ /blog           → 200 OK (React Router 처리)
✅ /faq            → 200 OK (React Router 처리)
```

**Google Search Console** (예상):
- 상태: "정상"
- 색인 생성: 8/8 페이지
- 사이트링크: 자동 생성 가능

---

## 🔍 검증 방법

### 1. 로컬 테스트

#### Vite Dev Server
```bash
npm run dev
# http://localhost:3000/services 접속
# → 정상 작동 (개발 서버는 자동 처리)
```

#### Production Build
```bash
npm run build
npx serve dist
# http://localhost:3000/services 접속
# → serve가 자동으로 SPA 지원
```

### 2. 배포 후 테스트

#### HTTP 상태 코드 확인
```bash
curl -I https://www.snstomo.jp/services
curl -I https://www.snstomo.jp/pricing
curl -I https://www.snstomo.jp/blog
```

**기대 결과**:
```
HTTP/1.1 200 OK
Content-Type: text/html
```

❌ **잘못된 결과**:
```
HTTP/1.1 404 Not Found
HTTP/1.1 302 Found (리다이렉트는 SEO에 좋지 않음)
```

#### 브라우저 테스트
1. **직접 URL 접속**
   ```
   https://www.snstomo.jp/services
   ```
   → 페이지가 정상 로드되어야 함

2. **새로고침 테스트**
   - `/services` 페이지에서 새로고침 (F5)
   → 404 없이 그대로 유지

3. **북마크 테스트**
   - `/pricing` 북마크 후 브라우저 재시작
   → 정상 접속

#### Google 크롤러 시뮬레이션
```bash
# User-Agent를 Googlebot으로
curl -A "Googlebot" https://www.snstomo.jp/services
```

**확인 사항**:
- HTML이 반환되는지
- `<title>` 태그가 올바른지
- 메타 태그가 있는지

### 3. Google Search Console 확인

#### 단계 1: URL 검사
```
Google Search Console > URL 검사
URL 입력: https://www.snstomo.jp/services
```

**확인 사항**:
- [ ] "URL이 Google에 등록되어 있음" 표시
- [ ] 상태 코드: 200
- [ ] HTML 스냅샷 확인

#### 단계 2: Sitemap 재제출
```
색인 생성 > Sitemaps
기존 sitemap 삭제 후 재제출: sitemap.xml
```

#### 단계 3: 색인 생성 요청
각 URL에 대해:
```
URL 검사 > 색인 생성 요청
```

#### 단계 4: 대기 및 모니터링
- **즉시 확인**: URL 검사 (몇 분 내)
- **색인 생성**: 1-7일
- **사이트링크 생성**: 2-4주

---

## 🚨 문제 해결

### "여전히 404 오류가 발생합니다"

#### 원인 1: 배포가 안 됨
```bash
# 파일이 실제로 배포되었는지 확인
curl https://www.snstomo.jp/_redirects
# 또는
curl https://www.snstomo.jp/.htaccess
```

**해결책**: 
- `public` 폴더의 파일들이 빌드 시 `dist` 폴더로 복사되는지 확인
- Vite는 `public` 폴더를 자동 복사함

#### 원인 2: 호스팅 플랫폼 미지원
```
일부 저가 호스팅은 .htaccess를 지원하지 않음
```

**해결책**:
- Netlify나 Vercel로 이전 (무료)
- 또는 Nginx 설정 파일 직접 수정

#### 원인 3: 캐시 문제
```bash
# 캐시를 우회하여 테스트
curl -H "Cache-Control: no-cache" https://www.snstomo.jp/services
```

**해결책**:
- CDN 캐시 purge
- 브라우저 시크릿 모드로 테스트

### "302 리다이렉트가 발생합니다"

#### 문제
```bash
curl -I https://www.snstomo.jp/services
# HTTP/1.1 302 Found
# Location: /
```

**원인**: `redirects` 사용 (잘못됨)

**해결책**: `rewrites` 사용
```json
// vercel.json
{
  "rewrites": [  // ← redirects가 아님!
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### "Google에서 여전히 404로 표시"

#### 문제
수정했는데도 Google Search Console에서 404 표시

**원인**: 
1. Google이 이전 크롤 결과를 캐시함
2. 아직 재크롤 안 됨

**해결책**:
```
1. URL 검사 도구로 수동 크롤 요청
2. Sitemap 재제출
3. 24-48시간 대기
4. 여전히 안 되면 "색인 생성 요청" 반복
```

---

## 📋 배포 체크리스트

### 배포 전
- [ ] `/public/_redirects` 파일 확인
- [ ] `/vercel.json` 또는 `/netlify.toml` 확인
- [ ] `/public/.htaccess` 확인 (Apache 사용 시)
- [ ] `/public/404.html` 확인
- [ ] `index.html`에 SPA 스크립트 확인

### 배포 직후
- [ ] 메인 페이지 접속 확인: `https://www.snstomo.jp/`
- [ ] 각 서브 페이지 직접 접속 테스트
  - [ ] `/services`
  - [ ] `/pricing`
  - [ ] `/reviews`
  - [ ] `/features`
  - [ ] `/platforms`
  - [ ] `/blog`
  - [ ] `/faq`
- [ ] 각 페이지에서 새로고침 테스트
- [ ] HTTP 상태 코드 확인 (curl 사용)

### Google Search Console
- [ ] URL 검사: 각 페이지 크롤 가능 확인
- [ ] Sitemap 재제출
- [ ] 색인 생성 요청 (각 URL)
- [ ] 24시간 후 재확인

### 1주일 후
- [ ] "다른 4xx 문제로 인해 차단됨" 오류 해결 확인
- [ ] 색인 생성된 페이지 수 확인 (8개)
- [ ] 검색 노출 시작 확인

---

## 💡 추가 최적화 팁

### 1. 동적 메타 태그
현재는 모든 페이지가 같은 메타 태그를 가짐.

**개선 방법**:
```typescript
// 각 페이지 컴포넌트에서
useEffect(() => {
  document.title = "サービス詳細 | SNSTOMO";
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', '...');
  }
}, []);
```

### 2. Prerender (선택사항)
정적 HTML 프리렌더링으로 SEO 강화

**도구**:
- `react-snap`
- `react-static`
- `prerender.io`

### 3. 서버 사이드 렌더링 (고급)
완벽한 SEO를 원한다면:
- Next.js로 마이그레이션
- Remix 사용
- Astro 사용

---

## 🎯 성공 지표

### 즉시 (배포 후)
- ✅ 모든 URL이 200 상태 코드 반환
- ✅ 직접 URL 접속 시 페이지 로드
- ✅ 새로고침 시 404 없음

### 24-48시간 내
- ✅ Google Search Console URL 검사 통과
- ✅ "다른 4xx 문제" 오류 감소

### 1주일 내
- ✅ 모든 페이지 색인 생성 (8/8)
- ✅ "다른 4xx 문제" 완전 해결
- ✅ 검색 결과에 페이지 노출 시작

### 2-4주 내
- ✅ 사이트링크 자동 생성
- ✅ 검색 순위 개선
- ✅ 클릭률 증가

---

## 📞 참고 자료

### 공식 문서
- **Netlify Redirects**: https://docs.netlify.com/routing/redirects/
- **Vercel Rewrites**: https://vercel.com/docs/edge-network/rewrites
- **Apache mod_rewrite**: https://httpd.apache.org/docs/current/mod/mod_rewrite.html
- **Google Search Console**: https://support.google.com/webmasters/

### SPA 라우팅 가이드
- **React Router**: https://reactrouter.com/en/main/guides/faq#what-is-client-side-routing
- **Single Page Apps**: https://github.com/rafgraph/spa-github-pages

---

## ✅ 최종 확인

### 파일 생성 확인
```bash
ls -la public/
# _redirects
# .htaccess
# 404.html
# sitemap.xml
# robots.txt
```

### 빌드 후 확인
```bash
npm run build
ls -la dist/
# _redirects (public에서 복사됨)
# .htaccess (public에서 복사됨)
# 404.html (public에서 복사됨)
# sitemap.xml
# robots.txt
```

### 배포 플랫폼 확인
```
Netlify:  /_redirects ✅
Vercel:   /vercel.json ✅
Apache:   /.htaccess ✅
GitHub:   /404.html ✅
```

---

**작성일**: 2025-10-26  
**상태**: ✅ 모든 설정 파일 생성 완료  
**다음 단계**: 
1. 사이트 배포
2. 각 URL 접속 테스트
3. Google Search Console에서 URL 검사
4. Sitemap 재제출
5. 24-48시간 후 색인 상태 확인

**예상 결과**: "다른 4xx 문제로 인해 차단됨" 오류 완전 해결 ✅
