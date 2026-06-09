import React from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Check, Star, ArrowRight } from "lucide-react";

// 各プラットフォーム別ロゴ import
import instagramIcon from "figma:asset/398ea9d1d1cb65c22d8a12a711fc44f316c38fed.png";
import youtubeIcon from "figma:asset/2a0df1e96b5f9da4eb9095b1e96d61ff24b5699e.png";
import tiktokIcon from "figma:asset/02fb5e63b340c2431f8446757166e29d08587ec0.png";
import xIcon from "figma:asset/5cea0b91bc91b164c058944ec943308cea5c53e0.png";

export default function PlatformDetailsSection() {
  const platformDetails = [
    {
      name: "Instagram",
      icon: instagramIcon,
      description: "世界最大のビジュアルSNSプラットフォーム",
      features: [
        "日本人フォロワー ¥17/人",
        "性別・年齢指定可能",
        "リアルアカウント保証",
        "段階的自然増加システム"
      ],
      stats: {
        users: "20億人",
        engagement: "1.22%",
        ageGroup: "18-34歳が70%"
      },
      benefits: [
        "ブランド認知度向上",
        "売上直結効果",
        "インフルエンサー収益化",
        "企業案件獲得"
      ]
    },
    {
      name: "YouTube",
      icon: youtubeIcon,
      description: "世界最大の動画配信プラットフォーム",
      features: [
        "登録者増加 ¥7.5/人",
        "再生時間保証",
        "収益化条件クリア支援",
        "アルゴリズム最適化"
      ],
      stats: {
        users: "26億人",
        engagement: "4.1%",
        ageGroup: "全年齢層対応"
      },
      benefits: [
        "AdSense収益化",
        "チャンネル登録者増加",
        "バイラル効果創出",
        "ブランドパートナーシップ"
      ]
    },
    {
      name: "TikTok",
      icon: tiktokIcon,
      description: "Z世代に最も人気のショート動画SNS",
      features: [
        "フォロワー ¥15/人",
        "バイラル拡散支援",
        "ハッシュタグ戦略",
        "トレンド活用最適化"
      ],
      stats: {
        users: "16億人",
        engagement: "5.3%",
        ageGroup: "16-24歳が40%"
      },
      benefits: [
        "急速な知名度向上",
        "若年層マーケット開拓",
        "クリエイター収益化",
        "企業コラボ機会"
      ]
    },
    {
      name: "X (Twitter)",
      icon: xIcon,
      description: "リアルタイム情報発信の最強プラットフォーム",
      features: [
        "フォロワー ¥12/人",
        "リツイート拡散",
        "インプレッション保証",
        "エンゲージメント向上"
      ],
      stats: {
        users: "4.5億人",
        engagement: "0.9%",
        ageGroup: "25-49歳が多数"
      },
      benefits: [
        "リアルタイム拡散",
        "ニュース価値創出",
        "業界権威構築",
        "B2Bマーケティング"
      ]
    }
  ];

  return (
    <section id="platform-details" className="py-20 relative overflow-hidden bg-gradient-to-b from-gray-50/80 to-white">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            🚀 Platform Details
          </Badge>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            フォロワー購入対応
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              プラットフォーム詳細分析
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            14のSNSプラットフォームそれぞれの特徴と最適化戦略を詳しく解説
          </p>
        </div>

        {/* Platform Details Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {platformDetails.map((platform, index) => (
            <Card key={platform.name} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                {/* Platform Header */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <img 
                      src={platform.icon} 
                      alt={`${platform.name}ロゴ`}
                      className="w-16 h-16 rounded-2xl shadow-lg"
                    />
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{platform.name}</h3>
                    <p className="text-sm text-gray-600">{platform.description}</p>
                  </div>
                </div>

                {/* Platform Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">{platform.stats.users}</div>
                    <div className="text-xs text-gray-500">月間ユーザー</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">{platform.stats.engagement}</div>
                    <div className="text-xs text-gray-500">平均エンゲージ</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-medium text-purple-600">{platform.stats.ageGroup}</div>
                    <div className="text-xs text-gray-500">主要年齢層</div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 mr-2" />
                    主要サービス
                  </h4>
                  <div className="space-y-2">
                    {platform.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">期待できる効果</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {platform.benefits.map((benefit, idx) => (
                      <div key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-center">
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-medium rounded-xl py-3 transition-all duration-300 group-hover:shadow-lg"
                  onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
                >
                  {platform.name}で始める
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">全14プラットフォーム対応</h3>
            <p className="text-blue-100 mb-6">
              Instagram、YouTube、TikTok、X以外にも、Facebook、Discord、Spotify、SoundCloud、
              Twitch、LINE、Clubhouse、Pinterest、LinkedIn、Redditに完全対応
            </p>
            <Button 
              variant="secondary"
              className="bg-white text-blue-600 hover:bg-gray-50 font-semibold px-8 py-3 rounded-xl"
              onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
            >
              全サービスを見る
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}