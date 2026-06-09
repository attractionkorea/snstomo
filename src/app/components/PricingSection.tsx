import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Check, Star } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "スターター",
      subtitle: "Starter",
      price: "5,000",
      originalPrice: "7,000",
      period: "チャージ",
      description: "SNS初心者向けのお試しパック",
      features: [
        "フォロワー300名分相当",
        "いいね1,500個分相当", 
        "基本的なエンゲージメント",
        "パネルシステム利用可能",
        "メールサポート",
        "減少時補充保証"
      ],
      popular: false,
      gradient: "from-blue-500 to-cyan-400",
      bgGradient: "from-blue-50 to-cyan-50",
      savings: "¥2,000お得"
    },
    {
      name: "プロフェッショナル",
      subtitle: "Professional",
      price: "15,000",
      originalPrice: "22,000",
      period: "チャージ",
      description: "本格的な成長を目指すインフルエンサー向け",
      features: [
        "フォロワー1,000名分相当",
        "いいね5,000個分相当",
        "コメント・再生数込み",
        "複数プラットフォーム対応",
        "優先チャットサポート",
        "戦略コンサル（基本）",
        "減少時補充保証",
        "カスタムオーダー可能"
      ],
      popular: true,
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50",
      savings: "¥7,000お得"
    },
    {
      name: "エンタープライズ",
      subtitle: "Enterprise",
      price: "50,000",
      originalPrice: "75,000",
      period: "チャージ",
      description: "企業・ブランド向けの大容量プラン",
      features: [
        "フォロワー3,000名分以上",
        "いいね15,000個分以上",
        "全サービス利用可能",
        "マルチアカウント対応",
        "専任コンサルタント",
        "週次戦略ミーティング",
        "優先電話サポート",
        "カスタムAPI連携",
        "無制限補充保証"
      ],
      popular: false,
      gradient: "from-blue-600 to-indigo-500",
      bgGradient: "from-blue-50 to-indigo-50",
      savings: "¥25,000お得"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden">
      {/* 임시 섹션명 표시 */}
      <div className="absolute top-4 left-4 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium z-10">
        💰 요금 플랜 섹션 (PricingSection)
      </div>
      
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-20">
          <Badge className="mb-6 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            💰 Charge Packages
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
            お得な
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              チャージパック
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
            パネル方式で自由にサービスを選択。まとめてチャージするほどお得になります
          </p>
          
          <div className="inline-flex bg-white rounded-full p-1 shadow-lg border border-gray-200">
            <div className="bg-blue-600 text-white rounded-full px-6 py-2 shadow-md">
              チャージパック
            </div>
            <div className="text-gray-600 rounded-full px-6 py-2">
              個別注文より最大30%お得
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`group relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br ${plan.bgGradient} ${plan.popular ? 'scale-105 ring-2 ring-blue-200' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className={`bg-gradient-to-r ${plan.gradient} text-white px-6 py-2 shadow-lg flex items-center space-x-2`}>
                    <Star className="w-4 h-4" />
                    <span>最人気</span>
                  </Badge>
                </div>
              )}
              
              {/* Savings badge */}
              <div className="absolute top-4 right-4">
                <Badge className="bg-red-500 text-white px-3 py-1 text-sm">
                  {plan.savings}
                </Badge>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-br from-white/70 to-white/50"></div>
              
              <CardHeader className="relative text-center pb-6 pt-8">
                <div className="text-sm font-bold text-blue-600 mb-2 uppercase tracking-wide">
                  {plan.subtitle}
                </div>
                <CardTitle className="text-2xl font-black text-gray-900 mb-3">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-gray-600 mb-6 leading-relaxed">
                  {plan.description}
                </CardDescription>
                
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center mb-2">
                    <span className="text-5xl font-black text-gray-900">¥{plan.price}</span>
                    <span className="text-gray-500 ml-2">{plan.period}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-lg text-gray-400 line-through">¥{plan.originalPrice}</span>
                    <span className="text-sm text-green-600 font-bold">{Math.round(((parseInt(plan.originalPrice) - parseInt(plan.price)) / parseInt(plan.originalPrice)) * 100)}% OFF</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-2">税込価格</div>
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div className={`w-5 h-5 bg-gradient-to-br ${plan.gradient} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-3`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${ 
                    plan.popular 
                      ? `bg-gradient-to-r ${plan.gradient} hover:shadow-lg hover:shadow-blue-500/25` 
                      : `bg-gradient-to-r ${plan.gradient} hover:shadow-lg`
                  } text-white py-6 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105`}
                >
                  {plan.popular ? '🚀 今すぐチャージ' : 'パックを選択'}
                </Button>

                {plan.popular && (
                  <div className="text-center mt-4">
                    <div className="inline-flex items-center space-x-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      <span className="font-medium">即座利用開始</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How it works section */}
        <div className="relative mb-20">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                パネルシステムの使い方
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                チャージ後、必要なサービスを自由に選択して利用できます
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { 
                  step: "1", 
                  title: "チャージ", 
                  desc: "お好みのパックを選択してチャージ",
                  icon: "💳" 
                },
                { 
                  step: "2", 
                  title: "サービス選択", 
                  desc: "14種類のSNSから必要なサービスを選択",
                  icon: "🎯" 
                },
                { 
                  step: "3", 
                  title: "注文", 
                  desc: "数量を指定して注文を確定",
                  icon: "📝" 
                },
                { 
                  step: "4", 
                  title: "配達開始", 
                  desc: "即座にサービス提供を開始",
                  icon: "🚀" 
                }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full flex items-center justify-center text-white font-black text-xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Guarantee section */}
        <div className="relative">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/20">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                すべてのパックに含まれる保証
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                安心してお試しいただけるよう、万全のサポート体制を整えています
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: "🔒", title: "100%安全保証", desc: "アカウントBAN率0%" },
                { icon: "🤖", title: "リアルユーザー", desc: "ボット・フェイク完全排除" },
                { icon: "💬", title: "24/7サポート", desc: "いつでもお気軽にご相談" },
                { icon: "🔄", title: "補充保証", desc: "減少時は無料で補充" }
              ].map((item, index) => (
                <div key={index} className="text-center group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}