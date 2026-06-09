import { memo } from "react";
import { Sparkles, TrendingUp, Clock, Zap } from "lucide-react";
import { Button } from "./ui/button";

const JuneSpecialPromotion = memo(function JuneSpecialPromotion() {
  const handleCTAClick = () => {
    // 인라인 tracking (외부 hook 의존성 제거)
    try {
      const clickData = {
        buttonName: 'june-promo-cta',
        category: '6月特別プロモーション',
        timestamp: new Date().toISOString(),
        pathname: window.location.pathname
      };
      console.log('June promo CTA clicked:', clickData);
    } catch (error) {
      // Silent fail
    }

    window.open('https://snstomo.co.jp', '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative py-12 md:py-16 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800">
      {/* 🔥 背景アニメーション効果 */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* 🎯 メインコンテンツ */}
          <div className="text-center mb-8 md:mb-10">
            {/* 🔥 期間限定バッジ */}
            <div className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full font-bold text-sm md:text-base mb-6 animate-bounce shadow-lg">
              <Sparkles className="w-5 h-5" />
              <span>6月限定！史上最安値キャンペーン</span>
              <Sparkles className="w-5 h-5" />
            </div>

            {/* 🔥 メインタイトル */}
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Instagram フォロワー購入
              <br />
              <span className="text-yellow-300 inline-block mt-2">
                完全特別価格 ¥15
              </span>
            </h2>

            {/* 🔥 サブタイトル */}
            <p className="text-xl md:text-2xl text-blue-100 font-medium mb-6">
              二度とないこのチャンスを逃すな！
            </p>

            {/* 🔥 価格比較 */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-left">
                <div className="text-blue-200 text-sm mb-1">通常価格</div>
                <div className="text-2xl md:text-3xl text-white line-through opacity-60">¥24</div>
              </div>
              <div className="text-4xl md:text-5xl text-yellow-300 font-bold">→</div>
              <div className="text-left">
                <div className="text-yellow-300 text-sm mb-1 font-bold">6月限定</div>
                <div className="text-4xl md:text-5xl text-yellow-300 font-bold">¥15</div>
              </div>
              <div className="bg-red-500 text-white px-3 py-1 rounded-lg font-bold text-lg md:text-xl shadow-lg">
                38% OFF
              </div>
            </div>

            {/* 🔥 特徴グリッド */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <TrendingUp className="w-6 h-6 text-yellow-300" />
                  <h3 className="text-lg font-bold text-white">自然な増加</h3>
                </div>
                <p className="text-blue-100 text-sm">
                  段階的配信でBAN実績0件
                  <br />
                  実在日本人アカウント限定
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Clock className="w-6 h-6 text-yellow-300" />
                  <h3 className="text-lg font-bold text-white">即日配信開始</h3>
                </div>
                <p className="text-blue-100 text-sm">
                  注文後24時間以内
                  <br />
                  フォロワー増加スタート
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Zap className="w-6 h-6 text-yellow-300" />
                  <h3 className="text-lg font-bold text-white">30日補填保証</h3>
                </div>
                <p className="text-blue-100 text-sm">
                  減少時は無料で補填
                  <br />
                  安心の品質保証付き
                </p>
              </div>
            </div>

            {/* 🔥 CTA ボタン */}
            <div className="flex flex-col items-center gap-4">
              <Button
                onClick={handleCTAClick}
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg md:text-xl px-8 md:px-12 py-6 md:py-7 rounded-full shadow-2xl hover:shadow-yellow-400/50 transition-all duration-300 hover:scale-110 border-4 border-yellow-300"
              >
                <Sparkles className="w-6 h-6 mr-2" />
                今すぐ¥15で注文する
                <Sparkles className="w-6 h-6 ml-2" />
              </Button>

              <div className="flex items-center gap-2 text-yellow-300 font-medium animate-pulse">
                <Clock className="w-5 h-5" />
                <span className="text-sm md:text-base">
                  キャンペーン終了まで残りわずか - 6月30日まで
                </span>
              </div>
            </div>

            {/* 🔥 緊急性メッセージ */}
            <div className="mt-8 bg-red-500/20 border-2 border-red-400 rounded-xl p-4 backdrop-blur-sm">
              <p className="text-white font-bold text-base md:text-lg">
                ⚠️ 注意：この価格は6月限定です。7月以降は通常価格¥24に戻ります
              </p>
              <p className="text-red-200 text-sm mt-2">
                この機会を逃すと二度と¥15では購入できません
              </p>
            </div>
          </div>

          {/* 🔥 信頼性バッジ */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>24時間日本語サポート</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>BAN実績0件継続中</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>累計注文数10万件突破</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default JuneSpecialPromotion;
