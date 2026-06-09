import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import FeaturesSection from "../FeaturesSection";
import ComparisonSection from "../ComparisonSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function FeaturesPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "SNSTOMOの特徴・強み | BAN実績0件・段階的自然増加・24時間サポート";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'BAN実績0件継続中、段階的自然増加システム、24時間日本語サポート、30日補填保証。安全性と品質にこだわったSNSマーケティングサービスの特徴。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "SNSTOMO",
      "description": "BAN実績0件のSNSマーケティングサービス",
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "name": "BAN実績0件",
          "description": "アカウント凍結実績なし"
        },
        {
          "@type": "Service",
          "name": "24時間日本語サポート",
          "description": "専門スタッフによる24時間対応"
        }
      ]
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
        title="サービスの特徴 | BAN実績0件・実在日本人アカウント限定 | SNSTOMO"
        description="SNSTOMOが選ばれる6つの理由。BAN実績0件、実在日本人アカウント限定、段階的自然増加、24時間日本語サポート、30日補填保証、業界最高品質。安心・安全なSNS成長サービス。"
        keywords="特徴,メリット,安全性,BAN実績0件,日本人アカウント,自然増加,24時間サポート,補填保証"
        ogTitle="SNSTOMO 6つの特徴 - BAN実績0件の安全性"
        ogDescription="実在日本人アカウント限定・段階的自然増加で2024年もBAN実績0件を継続中"
        canonical="https://snstomo.com/features"
      />
      <Header />
      <main className="relative pt-20">
        <FeaturesSection />
        <ComparisonSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="詳細情報"
          links={[
            {
              to: "/pricing",
              title: "料金プラン",
              description: "業界最安値の価格体系"
            },
            {
              to: "/reviews",
              title: "お客様の声",
              description: "満足度4.8★の評価"
            },
            {
              to: "/faq",
              title: "よくある質問",
              description: "安全性・効果について"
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