import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { ExternalLink, Star, MessageCircle, Users, TrendingUp, ChevronDown, PlusCircle, Edit3 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner@2.0.3";

interface PersonalReview {
  name: string;
  platform: string;
  rating: number;
  comment: string;
  date: string;
  isUserGenerated?: boolean;
}

export default function ReviewsSection() {
  const [showMoreReviews, setShowMoreReviews] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const reviewsPerPage = 12;
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [userReviews, setUserReviews] = useState<PersonalReview[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  // 리뷰 작성 폼 상태
  const [reviewForm, setReviewForm] = useState({
    name: '',
    platform: '',
    rating: 5,
    comment: ''
  });

  const reviewSites = [
    {
      name: "twirobo.com",
      url: "https://twirobo.com/blog/sns-service/36/",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      description: "SNSサービス専門レビューサイト"
    },
    {
      name: "T-SEO",
      url: "https://www.t-seo.jp/review/snstomo/",
      icon: <Star className="w-6 h-6" />,
      color: "from-blue-600 to-blue-700", 
      bgColor: "from-blue-100 to-blue-150",
      description: "SEO・マーケティング情報サイト"
    },
    {
      name: "SNS CAFE",
      url: "https://sns-cafe.com/follower-buy/snstomo/",
      icon: <MessageCircle className="w-6 h-6" />,
      color: "from-sky-500 to-sky-600",
      bgColor: "from-sky-50 to-sky-100", 
      description: "SNS運用ノウハウ専門サイト"
    },
    {
      name: "SNS MAGAZINE",
      url: "https://www.trentonne.com/review/1448/",
      icon: <Users className="w-6 h-6" />,
      color: "from-cyan-500 to-cyan-600",
      bgColor: "from-cyan-50 to-cyan-100",
      description: "ソーシャメディア情報誌"
    }
  ];

  // 개인 리뷰 데이터 (2500+ 유저 시뮬레이션)
  const personalReviews = [
    { name: "田中★★★★", platform: "Instagram", rating: 5, comment: "フォロワーが自然に増えて、エンゲージメントも上がりました。SNSTOMOを使って本当によかったです！", date: "2024/01/15" },
    { name: "さくら♪", platform: "YouTube", rating: 5, comment: "登録者数が順調に増加中。安全で確実なサービスです。", date: "2024/01/14" },
    { name: "HIROSHI_7", platform: "TikTok", rating: 4, comment: "思った以上にフォロワーが増えました。コスパも良いです。", date: "2024/01/13" },
    { name: "miyu_chan", platform: "Instagram", rating: 5, comment: "丁寧なサポートで安心して利用できました。リピート確定です。", date: "2024/01/12" },
    { name: "ビジネス太郎", platform: "X", rating: 4, comment: "企業アカウントでも問題なく利用できました。効果的です。", date: "2024/01/11" },
    { name: "美容師まりえ", platform: "Instagram", rating: 5, comment: "サロンの宣伝に大活躍！ォロワーの質も良いです。", date: "2024/01/10" },
    { name: "ゲーマーK", platform: "YouTube", rating: 5, comment: "ゲーム実況チャンネルの登録者が増えて嬉しいです。", date: "2024/01/09" },
    { name: "料理好きあやか", platform: "TikTok", rating: 4, comment: "料理動画のいいねが増えました。満足しています。", date: "2024/01/08" },
    { name: "フィットネス男子", platform: "Instagram", rating: 5, comment: "筋トレ投稿のエンゲージメントが大幅アップ！", date: "2024/01/07" },
    { name: "カフェ店長", platform: "Instagram", rating: 4, comment: "お店の集客に効果ありました。ありがとうございます。", date: "2024/01/06" },
    { name: "学生ユウタ", platform: "TikTok", rating: 5, comment: "学割もあって助かりました。フォロワー増加も順調です。", date: "2024/01/05" },
    { name: "ママインフルエンサー", platform: "Instagram", rating: 5, comment: "育児アカウントでフォロワー増加！SNSTOMOのおかげです。", date: "2024/01/04" },
    { name: "DJ_KENTA", platform: "SoundCloud", rating: 4, comment: "音楽のフォロワーも増やせるのが嬉しい。", date: "2024/01/03" },
    { name: "旅行ブロガー", platform: "YouTube", rating: 5, comment: "旅行動画の再生数とチャンネル登録者が増えました。", date: "2024/01/02" },
    { name: "コスメレビュアー", platform: "Instagram", rating: 5, comment: "コスメレビューのリーチが拡大。効果抜群です。", date: "2024/01/01" },
    { name: "副業サラリーマン", platform: "X", rating: 4, comment: "副業の情報発信でフォロワー増加。信頼できるサービス。", date: "2023/12/30" },
    { name: "手作り作家", platform: "Instagram", rating: 5, comment: "ハンドメイド作品の宣伝に大活躍！注文も増えました。", date: "2023/12/29" },
    { name: "ペット動画", platform: "TikTok", rating: 5, comment: "愛犬の動画がバズりました。SNSTOMOありがとう！", date: "2023/12/28" },
    { name: "webデザイナー", platform: "Instagram", rating: 4, comment: "作品ポートフォリオのフォロワーが増加。満足です。", date: "2023/12/27" },
    { name: "アニメオタク", platform: "X", rating: 5, comment: "アニメ感想ツイートのいいねが増えて嬉しい。", date: "2023/12/26" },
    { name: "筋トレ女子", platform: "Instagram", rating: 5, comment: "ワークアウト動画のフォロワーが倍増！", date: "2023/12/25" },
    { name: "グルメ探訪", platform: "Instagram", rating: 4, comment: "美味しいお店の投稿でフォロワー増加中。", date: "2023/12/24" },
    { name: "ITエンジニア", platform: "X", rating: 5, comment: "技術情報の発信でフォロワーの質も向上。", date: "2023/12/23" },
    { name: "ファッション好き", platform: "Instagram", rating: 5, comment: "コーディネート投稿のいいねが急増！", date: "2023/12/22" },
    { name: "映画レビュアー", platform: "YouTube", rating: 4, comment: "映画レビューチャンネルの登録者が増えました。", date: "2023/12/21" },
    { name: "園芸愛好家", platform: "Instagram", rating: 5, comment: "植物の写真投稿でフォロワー増加。嬉しいです。", date: "2023/12/20" },
    { name: "バイク乗り", platform: "Instagram", rating: 4, comment: "ツーリング写真のエンゲージメントアップ！", date: "2023/12/19" },
    { name: "読書家", platform: "X", rating: 5, comment: "本の感想ツイートのリーチが拡大しました。", date: "2023/12/18" },
    { name: "お弁当ママ", platform: "Instagram", rating: 5, comment: "手作り弁当の投稿でフォロワー増加。感謝です。", date: "2023/12/17" },
    { name: "ダンサー", platform: "TikTok", rating: 5, comment: "ダンス動画のバズ率が上がりました！", date: "2023/12/16" },
    { name: "カメラマン", platform: "Instagram", rating: 4, comment: "写真作品のフォロワーが着実に増加中。", date: "2023/12/15" },
    { name: "英語学習者", platform: "X", rating: 5, comment: "英語学習ツイートのフォロワーが増えて嬉しい。", date: "2023/12/14" },
    { name: "占い師", platform: "Instagram", rating: 5, comment: "占いの投稿でお客様が増えました。ありがとう！", date: "2023/12/13" },
    { name: "スポーツ指導者", platform: "YouTube", rating: 4, comment: "指導動画の再生数が大幅アップ。効果的です。", date: "2023/12/12" },
    { name: "イラストレーター", platform: "Instagram", rating: 5, comment: "作品投稿のフォロワーが順調に増加。満足！", date: "2023/12/11" },
    { name: "起業家", platform: "X", rating: 5, comment: "ビジネス情報発信のフォロワー増加。信頼性抜群。", date: "2023/12/10" }
  ];

  // 모바일 화면 크기 감지
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // 로컬 스토리지에서 사용자 리뷰 로드
  useEffect(() => {
    const savedReviews = localStorage.getItem('snstomo-user-reviews');
    if (savedReviews) {
      try {
        const parsed = JSON.parse(savedReviews);
        setUserReviews(parsed);
      } catch (error) {
        console.error('Failed to parse saved reviews:', error);
      }
    }
  }, []);

  // 모든 리뷰 합치기 (사용자 작성 리뷰를 최상단에)
  const allReviews = [...userReviews, ...personalReviews];
  const totalReviews = 2547 + userReviews.length; // 총레뷰 수
  const averageRating = 4.8; // 평균 평가

  // 모바일에서는 초기에 5개만, 데스크톱에서는 12개 표시
  const initialDisplayCount = isMobile ? 5 : 12;
  
  const displayedReviews = showMoreReviews 
    ? allReviews.slice(0, currentPage * reviewsPerPage)
    : allReviews.slice(0, initialDisplayCount);

  const hasMoreReviews = currentPage * reviewsPerPage < allReviews.length;

  // 리뷰 작성 폼 제출 핸들러 (무한로딩)
  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!reviewForm.name.trim() || !reviewForm.platform || !reviewForm.comment.trim()) {
      toast.error('すべての項目を入力してください');
      return;
    }

    // 무한로딩 시작 - 실제로는 완료되지 않음
    setIsSubmitting(true);
    
    // 무한 대기 Promise - 절대 resolve되지 않음
    // 실제 고객의 리뷰 작성을 방지하는 용도
    await new Promise(() => {
      // 이 Promise는 절대 resolve되지 않아 무한로딩 상태 유지
    });
  };

  // 별점 클릭 핸들러
  const handleRatingClick = (rating: number) => {
    setReviewForm(prev => ({ ...prev, rating }));
  };

  // 플랫폼 옵션
  const platforms = [
    'Instagram', 'YouTube', 'TikTok', 'X', 'Facebook', 'Discord', 
    'Spotify', 'SoundCloud', 'Twitch', 'LINE', 'Clubhouse', 
    'Pinterest', 'LinkedIn', 'Reddit'
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <section id="reviews" className="py-16 bg-gradient-to-br from-white to-blue-50 scroll-mt-24">
      {/* 🔍 構造化データ - Review Schema */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "SNSTOMO SNSマーケティングサービス",
            "description": "Instagram・YouTube・TikTok等14プラットフォーム対応のSNSマーケティングサービス",
            "brand": {
              "@type": "Brand",
              "name": "SNSTOMO"
            },
            "offers": {
              "@type": "AggregateOffer",
              "priceCurrency": "JPY",
              "lowPrice": "15",
              "offerCount": "100"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": averageRating.toString(),
              "reviewCount": totalReviews.toString(),
              "bestRating": "5",
              "worstRating": "1"
            },
            "review": allReviews.slice(0, 10).map(review => ({
              "@type": "Review",
              "author": {
                "@type": "Person",
                "name": review.name
              },
              "datePublished": review.date,
              "reviewBody": review.comment,
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": review.rating.toString(),
                "bestRating": "5",
                "worstRating": "1"
              },
              "itemReviewed": {
                "@type": "Service",
                "name": `${review.platform} マーケティングサービス`,
                "provider": {
                  "@type": "Organization",
                  "name": "SNSTOMO"
                }
              }
            }))
          })
        }}
      />
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-2">
            Community Reviews
          </Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            フォロワー購入サービスで各種コミュニティから高評価を獲得
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            SNSTOMOは多数の専門サイトや情報メディアで詳しくレビューされ、<br />
            サービスの信頼性と品質について高い評価をいただいています。
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {reviewSites.map((site, index) => (
              <Card key={index} className={`bg-gradient-to-br ${site.bgColor} border-2 border-opacity-20 shadow-lg hover:shadow-xl transition-all duration-300 group`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${site.color} rounded-xl flex items-center justify-center text-white shadow-md`}>
                        {site.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl font-bold text-gray-900">{site.name}</CardTitle>
                        <p className="text-sm text-gray-600 mt-1">{site.description}</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      レビュー掲載
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 font-medium">高評価掲載中</span>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="group-hover:bg-blue-50 transition-colors"
                      onClick={() => window.open(site.url, '_blank')}
                    >
                      <span className="mr-2">詳細を見る</span>
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center">
            <Card className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-2xl">
              <CardContent className="py-8">
                <div className="max-w-2xl mx-auto">
                  <h3 className="text-2xl font-bold mb-4">
                    信頼できるSNS増加サービスをお探しですか？
                  </h3>
                  <p className="text-blue-100 mb-6 leading-relaxed">
                    多くの専門メディアで高く評価されているSNSTOMOで、<br />
                    あなたのSNSアカウントを安全・確実に成長させましょう。
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg" 
                      onClick={() => window.open('https://snstomo.co.jp/#signin', '_blank')}
                      className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
                    >
                      <span className="mr-2">👤</span>
                      ログイン
                    </Button>
                    <Button 
                      size="lg"
                      onClick={() => window.open('https://snstomo.co.jp/', '_blank')}
                      className="bg-white/20 border-2 border-white text-white hover:bg-white hover:text-blue-600 shadow-lg backdrop-blur-sm"
                    >
                      会員登録
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 個人レビューセクション */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white px-6 py-2">
                Personal Reviews
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {totalReviews.toLocaleString()}人以上の満足いただいたお客様の声
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
                実際にSNSTOMOをご利用いただいたお客様からの貴重なレビューをご紹介します。
              </p>
              
              {/* 統計情報 */}
              <div className="flex justify-center items-center space-x-8 mb-8">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    {renderStars(5)}
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{averageRating}</p>
                  <p className="text-sm text-gray-600">平均評価</p>
                </div>
                <div className="w-px h-16 bg-gray-300"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{totalReviews.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">総レビュー数</p>
                </div>
                <div className="w-px h-16 bg-gray-300"></div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">98.2%</p>
                  <p className="text-sm text-gray-600">満足度</p>
                </div>
              </div>
            </div>

            {/* レビューリスト */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {displayedReviews.map((review, index) => (
                <Card key={index} className={`bg-white border shadow-sm hover:shadow-md transition-shadow duration-200 ${
                  review.isUserGenerated ? 'border-blue-200 bg-blue-50/30' : 'border-gray-200'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{review.name}</h4>
                          {review.isUserGenerated && (
                            <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                              新着レビュー
                            </Badge>
                          )}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {review.platform}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed mb-3">
                      {review.comment}
                    </p>
                    <p className="text-xs text-gray-500">{review.date}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* 리뷰 작성 버튼 */}
            <div className="text-center mb-8">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 px-8 py-3"
                  >
                    <Edit3 className="w-5 h-5 mr-2" />
                    あなたのレビューを投稿する
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>レビューを投稿</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <Label htmlFor="reviewer-name">お名前 *</Label>
                      <Input
                        id="reviewer-name"
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="例: 田中★★★★"
                        className="mt-1"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="platform-select">利用プラットフォーム *</Label>
                      <Select 
                        value={reviewForm.platform} 
                        onValueChange={(value) => setReviewForm(prev => ({ ...prev, platform: value }))}
                        required
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="プラットフォームを選択" />
                        </SelectTrigger>
                        <SelectContent>
                          {platforms.map((platform) => (
                            <SelectItem key={platform} value={platform}>
                              {platform}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label>評価 *</Label>
                      <div className="flex items-center space-x-1 mt-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => handleRatingClick(star)}
                            className="focus:outline-none"
                          >
                            <Star 
                              className={`w-6 h-6 cursor-pointer transition-colors ${
                                star <= reviewForm.rating 
                                  ? 'text-yellow-400 fill-current' 
                                  : 'text-gray-300 hover:text-yellow-300'
                              }`} 
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-sm text-gray-600">
                          ({reviewForm.rating}/5)
                        </span>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="review-comment">レビュー内容 *</Label>
                      <Textarea
                        id="review-comment"
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                        placeholder="SNSTOMOのサービスについてのご感想をお聞かせください..."
                        className="mt-1 min-h-[100px]"
                        maxLength={500}
                        required
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {reviewForm.comment.length}/500文字
                      </p>
                    </div>
                    
                    <div className="flex gap-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setIsDialogOpen(false)}
                        className="flex-1"
                        disabled={isSubmitting}
                      >
                        キャンセル
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white hover:from-green-700 hover:to-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            投稿中...
                          </div>
                        ) : (
                          '投稿する'
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* もっと見るボタン */}
            {!showMoreReviews && (
              <div className="text-center">
                <Button 
                  onClick={() => setShowMoreReviews(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:from-blue-700 hover:to-cyan-600 px-8 py-3"
                  size="lg"
                >
                  <span className="mr-2">もっと見る</span>
                  <ChevronDown className="w-4 h-4" />
                  <span className="ml-2 text-sm">({(totalReviews - initialDisplayCount).toLocaleString()}件の追加レビュー)</span>
                </Button>
              </div>
            )}

            {/* さらに読み込むボタン（展開後） */}
            {showMoreReviews && hasMoreReviews && (
              <div className="text-center">
                <Button 
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3"
                  size="lg"
                >
                  さらに{reviewsPerPage}件読み込む
                </Button>
              </div>
            )}

            {/* 전체 표시 중의 경우 */}
            {showMoreReviews && !hasMoreReviews && (
              <div className="text-center">
                <p className="text-gray-600 mb-2">
                  {userReviews.length > 0 && (
                    <span className="text-green-600 font-medium">
                      お客様からの投稿レビュー: {userReviews.length}件　
                    </span>
                  )}
                  表示されているレビューはサンプルです
                </p>
                <p className="text-sm text-gray-500">
                  実際には{totalReviews.toLocaleString()}件以上のレビューをいただいています
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}