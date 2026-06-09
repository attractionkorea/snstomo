import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Calendar as CalendarComponent } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { 
  Users, 
  Search, 
  TrendingUp, 
  Globe, 
  RefreshCw,
  ExternalLink,
  Calendar,
  Clock,
  ArrowDown,
  MousePointerClick,
  Target,
  Eye,
  TrendingDown,
  Activity,
  Wifi
} from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ConversionData {
  id: string;
  sessionId: string;
  type: 'signup' | 'payment';
  amount: number;
  email: string;
  userId: string;
  timestamp: string;
  date: string;
}

interface VisitorData {
  id: string;
  sessionId: string;
  timestamp: string;
  referrer: string;
  source: string;
  medium: string;
  campaign: string;
  searchEngine: string;
  searchKeyword: string;
  userAgent: string;
  currentUrl: string;
  pathname: string;
  visitCount: number;
  scrollDepth: number;
  timeOnPage: number;
  clickCount?: number;
  lastUpdated: string;
  buttonClicks?: ButtonClickData[];
  totalButtonClicks?: number;
  hasConversion?: boolean;
  conversionType?: 'signup' | 'payment';
  conversionTimestamp?: string;
  conversions?: ConversionData[];
}

interface VisitorStats {
  totalVisitors: number;
  organicSearch: number;
  directTraffic: number;
  referralTraffic: number;
  socialTraffic: number;
  topSources: Array<{ source: string; count: number }>;
  topKeywords: Array<{ keyword: string; count: number }>;
  topPages: Array<{ page: string; count: number }>;
  recentVisitors: VisitorData[];
}

interface ButtonClickData {
  id: string;
  buttonName: string;
  category: string;
  timestamp: string;
  pathname: string;
  url: string;
}

interface DailyStats {
  date: string;
  dateDisplay: string;
  visitors: number;
  bounceRate: number;
  conversionRate: number;
  conversions: number;
  period?: 'current' | 'previous';
  // 🔥 전주 비교 데이터 추가
  prevVisitors?: number;
  prevBounceRate?: number;
  prevConversionRate?: number;
}

// 🔥 유틸리티 함수들 - 컴포넌트 외부로 이동
const formatTime = (seconds: number): string => {
  if (seconds < 60) return `${Math.floor(seconds)}秒`;
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  if (mins < 60) return `${mins}分${secs}秒`;
  const hours = Math.floor(mins / 60);
  const remainMins = mins % 60;
  return `${hours}時間${remainMins}分`;
};

const getMediumBadgeColor = (medium: string): string => {
  switch (medium) {
    case 'organic': return 'bg-green-100 text-green-800';
    case 'cpc': return 'bg-blue-100 text-blue-800';
    case 'referral': return 'bg-purple-100 text-purple-800';
    case 'social': return 'bg-pink-100 text-pink-800';
    case 'email': return 'bg-orange-100 text-orange-800';
    case 'direct': return 'bg-gray-100 text-gray-800';
    default: return 'bg-yellow-100 text-yellow-800';
  }
};

// 🔥 실시간 방문자 카드 컴포넌트 - 최적화됨
const LiveVisitorCard = React.memo(({ visitor }: { visitor: VisitorData }) => {
  try {
    const secondsAgo = Math.floor((new Date().getTime() - new Date(visitor.lastUpdated || visitor.timestamp).getTime()) / 1000);
    const timeAgoText = secondsAgo < 60 
      ? `${secondsAgo}秒前` 
      : `${Math.floor(secondsAgo / 60)}分前`;
    
    return (
      <div className="flex items-center justify-between p-2 bg-white rounded border border-green-100">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className={getMediumBadgeColor(visitor.medium || '') + " text-xs"}>
                {visitor.medium || 'unknown'}
              </Badge>
              {visitor.searchKeyword && (
                <span className="text-xs text-gray-600 truncate">"{visitor.searchKeyword}"</span>
              )}
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {visitor.timeOnPage ? formatTime(visitor.timeOnPage) : '0秒'}
              </span>
              <span className="flex items-center gap-1">
                <ArrowDown className="w-3 h-3" />
                {visitor.scrollDepth || 0}%
              </span>
              <span className="flex items-center gap-1">
                <MousePointerClick className="w-3 h-3" />
                {visitor.clickCount || 0}回
              </span>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500 whitespace-nowrap ml-2">
          {timeAgoText}
        </div>
      </div>
    );
  } catch (error) {
    console.error('LiveVisitorCard render error:', error);
    return null;
  }
});

LiveVisitorCard.displayName = 'LiveVisitorCard';

