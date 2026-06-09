import { useState, useEffect } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ExternalLink, 
  RefreshCw, 
  Search, 
  TrendingUp,
  Users,
  Link as LinkIcon,
  BarChart3
} from "lucide-react";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

interface URLTrack {
  id: string;
  parent: string;
  grade: string;
  rate: string;
  referrer: string;
  userAgent: string;
  timestamp: string;
  redirected: boolean;
}

interface URLStats {
  totalTracks: number;
  uniqueParents: number;
  gradeDistribution: Record<string, number>;
  rateDistribution: Record<string, number>;
  recentTracks: URLTrack[];
}

export default function URLTracker() {
  const [tracks, setTracks] = useState<URLTrack[]>([]);
  const [stats, setStats] = useState<URLStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParent, setSearchParent] = useState("");
  const [filteredTracks, setFilteredTracks] = useState<URLTrack[]>([]);

  // 데이터 로드
  const loadData = async () => {
    try {
      setLoading(true);

      // 전체 추적 리스트 가져오기
      const tracksRes = await fetch(`${API_BASE}/track/params/list`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      const tracksData = await tracksRes.json();

      // 통계 가져오기
      const statsRes = await fetch(`${API_BASE}/track/params/stats`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      const statsData = await statsRes.json();

      if (tracksData.success) {
        setTracks(tracksData.tracks || []);
      }

      if (statsData.success) {
        setStats(statsData.stats);
      }
    } catch (error) {
      console.error('데이터 로드 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  // 특정 parent 검색
  const searchByParent = async () => {
    if (!searchParent.trim()) {
      setFilteredTracks([]);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/track/params/parent/${encodeURIComponent(searchParent)}`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      const data = await res.json();

      if (data.success) {
        setFilteredTracks(data.tracks || []);
      }
    } catch (error) {
      console.error('검색 오류:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // 날짜 포맷팅
  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const displayTracks = filteredTracks.length > 0 ? filteredTracks : tracks;

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">URL パラメータ追跡</h1>
          <p className="text-gray-600 mt-2">
            snstomo.jp への流入元を追跡・分析
          </p>
        </div>
        <Button 
          onClick={loadData} 
          variant="outline" 
          className="gap-2"
          aria-label="URL 추적 데이터 새로고침하기"
        >
          <RefreshCw className="w-4 h-4" />
          更新
        </Button>
      </div>

      {/* 統計カード */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <LinkIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">総追跡数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalTracks}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">ユニーク Parent</p>
                <p className="text-2xl font-bold text-gray-900">{stats.uniqueParents}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Grade 種類</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Object.keys(stats.gradeDistribution).length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rate 種類</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Object.keys(stats.rateDistribution).length}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* タブ */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">全追跡データ</TabsTrigger>
          <TabsTrigger value="search">Parent 検索</TabsTrigger>
          <TabsTrigger value="analytics">分析</TabsTrigger>
        </TabsList>

        {/* 全追跡データ */}
        <TabsContent value="all" className="space-y-4">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              最近の追跡データ (最大100件)
            </h2>

            {tracks.length === 0 ? (
              <div className="text-center py-12">
                <LinkIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">まだ追跡データがありません</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">日時</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Parent</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Grade</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Rate</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">リファラー</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tracks.map((track) => (
                      <tr key={track.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {formatDate(track.timestamp)}
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="secondary">{track.parent || '-'}</Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline">{track.grade || '-'}</Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Badge variant="outline">{track.rate || '-'}%</Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                          {track.referrer || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Parent 検索 */}
        <TabsContent value="search" className="space-y-4">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Parent で検索</h2>
            
            <div className="flex gap-2 mb-6">
              <Input
                placeholder="Parent ID を入力 (例: daj.gppg)"
                value={searchParent}
                onChange={(e) => setSearchParent(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchByParent()}
                className="flex-1"
              />
              <Button 
                onClick={searchByParent} 
                className="gap-2"
                aria-label="상위 URL로 검색하기"
              >
                <Search className="w-4 h-4" />
                検索
              </Button>
            </div>

            {filteredTracks.length > 0 && (
              <div>
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">
                    検索結果: {filteredTracks.length} 件
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-700">日時</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Parent</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Grade</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Rate</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">リファラー</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTracks.map((track) => (
                        <tr key={track.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-600">
                            {formatDate(track.timestamp)}
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="secondary">{track.parent || '-'}</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{track.grade || '-'}</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{track.rate || '-'}%</Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                            {track.referrer || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* 分析 */}
        <TabsContent value="analytics" className="space-y-4">
          {stats && (
            <>
              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Grade 分布</h2>
                <div className="space-y-3">
                  {Object.entries(stats.gradeDistribution).map(([grade, count]) => (
                    <div key={grade} className="flex items-center gap-4">
                      <Badge variant="outline" className="min-w-20">Grade {grade}</Badge>
                      <div className="flex-1 bg-gray-200 rounded-full h-8">
                        <div 
                          className="bg-blue-600 h-8 rounded-full flex items-center justify-end pr-3"
                          style={{ 
                            width: `${(count / Math.max(...Object.values(stats.gradeDistribution))) * 100}%` 
                          }}
                        >
                          <span className="text-white text-sm font-medium">{count}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Rate 分布</h2>
                <div className="space-y-3">
                  {Object.entries(stats.rateDistribution).map(([rate, count]) => (
                    <div key={rate} className="flex items-center gap-4">
                      <Badge variant="outline" className="min-w-20">{rate}%</Badge>
                      <div className="flex-1 bg-gray-200 rounded-full h-8">
                        <div 
                          className="bg-green-600 h-8 rounded-full flex items-center justify-end pr-3"
                          style={{ 
                            width: `${(count / Math.max(...Object.values(stats.rateDistribution))) * 100}%` 
                          }}
                        >
                          <span className="text-white text-sm font-medium">{count}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </TabsContent>
      </Tabs>

      {/* 使用例 */}
      <Card className="p-6 bg-gray-50">
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
          <ExternalLink className="w-5 h-5" />
          追跡 URL の例
        </h3>
        <div className="space-y-2">
          <code className="block bg-white p-3 rounded border text-sm">
            https://snstomo.jp/?parent=daj.gppg&grade=3&rate=0
          </code>
          <code className="block bg-white p-3 rounded border text-sm">
            https://snstomo.jp/?parent=blogger123&grade=5&rate=10
          </code>
        </div>
        <p className="text-sm text-gray-600 mt-3">
          これらの URL を使用すると、自動的に追跡され、snstomo.co.jp へリダイレクトされます。
        </p>
      </Card>
    </div>
  );
}
