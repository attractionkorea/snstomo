import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Copy, Plus, Trash2, Power, PowerOff, ExternalLink, Pencil } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { projectId, publicAnonKey } from "../../utils/supabase/info";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-3be37bca`;

interface Affiliate {
  id: string;
  name: string;
  email: string;
  notes: string;
  status: string;
  commissionRate: number;
  createdAt: string;
  totalClicks: number;
  totalConversions: number;
  totalRevenue: number;
  totalCommission: number;
}

export default function AffiliateManagement() {
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingAffiliate, setEditingAffiliate] = useState<Affiliate | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    notes: "",
    commissionRate: 10
  });
  const [editFormData, setEditFormData] = useState({
    name: "",
    email: "",
    notes: "",
    commissionRate: 10
  });

  useEffect(() => {
    loadAffiliates();
  }, []);

  const loadAffiliates = async () => {
    try {
      const response = await fetch(`${API_BASE}/affiliate/list`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setAffiliates(data.affiliates);
      }
    } catch (error) {
      console.error("Failed to load affiliates:", error);
      toast.error("어필리에이트 목록을 불러오는데 실패했습니다");
    } finally {
      setIsLoading(false);
    }
  };

  const createAffiliate = async () => {
    if (!formData.name || !formData.email) {
      toast.error("이름과 이메일을 입력해주세요");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/affiliate/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        toast.success("어필리에이트가 생성되었습니다");
        setAffiliates([...affiliates, data.affiliate]);
        setFormData({ name: "", email: "", notes: "", commissionRate: 10 });
        setShowCreateForm(false);
      } else {
        toast.error(data.error || "생성에 실패했습니다");
      }
    } catch (error) {
      console.error("Failed to create affiliate:", error);
      toast.error("어필리에이트 생성에 실패했습니다");
    }
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      const response = await fetch(`${API_BASE}/affiliate/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setAffiliates(affiliates.map(aff => 
          aff.id === id ? { ...aff, status: newStatus } : aff
        ));
        toast.success(`상태가 ${newStatus === "active" ? "활성화" : "비활성화"}되었습니다`);
      }
    } catch (error) {
      console.error("Failed to toggle status:", error);
      toast.error("상태 변경에 실패했습니다");
    }
  };

  const deleteAffiliate = async (id: string) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(`${API_BASE}/affiliate/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      const data = await response.json();
      if (data.success) {
        setAffiliates(affiliates.filter(aff => aff.id !== id));
        toast.success("어필리에이트가 삭제되었습니다");
      }
    } catch (error) {
      console.error("Failed to delete affiliate:", error);
      toast.error("삭제에 실패했습니다");
    }
  };

  const openEditDialog = (affiliate: Affiliate) => {
    setEditingAffiliate(affiliate);
    setEditFormData({
      name: affiliate.name,
      email: affiliate.email,
      notes: affiliate.notes,
      commissionRate: affiliate.commissionRate
    });
    setShowEditDialog(true);
  };

  const updateAffiliate = async () => {
    if (!editingAffiliate) return;
    
    if (!editFormData.name || !editFormData.email) {
      toast.error("이름과 이메일을 입력해주세요");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/affiliate/${editingAffiliate.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(editFormData),
      });

      const data = await response.json();
      if (data.success) {
        setAffiliates(affiliates.map(aff => 
          aff.id === editingAffiliate.id 
            ? { ...aff, ...editFormData }
            : aff
        ));
        toast.success("어필리에이트 정보가 수정되었습니다");
        setShowEditDialog(false);
        setEditingAffiliate(null);
      } else {
        toast.error(data.error || "수정에 실패했습니다");
      }
    } catch (error) {
      console.error("Failed to update affiliate:", error);
      toast.error("어필리에이트 수정에 실패했습니다");
    }
  };

  const copyTrackingLink = (affiliateId: string) => {
    const trackingUrl = `https://snstomo.jp?ref=${affiliateId}`;
    navigator.clipboard.writeText(trackingUrl);
    toast.success("추적 링크가 복사되었습니다");
  };

  const copyTrackingScript = (affiliateId: string) => {
    const script = `<!-- SNSTOMO 어필리에이트 추적 스크립트 -->
<script>
(function() {
  // URL에서 ref 파라미터 가져오기
  const urlParams = new URLSearchParams(window.location.search);
  const affiliateId = urlParams.get('ref');
  
  if (affiliateId) {
    // 로컬스토리지에 저장 (30일 유효)
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);
    localStorage.setItem('snstomo_affiliate', JSON.stringify({
      id: affiliateId,
      expiry: expiryDate.toISOString()
    }));
    
    // 클릭 추적 API 호출
    fetch('${API_BASE}/track/click', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ${publicAnonKey}'
      },
      body: JSON.stringify({
        affiliateId: affiliateId,
        referrer: document.referrer,
        userAgent: navigator.userAgent
      })
    }).then(response => response.json())
      .then(data => {
        if (data.success) {
          localStorage.setItem('snstomo_click_id', data.clickId);
        }
      });
    
    // snstomo.co.jp로 리디렉션
    window.location.href = 'https://snstomo.co.jp?ref=' + affiliateId;
  }
})();
</script>`;
    
    navigator.clipboard.writeText(script);
    toast.success("추적 스크립트가 복사되었습니다");
  };

  const copyConversionScript = () => {
    const script = `<!-- SNSTOMO 전환 추적 스크립트 (결제 완료 페이지에 삽입) -->
<script>
(function() {
  // 로컬스토리지에서 어필리에이트 정보 가져오기
  const affiliateData = localStorage.getItem('snstomo_affiliate');
  const clickId = localStorage.getItem('snstomo_click_id');
  
  if (affiliateData && clickId) {
    const affiliate = JSON.parse(affiliateData);
    const now = new Date();
    const expiry = new Date(affiliate.expiry);
    
    // 영구 추적: 만료 확인 (100년 유효)
    if (now < expiry) {
      // 🔥 결제 금액 자동 추출 함수
      function extractPaymentAmount() {
        // 1. ID나 클래스로 요소 찾기
        const selectors = [
          '#payment-amount',
          '#order-total',
          '#total-amount',
          '.payment-amount',
          '.order-total',
          '.total-price',
          '[data-payment-amount]',
          '[data-order-total]',
          '[data-total-price]'
        ];
        
        for (const selector of selectors) {
          const element = document.querySelector(selector);
          if (element) {
            const text = element.textContent || element.getAttribute('data-payment-amount') || element.value;
            if (text) {
              // 숫자만 추출 (¥, 円, 콤마 제거)
              const amount = parseInt(text.replace(/[^0-9]/g, ''));
              if (!isNaN(amount) && amount > 0) {
                return amount;
              }
            }
          }
        }
        
        // 2. URL 파라미터에서 찾기 (?amount=1000)
        const urlParams = new URLSearchParams(window.location.search);
        const urlAmount = urlParams.get('amount') || urlParams.get('total') || urlParams.get('price');
        if (urlAmount) {
          const amount = parseInt(urlAmount.replace(/[^0-9]/g, ''));
          if (!isNaN(amount) && amount > 0) {
            return amount;
          }
        }
        
        // 3. window 객체에서 찾기 (일부 결제 시스템이 사용)
        if (window.orderAmount) return parseInt(window.orderAmount);
        if (window.paymentAmount) return parseInt(window.paymentAmount);
        if (window.totalAmount) return parseInt(window.totalAmount);
        
        return 0;
      }
      
      const paymentAmount = extractPaymentAmount();
      
      // 전환 추적 API 호출
      fetch('${API_BASE}/track/conversion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ${publicAnonKey}'
        },
        body: JSON.stringify({
          clickId: clickId,
          type: 'purchase',
          amount: paymentAmount,
          userId: '' // 필요시 사용자 ID 추가
        })
      }).then(response => response.json())
        .then(data => {
          if (data.success) {
            console.log('✅ SNSTOMO 전환 추적 완료 - 금액: ¥' + paymentAmount);
            // 주의: click_id는 영구 추적을 위해 삭제하지 않음
          }
        })
        .catch(error => {
          console.error('SNSTOMO 전환 추적 오류:', error);
        });
    }
  }
})();
</script>

<!-- 사용 예제: 결제 금액을 표시하는 HTML 요소에 다음 중 하나를 추가하세요 -->
<!-- 방법 1: ID 사용 (권장) -->
<!-- <div id="payment-amount">¥1,000</div> -->

<!-- 방법 2: data 속성 사용 -->
<!-- <div data-payment-amount="1000">お支払い金額: ¥1,000</div> -->

<!-- 방법 3: 클래스 사용 -->
<!-- <span class="payment-amount">1000</span> -->

<!-- 방법 4: JavaScript 변수로 설정 -->
<!-- <script>window.orderAmount = 1000;</script> -->`;
    
    navigator.clipboard.writeText(script);
    toast.success("전환 추적 스크립트가 복사되었습니다");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-blue-600">어필리에이트 관리</h1>
          <p className="text-gray-600 mt-2">
            어필리에이트 파트너를 등록하고 고유 추적 링크를 생성하세요
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateForm(!showCreateForm)} 
          className="bg-blue-600 hover:bg-blue-700"
          aria-label="새로운 어필리에이트 파트너 추가하기"
        >
          <Plus className="w-4 h-4 mr-2" />
          새 어필리에이트 추가
        </Button>
      </div>

      {/* 추적 스크립트 가이드 */}
      <Card className="border-blue-100 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-600">🔧 추적 스크립트 설정</CardTitle>
          <CardDescription>snstomo.co.jp에 다음 스크립트를 삽입하세요</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>1. 전환 추적 스크립트 (회원가입/결제 완료 페이지)</Label>
            <Button 
              onClick={copyConversionScript}
              variant="outline" 
              className="mt-2 w-full"
            >
              <Copy className="w-4 h-4 mr-2" />
              전환 추적 스크립트 복사
            </Button>
          </div>
          <div className="text-sm text-gray-600 bg-white p-4 rounded-md">
            <p className="text-blue-600 mb-2">💡 작동 방식:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>snstomo.jp에서 어필리에이트 링크를 클릭</li>
              <li>자동으로 snstomo.co.jp로 리디렉션되며 클릭이 추적됨</li>
              <li>해당 고객의 모든 결제가 영구적으로 추적됨</li>
              <li>각 어필리에이트의 수수료율에 따라 자동 계산</li>
              <li>관리자 대시보드에서 월별 정산 및 실시간 통계 확인</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* 생성 폼 */}
      {showCreateForm && (
        <Card className="border-blue-200">
          <CardHeader>
            <CardTitle>새 어필리에이트 등록</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">이름 *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="블로거 이름"
              />
            </div>
            <div>
              <Label htmlFor="email">이메일 *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <Label htmlFor="commissionRate">수수료율 (%)</Label>
              <Input
                id="commissionRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={formData.commissionRate}
                onChange={(e) => setFormData({ ...formData, commissionRate: parseFloat(e.target.value) || 0 })}
                placeholder="10"
              />
              <p className="text-xs text-gray-500 mt-1">이 어필리에이트의 전환 금액에 대한 수수료 비율</p>
            </div>
            <div>
              <Label htmlFor="notes">메모</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="블로그 URL, 계약 조건 등"
                rows={3}
              />
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={createAffiliate} 
                className="bg-blue-600 hover:bg-blue-700"
                aria-label="어필리에이트 파트너 생성하기"
              >
                생성하기
              </Button>
              <Button 
                onClick={() => setShowCreateForm(false)} 
                variant="outline"
                aria-label="어필리에이트 생성 취소하기"
              >
                취소
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 어필리에이트 리스트 */}
      <div className="grid gap-4">
        {affiliates.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">등록된 어필리에이트가 없습니다</p>
            </CardContent>
          </Card>
        ) : (
          affiliates.map((affiliate) => (
            <Card key={affiliate.id} className="border-gray-200">
              <CardContent className="py-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-gray-900">{affiliate.name}</h3>
                      <Badge variant={affiliate.status === "active" ? "default" : "secondary"}>
                        {affiliate.status === "active" ? "활성" : "비활성"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{affiliate.email}</p>
                    {affiliate.notes && (
                      <p className="text-sm text-gray-500 mb-3">{affiliate.notes}</p>
                    )}
                    
                    {/* 수수료율 */}
                    <div className="mb-3">
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                        수수료율: {affiliate.commissionRate}%
                      </Badge>
                    </div>

                    {/* 통계 */}
                    <div className="flex gap-6 mt-3">
                      <div>
                        <p className="text-xs text-gray-500">클릭 수</p>
                        <p className="text-blue-600">{affiliate.totalClicks || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">전환 수</p>
                        <p className="text-green-600">{affiliate.totalConversions || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">총 매출</p>
                        <p className="text-purple-600">¥{(affiliate.totalRevenue || 0).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">수수료</p>
                        <p className="text-orange-600">¥{(affiliate.totalCommission || 0).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">전환율</p>
                        <p className="text-teal-600">
                          {affiliate.totalClicks > 0 
                            ? ((affiliate.totalConversions / affiliate.totalClicks) * 100).toFixed(2)
                            : 0}%
                        </p>
                      </div>
                    </div>

                    {/* 추적 링크 */}
                    <div className="mt-4 p-3 bg-gray-50 rounded-md">
                      <Label className="text-xs text-gray-500">추적 링크</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="text-xs text-blue-600 flex-1">
                          https://snstomo.jp?ref={affiliate.id}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyTrackingLink(affiliate.id)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* 액션 버튼 */}
                  <div className="flex gap-2 ml-4">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => window.open(`/admin/affiliate/${affiliate.id}`, '_blank')}
                      title="상세 통계 보기"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => openEditDialog(affiliate)}
                      title="정보 수정"
                    >
                      <Pencil className="w-4 h-4 text-blue-600" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleStatus(affiliate.id, affiliate.status)}
                      title={affiliate.status === "active" ? "비활성화" : "활성화"}
                    >
                      {affiliate.status === "active" ? (
                        <PowerOff className="w-4 h-4 text-orange-600" />
                      ) : (
                        <Power className="w-4 h-4 text-green-600" />
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteAffiliate(affiliate.id)}
                      title="삭제"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* 편집 다이얼로그 */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>어필리에이트 정보 수정</DialogTitle>
            <DialogDescription>
              어필리에이트 파트너의 정보를 수정합니다
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="edit-name">이름 *</Label>
              <Input
                id="edit-name"
                value={editFormData.name}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                placeholder="블로거 이름"
              />
            </div>
            <div>
              <Label htmlFor="edit-email">이메일 *</Label>
              <Input
                id="edit-email"
                type="email"
                value={editFormData.email}
                onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                placeholder="contact@example.com"
              />
            </div>
            <div>
              <Label htmlFor="edit-commissionRate">수수료율 (%)</Label>
              <Input
                id="edit-commissionRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={editFormData.commissionRate}
                onChange={(e) => setEditFormData({ ...editFormData, commissionRate: parseFloat(e.target.value) || 0 })}
                placeholder="10"
              />
              <p className="text-xs text-gray-500 mt-1">이 어필리에이트의 전환 금액에 대한 수수료 비율</p>
            </div>
            <div>
              <Label htmlFor="edit-notes">메모</Label>
              <Textarea
                id="edit-notes"
                value={editFormData.notes}
                onChange={(e) => setEditFormData({ ...editFormData, notes: e.target.value })}
                placeholder="블로그 URL, 계약 조건 등"
                rows={3}
              />
            </div>
            <div className="flex gap-2 justify-end pt-4">
              <Button 
                onClick={() => setShowEditDialog(false)} 
                variant="outline"
              >
                취소
              </Button>
              <Button 
                onClick={updateAffiliate} 
                className="bg-blue-600 hover:bg-blue-700"
              >
                수정하기
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}