export default function VisitorAnalytics() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [graphLoading, setGraphLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'today' | 'yesterday' | 'dayBeforeYesterday' | 'week' | 'lastWeek' | 'twoWeeksAgo' | 'custom'>('week');
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [expandedVisitor, setExpandedVisitor] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [liveVisitors, setLiveVisitors] = useState<VisitorData[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // 🔥 안전장치: 컴포넌트 마운트 상태 추적
  const [isMounted, setIsMounted] = useState(true);

  // 🔥 메모이제이션된 포맷 함수들
  const formatDateToISO = useCallback((date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const formatDateDisplay = useCallback((date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
  }, []);

  // 🔥 메모이제이션된 통계 계산 (최근 7일 + 지난 7일 비교)
  const calculateDailyStats = useCallback((visitors: VisitorData[]) => {
    try {
      if (!Array.isArray(visitors)) {
        console.warn('calculateDailyStats: visitors is not an array');
        return [];
      }
      
      const now = new Date();
      const currentWeekMap = new Map<string, { visitors: Set<string>, bounced: number, conversions: number }>();
      const previousWeekMap = new Map<string, { visitors: Set<string>, bounced: number, conversions: number }>();
    
    // 최근 7일간 초기화 (0-6일 전)
    for (let i = 6; i >= 0; i--) {
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() - i);
      const dateStr = targetDate.toISOString().split('T')[0];
      currentWeekMap.set(dateStr, { visitors: new Set(), bounced: 0, conversions: 0 });
    }
    
    // 지난 7일간 초기화 (7-13일 전)
    for (let i = 13; i >= 7; i--) {
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() - i);
      const dateStr = targetDate.toISOString().split('T')[0];
      previousWeekMap.set(dateStr, { visitors: new Set(), bounced: 0, conversions: 0 });
    }
    
    // 방문자 데이터 집계
    visitors.forEach(visitor => {
      if (!visitor.date) return;
      
      const currentData = currentWeekMap.get(visitor.date);
      const previousData = previousWeekMap.get(visitor.date);
      
      if (currentData) {
        currentData.visitors.add(visitor.sessionId);
        if ((visitor.timeOnPage || 0) <= 30 || (visitor.scrollDepth || 0) <= 20) {
          currentData.bounced++;
        }
        if (visitor.hasConversion && visitor.conversions) {
          currentData.conversions += visitor.conversions.length;
        }
      }
      
      if (previousData) {
        previousData.visitors.add(visitor.sessionId);
        if ((visitor.timeOnPage || 0) <= 30 || (visitor.scrollDepth || 0) <= 20) {
          previousData.bounced++;
        }
        if (visitor.hasConversion && visitor.conversions) {
          previousData.conversions += visitor.conversions.length;
        }
      }
    });
    
    // 결과 생성 - 최근 7일만 반환하되, 이전 데이터와 비교용 정보 포함
    const result: DailyStats[] = [];
    let dayIndex = 0;
    
    currentWeekMap.forEach((data, dateStr) => {
      const date = new Date(dateStr);
      const totalVisitors = data.visitors.size;
      const bounceRate = totalVisitors > 0 ? (data.bounced / totalVisitors) * 100 : 0;
      const conversionRate = totalVisitors > 0 ? (data.conversions / totalVisitors) * 100 : 0;
      
      // 동일한 요일의 지난주 데이터 찾기
      const previousWeekDate = new Date(now);
      previousWeekDate.setDate(now.getDate() - 7 - (6 - dayIndex));
      const prevDateStr = previousWeekDate.toISOString().split('T')[0];
      const prevData = previousWeekMap.get(prevDateStr);
      
      let prevVisitors = 0;
      let prevBounceRate = 0;
      let prevConversionRate = 0;
      
      if (prevData) {
        prevVisitors = prevData.visitors.size;
        prevBounceRate = prevVisitors > 0 ? (prevData.bounced / prevVisitors) * 100 : 0;
        prevConversionRate = prevVisitors > 0 ? (prevData.conversions / prevVisitors) * 100 : 0;
      }
      
      result.push({
        date: dateStr,
        dateDisplay: `${date.getMonth() + 1}/${date.getDate()}`,
        visitors: totalVisitors,
        bounceRate: parseFloat(bounceRate.toFixed(1)),
        conversionRate: parseFloat(conversionRate.toFixed(1)),
        conversions: data.conversions,
        period: 'current',
        // 🔥 전주 비교 데이터 포함
        prevVisitors: prevVisitors,
        prevBounceRate: parseFloat(prevBounceRate.toFixed(1)),
        prevConversionRate: parseFloat(prevConversionRate.toFixed(1))
      });
      
      dayIndex++;
    });
    
    return result.sort((a, b) => a.date.localeCompare(b.date));
    } catch (error) {
      console.error('calculateDailyStats error:', error);
      return [];
    }
  }, []);

  // 🔥 메모이제이션된 방문자 상세 데이터 로드
  const loadVisitorDetails = useCallback(async (sessionId: string) => {
    if (!stats) return;
    
    const visitorIndex = stats.recentVisitors.findIndex(v => v.sessionId === sessionId);
    if (visitorIndex === -1) return;
    
    const visitor = stats.recentVisitors[visitorIndex];
    
    // 이미 로드된 경우 스킵
    if (visitor.buttonClicks && visitor.buttonClicks.length > 0) return;
    if (visitor.conversions && visitor.conversions.length > 0) return;
    
    let updatedVisitor = { ...visitor };
    
    // 버튼 클릭 데이터 가져오기
    try {
      const clicksResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/button/session/${sessionId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      
      if (clicksResponse.ok) {
        const clicksData = await clicksResponse.json();
        if (clicksData.success) {
          updatedVisitor.buttonClicks = clicksData.clicks || [];
          updatedVisitor.totalButtonClicks = clicksData.totalClicks || 0;
        }
      }
    } catch (err) {
      console.log('Failed to fetch button clicks for session:', sessionId);
    }
    
    // 컨버전 데이터 가져오기
    try {
      const conversionResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/conversion/session/${sessionId}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );
      
      if (conversionResponse.ok) {
        const conversionData = await conversionResponse.json();
        if (conversionData.success && conversionData.conversions && conversionData.conversions.length > 0) {
          updatedVisitor.hasConversion = true;
          updatedVisitor.conversions = conversionData.conversions;
          const latestConversion = conversionData.conversions[0];
          updatedVisitor.conversionType = latestConversion.type;
          updatedVisitor.conversionTimestamp = latestConversion.timestamp;
        }
      }
    } catch (err) {
      console.log('Failed to fetch conversions for session:', sessionId);
    }
    
    // 상태 업데이트
    const newVisitors = [...stats.recentVisitors];
    newVisitors[visitorIndex] = updatedVisitor;
    setStats({
      ...stats,
      recentVisitors: newVisitors
    });
  }, [stats]);

  // 🔥 메모이제이션된 실시간 접속자 업데이트 (경량)
  const fetchLiveVisitors = useCallback(async () => {
    try {
      const visitorUrl = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor/stats?filter=today`;
      
      const visitorResponse = await fetch(visitorUrl, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      if (!visitorResponse.ok) {
        console.log('Live visitors fetch failed:', visitorResponse.status);
        return;
      }
      
      const data = await visitorResponse.json();
      
      if (!data.success) {
        console.log('Live visitors data not successful');
        return;
      }
      
      {
          const visitors = data.stats?.recentVisitors || [];
          
          // 중복 제거
          const uniqueVisitors = visitors.filter((visitor: VisitorData, index: number, self: VisitorData[]) => 
            index === self.findIndex((v) => v.sessionId === visitor.sessionId)
          );
          
          // 실시간 접속자 필터링 (최근 5분 이내)
          const now = new Date();
          const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
          const activeVisitors = uniqueVisitors.filter((visitor: VisitorData) => {
            const lastActivity = new Date(visitor.lastUpdated || visitor.timestamp);
            return lastActivity >= fiveMinutesAgo;
          }).sort((a: VisitorData, b: VisitorData) => {
            const aTime = new Date(a.lastUpdated || a.timestamp).getTime();
            const bTime = new Date(b.lastUpdated || b.timestamp).getTime();
            return bTime - aTime;
          });
          
          setLiveVisitors(activeVisitors);
      }
    } catch (error) {
      console.log("Live visitors update failed");
    }
  }, []);

  // 🔥 메모이제이션된 통계 fetch
  const fetchStats = useCallback(async () => {
    if (!isMounted) return; // 언마운트된 경우 실행 안 함
    
    setLoading(true);
    setGraphLoading(true);
    setError(null);
    try {
      let visitorUrl = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca/track/visitor/stats?filter=${filter}`;
      
      // カスタム期間の場合、日付パラメータを追加
      if (filter === 'custom' && startDate && endDate) {
        const start = formatDateToISO(startDate);
        const end = formatDateToISO(endDate);
        visitorUrl += `&startDate=${start}&endDate=${end}`;
      }
      
      const visitorResponse = await fetch(visitorUrl, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      if (!visitorResponse.ok) {
        const errorText = await visitorResponse.text().catch(() => 'Unknown error');
        throw new Error(`サーバーエラー (${visitorResponse.status}): ${errorText}`);
      }
      
      const data = await visitorResponse.json();
      
      if (!data.success) {
        throw new Error(data.error || 'データの取得に失敗しました');
      }
      
      {
          const visitors = data.stats?.recentVisitors || [];
          
          // 중복 제거: sessionId 기준으로 unique한 방문자만 유지
          const uniqueVisitors = visitors.filter((visitor: VisitorData, index: number, self: VisitorData[]) => 
            index === self.findIndex((v) => v.sessionId === visitor.sessionId)
          );
          
          // 🔥 실시간 접속자 필터링 (최근 5분 이내 활동)
          const now = new Date();
          const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000);
          const activeVisitors = uniqueVisitors.filter((visitor: VisitorData) => {
            const lastActivity = new Date(visitor.lastUpdated || visitor.timestamp);
            return lastActivity >= fiveMinutesAgo;
          }).sort((a: VisitorData, b: VisitorData) => {
            const aTime = new Date(a.lastUpdated || a.timestamp).getTime();
            const bTime = new Date(b.lastUpdated || b.timestamp).getTime();
            return bTime - aTime; // 최근 활동 순
          });
          
          setLiveVisitors(activeVisitors);
          
          // 🔥 14일 통계 계산 (최근 7일 + 지난 7일 비교)
          const calculatedDailyStats = calculateDailyStats(uniqueVisitors);
          setDailyStats(calculatedDailyStats);
          setGraphLoading(false);
          
          // 🔥 성능 대폭 개선: 상세 데이터는 로드하지 않고 기본 정보만 표시
          // 사용자가 "詳細" 버튼을 클릭할 때만 해당 방문자의 상세 데이터 로드
          setStats({
            ...data.stats,
            recentVisitors: uniqueVisitors
          });
      }
    } catch (error) {
      console.error("統計の取得に失敗しました:", error);
      if (!isMounted) return;
      setError(error instanceof Error ? error.message : '데이터 로드 중 오류가 발생했습니다');
    } finally {
      if (isMounted) {
        setLoading(false);
        setGraphLoading(false);
      }
    }
  }, [filter, startDate, endDate, formatDateToISO, calculateDailyStats, isMounted]);

  useEffect(() => {
    setIsMounted(true);
    fetchStats();
    
    // 🔥 Cleanup: 언마운트 시 isMounted를 false로 설정
    return () => {
      setIsMounted(false);
    };
  }, [fetchStats, currentPage]);

  const handleCustomDateApply = useCallback(() => {
    if (startDate && endDate) {
      setFilter('custom');
    }
  }, [startDate, endDate]);

  const formatTimestamp = useCallback((timestamp: string) => {
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
  }, []);

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="text-red-600 mb-4">エラーが発生しました</div>
        <div className="text-gray-500 text-sm mb-4">{error}</div>
        <Button onClick={fetchStats}>再試行</Button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-20 text-gray-500">
        データがありません
        <div className="mt-4">
          <Button onClick={fetchStats}>データを読み込む</Button>
        </div>
      </div>
    );
  }

  // 🔥 메모이제이션된 페이지네이션 계산
  const totalPages = useMemo(() => {
    if (!stats || !stats.recentVisitors || !Array.isArray(stats.recentVisitors)) return 1;
    return Math.ceil(stats.recentVisitors.length / itemsPerPage);
  }, [stats]);
  
  const paginatedVisitors = useMemo(() => {
    if (!stats || !stats.recentVisitors || !Array.isArray(stats.recentVisitors)) return [];
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return stats.recentVisitors.slice(startIndex, endIndex);
  }, [stats, currentPage]);

  // 🔥 메모이제이션된 평균 통계 계산 (이번 주 vs 지난 주)
  const weeklyStats = useMemo(() => {
    if (dailyStats.length === 0) {
      return {
        avgVisitors: 0,
        avgBounceRate: 0,
        avgConversionRate: 0,
        prevAvgVisitors: 0,
        prevAvgBounceRate: 0,
        prevAvgConversionRate: 0,
        visitorChange: 0,
        bounceRateChange: 0,
        conversionRateChange: 0
      };
    }

    const avgVisitors = Math.round(
      dailyStats.reduce((sum, d) => sum + d.visitors, 0) / dailyStats.length
    );
    const avgBounceRate = parseFloat(
      (dailyStats.reduce((sum, d) => sum + d.bounceRate, 0) / dailyStats.length).toFixed(1)
    );
    const avgConversionRate = parseFloat(
      (dailyStats.reduce((sum, d) => sum + d.conversionRate, 0) / dailyStats.length).toFixed(1)
    );

    const prevAvgVisitors = Math.round(
      dailyStats.reduce((sum, d) => sum + (d.prevVisitors || 0), 0) / dailyStats.length
    );
    const prevAvgBounceRate = parseFloat(
      (dailyStats.reduce((sum, d) => sum + (d.prevBounceRate || 0), 0) / dailyStats.length).toFixed(1)
    );
    const prevAvgConversionRate = parseFloat(
      (dailyStats.reduce((sum, d) => sum + (d.prevConversionRate || 0), 0) / dailyStats.length).toFixed(1)
    );

    return {
      avgVisitors,
      avgBounceRate,
      avgConversionRate,
      prevAvgVisitors,
      prevAvgBounceRate,
      prevAvgConversionRate,
      visitorChange: prevAvgVisitors > 0 ? ((avgVisitors - prevAvgVisitors) / prevAvgVisitors * 100) : 0,
      bounceRateChange: prevAvgBounceRate > 0 ? ((avgBounceRate - prevAvgBounceRate) / prevAvgBounceRate * 100) : 0,
      conversionRateChange: prevAvgConversionRate > 0 ? ((avgConversionRate - prevAvgConversionRate) / prevAvgConversionRate * 100) : 0
    };
  }, [dailyStats]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* ヘッダー */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl text-gray-900 mb-1">訪問者分析</h2>
            <p className="text-xs sm:text-sm text-gray-500">
              サイトへの訪問者とトラフィックソースを追跡
            </p>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={fetchStats} 
            className="w-full sm:w-auto text-sm"
            aria-label="방문자 분석 데이터 새로고침하기"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            更新
          </Button>
        </div>

        {/* フィルター */}
        <div className="flex flex-col gap-2">
          {/* 第1行: 基本期間 */}
          <div className="grid grid-cols-4 gap-1 bg-gray-100 rounded-lg p-1">
            <Button
              size="sm"
              variant={filter === 'all' ? 'default' : 'ghost'}
              onClick={() => setFilter('all')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              全期間
            </Button>
            <Button
              size="sm"
              variant={filter === 'today' ? 'default' : 'ghost'}
              onClick={() => setFilter('today')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              今日
            </Button>
            <Button
              size="sm"
              variant={filter === 'yesterday' ? 'default' : 'ghost'}
              onClick={() => setFilter('yesterday')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              昨日
            </Button>
            <Button
              size="sm"
              variant={filter === 'dayBeforeYesterday' ? 'default' : 'ghost'}
              onClick={() => setFilter('dayBeforeYesterday')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              一昨日
            </Button>
          </div>

          {/* 第2行: 週間期間 */}
          <div className="grid grid-cols-3 gap-1 bg-gray-100 rounded-lg p-1">
            <Button
              size="sm"
              variant={filter === 'week' ? 'default' : 'ghost'}
              onClick={() => setFilter('week')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              今週
            </Button>
            <Button
              size="sm"
              variant={filter === 'lastWeek' ? 'default' : 'ghost'}
              onClick={() => setFilter('lastWeek')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              先週
            </Button>
            <Button
              size="sm"
              variant={filter === 'twoWeeksAgo' ? 'default' : 'ghost'}
              onClick={() => setFilter('twoWeeksAgo')}
              className="text-xs sm:text-sm px-1 sm:px-3"
            >
              先々週
            </Button>
          </div>

          {/* カスタム期間選択 */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex items-center gap-2 flex-1">
              <Popover>
                <PopoverTrigger asChild>
                  <Button size="sm" variant="outline" className="gap-2 flex-1 text-xs sm:text-sm">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {startDate ? formatDateDisplay(startDate) : '開始日'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <span className="text-gray-500 text-xs sm:text-sm">〜</span>

              <Popover>
                <PopoverTrigger asChild>
                  <Button size="sm" variant="outline" className="gap-2 flex-1 text-xs sm:text-sm">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {endDate ? formatDateDisplay(endDate) : '終了日'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    disabled={(date) => startDate ? date < startDate : false}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleCustomDateApply}
                disabled={!startDate || !endDate}
                variant={filter === 'custom' ? 'default' : 'outline'}
                className="flex-1 sm:flex-none text-xs sm:text-sm"
              >
                適用
              </Button>

              {filter === 'custom' && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setFilter('all');
                    setStartDate(undefined);
                    setEndDate(undefined);
                  }}
                  className="flex-1 sm:flex-none text-xs sm:text-sm"
                >
                  クリア
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 最近 7日間 vs 先週 比較グラフ */}
      {graphLoading ? (
        <Card className="p-4 sm:p-5 lg:p-6">
          <div className="flex items-center justify-center h-80 sm:h-96">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </Card>
      ) : dailyStats.length > 0 ? (
        <div className="space-y-4">
          {/* 🔥 訪問者数の比較グラフ (今週 vs 先週) */}
          <Card className="p-4 sm:p-5 lg:p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm sm:text-base text-gray-900 flex items-center gap-2 font-semibold">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                最近7日間のトレンド（先週比較）
              </h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">訪問者数・離脱率・転換率を先週と比較</p>
            <div className="h-72 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="dateDisplay" 
                    tick={{ fontSize: 11 }}
                    stroke="#6b7280"
                  />
                  <YAxis 
                    yAxisId="left"
                    tick={{ fontSize: 11 }}
                    stroke="#6b7280"
                    label={{ value: '訪問者数', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 11 }}
                    stroke="#6b7280"
                    label={{ value: '率 (%)', angle: 90, position: 'insideRight', style: { fontSize: 11 } }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '11px',
                      padding: '8px'
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '11px' }}
                  />
                  {/* 今週のデータ */}
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="visitors" 
                    stroke="#2563eb" 
                    strokeWidth={2.5}
                    name="訪問者数（今週）"
                    dot={{ fill: '#2563eb', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  {/* 先週のデータ */}
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="prevVisitors" 
                    stroke="#94a3b8" 
                    strokeWidth={2}
                    name="訪問者数（先週）"
                    dot={{ fill: '#94a3b8', r: 3 }}
                    strokeDasharray="3 3"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="bounceRate" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    name="離脱率（今週）"
                    dot={{ fill: '#ef4444', r: 3 }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="prevBounceRate" 
                    stroke="#fca5a5" 
                    strokeWidth={1.5}
                    name="離脱率（先週）"
                    dot={{ fill: '#fca5a5', r: 2 }}
                    strokeDasharray="3 3"
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="conversionRate" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="転換率（今週）"
                    dot={{ fill: '#10b981', r: 3 }}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="prevConversionRate" 
                    stroke="#86efac" 
                    strokeWidth={1.5}
                    name="転換率（先週）"
                    dot={{ fill: '#86efac', r: 2 }}
                    strokeDasharray="3 3"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* 🔥 主要指標サマリー (先週比較付き) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <Card className="p-3 sm:p-4">
              <div className="text-xs text-gray-600 mb-1">平均訪問者/日</div>
              <div className="flex items-end gap-2">
                <div className="text-lg sm:text-2xl text-blue-600 font-semibold">
                  {weeklyStats.avgVisitors}
                </div>
                {weeklyStats.visitorChange !== 0 && (
                  <div className={`flex items-center gap-1 text-xs mb-0.5 ${
                    weeklyStats.visitorChange > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {weeklyStats.visitorChange > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{Math.abs(weeklyStats.visitorChange).toFixed(1)}%</span>
                  </div>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                最近7日間 {weeklyStats.prevAvgVisitors > 0 && `(先週: ${weeklyStats.prevAvgVisitors})`}
              </div>
            </Card>
            <Card className="p-3 sm:p-4">
              <div className="text-xs text-gray-600 mb-1">平均離脱率</div>
              <div className="flex items-end gap-2">
                <div className="text-lg sm:text-2xl text-red-600 font-semibold">
                  {weeklyStats.avgBounceRate}%
                </div>
                {weeklyStats.bounceRateChange !== 0 && (
                  <div className={`flex items-center gap-1 text-xs mb-0.5 ${
                    weeklyStats.bounceRateChange < 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {weeklyStats.bounceRateChange < 0 ? (
                      <TrendingDown className="w-3 h-3" />
                    ) : (
                      <TrendingUp className="w-3 h-3" />
                    )}
                    <span>{Math.abs(weeklyStats.bounceRateChange).toFixed(1)}%</span>
                  </div>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                最近7日間 {weeklyStats.prevAvgBounceRate > 0 && `(先週: ${weeklyStats.prevAvgBounceRate}%)`}
              </div>
            </Card>
            <Card className="p-3 sm:p-4">
              <div className="text-xs text-gray-600 mb-1">平均転換率</div>
              <div className="flex items-end gap-2">
                <div className="text-lg sm:text-2xl text-green-600 font-semibold">
                  {weeklyStats.avgConversionRate}%
                </div>
                {weeklyStats.conversionRateChange !== 0 && (
                  <div className={`flex items-center gap-1 text-xs mb-0.5 ${
                    weeklyStats.conversionRateChange > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {weeklyStats.conversionRateChange > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{Math.abs(weeklyStats.conversionRateChange).toFixed(1)}%</span>
                  </div>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                最近7日間 {weeklyStats.prevAvgConversionRate > 0 && `(先週: ${weeklyStats.prevAvgConversionRate}%)`}
              </div>
            </Card>
          </div>
        </div>
      ) : null}

      {/* 🔥 実時間接続者カード */}
      <Card className="p-4 sm:p-5 lg:p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Wifi className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h3 className="text-sm sm:text-base text-gray-900 font-semibold">リアルタイム接続者</h3>
              <p className="text-xs text-gray-600">最近5分以内のアクティビティ</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="ghost"
              onClick={fetchLiveVisitors}
              className="h-8 px-2"
              aria-label="実時間接続者を更新"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
            <div className="text-2xl sm:text-3xl font-bold text-green-600">{liveVisitors.length}</div>
          </div>
        </div>
        
        {liveVisitors.length > 0 ? (
          <>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {liveVisitors.slice(0, 10).map((visitor) => (
                <LiveVisitorCard 
                  key={visitor.sessionId} 
                  visitor={visitor}
                />
              ))}
            </div>
            
            {liveVisitors.length > 10 && (
              <div className="text-center text-xs text-gray-500 mt-3">
                他 {liveVisitors.length - 10}人がアクティブ
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8 text-gray-500 text-sm">
            現在アクティブな訪問者はいません
          </div>
        )}
      </Card>

      {/* 統計カード */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
        <Card className="p-3 sm:p-4 lg:p-6">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <div className="text-[10px] sm:text-xs lg:text-sm text-gray-600 leading-tight">総訪問者数</div>
            <Users className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-blue-600 flex-shrink-0" />
          </div>
          <div className="text-gray-900 text-base sm:text-lg lg:text-2xl font-semibold">{stats.totalVisitors.toLocaleString()}</div>
        </Card>

        <Card className="p-3 sm:p-4 lg:p-6">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <div className="text-[10px] sm:text-xs lg:text-sm text-gray-600 leading-tight">自然検索</div>
            <Search className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-green-600 flex-shrink-0" />
          </div>
          <div className="text-gray-900 text-base sm:text-lg lg:text-2xl font-semibold">{stats.organicSearch.toLocaleString()}</div>
          <div className="text-[9px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
            {stats.totalVisitors > 0 
              ? `${((stats.organicSearch / stats.totalVisitors) * 100).toFixed(1)}%`
              : '0%'
            }
          </div>
        </Card>

        <Card className="p-3 sm:p-4 lg:p-6">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <div className="text-[10px] sm:text-xs lg:text-sm text-gray-600 leading-tight">直接流入</div>
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-gray-600 flex-shrink-0" />
          </div>
          <div className="text-gray-900 text-base sm:text-lg lg:text-2xl font-semibold">{stats.directTraffic.toLocaleString()}</div>
          <div className="text-[9px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
            {stats.totalVisitors > 0 
              ? `${((stats.directTraffic / stats.totalVisitors) * 100).toFixed(1)}%`
              : '0%'
            }
          </div>
        </Card>

        <Card className="p-3 sm:p-4 lg:p-6">
          <div className="flex items-center justify-between mb-1 sm:mb-2">
            <div className="text-[10px] sm:text-xs lg:text-sm text-gray-600 leading-tight">参照元</div>
            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-purple-600 flex-shrink-0" />
          </div>
          <div className="text-gray-900 text-base sm:text-lg lg:text-2xl font-semibold">{stats.referralTraffic.toLocaleString()}</div>
          <div className="text-[9px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
            {stats.totalVisitors > 0 
              ? `${((stats.referralTraffic / stats.totalVisitors) * 100).toFixed(1)}%`
              : '0%'
            }
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
        {/* トップ検索キーワード */}
        <Card className="p-4 sm:p-5 lg:p-6">
          <h3 className="text-sm sm:text-base text-gray-900 mb-3 sm:mb-4 flex items-center gap-2 font-semibold">
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            検索キーワード TOP 10
          </h3>
          {stats.topKeywords.length > 0 ? (
            <div className="space-y-2 sm:space-y-3">
              {stats.topKeywords.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-1.5 sm:py-0">
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className="text-xs sm:text-sm text-gray-500 w-5 sm:w-6 flex-shrink-0">{index + 1}</div>
                    <div className="text-xs sm:text-sm text-gray-900 truncate flex-1">
                      {item.keyword || '(キーワードなし)'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <Badge variant="secondary" className="text-xs">{item.count}</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 sm:py-8 text-gray-500 text-xs sm:text-sm">
              検索キーワードのデータがありません
            </div>
          )}
        </Card>

        {/* トップ流入元 */}
        <Card className="p-4 sm:p-5 lg:p-6">
          <h3 className="text-sm sm:text-base text-gray-900 mb-3 sm:mb-4 flex items-center gap-2 font-semibold">
            <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            流入元 TOP 10
          </h3>
          {stats.topSources.length > 0 ? (
            <div className="space-y-2 sm:space-y-3">
              {stats.topSources.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-1.5 sm:py-0">
                  <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                    <div className="text-xs sm:text-sm text-gray-500 w-5 sm:w-6 flex-shrink-0">{index + 1}</div>
                    <div className="text-xs sm:text-sm text-gray-900 truncate flex-1">
                      {item.source}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <Badge variant="secondary" className="text-xs">{item.count}</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 sm:py-8 text-gray-500 text-xs sm:text-sm">
              流入元のデータがありません
            </div>
          )}
        </Card>
      </div>

      {/* 最近の訪問者 */}
      <Card className="p-3 sm:p-4 lg:p-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="text-sm sm:text-base text-gray-900 flex items-center gap-2 font-semibold">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            最近の訪問者
          </h3>
          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="text-xs"
              >
                前へ
              </Button>
              <span className="text-xs text-gray-600">
                {currentPage} / {totalPages}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="text-xs"
              >
                次へ
              </Button>
            </div>
          )}
        </div>
        
        {/* デスクトップビュー: テーブル */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left text-gray-600 pb-3 pr-4">時刻</th>
                <th className="text-left text-gray-600 pb-3 pr-4">再訪問</th>
                <th className="text-left text-gray-600 pb-3 pr-4">滞在時間</th>
                <th className="text-left text-gray-600 pb-3 pr-4">スクロール</th>
                <th className="text-left text-gray-600 pb-3 pr-4">クリック数</th>
                <th className="text-left text-gray-600 pb-3 pr-4">コンバージョン</th>
                <th className="text-left text-gray-600 pb-3 pr-4">流入元</th>
                <th className="text-left text-gray-600 pb-3 pr-4">メディア</th>
                <th className="text-left text-gray-600 pb-3 pr-4">キーワード</th>
                <th className="text-left text-gray-600 pb-3">アクション</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedVisitors.map((visitor, index) => (
                <React.Fragment key={`${visitor.sessionId}-${index}`}>
                  <tr className="hover:bg-gray-50">
                    <td className="py-3 pr-4">
                      <div className="text-gray-900 text-xs">
                        {formatTimestamp(visitor.timestamp)}
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      {visitor.visitCount > 1 ? (
                        <Badge variant="secondary" className="text-xs">
                          {visitor.visitCount}回目
                        </Badge>
                      ) : (
                        <span className="text-gray-400 text-xs">初回</span>
                      )}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1 text-purple-600">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">
                          {visitor.timeOnPage ? formatTime(visitor.timeOnPage) : '-'}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1 text-orange-600">
                        <ArrowDown className="w-3 h-3" />
                        <span className="text-xs">
                          {visitor.scrollDepth || 0}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-1">
                        <MousePointerClick className="w-3 h-3 text-blue-600" />
                        <span className="text-xs text-blue-600">
                          {visitor.clickCount || visitor.totalButtonClicks || 0}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      {visitor.hasConversion ? (
                        <div className="flex flex-col gap-1">
                          <Badge className="bg-green-100 text-green-800 text-xs">
                            {visitor.conversionType === 'signup' ? '✓ 登録' : '✓ 決済'}
                          </Badge>
                          {visitor.conversions && visitor.conversions.length > 1 && (
                            <span className="text-[10px] text-gray-500">
                              {visitor.conversions.length}件
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                    <td className="py-3 pr-4">
                      <div className="text-gray-900 truncate max-w-[120px] text-xs" title={visitor.source || '-'}>
                        {visitor.source || '-'}
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <Badge className={getMediumBadgeColor(visitor.medium) + " text-xs"}>
                        {visitor.medium || 'unknown'}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="text-gray-700 truncate max-w-[150px] text-xs" title={visitor.searchKeyword || visitor.term || '-'}>
                        {visitor.searchKeyword || visitor.term || (
                          <span className="text-gray-400">-</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={async () => {
                          if (expandedVisitor === visitor.id) {
                            setExpandedVisitor(null);
                          } else {
                            setExpandedVisitor(visitor.id);
                            // 🔥 상세 데이터 로드 (클릭 시에만)
                            await loadVisitorDetails(visitor.sessionId);
                          }
                        }}
                        className="h-6 px-2 text-xs"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        {expandedVisitor === visitor.id ? '閉じる' : '詳細'}
                      </Button>
                    </td>
                  </tr>
                  {expandedVisitor === visitor.id && (visitor.buttonClicks && visitor.buttonClicks.length > 0 || visitor.conversions && visitor.conversions.length > 0) && (
                    <tr>
                      <td colSpan={9} className="py-3 px-4 bg-blue-50">
                        <div className="space-y-4">
                          {/* コンバージョン情報 */}
                          {visitor.conversions && visitor.conversions.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-sm text-gray-900 mb-2 flex items-center gap-2">
                                <Target className="w-4 h-4 text-green-600" />
                                <span>コンバージョン ({visitor.conversions.length}件)</span>
                              </div>
                              <div className="grid grid-cols-1 gap-2">
                                {visitor.conversions.map((conversion, index) => (
                                  <div key={conversion.id} className="bg-white p-3 rounded border border-green-200 text-xs">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <span className="text-gray-500">#{index + 1}</span>
                                        <Badge className="bg-green-100 text-green-800 text-xs">
                                          {conversion.type === 'signup' ? '会員登録' : '決済'}
                                        </Badge>
                                        {conversion.type === 'payment' && conversion.amount > 0 && (
                                          <span className="text-green-700">¥{conversion.amount.toLocaleString()}</span>
                                        )}
                                        {conversion.email && (
                                          <span className="text-gray-600">{conversion.email}</span>
                                        )}
                                      </div>
                                      <div className="flex items-center gap-2 text-gray-500">
                                        <span>{formatTimestamp(conversion.timestamp)}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* ボタンクリック情報 */}
                          {visitor.buttonClicks && visitor.buttonClicks.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-sm text-gray-900 mb-2">
                                🖱️ クリックしたボタン ({visitor.buttonClicks.length}件)
                              </div>
                              <div className="grid grid-cols-1 gap-2">
                                {visitor.buttonClicks.map((click, index) => (
                                  <div key={click.id} className="bg-white p-2 rounded border border-blue-200 text-xs">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <span className="text-gray-500">#{index + 1}</span>
                                        <span className="text-blue-600">{click.buttonName}</span>
                                        <Badge variant="outline" className="text-xs">
                                          {click.category}
                                        </Badge>
                                      </div>
                                      <div className="flex items-center gap-2 text-gray-500">
                                        <span>{click.pathname}</span>
                                        <span>•</span>
                                        <span>{formatTimestamp(click.timestamp)}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* モバイルビュー: カードリスト */}
        <div className="lg:hidden space-y-3">
          {paginatedVisitors.map((visitor, index) => (
            <div key={`mobile-${visitor.sessionId}-${index}`} className="border border-gray-200 rounded-lg p-3 space-y-2.5">
              {/* ヘッダー行 */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] text-gray-500 mb-1.5">
                    {formatTimestamp(visitor.timestamp)}
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge className={getMediumBadgeColor(visitor.medium) + " text-[10px] px-2 py-0.5"}>
                      {visitor.medium || 'unknown'}
                    </Badge>
                    {visitor.visitCount > 1 ? (
                      <Badge variant="secondary" className="text-[10px] px-2 py-0.5">
                        {visitor.visitCount}回目
                      </Badge>
                    ) : (
                      <span className="text-gray-400 text-[10px]">初回</span>
                    )}
                  </div>
                </div>
              </div>

              {/* 統計グリッド */}
              <div className="grid grid-cols-4 gap-2">
                <div className="flex flex-col items-center justify-center p-2.5 bg-purple-50 rounded">
                  <Clock className="w-4 h-4 text-purple-600 mb-1" />
                  <span className="text-[11px] text-purple-600 font-medium">
                    {visitor.timeOnPage ? formatTime(visitor.timeOnPage) : '-'}
                  </span>
                  <span className="text-[10px] text-gray-500 mt-0.5">滞在</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2.5 bg-orange-50 rounded">
                  <ArrowDown className="w-4 h-4 text-orange-600 mb-1" />
                  <span className="text-[11px] text-orange-600 font-medium">
                    {visitor.scrollDepth || 0}%
                  </span>
                  <span className="text-[9px] text-gray-500 mt-0.5">スクロール</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2.5 bg-blue-50 rounded">
                  <MousePointerClick className="w-4 h-4 text-blue-600 mb-1" />
                  <span className="text-[11px] text-blue-600 font-medium">
                    {visitor.clickCount || visitor.totalButtonClicks || 0}
                  </span>
                  <span className="text-[9px] text-gray-500 mt-0.5">クリック</span>
                </div>
                {visitor.hasConversion && (
                  <div className="flex flex-col items-center justify-center p-2.5 bg-green-50 rounded">
                    <Target className="w-4 h-4 text-green-600 mb-1" />
                    <Badge className="bg-green-100 text-green-800 text-[10px] px-1.5 py-0.5">
                      {visitor.conversionType === 'signup' ? '登録' : '決済'}
                    </Badge>
                  </div>
                )}
              </div>

              {/* 流入元 & キーワード */}
              <div className="space-y-1">
                <div className="text-[11px]">
                  <span className="text-gray-500">流入元: </span>
                  <span className="text-gray-900 break-all font-medium">{visitor.source || '-'}</span>
                </div>
                {(visitor.searchKeyword || visitor.term) && (
                  <div className="text-[11px]">
                    <span className="text-gray-500">🔍 キーワード: </span>
                    <span className="text-blue-600 break-all font-medium">
                      {visitor.searchKeyword || visitor.term}
                    </span>
                  </div>
                )}
              </div>

              {/* 詳細ボタン */}
              <div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    if (expandedVisitor === visitor.id) {
                      setExpandedVisitor(null);
                    } else {
                      setExpandedVisitor(visitor.id);
                      // 🔥 상세 데이터 로드 (클릭 시에만)
                      await loadVisitorDetails(visitor.sessionId);
                    }
                  }}
                  className="w-full text-[11px] h-8"
                >
                  <Eye className="w-3 h-3 mr-1.5" />
                  {expandedVisitor === visitor.id ? 'クリック詳細を閉じる' : 'クリック詳細を表示'}
                </Button>
                  
                {/* 展開されたクリック詳細 */}
                {expandedVisitor === visitor.id && visitor.buttonClicks && visitor.buttonClicks.length > 0 && (
                  <div className="mt-2.5 space-y-2 p-2.5 bg-blue-50 rounded-lg">
                    <div className="text-[11px] text-gray-900 mb-1.5 font-medium">
                      🖱️ クリックしたボタン ({visitor.buttonClicks.length}件)
                    </div>
                    {visitor.buttonClicks.map((click, index) => (
                      <div key={click.id} className="bg-white p-2 rounded border border-blue-200">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-gray-500">#{index + 1}</span>
                            <span className="text-[11px] text-blue-600 flex-1 font-medium">{click.buttonName}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] flex-wrap">
                            <Badge variant="outline" className="text-[9px] px-1.5 py-0">
                              {click.category}
                            </Badge>
                            <span className="text-gray-500 truncate flex-1">{click.pathname}</span>
                          </div>
                          <div className="text-[10px] text-gray-500">
                            {formatTimestamp(click.timestamp)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ページネーション（モバイル） */}
        {totalPages > 1 && (
          <div className="lg:hidden flex items-center justify-center gap-2 mt-4">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="text-xs"
            >
              前へ
            </Button>
            <span className="text-xs text-gray-600">
              {currentPage} / {totalPages}
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="text-xs"
            >
              次へ
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
