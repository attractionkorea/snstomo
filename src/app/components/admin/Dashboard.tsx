import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { TrendingUp, Users, MousePointerClick, CheckCircle, DollarSign, Calendar, Wallet, Database, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import { projectId, publicAnonKey } from "../../utils/supabase/info";
import { toast } from "sonner@2.0.3";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

interface DashboardStats {
  totalAffiliates: number;
  activeAffiliates: number;
  totalClicks: number;
  totalConversions: number;
  totalRevenue: number;
  totalCommission: number;
  overallConversionRate: string;
  topAffiliates: Array<{
    id: string;
    name: string;
    clicks: number;
    conversions: number;
    revenue: number;
  }>;
}

interface MonthlyReport {
  month: string;
  affiliatesCount: number;
  grandTotalAmount: number;
  grandTotalCommission: number;
  affiliates: Array<{
    affiliateId: string;
    affiliateName: string;
    email: string;
    commissionRate: number;
    conversionsCount: number;
    totalAmount: number;
    totalCommission: number;
  }>;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [monthlyReport, setMonthlyReport] = useState<MonthlyReport | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [isLoading, setIsLoading] = useState(true);
  const [showMonthly, setShowMonthly] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    loadStats();
    
    // 30초마다 자동 새로고침
    const interval = setInterval(loadStats, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (showMonthly) {
      loadMonthlyReport();
    }
  }, [selectedMonth, showMonthly]);

  const loadStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/dashboard/stats`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMonthlyReport = async () => {
    try {
      const response = await fetch(`${API_BASE}/dashboard/monthly/${selectedMonth}`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setMonthlyReport(data.summary);
      }
    } catch (error) {
      console.error("Failed to load monthly report:", error);
    }
  };

  const loadSampleData = () => {
    setIsDemoMode(true);
    setStats({
      totalAffiliates: 12,
      activeAffiliates: 10,
      totalClicks: 1547,
      totalConversions: 89,
      totalRevenue: 2450000,
      totalCommission: 245000,
      overallConversionRate: "5.75",
      topAffiliates: [
        { id: "aff_blogger_taro", name: "ブロガー太郎", clicks: 432, conversions: 28, revenue: 780000 },
        { id: "aff_influencer_hanako", name: "インフルエンサー花子", clicks: 385, conversions: 24, revenue: 650000 },
        { id: "aff_youtube_ken", name: "YouTubeケン", clicks: 298, conversions: 18, revenue: 520000 },
        { id: "aff_twitter_yuki", name: "Twitterユキ", clicks: 221, conversions: 11, revenue: 310000 },
        { id: "aff_instagram_mika", name: "Instagramミカ", clicks: 211, conversions: 8, revenue: 190000 },
      ]
    });
    setMonthlyReport({
      month: selectedMonth,
      affiliatesCount: 12,
      grandTotalAmount: 2450000,
      grandTotalCommission: 245000,
      affiliates: [
        {
          affiliateId: "aff_blogger_taro",
          affiliateName: "ブロガー太郎",
          email: "taro@example.com",
          commissionRate: 10,
          conversionsCount: 28,
          totalAmount: 780000,
          totalCommission: 78000
        },
        {
          affiliateId: "aff_influencer_hanako",
          affiliateName: "インフルエンサー花子",
          email: "hanako@example.com",
          commissionRate: 10,
          conversionsCount: 24,
          totalAmount: 650000,
          totalCommission: 65000
        },
        {
          affiliateId: "aff_youtube_ken",
          affiliateName: "YouTubeケン",
          email: "ken@example.com",
          commissionRate: 12,
          conversionsCount: 18,
          totalAmount: 520000,
          totalCommission: 62400
        }
      ]
    });
    setShowMonthly(true);
    toast.success("샘플 데이터를 로드했습니다. 실제 고객 결제 시 이렇게 표시됩니다!");
  };

  const changeMonth = (offset: number) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month - 1 + offset, 1);
    setSelectedMonth(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">데이터를 불러올 수 없습니다</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-blue-600">어필리에이트 대시보드</h1>
          <p className="text-gray-600 mt-2">
            실시간 추적 통계 및 성과 분석
          </p>
        </div>
        <div className="flex gap-2">
          {isDemoMode && (
            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
              샘플 데이터 모드
            </Badge>
          )}
          <Button
            onClick={loadSampleData}
            variant={isDemoMode ? "outline" : "default"}
            className={isDemoMode ? "" : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"}
          >
            <Database className="w-4 h-4 mr-2" />
            {isDemoMode ? "샘플 데이터 새로고침" : "샘플 데이터 보기"}
          </Button>
          {isDemoMode && (
            <Button
              onClick={() => {
                setIsDemoMode(false);
                loadStats();
                toast.info("실제 데이터로 전환했습니다");
              }}
              variant="outline"
            >
              실제 데이터로 전환
            </Button>
          )}
        </div>
      </div>

      {/* 주요 지표 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        <Card className="border-blue-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              총 어필리에이트
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600">{stats.totalAffiliates}</div>
            <div className="text-xs text-gray-500 mt-1">
              활성: {stats.activeAffiliates}
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 text-purple-600" />
              총 클릭 수
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">{stats.totalClicks.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">
              누적 클릭
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              총 전환 수
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">{stats.totalConversions.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">
              회원가입/결제
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              전환율
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-orange-600">{stats.overallConversionRate}%</div>
            <div className="text-xs text-gray-500 mt-1">
              전체 평균
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-pink-600" />
              총 매출
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-pink-600">¥{stats.totalRevenue.toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">
              누적 매출
            </div>
          </CardContent>
        </Card>

        <Card className="border-indigo-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <Wallet className="w-4 h-4 text-indigo-600" />
              총 수수료
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-indigo-600">¥{(stats.totalCommission || 0).toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-1">
              지급 예정
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 상위 어필리에이트 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-blue-600">🏆 상위 어필리에이트 (수익 기준)</CardTitle>
          <CardDescription>가장 높은 수익을 창출한 상위 5명</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.topAffiliates.length === 0 ? (
            <p className="text-center text-gray-500 py-8">아직 데이터가 없습니다</p>
          ) : (
            <div className="space-y-4">
              {stats.topAffiliates.map((affiliate, index) => (
                <div
                  key={affiliate.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600">
                      {index + 1}
                    </div>
                    <div>
                      <div className="text-gray-900">{affiliate.name}</div>
                      <div className="text-sm text-gray-500 truncate max-w-[200px]">
                        {affiliate.id}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="text-right">
                      <div className="text-xs text-gray-500">클릭</div>
                      <div className="text-purple-600">{affiliate.clicks}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">전환</div>
                      <div className="text-green-600">{affiliate.conversions}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">전환율</div>
                      <div className="text-orange-600">
                        {affiliate.clicks > 0 
                          ? ((affiliate.conversions / affiliate.clicks) * 100).toFixed(1)
                          : 0}%
                      </div>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <div className="text-xs text-gray-500">수익</div>
                      <div className="text-pink-600">
                        ¥{affiliate.revenue.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* 시스템 정보 */}
      <Card className="border-gray-200 bg-gray-50">
        <CardHeader>
          <CardTitle className="text-gray-700">📊 시스템 정보</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">마지막 업데이트</span>
            <span className="text-gray-900">{new Date().toLocaleString('ko-KR')}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">추적 유효기간</span>
            <span className="text-gray-900">영구 (고객이 삭제하지 않는 한)</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">자동 새로고침</span>
            <Badge variant="secondary">30초마다</Badge>
          </div>
        </CardContent>
      </Card>

      {/* 월별 정산 섹션 */}
      <Card className="border-purple-100">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-purple-600 flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                월별 수수료 정산
              </CardTitle>
              <CardDescription>어필리에이트별 월별 수수료 계산 및 정산</CardDescription>
            </div>
            <Button
              onClick={() => setShowMonthly(!showMonthly)}
              variant={showMonthly ? "default" : "outline"}
              className={showMonthly ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              <Calendar className="w-4 h-4 mr-2" />
              {showMonthly ? "숨기기" : "월별 정산 보기"}
            </Button>
          </div>
        </CardHeader>
        {showMonthly && (
          <CardContent className="space-y-4">
            {/* 월 선택 */}
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={() => changeMonth(-1)}
                variant="outline"
                size="sm"
              >
                ← 이전 달
              </Button>
              <div className="text-center">
                <div className="text-purple-600">{selectedMonth}</div>
                <div className="text-xs text-gray-500">정산 기간</div>
              </div>
              <Button
                onClick={() => changeMonth(1)}
                variant="outline"
                size="sm"
              >
                다음 달 →
              </Button>
            </div>

            {monthlyReport ? (
              <div className="space-y-4">
                {/* 월별 요약 */}
                <div className="grid grid-cols-3 gap-4">
                  <Card className="border-blue-100 bg-blue-50">
                    <CardContent className="pt-4">
                      <div className="text-xs text-gray-600">참여 어필리에이트</div>
                      <div className="text-2xl text-blue-600">{monthlyReport.affiliatesCount}</div>
                    </CardContent>
                  </Card>
                  <Card className="border-green-100 bg-green-50">
                    <CardContent className="pt-4">
                      <div className="text-xs text-gray-600">총 매출</div>
                      <div className="text-2xl text-green-600">¥{monthlyReport.grandTotalAmount.toLocaleString()}</div>
                    </CardContent>
                  </Card>
                  <Card className="border-orange-100 bg-orange-50">
                    <CardContent className="pt-4">
                      <div className="text-xs text-gray-600">총 수수료</div>
                      <div className="text-2xl text-orange-600">¥{monthlyReport.grandTotalCommission.toLocaleString()}</div>
                    </CardContent>
                  </Card>
                </div>

                {/* 어필리에이트별 정산 내역 */}
                {monthlyReport.affiliates.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    이 달에는 전환이 없습니다
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm text-gray-700">정산 대상 어필리에이트</div>
                      <div className="text-xs text-gray-500">
                        상세 정산은 각 어필리에이트 통계 페이지에서 처리하세요
                      </div>
                    </div>
                    {monthlyReport.affiliates.map((aff) => (
                      <Card key={aff.affiliateId} className="border-gray-200 hover:border-blue-300 transition-colors">
                        <CardContent className="py-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="text-gray-900">{aff.affiliateName}</div>
                              <div className="text-sm text-gray-500">{aff.email}</div>
                              <Badge variant="outline" className="mt-2 bg-purple-50 text-purple-700">
                                수수료율: {aff.commissionRate}%
                              </Badge>
                            </div>
                            <div className="flex gap-6 items-center">
                              <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                  <div className="text-xs text-gray-500">전환 수</div>
                                  <div className="text-green-600">{aff.conversionsCount}</div>
                                </div>
                                <div>
                                  <div className="text-xs text-gray-500">총 매출</div>
                                  <div className="text-blue-600">¥{aff.totalAmount.toLocaleString()}</div>
                                </div>
                                <div>
                                  <div className="text-xs text-gray-500">지급 수수료</div>
                                  <div className="text-orange-600">¥{aff.totalCommission.toLocaleString()}</div>
                                </div>
                              </div>
                              <Link to={`/admin/affiliate/${aff.affiliateId}`}>
                                <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                                  <CreditCard className="w-4 h-4 mr-1" />
                                  정산하기
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-gray-500 mt-2">정산 내역을 불러오는 중...</p>
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* 사용 가이드 */}
      <Card className="border-blue-100 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-600">💡 사용 가이드</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-700">
            <div>
              <div className="text-blue-600 mb-1">1. 어필리에이트 등록</div>
              <div className="text-gray-600 ml-4">
                "어필리에이트 관리" 페이지에서 새 파트너를 등록하고 고유 추적 링크를 생성합니다
              </div>
            </div>
            <div>
              <div className="text-blue-600 mb-1">2. 추적 스크립트 설정</div>
              <div className="text-gray-600 ml-4">
                생성된 스크립트를 snstomo.co.jp의 회원가입/결제 완료 페이지에 삽입합니다
              </div>
            </div>
            <div>
              <div className="text-blue-600 mb-1">3. 링크 배포</div>
              <div className="text-gray-600 ml-4">
                어필리에이트에게 고유 추적 링크를 전달하여 블로그나 SNS에 게시하도록 합니다
              </div>
            </div>
            <div>
              <div className="text-blue-600 mb-1">4. 실시간 모니터링</div>
              <div className="text-gray-600 ml-4">
                대시보드에서 클릭, 전환, 수익을 실시간으로 확인하고 성과를 분석합니다
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}