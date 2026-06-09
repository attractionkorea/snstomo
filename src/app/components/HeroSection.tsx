import { Button } from "./ui/button";
import { useButtonTracker } from "./useButtonTracker";

import { useState, useEffect } from "react";
// 각 플랫폼별 로고 import
import instagramIcon from "figma:asset/398ea9d1d1cb65c22d8a12a711fc44f316c38fed.png";
import youtubeIcon from "figma:asset/2a0df1e96b5f9da4eb9095b1e96d61ff24b5699e.png";
import tiktokIcon from "figma:asset/02fb5e63b340c2431f8446757166e29d08587ec0.png";

// X (Twitter) 로고 SVG 컴포넌트
const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="X (Twitter) 공식 로고">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function HeroSection() {
  const trackClick = useButtonTracker();
  
  const platforms = [
    {
      name: "Instagram",
      keyword: "フォロワー",
      gradient: "from-pink-600 via-orange-500 to-yellow-500",
      icon: <img src={instagramIcon} alt="Instagram フォロワー増加サービス公式ロゴ" className="w-8 h-8 inline-block" width="32" height="32" loading="lazy" />
    },
    {
      name: "YouTube",
      keyword: "チャンネル登録者",
      gradient: "from-red-600 via-red-500 to-red-400",
      icon: <img src={youtubeIcon} alt="YouTube チャンネル登録者増加サービス公式ロゴ" className="w-8 h-8 inline-block" width="32" height="32" loading="lazy" />
    },
    {
      name: "X(Twitter)",
      keyword: "フォロワー", 
      gradient: "from-black via-gray-800 to-gray-700",
      icon: <XIcon className="w-8 h-8 inline-block text-white" />
    },
    {
      name: "TikTok",
      keyword: "フォロワー",
      gradient: "from-black via-pink-600 to-red-500",
      icon: <img src={tiktokIcon} alt="TikTok フォロワー増加サービス公式ロゴ" className="w-8 h-8 inline-block" width="32" height="32" loading="lazy" />
    },
    {
      name: "Facebook",
      keyword: "いいね",
      gradient: "from-blue-600 via-blue-500 to-cyan-400",
      icon: "📘"
    }
  ];

  const [currentPlatform, setCurrentPlatform] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlatform((prev) => (prev + 1) % platforms.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [platforms.length]);

  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/50 overflow-hidden">

      {/* Animated background elements - 모바일에서는 간소화 */}
      <div className="absolute inset-0 hidden md:block">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-blue-600/15 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      {/* 모바일용 단순 배경 */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-br from-blue-500/5 to-cyan-500/5"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header 높이만큼 상단 여백 */}
          <div className="h-20 md:h-24"></div>
          
          {/* 메인 콘텐츠 */}
          <div className="text-center">
            
            {/* Main Title - Fixed Height Container to prevent layout shift */}
            <div className="mb-4 md:mb-6">

              {/* Fixed height container for title stability */}
              <div className="h-[360px] sm:h-[380px] md:h-[400px] lg:h-[480px] flex items-center justify-center">
                <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight text-center">
                  {/* Platform name - fixed height line */}
                  <div className="h-[70px] sm:h-[75px] md:h-[80px] lg:h-[100px] flex items-center justify-center text-container-fixed smooth-content-change active">
                    {platforms[currentPlatform].name}
                  </div>
                  {/* Keyword - fixed height line */}
                  <div className={`h-[70px] sm:h-[75px] md:h-[80px] lg:h-[100px] flex items-center justify-center bg-gradient-to-r ${platforms[currentPlatform].gradient} bg-clip-text text-transparent text-container-fixed smooth-content-change active`}>
                    {platforms[currentPlatform].keyword}
                  </div>
                  {/* Fixed text - fixed height line */}
                  <div className="h-[70px] sm:h-[75px] md:h-[80px] lg:h-[100px] flex items-center justify-center text-container-fixed">
                    爆速成長
                  </div>
                </h1>
              </div>
            </div>


            
            {/* Description - Fixed height container */}
            <div className="h-16 sm:h-20 md:h-24 flex items-center justify-center mb-10 md:mb-12">
              <div className="max-w-4xl mx-auto">
                <p className="text-base sm:text-lg md:text-2xl text-gray-600 leading-relaxed transition-all duration-500">
                  <span className="text-blue-600 font-semibold">フォロワー買うなら国内最安値、安心・高品質な</span>
                  <br className="sm:hidden" />
                  フォロワー購入サービス
                </p>
              </div>
            </div>

            {/* Action Buttons - Fixed height container */}
            <div className="h-20 sm:h-16 md:h-20 flex items-center justify-center mb-12 md:mb-16">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
                <Button 
                  size="lg"
                  onClick={() => {
                    trackClick('hero_signup', 'conversion');
                    window.open('https://snstomo.co.jp/', '_blank');
                  }}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white px-8 py-3 text-base md:text-lg rounded-full shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105"
                >
                  👤 会員登録
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => {
                    trackClick('hero_login', 'authentication');
                    window.open('https://snstomo.co.jp/#signin', '_blank');
                  }}
                  className="w-full sm:w-auto border-2 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 px-8 py-3 text-base md:text-lg rounded-full hover:bg-blue-50 transition-all duration-300"
                >
                  🔐 ログイン
                </Button>
              </div>
            </div>

            {/* Statistics - Fixed height container */}
            <div className="h-20 sm:h-24 md:h-32 flex items-center justify-center pb-12 md:pb-16">
              <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-sm md:max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="text-lg sm:text-xl md:text-4xl font-bold text-blue-600 mb-1">15,847名</div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600">SNSTOMO会員数</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl md:text-4xl font-bold text-cyan-600 mb-1">87%</div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600">リピート率</div>
                </div>
                <div className="text-center">
                  <div className="text-lg sm:text-xl md:text-4xl font-bold text-blue-600 mb-1">90%</div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600">顧客満足度</div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}