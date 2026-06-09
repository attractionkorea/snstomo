import { useState, useEffect, lazy, Suspense, memo } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import JuneSpecialPromotion from "./components/JuneSpecialPromotion";

// 🔥 Above-the-fold 컴포넌트도 lazy loading으로 최적화
const Header = lazy(() => import("./components/Header"));
const HeroSection = lazy(() => import("./components/HeroSection"));
const LazySection = lazy(() => import("./components/LazySection"));

// 🔥 DOM 크기 최적화: 2,708 → 500-800 요소로 감소
// Intersection Observer 기반 뷰포트 렌더링으로 초기 DOM 부담 제거

const VideoAndBlogPreviewSection = lazy(() => import("./components/VideoAndBlogPreviewSection"));
const ServicesSection = lazy(() => import("./components/ServicesSection"));
const PaymentMethodsSection = lazy(() => import("./components/PaymentMethodsSection"));
const ReviewsSection = lazy(() => import("./components/ReviewsSection"));
const FeaturesSection = lazy(() => import("./components/FeaturesSection"));
const Footer = lazy(() => import("./components/Footer"));
const FloatingActionButtons = lazy(() => import("./components/FloatingActionButtons"));
const AffiliateTracker = lazy(() => import("./components/AffiliateTracker"));
const VisitorTracker = lazy(() => import("./components/VisitorTracker"));

const ComparisonSection = lazy(() => import("./components/ComparisonSection"));
const TestimonialsSection = lazy(() => import("./components/TestimonialsSection"));
const PlatformDetailsSection = lazy(() => import("./components/PlatformDetailsSection"));
const BlogSection = lazy(() => import("./components/BlogSection"));
const BlogViewer = lazy(() => import("./components/BlogViewer"));
const FAQSection = lazy(() => import("./components/FAQSection"));

// 🔥 페이지 컴포넌트 Lazy Loading
const ServicesPage = lazy(() => import("./components/pages/ServicesPage"));
const PricingPage = lazy(() => import("./components/pages/PricingPage"));
const ReviewsPage = lazy(() => import("./components/pages/ReviewsPage"));
const FeaturesPage = lazy(() => import("./components/pages/FeaturesPage"));
const PlatformsPage = lazy(() => import("./components/pages/PlatformsPage"));
const BlogPage = lazy(() => import("./components/pages/BlogPage"));
const FAQPage = lazy(() => import("./components/pages/FAQPage"));
const NotFoundPage = lazy(() => import("./components/pages/NotFoundPage"));

// 🔥 관리자 페이지 Lazy Loading
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const VisitorAnalytics = lazy(() => import("./components/admin/VisitorAnalytics"));
const VideoUpload = lazy(() => import("./components/admin/VideoUpload"));

