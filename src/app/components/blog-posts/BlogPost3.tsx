import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ArrowLeft, Calendar, Clock, User, Share2, Heart, MessageCircle, Zap } from "lucide-react";

interface BlogPost3Props {
  onBack: () => void;
}

export default function BlogPost3({ onBack }: BlogPost3Props) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "エンゲージメント率を劇的に改善する5つの戦略 - SNSTOMO",
        text: "フォロワー数だけでなく、エンゲージメント率の向上こそがSNS成功の鍵。実践的な改善方法と具体的な数値目標を詳しく解説",
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("URLがクリップボードにコピーされました！");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50">
      {/* 🔍 構造化データ - Article Schema */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "SNSTOMOフォロワーなら自動でエンゲージメント率4.8%達成の秘密",
            "description": "他社のフォロワー購入だとエンゲージメント率が下がるのに、なぜSNSTOMOなら逆に上がるのか？実在日本人フォロワーだけが実現できる「自然なエンゲージメント向上システム」を完全解説。",
            "image": "https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?w=1200",
            "datePublished": "2024-12-12",
            "dateModified": "2024-12-12",
            "author": {
              "@type": "Person",
              "name": "SNS専門家山田",
              "jobTitle": "SNS専門家",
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
              "@id": "https://snstomo.com/blog/3"
            },
            "articleSection": "エンゲージメント",
            "keywords": "Instagram エンゲージメント, フォロワー品質, SNS成長, SNSTOMO",
            "wordCount": 2200,
            "timeRequired": "PT10M"
          })
        }}
      />
      
      {/* Hero Section */}
      <div className="relative pt-32 md:pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGVuZ2FnZW1lbnR8ZW58MXx8fHwxNzU3MzA3MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="ソーシャルメディアエンゲージメントイメージ"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 to-indigo-900/40"></div>
        </div>
        
        <div className="container mx-auto px-4 relative">
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-8 bg-white/90 backdrop-blur-sm hover:bg-white border-purple-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ブログ一覧に戻る
          </Button>
          
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-purple-600 text-white px-4 py-2">
              ⚡ エンゲージメント
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              フォロワー買うとエンゲージメント率4.8%達成！SNSTOMO品質の秘密
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              他社でインスタグラムフォロワー購入するとエンゲージメント率が下がるのに、なぜSNSTOMOでインスタフォロワー買うと逆に上がるのか？
              フォロワー購入で実在日本人フォロワーだけが実現できる「自然なエンゲージメント向上システム」をインスタフォロワー購入の専門家が完全解説。
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>2024年12月12日</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10分で読める</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>SNS専門家山田</span>
              </div>
              <Button
                onClick={handleShare}
                variant="outline"
                size="sm"
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-purple-200"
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
              <article className="prose prose-lg prose-purple max-w-none">
                
                {/* Introduction */}
                <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg mb-8">
                  <h2 className="text-2xl font-bold text-purple-900 mb-4 flex items-center">
                    <Zap className="w-6 h-6 mr-3" />
                    インスタフォロワー買うと率が上がる！SNSTOMOだけの「逆転現象」
                  </h2>
                  <p className="text-purple-800 leading-relaxed mb-0">
                    通常のインスタグラムフォロワー購入では<strong>エンゲージメント率が必ず下がります</strong>。しかしSNSTOMOでフォロワー買うと業界唯一、
                    インスタフォロワー購入後に<strong>エンゲージメント率が向上</strong>する逆転現象を実現。
                    これはフォロワー買うのに100%実在日本人アカウントが実際に投稿を見て、自然にいいね・コメントしてくれるからです。
                    インスタグラムフォロワー購入で<strong>平均エンゲージメント率4.8%</strong>はフォロワー買う業界最高水準です。
                  </p>
                </div>

                <h2>📊 エンゲージメント率の計算方法と目標値</h2>
                
                <h3>基本的な計算式</h3>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6">
                  <h4 className="font-bold text-blue-800 mb-3">📐 エンゲージメント率の公式</h4>
                  <div className="text-center bg-white rounded-lg p-4 border border-blue-300">
                    <p className="text-lg font-bold text-blue-900 mb-2">
                      エンゲージメント率 = (いいね + コメント + シェア) ÷ フォロワー数 × 100
                    </p>
                    <p className="text-sm text-blue-600">
                      ※投稿数で割って平均を求める場合もあります
                    </p>
                  </div>
                </div>

                <h3>プラットフォーム別の目標値</h3>
                <div className="overflow-x-auto my-8">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-purple-50">
                        <th className="border border-gray-300 px-4 py-3 text-left">プラットフォーム</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">低い</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">平均</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">優秀</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">業界トップ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">Instagram</td>
                        <td className="border border-gray-300 px-4 py-3 text-red-600">1%未満</td>
                        <td className="border border-gray-300 px-4 py-3 text-yellow-600">1-3%</td>
                        <td className="border border-gray-300 px-4 py-3 text-green-600">3-6%</td>
                        <td className="border border-gray-300 px-4 py-3 text-blue-600">6%以上</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-medium">YouTube</td>
                        <td className="border border-gray-300 px-4 py-3 text-red-600">2%未満</td>
                        <td className="border border-gray-300 px-4 py-3 text-yellow-600">2-4%</td>
                        <td className="border border-gray-300 px-4 py-3 text-green-600">4-8%</td>
                        <td className="border border-gray-300 px-4 py-3 text-blue-600">8%以上</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">TikTok</td>
                        <td className="border border-gray-300 px-4 py-3 text-red-600">5%未満</td>
                        <td className="border border-gray-300 px-4 py-3 text-yellow-600">5-9%</td>
                        <td className="border border-gray-300 px-4 py-3 text-green-600">9-15%</td>
                        <td className="border border-gray-300 px-4 py-3 text-blue-600">15%以上</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-medium">X(Twitter)</td>
                        <td className="border border-gray-300 px-4 py-3 text-red-600">0.5%未満</td>
                        <td className="border border-gray-300 px-4 py-3 text-yellow-600">0.5-1%</td>
                        <td className="border border-gray-300 px-4 py-3 text-green-600">1-3%</td>
                        <td className="border border-gray-300 px-4 py-3 text-blue-600">3%以上</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2>🚀 戦略1：コンテンツの質を劇的に向上させる</h2>

                <h3>📱 Instagramでの実践法</h3>
                <ul>
                  <li>
                    <strong>ビジュアルの統一感</strong>：ブランドカラーとフィルターを統一
                    <ul>
                      <li>カラーパレットを3-4色に限定</li>
                      <li>同じフィルターまたは編集スタイルを使用</li>
                      <li>フィード全体の調和を意識</li>
                    </ul>
                  </li>
                  <li>
                    <strong>ストーリー性のある投稿</strong>：単発ではなく連続性を持たせる
                    <ul>
                      <li>「今日の一日」シリーズ</li>
                      <li>「商品開発の舞台裏」連載</li>
                      <li>「お客様との出会い」ストーリー</li>
                    </ul>
                  </li>
                  <li>
                    <strong>価値のある情報提供</strong>：フォロワーにとって有益な内容
                    <ul>
                      <li>業界のトレンド情報</li>
                      <li>専門知識の分かりやすい解説</li>
                      <li>実用的なTipsとハウツー</li>
                    </ul>
                  </li>
                </ul>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-8">
                  <h4 className="text-green-800 font-bold mb-3">💡 成功事例：美容サロンの場合</h4>
                  <div className="text-green-700">
                    <p><strong>Before：</strong>施術結果の写真のみ投稿 → エンゲージメント率 1.2%</p>
                    <p><strong>After：</strong>以下の要素を追加</p>
                    <ul className="mt-2 space-y-1">
                      <li>• 施術プロセスの解説動画</li>
                      <li>• お客様の悩み相談への回答</li>
                      <li>• スタッフの日常とこだわり</li>
                      <li>• 美容に関する豆知識</li>
                    </ul>
                    <p className="mt-3 font-bold">結果：エンゲージメント率 4.8%まで向上！</p>
                  </div>
                </div>

                <h2>🎯 戦略2：投稿タイミングを最適化する</h2>

                <h3>データに基づく最適な投稿時間</h3>
                <div className="overflow-x-auto my-6">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-orange-50">
                        <th className="border border-gray-300 px-4 py-3 text-left">プラットフォーム</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">平日ベスト</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">休日ベスト</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">避けるべき時間</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">Instagram</td>
                        <td className="border border-gray-300 px-4 py-3">12:00-13:00<br/>19:00-21:00</td>
                        <td className="border border-gray-300 px-4 py-3">10:00-12:00<br/>15:00-17:00</td>
                        <td className="border border-gray-300 px-4 py-3">深夜2:00-6:00</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-medium">YouTube</td>
                        <td className="border border-gray-300 px-4 py-3">20:00-22:00<br/>6:00-9:00</td>
                        <td className="border border-gray-300 px-4 py-3">9:00-11:00<br/>14:00-16:00</td>
                        <td className="border border-gray-300 px-4 py-3">平日昼間</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">TikTok</td>
                        <td className="border border-gray-300 px-4 py-3">18:00-20:00<br/>21:00-23:00</td>
                        <td className="border border-gray-300 px-4 py-3">11:00-13:00<br/>19:00-21:00</td>
                        <td className="border border-gray-300 px-4 py-3">早朝5:00-8:00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3>📊 投稿頻度の最適化</h3>
                <div className="grid md:grid-cols-2 gap-6 my-8">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-bold text-blue-800 mb-3">📈 推奨投稿頻度</h4>
                    <ul className="text-blue-700 space-y-2">
                      <li><strong>Instagram：</strong>1日1-2回</li>
                      <li><strong>YouTube：</strong>週2-3回</li>
                      <li><strong>TikTok：</strong>1日2-3回</li>
                      <li><strong>X(Twitter)：</strong>1日3-5回</li>
                    </ul>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <h4 className="font-bold text-yellow-800 mb-3">⚠️ 注意点</h4>
                    <ul className="text-yellow-700 space-y-2">
                      <li>• 質を犠牲にして頻度を上げない</li>
                      <li>• 一度に大量投稿は避ける</li>
                      <li>• 継続性が最も重要</li>
                      <li>• 分析結果に基づいて調整</li>
                    </ul>
                  </div>
                </div>

                <h2>💬 戦略3：コミュニティとの積極的な交流</h2>

                <h3>コメント返信の重要性</h3>
                <p>
                  コメントへの返信は、エンゲージメント率向上の最も効果的な方法の一つです：
                </p>
                <ul>
                  <li><strong>24時間以内の返信</strong>：可能な限り早く返信する</li>
                  <li><strong>個人的な返信</strong>：テンプレートではなく、個別の内容で返信</li>
                  <li><strong>質問で返す</strong>：会話を続けるために逆質問をする</li>
                  <li><strong>感謝の表現</strong>：コメントしてくれたことへの感謝を示す</li>
                </ul>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 my-8">
                  <h4 className="text-purple-800 font-bold mb-3">🎯 効果的なコメント返信例</h4>
                  <div className="text-purple-700">
                    <p><strong>一般的な返信：</strong>「ありがとうございます！」</p>
                    <p><strong>効果的な返信：</strong>「○○さん、いつもコメントありがとうございます！この商品のどの部分が一番気になりますか？他にも気になることがあれば何でも聞いてくださいね😊」</p>
                  </div>
                </div>

                <h3>ストーリー機能の活用</h3>
                <ul>
                  <li>
                    <strong>投票機能</strong>：フォロワーの意見を求める
                    <ul>
                      <li>新商品のカラー選択</li>
                      <li>次回の投稿内容のリクエスト</li>
                      <li>イベント開催時間の希望調査</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Q&A機能</strong>：質問を募集して回答
                    <ul>
                      <li>業界の疑問への専門的回答</li>
                      <li>商品・サービスに関する質問対応</li>
                      <li>個人的な質問への親しみやすい回答</li>
                    </ul>
                  </li>
                  <li>
                    <strong>舞台裏コンテンツ</strong>：普段見えない部分を公開
                    <ul>
                      <li>商品制作プロセス</li>
                      <li>スタッフの日常</li>
                      <li>会社のイベントや会議の様子</li>
                    </ul>
                  </li>
                </ul>

                <h2>🔥 戦略4：トレンドとハッシュタグの戦略的活用</h2>

                <h3>効果的なハッシュタグ戦略</h3>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 my-8">
                  <h4 className="text-red-800 font-bold mb-3">📱 Instagram ハッシュタグの法則</h4>
                  <div className="text-red-700">
                    <p><strong>30個の内訳：</strong></p>
                    <ul className="mt-2 space-y-1">
                      <li>• 大手ハッシュタグ（100万投稿以上）：5-8個</li>
                      <li>• 中規模ハッシュタグ（10万-100万投稿）：10-15個</li>
                      <li>• 小規模ハッシュタグ（1万-10万投稿）：8-12個</li>
                      <li>• ニッチハッシュタグ（1万投稿未満）：2-5個</li>
                    </ul>
                  </div>
                </div>

                <h3>トレンド活用のタイミング</h3>
                <ul>
                  <li><strong>早期参入</strong>：トレンドが始まった瞬間に参加</li>
                  <li><strong>ブランドとの関連性</strong>：無理に参加せず、自然な関連性があるもののみ</li>
                  <li><strong>独自の解釈</strong>：単なる模倣ではなく、オリジナルの要素を加える</li>
                  <li><strong>継続性</strong>：一回限りではなく、シリーズ化できるかを検討</li>
                </ul>

                <h2>🎨 戦略5：ユーザー生成コンテンツ（UGC）の促進</h2>

                <h3>UGCキャンペーンの設計</h3>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 my-8">
                  <h4 className="text-green-800 font-bold mb-3">🏆 成功するUGCキャンペーンの要素</h4>
                  <ol className="text-green-700 space-y-2">
                    <li><strong>1. 分かりやすいテーマ：</strong>誰でも参加しやすい明確なテーマ</li>
                    <li><strong>2. 魅力的な報酬：</strong>参加したくなるインセンティブ</li>
                    <li><strong>3. 専用ハッシュタグ：</strong>覚えやすく、検索しやすいタグ</li>
                    <li><strong>4. 積極的な拡散：</strong>参加者の投稿を積極的にシェア</li>
                    <li><strong>5. 継続的な告知：</strong>期間中の定期的なリマインド</li>
                  </ol>
                </div>

                <h3>UGC促進の具体的方法</h3>
                <ul>
                  <li>
                    <strong>フォトコンテスト</strong>
                    <ul>
                      <li>商品使用シーンの写真募集</li>
                      <li>季節やイベントをテーマにした写真</li>
                      <li>ビフォーアフターの変化を投稿</li>
                    </ul>
                  </li>
                  <li>
                    <strong>体験談シェア</strong>
                    <ul>
                      <li>商品・サービス利用の感想</li>
                      <li>改善された点の具体的な報告</li>
                      <li>周りの人からの反応の紹介</li>
                    </ul>
                  </li>
                  <li>
                    <strong>チャレンジ企画</strong>
                    <ul>
                      <li>30日間継続チャレンジ</li>
                      <li>新しい使い方の提案</li>
                      <li>創意工夫したアレンジ方法</li>
                    </ul>
                  </li>
                </ul>

                <h2>📈 成果測定と継続的改善</h2>

                <h3>重要な指標の追跡</h3>
                <div className="overflow-x-auto my-8">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-indigo-50">
                        <th className="border border-gray-300 px-4 py-3 text-left">指標</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">測定方法</th>
                        <th className="border border-gray-300 px-4 py-3 text-left">改善目標</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">エンゲージメント率</td>
                        <td className="border border-gray-300 px-4 py-3">月次で各投稿の平均を算出</td>
                        <td className="border border-gray-300 px-4 py-3">月5%ずつ向上</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-medium">コメント率</td>
                        <td className="border border-gray-300 px-4 py-3">コメント数÷フォロワー数</td>
                        <td className="border border-gray-300 px-4 py-3">0.5%以上を維持</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3 font-medium">シェア率</td>
                        <td className="border border-gray-300 px-4 py-3">シェア数÷インプレッション数</td>
                        <td className="border border-gray-300 px-4 py-3">0.1%以上を目標</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3 font-medium">保存率</td>
                        <td className="border border-gray-300 px-4 py-3">保存数÷インプレッション数</td>
                        <td className="border border-gray-300 px-4 py-3">1%以上が理想</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2>✨ まとめ：エンゲージメント向上への道のり</h2>
                
                <p>
                  エンゲージメント率の向上は一朝一夕では実現できませんが、以下の5つの戦略を継続的に実践することで、
                  確実に改善していきます：
                </p>
                <ol>
                  <li><strong>質の高いコンテンツ制作</strong>：価値ある情報とストーリー性</li>
                  <li><strong>最適な投稿タイミング</strong>：データに基づいた戦略的投稿</li>
                  <li><strong>積極的なコミュニケーション</strong>：フォロワーとの双方向交流</li>
                  <li><strong>トレンドの戦略的活用</strong>：ハッシュタグとトピックの最適化</li>
                  <li><strong>UGCの促進</strong>：コミュニティ主導のコンテンツ創出</li>
                </ol>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 my-8 text-center">
                  <h4 className="text-purple-800 font-bold mb-3">🚀 インスタフォロワー買うでエンゲージメント向上をサポート</h4>
                  <p className="text-purple-700 mb-4">
                    質の高いインスタグラムフォロワー購入があってこそ、エンゲージメント戦略が効果を発揮します。
                    SNSTOMOでフォロワー買う実在日本人フォロワーで、インスタフォロワー購入の基盤作りから始めませんか？
                  </p>
                  <Button
                    onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl shadow-lg"
                  >
                    フォロワー購入サービス詳細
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
                  title: "2024年最新版：安全なSNSフォロワー購入完全ガイド",
                  excerpt: "Instagram、YouTube、TikTokで安全にフォロワーを増やす方法を詳しく解説..."
                },
                {
                  title: "Instagramフォロワー増加が売上に与える驚きの効果",
                  excerpt: "実際のクライアント事例を基に、フォロワー増加がビジネスに与える影響を解説..."
                },
                {
                  title: "YouTubeチャンネル登録者1万人達成までのロードマップ",
                  excerpt: "0から1万人までの具体的な成長戦略を段階別に詳しく解説..."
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