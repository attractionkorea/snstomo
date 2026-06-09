import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import ServicesSection from "../ServicesSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function ServicesPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "全SNSサービス一覧・料金表 | Instagram・YouTube・TikTok フォロワー購入 SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Instagram・YouTube・TikTok等14プラットフォーム対応のSNSマーケティングサービス。日本人フォロワー¥17から、段階的自然増加でBAN実績0件。透明な料金体系で安心。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "SNS マーケティングサービス",
      "description": "Instagram・YouTube・TikTok等のフォロワー増加サービス",
      "provider": {
        "@type": "Organization",
        "name": "SNSTOMO",
        "url": "https://snstomo.jp"
      },
      "serviceType": "Social Media Marketing",
      "areaServed": "Japan"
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
        title="サービス一覧 | Instagram・YouTube・TikTok等14プラットフォーム対応 | SNSTOMO"
        description="SNSTOMOの全サービス一覧。Instagram、YouTube、TikTok、X、Facebook等14プラットフォームのフォロワー購入・いいね・再生数増加サービス。BAN実績0件で安心安全。"
        keywords="SNSサービス,Instagram,YouTube,TikTok,X,Twitter,Facebook,フォロワー購入,いいね購入,再生数購入,日本最安値"
        ogTitle="SNSTOMO全サービス一覧 - 14プラットフォーム対応"
        ogDescription="Instagram・YouTube・TikTok等14プラットフォームに対応したSNSマーケティングサービス"
        canonical="https://snstomo.com/services"
      />
      <Header />
      <main className="relative pt-20">
        <ServicesSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          links={[
            {
              to: "/pricing",
              title: "料金プラン",
              description: "透明な料金体系で安心"
            },
            {
              to: "/reviews",
              title: "お客様の声",
              description: "2,547件の実績レビュー"
            },
            {
              to: "/features",
              title: "特徴・メリット",
              description: "BAN実績0件の安全性"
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