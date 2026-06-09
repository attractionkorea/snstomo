import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef } from "react";
// 各プラットフォームのロゴをインポート
import instagramIcon from "figma:asset/398ea9d1d1cb65c22d8a12a711fc44f316c38fed.png";
import youtubeIcon from "figma:asset/2a0df1e96b5f9da4eb9095b1e96d61ff24b5699e.png";
import tiktokIcon from "figma:asset/02fb5e63b340c2431f8446757166e29d08587ec0.png";
import threadsIcon from "figma:asset/5cea0b91bc91b164c058944ec943308cea5c53e0.png";

// X (Twitter) ロゴ SVG コンポーネント
const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="X (Twitter) 公式ロゴ">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
// 必要に応じて他のプラットフォームロゴを追加

export default function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const platforms = [
    {
      id: "instagram",
      name: "Instagram",
      icon: <img src={instagramIcon} alt="Instagram フォロワー増加サービス - 日本人フォロワー最安値15円" className="w-8 h-8" loading="lazy" />,
      color: "from-pink-500 to-purple-600",
      bgColor: "from-pink-50/80 to-purple-50/80",
      services: [
        { name: "日本人いいね", price: "3", originalPrice: "4", unit: "1個" },
        { name: "日本人フォロワー", price: "15", originalPrice: "24", unit: "1名" },
        { name: "日本人女性フォロワー", price: "22", originalPrice: "31", unit: "1名" },
        { name: "日本人男性フォロワー", price: "22", originalPrice: "31", unit: "1名" },
        { name: "日本人性別・年齢指定フォロワー", price: "30", originalPrice: "43", unit: "1名" },
        { name: "日本人コメント", price: "25", originalPrice: "36", unit: "1個" },
        { name: "日本人保存", price: "0.2", originalPrice: "0.3", unit: "1個" },
        { name: "リール再生数", price: "0.03", originalPrice: "0.04", unit: "1回" }
      ]
    },
    {
      id: "x",
      name: "X (Twitter)",
      icon: <XIcon className="w-8 h-8 text-white" />,
      color: "from-black to-gray-800",
      bgColor: "from-gray-50/80 to-slate-50/80",
      services: [
        { name: "日本人フォロワー", price: "60", originalPrice: "86", unit: "1名" },
        { name: "アジアフォロワー", price: "30", originalPrice: "43", unit: "1名" },
        { name: "日本人いいね", price: "2", originalPrice: "3", unit: "1個" },
        { name: "表示回数", price: "0.5", originalPrice: "0.7", unit: "1回" }
      ]
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: <img src={youtubeIcon} alt="YouTube チャンネル登録者増加サービス - 動画再生回数・いいね購入最安値" className="w-8 h-8" loading="lazy" />,
      color: "from-red-500 to-red-600",
      bgColor: "from-red-50/80 to-orange-50/80",
      services: [
        { name: "チャンネル登録者", price: "7.5", originalPrice: "11", unit: "1名" },
        { name: "動画いいね", price: "0.9", originalPrice: "1.3", unit: "1個" },
        { name: "日本人動画再生回数", price: "6", originalPrice: "9", unit: "1回" },
        { name: "日本人コメント", price: "200", originalPrice: "286", unit: "1個" },
        { name: "シェア", price: "3.5", originalPrice: "5", unit: "1個" },
        { name: "ショート高評価", price: "1.5", originalPrice: "2.1", unit: "1個" },
        { name: "視聴時間", price: "20", originalPrice: "29", unit: "1時間" }
      ]
    },
    {
      id: "tiktok",
      name: "TikTok",
      icon: <img src={tiktokIcon} alt="TikTok フォロワー増加サービス - 日本最安値再生回数・いいね購入" className="w-8 h-8" loading="lazy" />,
      color: "from-black to-pink-500",
      bgColor: "from-gray-50/80 to-pink-50/80",
      services: [
        { name: "フォロワー", price: "3", originalPrice: "4", unit: "1名" },
        { name: "再生回数（日本人）", price: "3", originalPrice: "4", unit: "1回" },
        { name: "再生回数（外国人）", price: "0.05", originalPrice: "0.07", unit: "1回" },
        { name: "いいね", price: "2.5", originalPrice: "3.6", unit: "1個" }
      ]
    },
    {
      id: "threads",
      name: "Threads",
      icon: <img src={threadsIcon} alt="Threads フォロワー増加サービス - 日本人・韓国人フォロワー購入最安値" className="w-8 h-8" loading="lazy" />,
      color: "from-black to-gray-800",
      bgColor: "from-gray-50/80 to-slate-50/80",
      services: [
        { name: "日本人いいね", price: "3", originalPrice: "4", unit: "1個" },
        { name: "日本人フォロワー", price: "20", originalPrice: "29", unit: "1名" },
        { name: "韓国人いいね", price: "3", originalPrice: "4", unit: "1個" },
        { name: "韓国人フォロワー", price: "15", originalPrice: "21", unit: "1名" }
      ]
    },
    {
      id: "others",
      name: "その他プラットフォーム",
      icon: "⭐",
      color: "from-blue-500 to-cyan-400",
      bgColor: "from-blue-50/80 to-cyan-50/80",
      services: [
        { name: "Discord サーバーメンバー", price: "7", originalPrice: "10", unit: "1名" },
        { name: "Pinterest ボードメンバー", price: "6", originalPrice: "9", unit: "1名" },
        { name: "Spotify 再生回数", price: "8", originalPrice: "11", unit: "1回" },
        { name: "Spotify フォロワー", price: "6", originalPrice: "9", unit: "1名" },
        { name: "Twitch フォロワー", price: "20", originalPrice: "29", unit: "1名" },
        { name: "Twitch ライブ視聴者", price: "30", originalPrice: "43", unit: "1名" },
        { name: "Telegram チャンネルフォロワー", price: "2", originalPrice: "3", unit: "1名" }
      ]
    }
  ];

  const scrollToIndex = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = 320 + 16; // card width (320px) + gap (16px)
      const containerWidth = scrollRef.current.clientWidth;
      const centerOffset = (containerWidth - 320) / 2; // カードを中央に配置するためのオフセット
      const scrollPosition = (cardWidth * index) - centerOffset;
      
      scrollRef.current.scrollTo({
        left: Math.max(0, scrollPosition), // 負数防止
        behavior: 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const scrollLeft = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : platforms.length - 1;
    scrollToIndex(newIndex);
  };

  const scrollRight = () => {
    const newIndex = currentIndex < platforms.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(newIndex);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const cardWidth = 320 + 16; // card width + gap
      const containerWidth = scrollRef.current.clientWidth;
      const centerOffset = (containerWidth - 320) / 2;
      const scrollLeft = scrollRef.current.scrollLeft + centerOffset;
      const newIndex = Math.round(scrollLeft / cardWidth);
      setCurrentIndex(Math.min(Math.max(0, newIndex), platforms.length - 1));
    }
  };

  return (
    <section id="services" className="py-12 bg-gradient-to-b from-white to-blue-50 relative scroll-mt-24">
      <div className="relative z-content">

      
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-8">
          <Badge className="mb-4 px-4 py-2 bg-blue-50 text-blue-700 border-blue-200">
            💰 Services & Pricing
          </Badge>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
            全SNSプラットフォーム
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
              フォロワー購入対応サービス
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            インスタ フォロワー購入おすすめNo.1！14のSNSプラットフォームで日本人フォロワー購入に対応。透明な値段設定で安心。
          </p>
        </div>

        {/* 6月限定 30% 割引バナー */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-500 via-red-600 to-red-700 p-1">
            <div className="bg-white rounded-xl p-6 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-2xl">🔥</span>
                <h3 className="text-xl md:text-2xl font-black text-red-600">
                  6月限定！30%大幅割引中
                </h3>
                <span className="text-2xl">🔥</span>
              </div>
              <p className="text-gray-700 font-medium">
                すべてのサービスが<span className="text-red-600 font-bold">30%OFF</span>でご利用いただけます！
              </p>
              <div className="mt-3 flex items-center justify-center space-x-2">
                <Badge className="bg-red-100 text-red-700 border-red-200 font-bold">
                  期間限定
                </Badge>
                <Badge className="bg-orange-100 text-orange-700 border-orange-200 font-bold">
                  全商品対象
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: Swipeable carousel, Desktop: Grid */}
        <div className="relative">
          {/* Mobile arrow buttons */}
          <div className="md:hidden flex justify-between items-center mb-4 relative z-swipe-buttons">
            <Button
              variant="outline"
              size="sm"
              onClick={scrollLeft}
              className="rounded-full w-10 h-10 p-0 bg-white/90 backdrop-blur-sm border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4 text-blue-600" />
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={scrollRight}
              className="rounded-full w-10 h-10 p-0 bg-white/90 backdrop-blur-sm border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 shadow-lg"
            >
              <ChevronRight className="w-4 h-4 text-blue-600" />
            </Button>
          </div>

          {/* Mobile: Horizontal scrollable container */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="md:hidden overflow-x-auto overflow-y-hidden scrollbar-hide pb-4 swipe-container"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            <div className="flex gap-4 snap-x snap-mandatory w-max">
              {platforms.map((platform) => (
                <Card 
                  key={`mobile-${platform.id}`} 
                  className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${platform.bgColor} backdrop-blur-xl flex-shrink-0 w-[320px] snap-center`}
                >
                <div className="absolute inset-0 bg-white/60"></div>
                
                <CardHeader className="relative bg-white border-b border-gray-100 p-4 rounded-t-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl ${(platform.id === 'tiktok' || platform.id === 'threads' || platform.id === 'x') ? 'bg-black' : `bg-gradient-to-r ${platform.color}`} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {platform.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg font-black mb-0.5 text-gray-900">
                          {platform.name}
                        </CardTitle>
                        <CardDescription className="text-gray-600 text-sm">
                          {platform.services.length}種類
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative p-4 space-y-3">
                  {platform.services.map((service, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white/70 backdrop-blur-sm rounded-lg border border-white/50 hover:bg-white/90 transition-all duration-200">
                      <span className="text-sm font-medium text-gray-800 flex-1 text-center px-2">
                        {service.name}
                      </span>
                      <div className="flex flex-col items-end space-y-1 flex-shrink-0">
                        <div className="flex items-center space-x-2">
                          {service.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              ¥{service.originalPrice}
                            </span>
                          )}
                          <span className="text-base font-bold text-red-600">
                            ¥{service.price}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          /{service.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
              ))}
            </div>
          </div>

          {/* Desktop: Grid layout */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platforms.map((platform) => (
              <Card 
                key={`desktop-${platform.id}`} 
                className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-br ${platform.bgColor} backdrop-blur-xl`}
              >
                <div className="absolute inset-0 bg-white/60"></div>
                
                <CardHeader className="relative bg-white border-b border-gray-100 p-4 rounded-t-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl ${(platform.id === 'tiktok' || platform.id === 'threads' || platform.id === 'x') ? 'bg-black' : `bg-gradient-to-r ${platform.color}`} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {platform.icon}
                      </div>
                      <div>
                        <CardTitle className="text-lg font-black mb-0.5 text-gray-900">
                          {platform.name}
                        </CardTitle>
                        <CardDescription className="text-gray-600 text-sm">
                          {platform.services.length}種類
                        </CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="relative p-4 space-y-3">
                  {platform.services.map((service, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white/70 backdrop-blur-sm rounded-lg border border-white/50 hover:bg-white/90 transition-all duration-200">
                      <span className="text-sm font-medium text-gray-800 flex-1 text-center px-2">
                        {service.name}
                      </span>
                      <div className="flex flex-col items-end space-y-1 flex-shrink-0">
                        <div className="flex items-center space-x-2">
                          {service.originalPrice && (
                            <span className="text-xs text-gray-400 line-through">
                              ¥{service.originalPrice}
                            </span>
                          )}
                          <span className="text-base font-bold text-red-600">
                            ¥{service.price}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          /{service.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}