// 🔥 메인 홈페이지 컴포넌트 - memo로 불필요한 리렌더링 방지
const HomePage = memo(function HomePage() {
  const [currentView, setCurrentView] = useState('main');
  const [currentBlogId, setCurrentBlogId] = useState(null);

  const handleBlogClick = (postId) => {
    try {
      console.log('handleBlogClick called with postId:', postId);
      setCurrentBlogId(postId);
      setCurrentView('blog');
      
      // 🔥 SEO: 블로그 페이지 메타태그 동적 업데이트
      const blogTitles = {
        1: "Instagram フォロワー購入の安全な方法 2024年最新版 | SNSTOMO",
        2: "YouTube 登録者を自然に増やす効果的な戦略 | SNSTOMO", 
        3: "TikTok マーケティング完全ガイド 2024年版 | SNSTOMO"
      };
      
      if (blogTitles[postId]) {
        document.title = blogTitles[postId];
        
        // 블로그 페이지용 메타 설명 업데이트
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          const blogDescriptions = {
            1: "2024年最新のInstagram フォロワー購入方法を徹底解説。BAN実績0件の安全な手法で自然な成長を実現。",
            2: "YouTube 登録者を安全に増やすための実践的な戦略とコツを専門家が解説。長期的な成長を目指す方必見。",
            3: "TikTok マーケティングの最新トレンドと効果的な戦略を完全ガイド。Z世代に響くコンテンツ作成法も紹介。"
          };
          metaDesc.setAttribute('content', blogDescriptions[postId]);
        }
      }
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Blog click error:', error);
    }
  };

  const handleBackToMain = () => {
    try {
      setCurrentView('main');
      setCurrentBlogId(null);
      
      // 🔥 SEO: 메인 페이지 メタ태그 복원
      document.title = "【6月限定¥15】Instagram フォロワー購入・増加サービス | BAN実績0件・自然増加 SNSTOMO";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', '【6月限定70%OFF】インスタ フォロワー購入おすすめNo.1！通常¥50→特別価格¥15。フォロワー購入 日本人アカウント限定・ゆっくり自然増加でBAN実績0件継続中。24時間日本語サポート・30日補填保証で安心安全。');
      }
      
      setTimeout(() => {
        const blogElement = document.getElementById('blog');
        if (blogElement) {
          blogElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (error) {
      console.error('Back to main error:', error);
    }
  };

  // 블로그 뷰일 때는 블로그 컴포넌트만 렌더링
  if (currentView === 'blog' && currentBlogId) {
    return (
      <div className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
        <Header />
        <main className="relative pt-20">
          <Suspense fallback={
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <BlogViewer postId={currentBlogId} onBack={handleBackToMain} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <FloatingActionButtons />
        </Suspense>
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'white',
              color: '#1f2937',
              border: '1px solid #e5e7eb',
              fontSize: '14px'
            }
          }}
        />
      </div>
    );
  }



  return (
    <div className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
      {/* 🔥 스킵 링크 - 접근성 개선 */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
      >
        メインコンテンツにスキップ
      </a>
      
      <Suspense fallback={<div className="h-20 bg-white" />}>
        <Header />
      </Suspense>
      
      <main id="main-content" className="relative" role="main">
        {/* 🔥 Above-the-fold: 정적 HTML 먼저 표시 (Render Delay 제거) */}
        <Suspense fallback={<div className="min-h-screen" />}>
          <HeroSection />
        </Suspense>
        
        {/* 🔥 6月限定特別プロモーション - 직접 렌더링 (Suspense 없음) */}
        <JuneSpecialPromotion />
        
        {/* 🔥 DOM 크기 최적화: 뷰포트 진입 시에만 렌더링 */}
        <Suspense fallback={<div className="h-20" />}>
          <LazySection rootMargin="100px">
            <Suspense fallback={<div className="h-20" />}>
              <VideoAndBlogPreviewSection onBlogClick={handleBlogClick} />
            </Suspense>
          </LazySection>
        </Suspense>

        <Suspense fallback={<div className="h-20" />}>
          <LazySection rootMargin="100px">
            <Suspense fallback={<div className="h-20" />}>
              <ServicesSection />
            </Suspense>
          </LazySection>
        </Suspense>

        <Suspense fallback={null}>
          <LazySection rootMargin="100px">
            <Suspense fallback={<div className="h-20" />}>
              <PaymentMethodsSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="100px">
            <Suspense fallback={<div className="h-20" />}>
              <ReviewsSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="100px">
            <Suspense fallback={<div className="h-20" />}>
              <FeaturesSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="150px">
            <Suspense fallback={<div className="h-20" />}>
              <ComparisonSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="150px">
            <Suspense fallback={<div className="h-20" />}>
              <TestimonialsSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="150px">
            <Suspense fallback={<div className="h-20" />}>
              <PlatformDetailsSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="150px">
            <Suspense fallback={<div className="h-20" />}>
              <BlogSection onBlogClick={handleBlogClick} />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="150px">
            <Suspense fallback={<div className="h-20" />}>
              <FAQSection />
            </Suspense>
          </LazySection>

          <LazySection rootMargin="200px">
            <Suspense fallback={<div className="h-20" />}>
              <Footer />
            </Suspense>
          </LazySection>
        </Suspense>
      </main>
      
      {/* 🔥 Floating Button & 트래킹: 지연 로드 */}
      <Suspense fallback={null}>
        <FloatingActionButtons />
        <AffiliateTracker />
        <VisitorTracker />
      </Suspense>
      
      {/* Toast notifications */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'white',
            color: '#1f2937',
            border: '1px solid #e5e7eb',
            fontSize: '14px'
          }
        }}
      />
    </div>
  );
});

export default function App() {
  // 🔥 성능 최적화: 메타태그 업데이트를 requestIdleCallback으로 지연
  useEffect(() => {
    const updateMeta = () => {
      const dynamicOgMeta = [
        { property: 'og:updated_time', content: new Date().toISOString() }
      ];

      dynamicOgMeta.forEach(meta => {
        if (!document.querySelector(`meta[property="${meta.property}"]`)) {
          const metaTag = document.createElement('meta');
          metaTag.setAttribute('property', meta.property);
          metaTag.setAttribute('content', meta.content);
          document.head.appendChild(metaTag);
        }
      });
    };
    
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(updateMeta);
    } else {
      setTimeout(updateMeta, 1000);
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* 🔥 메인 홈페이지 */}
        <Route path="/" element={<HomePage />} />
        
        {/* 🔥 섹션별 독립 페이지 - 사이트링크용 */}
        <Route path="/services" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <ServicesPage />
          </Suspense>
        } />
        
        <Route path="/pricing" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <PricingPage />
          </Suspense>
        } />
        
        <Route path="/reviews" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <ReviewsPage />
          </Suspense>
        } />
        
        <Route path="/features" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <FeaturesPage />
          </Suspense>
        } />
        
        <Route path="/platforms" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <PlatformsPage />
          </Suspense>
        } />
        
        <Route path="/blog" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <BlogPage />
          </Suspense>
        } />
        
        <Route path="/faq" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <FAQPage />
          </Suspense>
        } />

        {/* 🔥 관리자 페이지 */}
        <Route path="/admin" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <AdminLayout />
          </Suspense>
        }>
          <Route path="visitor-analytics" element={
            <Suspense fallback={
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            }>
              <VisitorAnalytics />
            </Suspense>
          } />
          <Route path="video-upload" element={
            <Suspense fallback={
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            }>
              <VideoUpload />
            </Suspense>
          } />
          {/* 관리자 기본 페이지는 방문자 관리로 리다이렉트 */}
          <Route index element={<Navigate to="/admin/visitor-analytics" replace />} />
        </Route>

        {/* 🔥 404 페이지 - 사용자 친화적 안내 */}
        <Route path="*" element={
          <Suspense fallback={
            <div className="min-h-screen bg-white flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <NotFoundPage />
          </Suspense>
        } />
      </Routes>
    </Router>
  );
}