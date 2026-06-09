# Netlify SPA Redirects
# 모든 요청을 index.html로 리다이렉트 (React Router가 처리)

# 정적 파일은 그대로 서빙
/sitemap.xml /sitemap.xml 200
/robots.txt /robots.txt 200
/logo-optimized.svg /logo-optimized.svg 200
/sw.js /sw.js 200
/favicon.ico /favicon.ico 200

# 모든 다른 경로는 index.html로 (200 상태 코드로 반환)
/*    /index.html   200
