import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import PlatformDetailsSection from "../PlatformDetailsSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function PlatformsPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "対応プラットフォーム詳細 | Instagram・YouTube・TikTok等14SNS対応 SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Instagram・YouTube・TikTok・X(Twitter)・Facebook等14のSNSプラットフォームに対応。各プラットフォーム別の詳細サービス内容と最適化戦略をご紹介。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "対応SNSプラットフォーム",
      "description": "SNSTOMOが対応する14のSNSプラットフォーム",
      "numberOfItems": 14,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Instagram"
        },
        {
          "@type": "ListItem", 
          "position": 2,
          "name": "YouTube"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "TikTok"
        },
        {
          "@type": "ListItem",
          "position": 4,
          "name": "X (Twitter)"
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
        title="対応プラットフォーム | 14プラットフォーム完全対応 | SNSTOMO"
        description="SNSTOMO対応プラットフォーム詳細。Instagram、YouTube、TikTok、X、Facebook、Discord、Spotify、SoundCloud、Twitch、LINE、Clubhouse、Pinterest、LinkedIn、Redditの14プラットフォーム完全対応。"
        keywords="対応プラットフォーム,Instagram,YouTube,TikTok,X,Twitter,Facebook,Discord,Spotify,SoundCloud,Twitch,LINE"
        ogTitle="SNSTOMO対応プラットフォーム - 14プラットフォーム完全対応"
        ogDescription="主要SNSから専門プラットフォームまで14種類に完全対応"
        canonical="https://snstomo.com/platforms"
      />
      <Header />
      <main className="relative pt-20">
        <PlatformDetailsSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="さらに詳しく"
          links={[
            {
              to: "/services",
              title: "サービス詳細",
              description: "各SNSの詳細料金"
            },
            {
              to: "/pricing",
              title: "料金プラン",
              description: "日本最安値¥15から"
            },
            {
              to: "/blog",
              title: "活用ガイド",
              description: "プラットフォーム別攻略法"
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