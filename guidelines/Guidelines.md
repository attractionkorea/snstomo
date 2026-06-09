# SNSTOMO 프로젝트 가이드라인

## 🎯 프로젝트 목표
SNSTOMO는 일본 최고의 SNS 마케팅 서비스를 제공하는 깔끔하고 현대적인 웹사이트입니다.

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: Blue (#2563eb) - 메인 브랜드 컬러
- **Background**: White (#ffffff) - 깔끔한 배경
- **Text**: 다양한 그레이 톤으로 계층적 정보 구성

### 타이포그래피
- **Primary Font**: Noto Sans JP - 일본어 최적화
- **Font Sizes**: Tailwind v4 기본 시스템 사용
- **Font Weights**: 300, 400, 500, 600, 700 사용

### 컴포넌트 원칙
- **반응형 디자인**: 모바일 퍼스트 접근
- **접근성**: WCAG 2.1 AA 기준 준수
- **성능**: 최적화된 컴포넌트 구조

## 🚀 기술 스택

### 프론트엔드
- **React 18** + TypeScript
- **Tailwind CSS v4** (최신 버전)
- **shadcn/ui** 컴포넌트 라이브러리
- **Lucide React** 아이콘

### 파일 구조
```
├── App.tsx                     # 메인 애플리케이션
├── index.html                  # HTML 엔트리포인트
├── styles/globals.css          # 글로벌 스타일
├── components/                 # React 컴포넌트
│   ├── Header.tsx             # 헤더 네비게이션
│   ├── HeroSection.tsx        # 메인 히어로 섹션
│   ├── ServicesSection.tsx    # 서비스 소개
│   ├── BlogSection.tsx        # 블로그 섹션
│   ├── BlogViewer.tsx         # 블로그 뷰어
│   ├── Footer.tsx             # 푸터
│   ├── blog-posts/            # 블로그 게시물
│   ├── figma/                 # Figma 관련 컴포넌트
│   └── ui/                    # shadcn/ui 컴포넌트
└── site.webmanifest          # PWA 설정
```

## 📱 핵심 기능

### 1. 메인 랜딩 페이지
- 히어로 섹션 (서비스 소개)
- 서비스 목록 (14개 플랫폼)
- 결제 방법 안내
- 고객 후기 및 평점
- 특징 및 장점
- 경쟁사 비교
- 플랫폼별 상세 정보

### 2. 블로그 시스템
- 블로그 게시물 목록
- 개별 게시물 뷰어
- 뒤로가기 및 네비게이션

### 3. 반응형 디자인
- 모바일 최적화 인터페이스
- 태블릿 및 데스크톱 지원
- 접근성 최적화

## 🎯 개발 원칙

### 코드 품질
- **TypeScript 사용**: 타입 안전성 보장
- **컴포넌트 분리**: 재사용 가능한 컴포넌트 구조
- **깔끔한 코드**: 가독성과 유지보수성 중시

### 성능 최적화
- **최소한의 파일**: 불필요한 파일 제거
- **효율적인 렌더링**: React 최적화 기법 적용
- **빠른 로딩**: 최적화된 리소스 관리

### 사용자 경험
- **직관적인 네비게이션**: 명확한 사용자 경로
- **빠른 응답**: 스무스한 인터랙션
- **모바일 친화적**: 터치 기반 인터페이스

## 🚨 중요 사항

### 유지해야 할 것들
- ✅ 블로그 기능 (중요한 콘텐츠 마케팅 도구)
- ✅ 모든 디자인 컴포넌트
- ✅ 일본어 폰트 최적화
- ✅ 반응형 디자인
- ✅ 접근성 기능

### 제거된 것들
- ❌ 복잡한 SEO 최적화 시스템
- ❌ 보안 관련 설정 파일
- ❌ 불필요한 백업 파일들
- ❌ 사용하지 않는 컴포넌트

## 📊 지원 플랫폼
Instagram, YouTube, TikTok, X(Twitter), Facebook, Discord, Spotify, SoundCloud, Twitch, LINE, Clubhouse, Pinterest, LinkedIn, Reddit

---
**목표**: 깔끔하고 현대적이며 성능 최적화된 일본 SNS 마케팅 서비스 웹사이트