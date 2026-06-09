import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Check, X, Clock, Shield, Zap, Users, TrendingUp, Settings, CreditCard, MessageCircle, Eye } from "lucide-react";

export default function ComparisonSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const comparisonData = [
    {
      feature: "作業速度",
      icon: <Zap className="w-5 h-5" />,
      snstomo: { value: "即座開始", status: "excellent", description: "注文後すぐに作業開始" },
      companyA: { value: "1-3時間", status: "good", description: "数時間待機" },
      companyB: { value: "12-24時間", status: "poor", description: "翌日以降開始" },
      companyC: { value: "2-5日", status: "poor", description: "数日待機" }
    },
    {
      feature: "アカウント",
      icon: <Users className="w-5 h-5" />,
      snstomo: { value: "高品質日本人", status: "excellent", description: "実在する日本人アカウント" },
      companyA: { value: "混合", status: "good", description: "日本人+外国人混合" },
      companyB: { value: "ボット中心", status: "poor", description: "自動生成アカウント" },
      companyC: { value: "低品質", status: "poor", description: "削除リスク高" }
    },
    {
      feature: "減少",
      icon: <Shield className="w-5 h-5" />,
      snstomo: { value: "減少保証", status: "excellent", description: "30日間減少保証" },
      companyA: { value: "保証なし", status: "poor", description: "減少時サポートなし" },
      companyB: { value: "部分保証", status: "good", description: "7日間のみ保証" },
      companyC: { value: "保証なし", status: "poor", description: "減少リスク高" }
    },
    {
      feature: "価格(日本人)",
      icon: <CreditCard className="w-5 h-5" />,
      snstomo: { value: "¥15/フォロワー", status: "excellent", description: "業界最安価格" },
      companyA: { value: "¥25", status: "good", description: "標準的価格" },
      companyB: { value: "¥35", status: "poor", description: "高額設定" },
      companyC: { value: "¥40", status: "poor", description: "最高額" }
    },
    {
      feature: "性別・年齢指定",
      icon: <Settings className="w-5 h-5" />,
      snstomo: { value: "詳細指定可能", status: "excellent", description: "性別・年齢・地域指定" },
      companyA: { value: "性別のみ", status: "good", description: "男女指定のみ" },
      companyB: { value: "指定不可", status: "poor", description: "ランダム配信" },
      companyC: { value: "指定不可", status: "poor", description: "選択肢なし" }
    },
    {
      feature: "サポート",
      icon: <MessageCircle className="w-5 h-5" />,
      snstomo: { value: "24時間対応", status: "excellent", description: "日本語サポート24時間" },
      companyA: { value: "営業時間のみ", status: "good", description: "平日9-18時" },
      companyB: { value: "メールのみ", status: "poor", description: "返信に2-3日" },
      companyC: { value: "サポートなし", status: "poor", description: "自動対応のみ" }
    },
    {
      feature: "透明性",
      icon: <Eye className="w-5 h-5" />,
      snstomo: { value: "完全公開", status: "excellent", description: "作業進行状況リアルタイム表示" },
      companyA: { value: "部分公開", status: "good", description: "最終結果のみ通知" },
      companyB: { value: "非公開", status: "poor", description: "作業状況不明" },
      companyC: { value: "非公開", status: "poor", description: "ブラックボックス" }
    },
    {
      feature: "実績",
      icon: <TrendingUp className="w-5 h-5" />,
      snstomo: { value: "BAN実績0件", status: "excellent", description: "5年間0件の安全実績" },
      companyA: { value: "稀にBAN", status: "good", description: "年1-2件発生" },
      companyB: { value: "BAN多発", status: "poor", description: "月数件発生" },
      companyC: { value: "BAN頻発", status: "poor", description: "高リスク" }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-emerald-600 bg-emerald-50";
      case "good":
        return "text-blue-600 bg-blue-50";
      case "poor":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excellent":
        return <Check className="w-4 h-4 text-emerald-600" />;
      case "good":
        return <Check className="w-4 h-4 text-blue-600" />;
      case "poor":
        return <X className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = 320 + 16; // card width (320px) + gap (16px)
      scrollRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const cardWidth = 320 + 16; // card width + gap
      const scrollLeft = scrollRef.current.scrollLeft;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(newIndex, comparisonData.length - 1));
    }
  };



  return (
    <section id="comparison" className="py-12 bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/50 overflow-x-hidden scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1 mb-4">
            <Shield className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700 font-medium text-sm">サービス比較</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-800 bg-clip-text text-transparent mb-4">
            フォロワー購入サービスで他社との圧倒的な差
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            SNSTOMOと他社サービスの詳細比較
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4">
              <CardTitle className="text-xl text-center">
                詳細サービス比較表
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {/* Mobile: Swipe layout */}
              <div className="md:hidden relative p-4">
                {/* Navigation arrows */}

                


                {/* Swipe container */}
                <div 
                  ref={scrollRef}
                  onScroll={handleScroll}
                  className="overflow-x-auto overflow-y-hidden scrollbar-hide pb-4"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex gap-4 snap-x snap-mandatory w-max" style={{ paddingLeft: 'calc(50vw - 188px)', paddingRight: 'calc(50vw - 188px)' }}>
                    {comparisonData.map((item, index) => (
                      <Card key={`mobile-${index}`} className="border border-gray-200 bg-white/50 backdrop-blur-sm flex-shrink-0 w-[320px] snap-center">
                        <CardHeader className="pb-2">
                          <div className="flex items-center gap-2">
                            <div className="p-1 bg-gradient-to-r from-blue-100 to-cyan-100 rounded">
                              {item.icon}
                            </div>
                            <CardTitle className="text-base">{item.feature}</CardTitle>
                          </div>
                        </CardHeader>
                        <CardContent className="pt-0 space-y-2">
                          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-blue-800 text-sm">SNSTOMO</span>
                              {getStatusIcon(item.snstomo.status)}
                            </div>
                            <Badge className={`${getStatusColor(item.snstomo.status)} font-semibold px-2 py-1 text-xs w-full justify-center`}>
                              {item.snstomo.value}
                            </Badge>
                            <p className="text-xs text-blue-600 mt-1">{item.snstomo.description}</p>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-3 text-xs">
                            <div className="text-center p-2.5 bg-gray-50 rounded">
                              <div className="relative mb-2">
                                <span className="font-medium text-gray-700 block text-xs">A社</span>
                                <div className="absolute -top-0.5 -right-1">
                                  {getStatusIcon(item.companyA.status)}
                                </div>
                              </div>
                              <Badge className={`${getStatusColor(item.companyA.status)} text-[10px] px-1.5 py-1.5 w-full justify-center min-h-[28px] flex items-center text-center leading-tight`}>
                                <span className="block break-words">{item.companyA.value}</span>
                              </Badge>
                            </div>
                            
                            <div className="text-center p-2.5 bg-gray-50 rounded">
                              <div className="relative mb-2">
                                <span className="font-medium text-gray-700 block text-xs">B社</span>
                                <div className="absolute -top-0.5 -right-1">
                                  {getStatusIcon(item.companyB.status)}
                                </div>
                              </div>
                              <Badge className={`${getStatusColor(item.companyB.status)} text-[10px] px-1.5 py-1.5 w-full justify-center min-h-[28px] flex items-center text-center leading-tight`}>
                                <span className="block break-words">{item.companyB.value}</span>
                              </Badge>
                            </div>
                            
                            <div className="text-center p-2.5 bg-gray-50 rounded">
                              <div className="relative mb-2">
                                <span className="font-medium text-gray-700 block text-xs">C社</span>
                                <div className="absolute -top-0.5 -right-1">
                                  {getStatusIcon(item.companyC.status)}
                                </div>
                              </div>
                              <Badge className={`${getStatusColor(item.companyC.status)} text-[10px] px-1.5 py-1.5 w-full justify-center min-h-[28px] flex items-center text-center leading-tight`}>
                                <span className="block break-words">{item.companyC.value}</span>
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Dots indicator - Fixed for mobile */}
                <div className="flex justify-center gap-2 mt-4">
                  {comparisonData.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToIndex(index)}
                      className="p-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                      style={{ minWidth: 'auto', minHeight: 'auto' }}
                    >
                      <div 
                        className={`rounded-full transition-all duration-200 ${
                          index === currentIndex 
                            ? 'bg-blue-600 w-6 h-2' 
                            : 'bg-gray-300 hover:bg-gray-400 w-2 h-2'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Desktop: Table layout */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-100">
                      <th className="text-center p-3 font-semibold text-gray-800 min-w-[160px]">機能・項目</th>
                      <th className="text-center p-3 min-w-[180px]">
                        <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-3 py-1">
                          SNSTOMO
                        </Badge>
                      </th>
                      <th className="text-center p-3 min-w-[140px]">
                        <Badge variant="outline" className="px-3 py-1">A社</Badge>
                      </th>
                      <th className="text-center p-3 min-w-[140px]">
                        <Badge variant="outline" className="px-3 py-1">B社</Badge>
                      </th>
                      <th className="text-center p-3 min-w-[140px]">
                        <Badge variant="outline" className="px-3 py-1">C社</Badge>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((item, index) => (
                      <tr 
                        key={index} 
                        className={`border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50/30 hover:to-transparent transition-colors duration-200 ${
                          index % 2 === 0 ? 'bg-white/50' : 'bg-gray-50/30'
                        }`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded">
                              {item.icon}
                            </div>
                            <span className="font-medium text-gray-800">{item.feature}</span>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                              <Badge className={`${getStatusColor(item.snstomo.status)} font-semibold px-3 py-1`}>
                                {item.snstomo.value}
                              </Badge>
                              {getStatusIcon(item.snstomo.status)}
                            </div>
                            <p className="text-xs text-blue-600">{item.snstomo.description}</p>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                              <Badge className={`${getStatusColor(item.companyA.status)} px-3 py-1`}>
                                {item.companyA.value}
                              </Badge>
                              {getStatusIcon(item.companyA.status)}
                            </div>
                            <p className="text-xs text-gray-500">{item.companyA.description}</p>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                              <Badge className={`${getStatusColor(item.companyB.status)} px-3 py-1`}>
                                {item.companyB.value}
                              </Badge>
                              {getStatusIcon(item.companyB.status)}
                            </div>
                            <p className="text-xs text-gray-500">{item.companyB.description}</p>
                          </div>
                        </td>
                        <td className="p-4 text-center">
                          <div className="space-y-2">
                            <div className="flex items-center justify-center gap-2">
                              <Badge className={`${getStatusColor(item.companyC.status)} px-3 py-1`}>
                                {item.companyC.value}
                              </Badge>
                              {getStatusIcon(item.companyC.status)}
                            </div>
                            <p className="text-xs text-gray-500">{item.companyC.description}</p>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}