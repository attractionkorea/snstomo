import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Button } from "./ui/button";

export default function FAQSection() {
  const handleLineConsult = () => {
    // LINE 상담 링크
    window.open('https://lin.ee/lHqwKut', '_blank', 'noopener,noreferrer');
  };

  const faqs = [
    {
      question: "本当に安全ですか？アカウントがBANされる心配はありませんか？",
      answer: "はい、100%安全です。私たちはInstagramの利用規約に完全に準拠した方法のみを使用しています。ボットやフェイクアカウントは一切使用せず、本物のアクティブユーザーのみを対象としています。過去10,000件以上のサポート実績で、アカウントBANの事例は0件です。"
    },
    {
      question: "フォロワー 買う 値段はいくらですか？",
      answer: "SNSTOMOは業界最安値の¥15からフォロワー購入が可能です。Instagram日本人フォロワーは¥17/人、YouTubeは¥7.5/人、TikTokは¥15/人、X(Twitter)は¥12/人からご利用いただけます。フォロワー 買う いくらかお悩みの方も、お気軽にご相談ください。"
    },
    {
      question: "インスタ フォロワー 購入 ゆっくり増やすことはできますか？",
      answer: "はい、可能です。SNSTOMOではお客様のご要望に合わせて、フォロワーの増加速度を細かく調整できます。急激な増加ではなく、ゆっくり自然に見える形で段階的に増やすことで、アカウントの安全性を保ちながら成長させることができます。リピート注文機能により、増加数・間隔・回数を自由に設定いただけます。"
    },
    {
      question: "フォロワー 買う 仕組みはどうなっていますか？",
      answer: "SNSTOMOのフォロワー購入サービスは、実在する日本人アカウントを中心とした本物のユーザーネットワークを活用しています。ボットや自動プログラムではなく、実際にSNSを利用しているアクティブなユーザーが自然にフォローする仕組みです。これにより、エンゲージメント率を維持しながら、安全にフォロワーを増やすことができます。"
    },
    {
      question: "X フォロワー 買う際にPayPay決済は使えますか？",
      answer: "はい、PayPay決済に対応しております。X(Twitter)フォロワー購入をはじめ、すべてのSNSフォロワー購入サービスでPayPayをご利用いただけます。その他、クレジットカード、Apple Pay、銀行振込など、豊富な決済方法をご用意しております。"
    },
    {
      question: "どのくらいの期間でフォロワーが増えますか？",
      answer: "商品によって異なります。特にInstagramの場合、お客様のご希望に応じて増加速度を細かく設定することが可能です。急速な増加をご希望の場合は数日以内、より自然な成長をご希望の場合は数週間かけて段階的に増加させることができます。お客様のアカウント状況と目標に合わせて最適なペースをご提案いたします。"
    },
    {
      question: "フォロワー買うサービスで増えるフォロワーは本物のアカウントですか？",
      answer: "はい、すべて本物のアクティブなアカウントです。ボット、フェイク、非アクティブなアカウントは一切含まれません。フォロワー購入をお考えのお客様には、日本人ユーザーを中心とした、実際にInstagramを利用しているリアルなユーザーのみを提供いたします。"
    },
    {
      question: "どんなジャンルのアカウントでも利用できますか？",
      answer: "ほとんどのジャンルに対応可能です。ファッション、美容、料理、フィットネス、ビジネス、アート、音楽、ライフスタイルなど、幅広いカテゴリーでサポート実績があります。アダルト系やギャンブル系など、一部制限があるジャンルもございますので、詳細はお問い合わせください。"
    },
    {
      question: "契約期間の縛りはありますか？",
      answer: "SNSTOMOはチャージ式の注文方式を採用しており、契約期間の縛りは一切ございません。事前にチャージした金額の範囲内で、必要なサービスを自由にご利用いただけます。月額・年額などの定期契約ではないため、いつでもご利用を停止・再開することが可能です。"
    },
    {
      question: "サポート体制はどうなっていますか？",
      answer: "SNSTOMOでは、より安心して便利にご利用いただけるよう、LINEチャットでの対応を積極的に実施しております。（ただし、お問い合わせが多いため、順次ご連絡差し上げております）"
    },
    {
      question: "他社のフォロワー買うサービスとの違いは何ですか？",
      answer: "最大の違いは「安全性」と「フォロワーの品質」です。SNSTOMOでは一度もアカウント凍結やBANの経験がなく、ご利用いただければわかりますが、提供するアカウントの品質が非常に高いことが特徴です。"
    },
    {
      question: "企業アカウントでも利用できますか？",
      answer: "はい、多くの企業様にご利用いただいております。ブランド認知度向上、リード獲得、売上向上などの目的で効果的にご活用いただけます。エンタープライズプランでは企業様向けの特別なサポートもご提供しています。"
    },
    {
      question: "フォロワー購入後にフォロワーが減ることはありますか？",
      answer: "リアルなフォロワーを対象としているため、通常のアンフォローは発生する可能性があります。しかし、フォロワー買うサービスの中でも質の高いフォロワーを獲得するため、減少率は業界平均を大幅に下回っています。また、継続的な施策により常に新しいフォロワーが増加するため、全体としては確実に成長します。"
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50 relative scroll-mt-24">
      {/* 🔍 構造化データ - FAQPage Schema (JSON-LD) */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            フォロワー購入のよくあるご質問
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            お客様からよくいただくご質問をまとめました。
            その他のご質問がございましたら、お気軽にお問い合わせください。
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200"
                itemScope 
                itemType="https://schema.org/Question"
                itemProp="mainEntity"
              >
                <AccordionTrigger className="text-left p-6 hover:no-underline hover:bg-gray-50 rounded-lg">
                  <span className="font-semibold text-gray-900 pr-4" itemProp="name">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 text-gray-700 leading-relaxed" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                  <div itemProp="text">{faq.answer}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-16">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* サービス・注文に関してのご質問 */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">📋</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  サービス・注文に関してのご質問
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                フォロワー買うサービスやフォロワー購入に関する注文が進行しない、キャンセルになってしまう、作業数量が不足しているなどのご不明点やトラブルについては、内容を確認のうえ、対応いたしますのでお気軽にお問い合わせください。
              </p>
            </div>

            {/* 掲載のないサービスについての相談 */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 border border-teal-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-600 to-teal-700 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">💡</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  掲載のないサービスについての相談
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                サイトに掲載されていないフォロワー購入サービスでも、フォロワー買うプランに関するご要望に応じて個別にご用意できる場合がございます。まずはお気軽にお問い合わせください。
              </p>
            </div>

            {/* 補填対応についてのご質問 */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-slate-600 to-slate-700 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">🛡️</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  補填対応についてのご質問
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                ご購入日から1か月以内であれば、減少が発生した際に補填対応を行っております。万が一フォロワーや反応の減少が見られた場合は、お問い合わせいただければ、確認のうえ対応させていただきます。
              </p>
            </div>

            {/* ポイントチャージについて */}
            <div className="bg-gradient-to-br from-violet-50 to-violet-100 rounded-2xl p-8 border border-violet-200 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-violet-700 rounded-xl flex items-center justify-center mr-4">
                  <span className="text-white text-xl">💳</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  ポイントチャージについて
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                ポイントのチャージ方法や、送金したのにチャージが完了されない、決済方法についてのご質問にお答えいたします。
              </p>
            </div>
          </div>
          
          {/* 통합 라인 문의 버튼 */}
          <div className="mt-12 max-w-md mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                その他のご質問はありませんか？
              </h3>
              <p className="text-gray-600 mb-6">
                LINEでお気軽にお問い合わせください。専門スタッフが迅速にお答えいたします。
              </p>
              <Button 
                onClick={handleLineConsult}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 w-full text-white shadow-lg hover:scale-105 transition-all duration-300"
              >
                <span className="mr-2">💬</span>
                LINE で問い合わせる
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}