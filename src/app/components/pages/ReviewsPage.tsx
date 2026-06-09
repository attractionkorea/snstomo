import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import ReviewsSection from "../ReviewsSection";
import TestimonialsSection from "../TestimonialsSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function ReviewsPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "お客様レビュー・評価 | 満足度4.8★ 2547件の口コミ SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', '2547件のお客様レビューで平均4.8★の高評価。実際のご利用者様の声をご紹介。安全性と効果を実証するリアルな口コミ多数掲載。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "AggregateRating",
      "itemReviewed": {
        "@type": "Service",
        "name": "SNSTOMO SNSマーケティングサービス"
      },
      "ratingValue": "4.8",
      "reviewCount": "2547",
      "bestRating": "5",
      "worstRating": "1"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
      <SEOHead
        title="お客様の声・評価 | 平均評価4.8★ 2,547件のレビュー | SNSTOMO"
        description="SNSTOMOの実際のお客様の声と評価をご覧ください。2,547件のレビューで平均4.8★の高評価。実際の利用者の体験談で安心してサービスをご検討いただけます。"
        keywords="レビュー,口コミ,評価,お客様の声,体験談,評判,SNSTOMO評価,Instagram口コミ"
        ogTitle="SNSTOMO お客様の声 - 2,547件のレビューで平均4.8★"
        ogDescription="実際のお客様からの高評価レビュー多数。BAN実績0件の安全なサービス"
        canonical="https://snstomo.com/reviews"
      />
      <Header />
      <main className="relative pt-20">
        <ReviewsSection />
        <TestimonialsSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="お客様に人気のページ"
          links={[
            {
              to: "/services",
              title: "サービス一覧",
              description: "14プラットフォーム対応"
            },
            {
              to: "/features",
              title: "安全性の特徴",
              description: "BAN実績0件の理由"
            },
            {
              to: "/blog",
              title: "ブログ記事",
              description: "SNS成長のノウハウ"
            }
          ]}
        />
      </main>
      <Footer />
      <FloatingActionButtons />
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