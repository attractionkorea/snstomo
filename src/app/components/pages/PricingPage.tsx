import { useEffect } from "react";
import Header from "../Header";
import SEOHead from "../SEOHead";
import ServicesSection from "../ServicesSection";
import PaymentMethodsSection from "../PaymentMethodsSection";
import Footer from "../Footer";
import FloatingActionButtons from "../FloatingActionButtons";
import RelatedLinks from "../RelatedLinks";
import { Toaster } from "../ui/sonner";

export default function PricingPage() {
  useEffect(() => {
    // SEO 메타태그 설정
    document.title = "SNS マーケティング料金表 | 日本最安値¥17から 30%割引中 SNSTOMO";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', '【10月限定30%OFF】Instagram日本人フォロワー¥17、YouTube登録者¥7.5から。14プラットフォーム対応、透明な料金体系で業界最安値を実現。');
    }

    // 構造化データ
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "PriceSpecification",
      "name": "SNS マーケティングサービス料金",
      "description": "Instagram・YouTube・TikTok フォロワー購入料金",
      "priceCurrency": "JPY",
      "price": "17",
      "priceValidUntil": "2024-10-31",
      "valueAddedTaxIncluded": true,
      "eligibleRegion": "JP"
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
        title="料金プラン | 日本最安値¥15から | SNSTOMO"
        description="SNSTOMOの料金プラン一覧。Instagram フォロワー100人が¥15から。透明性の高い料金体系で安心してご利用いただけます。BAN実績0件・30日補填保証付き。"
        keywords="料金,価格,プラン,日本最安値,格安,Instagram料金,YouTube料金,TikTok料金,フォロワー購入価格"
        ogTitle="SNSTOMO料金プラン - 日本最安値¥15から"
        ogDescription="透明性の高い料金体系。Instagram フォロワー100人が¥15から利用可能"
        canonical="https://snstomo.com/pricing"
      />
      <Header />
      <main className="relative pt-20">
        <ServicesSection />
        <PaymentMethodsSection />
        
        {/* 🔥 関連ページへのリンク - SEO最適化 (内部リンク構造強化) */}
        <RelatedLinks 
          title="もっと詳しく知る"
          links={[
            {
              to: "/services",
              title: "全サービス一覧",
              description: "14プラットフォーム対応"
            },
            {
              to: "/platforms",
              title: "対応プラットフォーム",
              description: "Instagram, YouTube等"
            },
            {
              to: "/faq",
              title: "よくある質問",
              description: "料金・支払い方法について"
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