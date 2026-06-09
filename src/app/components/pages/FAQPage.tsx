import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import FAQSection from "../FAQSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function FAQPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "よくある質問・FAQ | Instagram フォロワー購入の疑問を解決 SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Instagram・YouTube・TikTokフォロワー購入に関するよくある質問。安全性、納期、アフターサポート等、お客様の疑問にお答えします。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "サービスの安全性は大丈夫ですか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "BAN実績0件継続中です。段階的自然増加システムにより、アカウントの安全性を最優先に運用しております。"
          }
        },
        {
          "@type": "Question",
          "name": "どのくらいで効果が出ますか？",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ご注文後24時間以内に開始し、自然な速度で段階的に増加させます。急激な変化を避けることで安全性を確保しています。"
          }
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
        title="よくある質問（FAQ）| SNSTOMO"
        description="SNSTOMOに関するよくある質問と回答。フォロワー購入の安全性、料金、対応プラットフォーム、サポート体制、保証制度など、お客様の疑問にお答えします。"
        keywords="FAQ,よくある質問,質問,回答,サポート,ヘルプ,安全性,料金,保証"
        ogTitle="SNSTOMO よくある質問（FAQ）"
        ogDescription="フォロワー購入に関する疑問にお答えします"
        canonical="https://snstomo.com/faq"
      />
      <Header />
      <main className="relative pt-20">
        <FAQSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="さらに詳しく"
          links={[
            {
              to: "/pricing",
              title: "料金プラン",
              description: "透明な価格体系"
            },
            {
              to: "/reviews",
              title: "お客様の声",
              description: "満足度4.8★の実績"
            },
            {
              to: "/blog",
              title: "活用ガイド",
              description: "SNS成長のコツ"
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