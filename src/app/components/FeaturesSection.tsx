import { Badge } from "./ui/badge";
import { Shield, Star, Clock, Target, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

// Feature Images - 각 테마별 이미지를 개별적으로 관리
import featureImage1 from 'figma:asset/14baa30eced517f1fd51214c884270743d123ea2.png';
import featureImage2 from 'figma:asset/cf7e6c076033b13bda6576883420f58144482543.png';
import featureImage3 from 'figma:asset/1b04d872c1471f822fb9742fc4ed40d64812e9a1.png';
import featureImage4 from 'figma:asset/916390567c5d5fd12c6f7656b96349ba91cac968.png';
import featureImage5 from 'figma:asset/0e15c7e3cf3dd2d2ec61921b16a4a26e8bd5a1b5.png';

export default function FeaturesSection() {
  const features = [
    {
      title: "目立たず安心して使える",
      description: "実在するアカウントを活用し、時間的に分散された増加で自然に見える設計",
      details: [
        "実在するアカウントを活用：幽霊アカウントではなく、実際に活動しているリアルなアカウントを使用",
        "時間的に分散された増加で自然に見える設計：リピート注文機能により、増加数・間隔・回数を自由に設定可能",
        "アルゴリズム対策と違和感のない演出：急激で不自然な変化を避け、プラットフォームのアルゴリズムにも影響しにくい",
        "利用者からの好意的な評価多数：企業・個人を問わず、「自然に見える」「浮いてない」といった声を多数獲得"
      ],
      icon: Shield,
      gradient: "from-blue-600 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
      image: featureImage1
    },
    {
      title: "なぜ選ばれるのか？信頼の背景",
      description: "10,000件超の実績と365日体制のサポートで、安心のサービス提供",
      details: [
        "10,000件超の実績ある取引数：多くの企業、インフルエンサー、一般ユーザーに支持されてきた確かな実績",
        "いつでも安心、365日体制のサポート：年中無休で相談対応ができる体制を完備",
        "万が一に備えた補填制度も完備：トラブルがあった場合も速やかに対応できる補填保証を用意",
        "きめ細かなカスタマイズが可能：フォロワーの国籍・性別・年齢層、増加の速度・期間など多彩な要望に対応"
      ],
      icon: Star,
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50",
      image: featureImage2
    },
    {
      title: "長く使える！信頼重視のサービス構成",
      description: "短期的な数値だけでなく、持続的なアカウント運用を視野に入れた設計",
      details: [
        "短期的な数値だけではない、持続的なアカウント運用を視野に：僅かな「見た目の増加」だけでなく、長期的な信頼構築を重視",
        "不正手法を一切排除し、安全性を最優先：Instagramの利用規約にも配慮し、スパム的なロボットやbotは使用せず",
        "質の高い日本人アカウント中心のフォロワー提供：実在アカウントによる自然ないいねやフォローでアカウント全体の信頼性を向上",
        "本質的な成長を目指す：継続利用によってフォロワーやいいねが積み重なり、オーガニックな成長を自然と促進"
      ],
      icon: Clock,
      gradient: "from-indigo-500 to-purple-500",
      bgGradient: "from-indigo-50 to-purple-50",
      image: featureImage3
    },
    {
      title: "戦略としてSNSを演出する時代",
      description: "フォロワー数だけでなく、反応と信頼が重要視される現代のSNS戦略",
      details: [
        "フォロワー数だけではなく、反応と信頼が重要視される：投稿への反応や信頼性がアカウント価値を左右する時代",
        "バランスの良いエンゲージメント構成を提案：フォロワー・いいね・コメント・保存・再生数を組み合わせた自然なエンゲージメント",
        "見た目の強化だけでなく、コラボや案件獲得に繋がる信頼感を強化：安定した好印象が外部からの誘いにも繋がる",
        "総合的なSNS戦略をサポート：14個のSNSプラットフォームに対応し、包括的な成長戦略を提供"
      ],
      icon: Target,
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      image: featureImage4
    },
    {
      title: "初めてでも安心、気軽にスタート可能！",
      description: "直感的な操作と柔軟なプランで、誰でも簡単にご利用いただけます",
      details: [
        "直感的に進められるシンプルな注文導線：フローがわかりやすく、初めての方も迷わず利用可能",
        "柔軟なプランで目的や予算に応じて選べる：少し試してみたい方から本格的な成果を狙う方まで対応",
        "24時間365日いつでも相談可能：いつでも問い合わせ対応ができる環境を整備",
        "ユーザーに寄り添ったサービス：「まずは少し使ってみたい」「アカウントに魅力を加えたい」などのニーズに丁寧に対応"
      ],
      icon: Sparkles,
      gradient: "from-pink-500 to-red-500",
      bgGradient: "from-pink-50 to-red-50",
      image: featureImage5
    }
  ];

  return (
    <section id="features" className="py-16 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden scroll-mt-24">

      
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-12">
          <Badge className="mb-6 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            🌟 SNSTOMO の特徴
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            フォロワー購入サービスで
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              選ばれる5つの理由
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            SNSTOMOが多くのお客様に選ばれ続ける理由をご紹介します<br />
            <span className="text-blue-600 font-semibold">安心・安全・自然</span>な成長をお約束いたします
          </p>
        </div>

        <div className="space-y-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${feature.bgGradient} p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"></div>
              
              <div className="relative">
                <div className="flex flex-col lg:flex-row items-start gap-8">
                  {/* Left side - Image */}
                  <div className="w-full lg:w-1/3">
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/3] shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                      <ImageWithFallback 
                        src={feature.image} 
                        alt={`${feature.title} - SNSTOMOフォロワー増加サービス特徴 - ${feature.description}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  </div>

                  {/* Right side - Content */}
                  <div className="flex-1">
                    {/* Icon and Title */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-black text-gray-900 mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-blue-600 font-semibold">
                          {feature.description}
                        </p>
                      </div>
                    </div>

                    {/* Details */}
                    <ul className="space-y-3">
                      {feature.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700 leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <button
            onClick={() => window.open('https://snstomo.co.jp', '_blank')}
            className="inline-block p-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full hover:scale-105 transition-all duration-300 cursor-pointer group"
          >
            <div className="bg-white rounded-full px-8 py-4 group-hover:bg-gray-50 transition-colors duration-300">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent font-black text-lg">
                🚀 今すぐSNSTOMOを始める 🚀
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}