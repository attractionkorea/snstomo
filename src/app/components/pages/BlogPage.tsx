import { useEffect, useState } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import BlogSection from "../BlogSection";
import BlogViewer from "../BlogViewer";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function BlogPage() {
  const [currentBlogId, setCurrentBlogId] = useState<number | null>(null);

  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "SNSマーケティング専門ブログ | 最新情報・攻略法・成功事例 SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'SNSマーケティングの最新情報、Instagram・YouTube・TikTokの攻略法、成功事例を専門家が解説。フォロワー増加のコツや安全な運用方法をお届け。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "SNSTOMO ブログ",
      "description": "SNSマーケティング専門ブログ",
      "publisher": {
        "@type": "Organization",
        "name": "SNSTOMO",
        "url": "https://snstomo.jp"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://snstomo.jp/blog"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleBlogClick = (postId: number) => {
    setCurrentBlogId(postId);
  };

  const handleBackToMain = () => {
    setCurrentBlogId(null);
  };

  if (currentBlogId) {
    return (
      <div className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
        <Header />
        <main className="relative pt-20">
          <BlogViewer postId={currentBlogId} onBack={handleBackToMain} />
        </main>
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

  return (
    <div className="min-h-screen bg-white overflow-x-hidden pb-20 lg:pb-0">
      <Header />
      <main className="relative pt-20">
        <BlogSection onBlogClick={handleBlogClick} />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="SNSマーケティング情報"
          links={[
            {
              to: "/services",
              title: "サービス詳細",
              description: "14プラットフォーム完全対応"
            },
            {
              to: "/features",
              title: "安全性の特徴",
              description: "BAN実績0件の理由"
            },
            {
              to: "/faq",
              title: "よくある質問",
              description: "運用方法・効果について"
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