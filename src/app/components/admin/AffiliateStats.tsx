import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ArrowLeft, MousePointerClick, CheckCircle, TrendingUp, DollarSign, Database, Calendar, CreditCard, User, Mail } from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";
import { toast } from "sonner@2.0.3";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

interface Click {
  id: string;
  timestamp: string;
  referrer: string;
  converted: boolean;
  conversionId?: string;
}

interface Conversion {
  id: string;
  timestamp: string;
  type: string;
  amount: number;
}

interface Stats {
  affiliate: {
    id: string;
    name: string;
    email: string;
    status: string;
    createdAt: string;
    commissionRate: number;
  };
  totalClicks: number;
  totalConversions: number;
  totalRevenue: number;
  conversionRate: string;
  recentClicks: Click[];
  recentConversions: Conversion[];
}

interface MonthlySettlement {
  month: string;
  conversionsCount: number;
  totalAmount: number;
  totalCommission: number;
  status: string; // 'pending', 'processing', 'completed'
  settledAt?: string;
  conversions: {
    id: string;
    timestamp: string;
    type: string;
    amount: number;
    commission: number;
    userId: string;
    userEmail: string;
    userName: string;
  }[];
}

export default function AffiliateStats() {
  const { id } = useParams();
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string>(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [monthlySettlement, setMonthlySettlement] = useState<MonthlySettlement | null>(null);
  const [isLoadingSettlement, setIsLoadingSettlement] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (id) {
      loadStats();
      
      // 30초마다 자동 새로고침
      const interval = setInterval(loadStats, 30000);
      return () => clearInterval(interval);
    }
  }, [id]);

  useEffect(() => {
    if (id && selectedMonth && !isDemoMode) {
      loadMonthlySettlement();
    }
  }, [id, selectedMonth]);

  const loadStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/affiliate/${id}/stats`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Failed to load affiliate stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMonthlySettlement = async () => {
    setIsLoadingSettlement(true);
    try {
      const response = await fetch(`${API_BASE}/affiliate/${id}/monthly/${selectedMonth}`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setMonthlySettlement(data.stats);
      }
    } catch (error) {
      console.error("Failed to load monthly settlement:", error);
    } finally {
      setIsLoadingSettlement(false);
    }
  };

  const updateSettlementStatus = async (status: string) => {
    try {
      const response = await fetch(`${API_BASE}/affiliate/${id}/settlement/${selectedMonth}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success(`정산 상태가 "${status}"로 변경되었습니다`);
        loadMonthlySettlement();
      } else {
        toast.error(data.error || "정산 상태 변경에 실패했습니다");
      }
    } catch (error) {
      console.error("Failed to update settlement status:", error);
      toast.error("정산 상태 변경에 실패했습니다");
    }
  };

  const loadSampleData = () => {
    setIsDemoMode(true);
    const now = new Date();
    setStats({
      affiliate: {
        id: id || "aff_blogger_taro",
        name: "ブロガー太郎",
        email: "taro@example.com",
        status: "active",
        commissionRate: 10,
        createdAt: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString()
      },
      totalClicks: 432,
      totalConversions: 28,
      totalRevenue: 780000,
      conversionRate: "6.48",
      recentClicks: [
        { id: "click_1", timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(), referrer: "https://blog.example.com/instagram-guide", converted: true, conversionId: "conv_1" },
        { id: "click_2", timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(), referrer: "https://blog.example.com/sns-tips", converted: false },
        { id: "click_3", timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(), referrer: "https://twitter.com/blogger_taro", converted: true, conversionId: "conv_2" },
        { id: "click_4", timestamp: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(), referrer: "https://blog.example.com/instagram-guide", converted: false },
        { id: "click_5", timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(), referrer: "https://facebook.com/share", converted: true, conversionId: "conv_3" },
      ],
      recentConversions: [
        { id: "conv_1", timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 35000, userId: "user_001", userEmail: "yamada.taro@example.com", userName: "山田太郎" },
        { id: "conv_2", timestamp: new Date(now.getTime() - 7 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 15000, userId: "user_002", userEmail: "sato.hanako@example.com", userName: "佐藤花子" },
        { id: "conv_3", timestamp: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 50000, userId: "user_003", userEmail: "tanaka.ken@example.com", userName: "田中健" },
        { id: "conv_4", timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 28000, userId: "user_004", userEmail: "suzuki.yuki@example.com", userName: "鈴木ユキ" },
        { id: "conv_5", timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 12000, userId: "user_005", userEmail: "kobayashi.ai@example.com", userName: "小林愛" },
      ]
    });
    
    // 샘플 월별 정산 데이터
    setMonthlySettlement({
      month: selectedMonth,
      conversionsCount: 8,
      totalAmount: 240000,
      totalCommission: 24000,
      status: "pending",
      conversions: [
        { id: "conv_1", timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 35000, commission: 3500, userId: "user_001", userEmail: "yamada.taro@example.com", userName: "山田太郎" },
        { id: "conv_2", timestamp: new Date(now.getTime() - 7 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 15000, commission: 1500, userId: "user_002", userEmail: "sato.hanako@example.com", userName: "佐藤花子" },
        { id: "conv_3", timestamp: new Date(now.getTime() - 20 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 50000, commission: 5000, userId: "user_003", userEmail: "tanaka.ken@example.com", userName: "田中健" },
        { id: "conv_4", timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 28000, commission: 2800, userId: "user_004", userEmail: "suzuki.yuki@example.com", userName: "鈴木ユキ" },
        { id: "conv_5", timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 12000, commission: 1200, userId: "user_005", userEmail: "kobayashi.ai@example.com", userName: "小林愛" },
        { id: "conv_6", timestamp: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 45000, commission: 4500, userId: "user_006", userEmail: "watanabe.ryo@example.com", userName: "渡辺亮" },
        { id: "conv_7", timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 32000, commission: 3200, userId: "user_007", userEmail: "ito.mika@example.com", userName: "伊藤美香" },
        { id: "conv_8", timestamp: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(), type: "purchase", amount: 23000, commission: 2300, userId: "user_008", userEmail: "nakamura.jun@example.com", userName: "中村純" },
      ]
    });
    
    setIsLoading(false);
    setIsLoadingSettlement(false);
    
    // 🎯 자동으로 월별 정산 탭으로 전환
    setActiveTab("settlement");
    
    toast.success("샘플 데이터를 로드했습니다. 월별 정산 탭에서 회원별 결제 내역을 확인하세요!");
  };

  const generateMonthOptions = () => {
    const options = [];
    const now = new Date();
    for (let i = 0; i < 12; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const label = `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
      options.push({ value, label });
    }
    return options;
  };

  const getSettlementStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700 border-green-200">정산완료</Badge>;
      case 'processing':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">정산중</Badge>;
      case 'pending':
      default:
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">미정산</Badge>;
    }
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
        <p className="text-gray-500 mb-4">어필리에이트를 찾을 수 없습니다</p>
        <div className="flex gap-2 justify-center">
          <Link to="/admin/affiliates">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              목록으로 돌아가기
            </Button>
          </Link>
          <Button 
            onClick={loadSampleData} 
            className="bg-blue-600 hover:bg-blue-700"
            aria-label="샘플 데이터를 로드하여 확인하기"
          >
            <Database className="w-4 h-4 mr-2" />
            샘플 데이터 보기
          </Button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div>
        <Link to="/admin/affiliates">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로 돌아가기
          </Button>
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-blue-600">{stats.affiliate.name}</h1>
            <p className="text-gray-600 mt-2">{stats.affiliate.email}</p>
            <div className="mt-2">
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                수수료율: {stats.affiliate.commissionRate}%
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isDemoMode && (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                샘플 데이터
              </Badge>
            )}
            <Button
              onClick={loadSampleData}
              variant="outline"
              size="sm"
            >
              <Database className="w-4 h-4 mr-2" />
              샘플 데이터
            </Button>
            <Badge variant={stats.affiliate.status === "active" ? "default" : "secondary"}>
              {stats.affiliate.status === "active" ? "활성" : "비활성"}
            </Badge>
          </div>
        </div>
      </div>

      {/* 탭 네비게이션 */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-grid">
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="settlement">월별 정산</TabsTrigger>
        </TabsList>

        {/* 개요 탭 */}
        <TabsContent value="overview" className="space-y-6">
          {/* 주요 지표 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-purple-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <MousePointerClick className="w-4 h-4 text-purple-600" />
              총 클릭 수
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600">{stats.totalClicks.toLocaleString()}</div>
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
            <div className="text-2xl text-orange-600">{stats.conversionRate}%</div>
          </CardContent>
        </Card>

        <Card className="border-pink-100">
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-pink-600" />
              총 수익
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-pink-600">¥{stats.totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
          </div>

          {/* 최근 클릭 */}
          <Card>
        <CardHeader>
          <CardTitle className="text-purple-600">최근 클릭 (최근 10개)</CardTitle>
          <CardDescription>어필리에이트 링크 클릭 기록</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.recentClicks.length === 0 ? (
            <p className="text-center text-gray-500 py-8">아직 클릭이 없습니다</p>
          ) : (
            <div className="space-y-3">
              {stats.recentClicks.map((click) => (
                <div
                  key={click.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-xs text-gray-600">{click.id}</code>
                      {click.converted && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          전환됨
                        </Badge>
                      )}
                    </div>
                    {click.referrer && (
                      <div className="text-xs text-gray-500 truncate max-w-md">
                        Referrer: {click.referrer}
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    {formatDate(click.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
          </Card>

          {/* 최근 전환 */}
          <Card>
        <CardHeader>
          <CardTitle className="text-green-600">최근 전환 (최근 10개)</CardTitle>
          <CardDescription>회원가입 및 결제 전환 기록</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.recentConversions.length === 0 ? (
            <p className="text-center text-gray-500 py-8">아직 전환이 없습니다</p>
          ) : (
            <div className="space-y-3">
              {stats.recentConversions.map((conversion) => (
                <div
                  key={conversion.id}
                  className="p-3 rounded-lg border border-gray-200 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">{conversion.id}</code>
                      <Badge variant="secondary" className="text-xs">
                        {conversion.type === "signup" ? "회원가입" : "결제"}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(conversion.timestamp)}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600" />
                      <div>
                        <div className="text-sm text-gray-900">
                          {conversion.userName || '이름 없음'}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {conversion.userEmail || '이메일 없음'}
                        </div>
                      </div>
                    </div>
                    
                    {conversion.amount > 0 && (
                      <div className="text-right">
                        <div className="text-pink-600">
                          ¥{conversion.amount.toLocaleString()}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
          </Card>

          {/* 어필리에이트 정보 */}
          <Card className="border-gray-200 bg-gray-50">
        <CardHeader>
          <CardTitle className="text-gray-700">어필리에이트 정보</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">ID</span>
            <code className="text-xs text-gray-900 bg-white px-2 py-1 rounded">
              {stats.affiliate.id}
            </code>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">등록일</span>
            <span className="text-gray-900">{formatDate(stats.affiliate.createdAt)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">추적 링크</span>
            <code className="text-xs text-blue-600 bg-white px-2 py-1 rounded">
              https://snstomo.jp?ref={stats.affiliate.id}
            </code>
          </div>
        </CardContent>
          </Card>
        </TabsContent>

        {/* 월별 정산 탭 */}
        <TabsContent value="settlement" className="space-y-6">
          {/* 월 선택 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-blue-600 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    월별 정산 내역
                  </CardTitle>
                  <CardDescription>월별 전환 및 수수료 정산 현황</CardDescription>
                </div>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="월 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {generateMonthOptions().map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
          </Card>

          {isLoadingSettlement ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : monthlySettlement ? (
            <>
              {/* 정산 요약 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="border-blue-100">
                  <CardHeader className="pb-3">
                    <CardDescription>정산 상태</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {getSettlementStatusBadge(monthlySettlement.status)}
                  </CardContent>
                </Card>

                <Card className="border-green-100">
                  <CardHeader className="pb-3">
                    <CardDescription>전환 수</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-green-600">{monthlySettlement.conversionsCount}건</div>
                  </CardContent>
                </Card>

                <Card className="border-purple-100">
                  <CardHeader className="pb-3">
                    <CardDescription>총 매출</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-purple-600">¥{monthlySettlement.totalAmount.toLocaleString()}</div>
                  </CardContent>
                </Card>

                <Card className="border-orange-100">
                  <CardHeader className="pb-3">
                    <CardDescription className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      정산 수수료
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl text-orange-600">¥{monthlySettlement.totalCommission.toLocaleString()}</div>
                  </CardContent>
                </Card>
              </div>

              {/* 정산 관리 */}
              <Card className="border-blue-200">
                <CardHeader>
                  <CardTitle>정산 처리</CardTitle>
                  <CardDescription>정산 상태를 변경하고 처리하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {monthlySettlement.settledAt && (
                    <div className="p-3 bg-green-50 rounded-md border border-green-200">
                      <p className="text-sm text-green-700">
                        정산 완료: {formatDate(monthlySettlement.settledAt)}
                      </p>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {monthlySettlement.status !== 'pending' && (
                      <Button
                        onClick={() => updateSettlementStatus('pending')}
                        variant="outline"
                        size="sm"
                      >
                        미정산으로 변경
                      </Button>
                    )}
                    {monthlySettlement.status !== 'processing' && (
                      <Button
                        onClick={() => updateSettlementStatus('processing')}
                        variant="outline"
                        size="sm"
                        className="border-blue-300 text-blue-700 hover:bg-blue-50"
                      >
                        정산중으로 변경
                      </Button>
                    )}
                    {monthlySettlement.status !== 'completed' && (
                      <Button
                        onClick={() => updateSettlementStatus('completed')}
                        className="bg-green-600 hover:bg-green-700"
                        size="sm"
                      >
                        <CreditCard className="w-4 h-4 mr-2" />
                        정산완료 처리
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* 회원별 결제 내역 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-600 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    회원별 결제 내역
                  </CardTitle>
                  <CardDescription>이번 달 발생한 모든 회원 결제 기록 상세</CardDescription>
                </CardHeader>
                <CardContent>
                  {monthlySettlement.conversions.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">이번 달 전환이 없습니다</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b-2 border-gray-300">
                            <th className="text-left p-3 bg-gray-50">결제일시</th>
                            <th className="text-left p-3 bg-gray-50">회원정보</th>
                            <th className="text-left p-3 bg-gray-50">유형</th>
                            <th className="text-right p-3 bg-gray-50">결제금액</th>
                            <th className="text-right p-3 bg-gray-50">수수료</th>
                            <th className="text-left p-3 bg-gray-50">전환ID</th>
                          </tr>
                        </thead>
                        <tbody>
                          {monthlySettlement.conversions.map((conversion, index) => (
                            <tr 
                              key={conversion.id}
                              className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                                index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                              }`}
                            >
                              <td className="p-3">
                                <div className="text-sm text-gray-900">
                                  {new Date(conversion.timestamp).toLocaleDateString('ko-KR', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit'
                                  })}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {new Date(conversion.timestamp).toLocaleTimeString('ko-KR', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </div>
                              </td>
                              <td className="p-3">
                                <div className="flex items-start gap-2">
                                  <User className="w-4 h-4 text-blue-600 mt-0.5" />
                                  <div>
                                    <div className="text-sm text-gray-900">
                                      {conversion.userName || '이름 없음'}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                      <Mail className="w-3 h-3" />
                                      {conversion.userEmail || '이메일 없음'}
                                    </div>
                                    <code className="text-xs text-gray-400">
                                      {conversion.userId || 'ID 없음'}
                                    </code>
                                  </div>
                                </div>
                              </td>
                              <td className="p-3">
                                <Badge 
                                  variant="secondary" 
                                  className={
                                    conversion.type === "signup" 
                                      ? "bg-blue-100 text-blue-700" 
                                      : "bg-green-100 text-green-700"
                                  }
                                >
                                  {conversion.type === "signup" ? "회원가입" : "결제"}
                                </Badge>
                              </td>
                              <td className="p-3 text-right">
                                <div className="text-purple-600">
                                  ¥{conversion.amount.toLocaleString()}
                                </div>
                              </td>
                              <td className="p-3 text-right">
                                <div className="text-orange-600">
                                  ¥{conversion.commission.toLocaleString()}
                                </div>
                              </td>
                              <td className="p-3">
                                <code className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                                  {conversion.id}
                                </code>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="border-t-2 border-gray-300 bg-blue-50">
                            <td colSpan={3} className="p-3 text-right">
                              <strong>합계 ({monthlySettlement.conversions.length}건)</strong>
                            </td>
                            <td className="p-3 text-right">
                              <strong className="text-purple-600">
                                ¥{monthlySettlement.totalAmount.toLocaleString()}
                              </strong>
                            </td>
                            <td className="p-3 text-right">
                              <strong className="text-orange-600">
                                ¥{monthlySettlement.totalCommission.toLocaleString()}
                              </strong>
                            </td>
                            <td className="p-3"></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 mb-4">이번 달 정산 내역이 없습니다</p>
                <Button 
                  onClick={loadSampleData} 
                  className="bg-blue-600 hover:bg-blue-700"
                  aria-label="정산 내역 샘플 데이터 보기"
                >
                  <Database className="w-4 h-4 mr-2" />
                  샘플 데이터 보기
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}