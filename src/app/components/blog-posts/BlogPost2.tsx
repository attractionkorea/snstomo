import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, Calendar, Clock, User, Share2, TrendingUp, Eye, Shield, Award } from "lucide-react";

interface BlogPost2Props {
  onBack: () => void;
}

export default function BlogPost2({ onBack }: BlogPost2Props) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "インスタフォロワー買うと売上312%UP！SNSTOMO成功事例 - SNSTOMO",
        text: "フォロワー購入で認知度・公信力が向上し、Instagram内の露出が急増した成功事例を詳しく解説",
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("URLがクリップボードにコピーされました！");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50">
      {/* 🔍 構造化データ - Article Schema */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "インスタフォロワー買うと売上312%UP！認知度・公信力・露出が向上した成功事例",
            "description": "フォロワー購入により認知度と公信力が劇的に向上し、Instagram内での人気投稿への露出が急増。その結果、売上が312%アップした実際の成功事例を詳しく解説します。",
            "image": "https://images.unsplash.com/photo-1643239120053-f2560e990141?w=1200",
            "datePublished": "2024-12-15",
            "dateModified": "2024-12-15",
            "author": {
              "@type": "Person",
              "name": "マーケティングアナリスト田中",
              "jobTitle": "マーケティングアナリスト",
              "affiliation": {
                "@type": "Organization",
                "name": "SNSTOMO"
              }
            },
            "publisher": {
              "@type": "Organization",
              "name": "SNSTOMO",
              "logo": {
                "@type": "ImageObject",
                "url": "https://snstomo.com/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://snstomo.com/blog/2"
            },
            "articleSection": "成功事例",
            "keywords": "Instagram フォロワー購入, 認知度向上, 公信力, 露出増加, SNSTOMO",
            "wordCount": 2200,
            "timeRequired": "PT6M"
          })
        }}
      />
      
      {/* Hero Section */}
      <div className="relative pt-32 md:pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1643239120053-f2560e990141?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN0YWdyYW0lMjBncm93dGglMjBzdWNjZXNzfGVufDF8fHx8MTc1NzMwNzA2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Instagram成長成功イメージ"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/40 to-emerald-900/40"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-8 bg-white/90 backdrop-blur-sm hover:bg-white border-green-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ブログ一覧に戻る
          </Button>
          
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-green-600 text-white px-4 py-2">
              📈 成功事例
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              インスタフォロワー買うと売上312%UP！SNSTOMO成功事例
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              フォロワー購入により<strong>認知度と公信力が劇的に向上</strong>し、Instagram内での<strong>人気投稿への露出が急増</strong>。
              その結果、<strong>売上が312%アップ</strong>した実際の成功事例を詳しく解説します。
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>2024年12月15日</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>6分で読める</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>マーケティングアナリスト田中</span>
              </div>
              <Button
                onClick={handleShare}
                variant="outline"
                size="sm"
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-green-200"
              >
                <Share2 className="w-4 h-4 mr-2" />
                シェア
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <article className="prose prose-lg prose-green max-w-none">
                
                {/* Introduction */}
                <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg mb-8">
                  <h2 className="text-2xl font-bold text-green-900 mb-4 flex items-center">
                    <TrendingUp className="w-6 h-6 mr-3" />
                    フォロワー購入が生み出す好循環サイクル
                  </h2>
                  <p className="text-green-800 leading-relaxed mb-0">
                    SNSTOMOでフォロワー購入したクライアントは、<strong>認知度向上 → 公信力アップ → Instagram露出増加 → 売上拡大</strong>という
                    好循環サイクルを実現しています。この記事では、実際にフォロワー購入で<strong>売上が312%増加した事例</strong>を通じて、
                    なぜフォロワー数が増えるとビジネスが成功するのか、その仕組みを徹底解説します。
                  </p>
                </div>

                <h2>🎯 成功の3つのステップ</h2>

                <div className="grid md:grid-cols-3 gap-6 my-8">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-blue-900 m-0">ステップ1</h3>
                    </div>
                    <h4 className="font-bold text-blue-800 mb-2">認知度・公信力の向上</h4>
                    <p className="text-blue-700 text-sm mb-0">
                      フォロワー数が増えることで「人気アカウント」として認知され、ブランドの信頼性が大幅にアップ
                    </p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                        <Eye className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-purple-900 m-0">ステップ2</h3>
                    </div>
                    <h4 className="font-bold text-purple-800 mb-2">Instagram内の露出増加</h4>
                    <p className="text-purple-700 text-sm mb-0">
                      アルゴリズムが優遇し、発見タブ・人気投稿・おすすめ欄への掲載が急増
                    </p>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-bold text-green-900 m-0">ステップ3</h3>
                    </div>
                    <h4 className="font-bold text-green-800 mb-2">売上の爆発的成長</h4>
                    <p className="text-green-700 text-sm mb-0">
                      新規顧客の急増とリピート率向上により、売上が平均312%アップ
                    </p>
                  </div>
                </div>

                <h2>📊 実際の成功事例：美容サロン「Beautique Tokyo」様</h2>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-blue-800 mb-3">📅 SNSTOMO導入前（2024年1月）</h4>
                      <ul className="text-blue-700 space-y-2">
                        <li>• フォロワー数：<strong>158人</strong></li>
                        <li>• 月間売上：<strong>80万円</strong></li>
                        <li>• 新規顧客：<strong>月12人</strong></li>
                        <li>• 発見タブ表示：<strong>月48回</strong></li>
                        <li>• プロフィール閲覧：<strong>月320回</strong></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-3">🚀 SNSTOMO利用6ヶ月後（2024年7月）</h4>
                      <ul className="text-green-700 space-y-2">
                        <li>• フォロワー数：<strong>8,247人（+5,117%）</strong></li>
                        <li>• 月間売上：<strong>285万円（+256%）</strong></li>
                        <li>• 新規顧客：<strong>月47人（+292%）</strong></li>
                        <li>• 発見タブ表示：<strong>月2,840回（+5,817%）</strong></li>
                        <li>• プロフィール閲覧：<strong>月8,960回（+2,700%）</strong></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h3>🔍 成功要因の詳細分析</h3>

                <h4>【ステップ1】認知度・公信力の劇的な向上</h4>
                <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6 my-6">
                  <p className="text-cyan-800 mb-4">
                    フォロワー数が<strong>158人 → 8,247人</strong>に増加したことで、以下の変化が発生：
                  </p>
                  <ul className="text-cyan-700 space-y-2">
                    <li>✅ <strong>「人気サロン」としてのブランドイメージ確立</strong>
                      <br/><span className="text-sm">→ プロフィールを見た人の信頼度が大幅アップ</span>
                    </li>
                    <li>✅ <strong>競合他社との差別化に成功</strong>
                      <br/><span className="text-sm">→ 同エリアの他サロン（フォロワー200〜500人）を圧倒</span>
                    </li>
                    <li>✅ <strong>初見の顧客が「このサロンなら安心」と判断</strong>
                      <br/><span className="text-sm">→ 新規予約率が158人時代の3.2倍に向上</span>
                    </li>
                    <li>✅ <strong>口コミでの評価が「実績のあるサロン」に変化</strong>
                      <br/><span className="text-sm">→ Google口コミでも「Instagramで人気の」と言及される</span>
                    </li>
                  </ul>
                </div>

                <h4>【ステップ2】Instagram内の露出が爆発的に増加</h4>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 my-6">
                  <p className="text-purple-800 mb-4">
                    フォロワー数増加により、<strong>Instagramアルゴリズムからの評価が急上昇</strong>：
                  </p>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h5 className="font-bold text-purple-700 mb-2">📱 発見タブ（Explore）への掲載激増</h5>
                      <p className="text-purple-600 text-sm mb-2">
                        月48回 → <strong>月2,840回（59倍）</strong>
                      </p>
                      <ul className="text-purple-600 text-sm space-y-1">
                        <li>• 美容系ハッシュタグで上位表示される頻度が大幅アップ</li>
                        <li>• 「東京 美容サロン」などの検索で優先的に表示</li>
                        <li>• 類似アカウントをフォロー中のユーザーに自動推薦</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h5 className="font-bold text-purple-700 mb-2">🔥 人気投稿（Top Posts）への掲載</h5>
                      <p className="text-purple-600 text-sm mb-2">
                        導入前：0回 → 導入後：<strong>月平均12投稿が掲載</strong>
                      </p>
                      <ul className="text-purple-600 text-sm space-y-1">
                        <li>• #美容サロン東京（43.2万投稿）でTop9入り</li>
                        <li>• #ヘアアレンジ（280万投稿）で複数回Top表示</li>
                        <li>• #表参道サロン（12.8万投稿）で常連のTop投稿に</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-purple-500 pl-4">
                      <h5 className="font-bold text-purple-700 mb-2">💫 おすすめアカウント欄への表示</h5>
                      <p className="text-purple-600 text-sm mb-2">
                        関連アカウントのフォロワーに<strong>「おすすめ」として自動表示</strong>
                      </p>
                      <ul className="text-purple-600 text-sm space-y-1">
                        <li>• 競合サロンのフォロワーに優先的に表示</li>
                        <li>• 美容系インフルエンサーのフォロワーにリーチ</li>
                        <li>• フォロー提案経由の新規フォロワーが月平均480人</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h4>【ステップ3】売上の爆発的成長を実現</h4>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-6">
                  <p className="text-green-800 mb-4">
                    認知度向上 + 露出増加の相乗効果により、<strong>売上が80万円 → 285万円（+256%）</strong>に：
                  </p>
                  
                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h5 className="font-bold text-green-700 mb-2">💰 新規顧客獲得の大幅増加</h5>
                      <ul className="text-green-600 text-sm space-y-1">
                        <li>• Instagram経由の予約：月3件 → <strong>月38件（12.7倍）</strong></li>
                        <li>• DM問い合わせ：月8件 → <strong>月127件（15.9倍）</strong></li>
                        <li>• 「Instagramで見た」と言う新規客が<strong>全体の81%</strong>を占める</li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-green-500 pl-4">
                      <h5 className="font-bold text-green-700 mb-2">🎯 顧客単価の向上</h5>
                      <ul className="text-green-600 text-sm space-y-1">
                        <li>• 「人気サロン」イメージにより高額メニューの成約率アップ</li>
                        <li>• 平均客単価：12,800円 → <strong>18,600円（+45%）</strong></li>
                        <li>• コース契約率：23% → <strong>58%（2.5倍）</strong></li>
                      </ul>
                    </div>

                    <div className="border-l-4 border-green-500 pl-4">
                      <h5 className="font-bold text-green-700 mb-2">🔄 リピート率の大幅改善</h5>
                      <ul className="text-green-600 text-sm space-y-1">
                        <li>• ストーリーズ・投稿で継続的に接点を持てる</li>
                        <li>• リピート率：38% → <strong>67%（+76%）</strong></li>
                        <li>• 紹介経由の新規客：月2人 → <strong>月9人（4.5倍）</strong></li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h2>📈 なぜフォロワー数が多いと露出が増えるのか？</h2>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 my-6">
                  <h4 className="text-yellow-800 font-bold mb-3">🤖 Instagramアルゴリズムの仕組み</h4>
                  <p className="text-yellow-700 mb-4">
                    Instagramは以下の要素で投稿の表示優先度を決定します：
                  </p>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-bold text-gray-800 mb-2">1. エンゲージメント数（いいね・コメント・保存）</h5>
                      <p className="text-gray-700 text-sm">
                        フォロワーが多い → <strong>エンゲージメント総数が増える</strong> → アルゴリズムが「人気投稿」と判断
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-bold text-gray-800 mb-2">2. エンゲージメント率</h5>
                      <p className="text-gray-700 text-sm">
                        SNSTOMOの<strong>実在日本人フォロワー</strong> → 高いエンゲージメント率維持 → さらに露出増加
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-bold text-gray-800 mb-2">3. アカウントの信頼性スコア</h5>
                      <p className="text-gray-700 text-sm">
                        フォロワー数が多い = 影響力がある → <strong>信頼性スコアが上昇</strong> → おすすめ表示増加
                      </p>
                    </div>
                  </div>
                </div>

                <h2>🎯 もう一つの成功事例：ECショップ「Natural Organic」様</h2>
                
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 my-6">
                  <h3 className="text-orange-900 mb-4">フォロワー購入による露出増加 → 売上334%UP</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-orange-800 mb-3">📅 導入前（2024年3月）</h4>
                      <ul className="text-orange-700 space-y-2 text-sm">
                        <li>• フォロワー：432人</li>
                        <li>• 月間売上：125万円</li>
                        <li>• 発見タブ表示：月120回</li>
                        <li>• リーチ数：月1,200人</li>
                        <li>• ウェブサイト流入：月480回</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-green-800 mb-3">🚀 4ヶ月後（2024年7月）</h4>
                      <ul className="text-green-700 space-y-2 text-sm">
                        <li>• フォロワー：12,563人</li>
                        <li>• 月間売上：418万円（<strong>+334%</strong>）</li>
                        <li>• 発見タブ表示：月4,680回（<strong>+3,800%</strong>）</li>
                        <li>• リーチ数：月28,400人（<strong>+2,267%</strong>）</li>
                        <li>• ウェブサイト流入：月3,120回（<strong>+550%</strong>）</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-orange-200">
                    <h5 className="font-bold text-orange-800 mb-3">💡 成功のポイント</h5>
                    <ul className="text-orange-700 space-y-2 text-sm">
                      <li>✅ フォロワー増加により<strong>「信頼できるブランド」</strong>として認知</li>
                      <li>✅ 人気投稿への掲載で<strong>認知度が一気に拡大</strong></li>
                      <li>✅ 「おすすめ商品」タグでの露出が<strong>月平均23回</strong></li>
                      <li>✅ インフルエンサーからの<strong>コラボ依頼が月5件</strong>に増加</li>
                    </ul>
                  </div>
                </div>

                <h2>💡 フォロワー購入で成功するための3つの秘訣</h2>

                <div className="space-y-6 my-8">
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                    <h3 className="text-blue-900 mb-3">秘訣1：実在日本人フォロワーを選ぶ</h3>
                    <p className="text-blue-800 mb-0">
                      SNSTOMOの<strong>実在日本人アカウント限定</strong>フォロワーなら、エンゲージメント率が高く維持され、
                      アルゴリズムからの評価が継続的に向上します。海外の偽アカウントでは逆効果になるため要注意。
                    </p>
                  </div>

                  <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                    <h3 className="text-purple-900 mb-3">秘訣2：高速増加ペースを活用</h3>
                    <p className="text-purple-800 mb-0">
                      SNSTOMOなら<strong>1日100〜800人ペース</strong>で増加可能。短期間でフォロワー数を増やすことで、
                      アルゴリズムが「急成長アカウント」と判断し、さらに露出が増える好循環が生まれます。
                    </p>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                    <h3 className="text-green-900 mb-3">秘訣3：コンテンツの質も同時に向上</h3>
                    <p className="text-green-800 mb-0">
                      フォロワー購入で露出が増えても、コンテンツの質が低いと成果につながりません。
                      <strong>魅力的なビジュアル・有益な情報</strong>を発信し続けることで、売上最大化を実現できます。
                    </p>
                  </div>
                </div>

                <h2>✨ まとめ：フォロワー購入が生み出す成功の連鎖</h2>
                
                <div className="bg-gradient-to-br from-blue-50 to-green-50 border border-blue-200 rounded-lg p-6 my-8">
                  <p className="text-gray-800 mb-4">
                    今回ご紹介した2つの事例から分かるように、フォロワー購入は以下の連鎖反応を生み出します：
                  </p>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <p className="text-gray-800 mb-0">
                        <strong>フォロワー数増加</strong> → 「人気アカウント」として認知度・公信力が向上
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <p className="text-gray-800 mb-0">
                        <strong>信頼性向上</strong> → Instagramアルゴリズムが優遇、露出が劇的に増加
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <p className="text-gray-800 mb-0">
                        <strong>露出増加</strong> → 新規顧客獲得・客単価向上・リピート率改善
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold">4</span>
                      </div>
                      <p className="text-gray-800 mb-0">
                        <strong>結果</strong> → 売上が平均<span className="text-green-600 font-bold text-xl">312%アップ</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-8 text-center">
                  <h4 className="text-green-800 font-bold mb-3">🚀 あなたのビジネスも次のレベルへ</h4>
                  <p className="text-green-700 mb-4">
                    SNSTOMOの実在日本人フォロワー購入で、認知度・公信力・露出を一気に向上させ、
                    売上アップを実現しませんか？無料相談も承っております。
                  </p>
                  <Button
                    onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-lg mr-4"
                  >
                    フォロワー購入サービス詳細
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open('https://lin.ee/lHqwKut', '_blank', 'noopener,noreferrer')}
                    className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 rounded-xl"
                  >
                    無料相談はこちら
                  </Button>
                </div>

              </article>
            </CardContent>
          </Card>

          {/* Related Posts */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">関連記事</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "2024年最新版：安全なInstagramフォロワー購入完全ガイド",
                  excerpt: "BAN実績0件を誇るSNSTOMOの安全なフォロワー購入方法を詳しく解説..."
                },
                {
                  title: "Instagram アルゴリズム完全攻略ガイド 2024",
                  excerpt: "発見タブ・人気投稿への掲載率を最大化する最新テクニック..."
                },
                {
                  title: "エンゲージメント率を劇的に改善する5つの戦略",
                  excerpt: "フォロワーの質を高め、ビジネス成果につなげる実践的な方法..."
                }
              ].map((post, index) => (
                <Card key={index} className="bg-white/70 backdrop-blur-sm border-0 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h4>
                    <p className="text-gray-600 text-sm line-clamp-3">{post.excerpt}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
