import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-3be37bca/health", (c) => {
  return c.json({ status: "ok" });
});

// ========================================
// Affiliate Tracking System API
// ========================================

// 1. 어필리에이트 등록/관리
app.post("/make-server-3be37bca/affiliate/create", async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, notes, commissionRate } = body;
    
    if (!name || !email) {
      return c.json({ error: "Name and email are required" }, 400);
    }
    
    // 고유 ID 생성 (timestamp + random)
    const affiliateId = `aff_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const affiliate = {
      id: affiliateId,
      name,
      email,
      notes: notes || "",
      commissionRate: commissionRate || 10, // 기본 10%
      status: "active",
      createdAt: new Date().toISOString(),
      totalClicks: 0,
      totalConversions: 0,
      totalRevenue: 0,
      totalCommission: 0
    };
    
    await kv.set(`affiliate:${affiliateId}`, affiliate);
    
    // 어필리에이트 리스트에도 추가
    const affiliatesList = await kv.get("affiliates:list") || [];
    affiliatesList.push(affiliateId);
    await kv.set("affiliates:list", affiliatesList);
    
    console.log(`✅ 어필리에이트 생성: ${affiliateId} (수수료율: ${affiliate.commissionRate}%)`);
    return c.json({ success: true, affiliate });
  } catch (error) {
    console.error("Affiliate creation error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 2. 어필리에이트 리스트 조회
app.get("/make-server-3be37bca/affiliate/list", async (c) => {
  try {
    const affiliatesList = await kv.get("affiliates:list") || [];
    const affiliates = [];
    
    for (const id of affiliatesList) {
      const affiliate = await kv.get(`affiliate:${id}`);
      if (affiliate) {
        affiliates.push(affiliate);
      }
    }
    
    return c.json({ success: true, affiliates });
  } catch (error) {
    console.error("Affiliate list error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 3. 어필리에이트 상태 업데이트
app.put("/make-server-3be37bca/affiliate/:id/status", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    const body = await c.req.json();
    const { status } = body;
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    affiliate.status = status;
    await kv.set(`affiliate:${affiliateId}`, affiliate);
    
    return c.json({ success: true, affiliate });
  } catch (error) {
    console.error("Affiliate status update error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 4. 클릭 추적 (snstomo.jp -> snstomo.co.jp)
app.post("/make-server-3be37bca/track/click", async (c) => {
  try {
    const body = await c.req.json();
    const { affiliateId, referrer, userAgent } = body;
    
    if (!affiliateId) {
      return c.json({ error: "Affiliate ID is required" }, 400);
    }
    
    // 어필리에이트 존재 확인
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate || affiliate.status !== "active") {
      return c.json({ error: "Invalid or inactive affiliate" }, 400);
    }
    
    // 클릭 기록
    const clickId = `click_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const click = {
      id: clickId,
      affiliateId,
      timestamp: new Date().toISOString(),
      referrer: referrer || "",
      userAgent: userAgent || "",
      converted: false
    };
    
    await kv.set(`click:${clickId}`, click);
    
    // 어필리에이트의 클릭 카운트 증가
    affiliate.totalClicks = (affiliate.totalClicks || 0) + 1;
    await kv.set(`affiliate:${affiliateId}`, affiliate);
    
    // 클릭 리스트에 추가
    const clicksList = await kv.get(`clicks:${affiliateId}`) || [];
    clicksList.push(clickId);
    await kv.set(`clicks:${affiliateId}`, clicksList);
    
    console.log(`✅ 클릭 추적: ${clickId} for affiliate ${affiliateId}`);
    return c.json({ success: true, clickId });
  } catch (error) {
    console.error("Click tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 5. 전환 추적 (회원가입/결제) - 영구 추적
app.post("/make-server-3be37bca/track/conversion", async (c) => {
  try {
    const body = await c.req.json();
    const { clickId, type, amount, userId, userEmail, userName } = body;
    
    if (!clickId) {
      return c.json({ error: "Click ID is required" }, 400);
    }
    
    // 클릭 정보 조회
    const click = await kv.get(`click:${clickId}`);
    if (!click) {
      return c.json({ error: "Click not found" }, 404);
    }
    
    // 어필리에이트 정보 조회
    const affiliate = await kv.get(`affiliate:${click.affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    // 전환 기록 생성
    const conversionId = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const conversionAmount = amount || 0;
    const commission = (conversionAmount * (affiliate.commissionRate || 0)) / 100;
    
    const conversion = {
      id: conversionId,
      clickId,
      affiliateId: click.affiliateId,
      type: type || "purchase", // signup, purchase
      amount: conversionAmount,
      commission: commission,
      userId: userId || "",
      userEmail: userEmail || "",
      userName: userName || "",
      timestamp: new Date().toISOString(),
      month: new Date().toISOString().slice(0, 7) // YYYY-MM 형식
    };
    
    await kv.set(`conversion:${conversionId}`, conversion);
    
    // 첫 전환인 경우만 클릭을 전환됨으로 표시
    if (!click.converted) {
      click.converted = true;
      click.firstConversionId = conversionId;
      await kv.set(`click:${clickId}`, click);
      
      // 전환 수 증가 (첫 전환만 카운트)
      affiliate.totalConversions = (affiliate.totalConversions || 0) + 1;
    }
    
    // 매출 및 수수료 누적 (모든 전환 금액 합산)
    affiliate.totalRevenue = (affiliate.totalRevenue || 0) + conversionAmount;
    affiliate.totalCommission = (affiliate.totalCommission || 0) + commission;
    await kv.set(`affiliate:${click.affiliateId}`, affiliate);
    
    // 전환 리스트에 추가
    const conversionsList = await kv.get(`conversions:${click.affiliateId}`) || [];
    conversionsList.push(conversionId);
    await kv.set(`conversions:${click.affiliateId}`, conversionsList);
    
    // 월별 전환 리스트에 추가 (정산용)
    const monthKey = conversion.month;
    const monthlyConversions = await kv.get(`conversions:${click.affiliateId}:${monthKey}`) || [];
    monthlyConversions.push(conversionId);
    await kv.set(`conversions:${click.affiliateId}:${monthKey}`, monthlyConversions);
    
    console.log(`✅ 전환 추적: ${conversionId} for affiliate ${click.affiliateId} - 금액: ¥${conversionAmount}, 수수료: ¥${commission}`);
    return c.json({ success: true, conversion });
  } catch (error) {
    console.error("Conversion tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 6. 어필리에이트 통계 조회
app.get("/make-server-3be37bca/affiliate/:id/stats", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    // 최근 클릭 목록
    const clicksList = await kv.get(`clicks:${affiliateId}`) || [];
    const recentClicks = [];
    for (let i = Math.max(0, clicksList.length - 10); i < clicksList.length; i++) {
      const click = await kv.get(`click:${clicksList[i]}`);
      if (click) recentClicks.push(click);
    }
    
    // 최근 전환 목록
    const conversionsList = await kv.get(`conversions:${affiliateId}`) || [];
    const recentConversions = [];
    for (let i = Math.max(0, conversionsList.length - 10); i < conversionsList.length; i++) {
      const conversion = await kv.get(`conversion:${conversionsList[i]}`);
      if (conversion) recentConversions.push(conversion);
    }
    
    const stats = {
      affiliate,
      totalClicks: affiliate.totalClicks || 0,
      totalConversions: affiliate.totalConversions || 0,
      totalRevenue: affiliate.totalRevenue || 0,
      conversionRate: affiliate.totalClicks > 0 
        ? ((affiliate.totalConversions / affiliate.totalClicks) * 100).toFixed(2) 
        : 0,
      recentClicks: recentClicks.reverse(),
      recentConversions: recentConversions.reverse()
    };
    
    return c.json({ success: true, stats });
  } catch (error) {
    console.error("Affiliate stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 7. 전체 대시보드 통계
app.get("/make-server-3be37bca/dashboard/stats", async (c) => {
  try {
    const affiliatesList = await kv.get("affiliates:list") || [];
    const stats = {
      totalAffiliates: affiliatesList.length,
      activeAffiliates: 0,
      totalClicks: 0,
      totalConversions: 0,
      totalRevenue: 0,
      totalCommission: 0,
      topAffiliates: []
    };
    
    const affiliatesData = [];
    
    for (const id of affiliatesList) {
      const affiliate = await kv.get(`affiliate:${id}`);
      if (affiliate) {
        if (affiliate.status === "active") stats.activeAffiliates++;
        stats.totalClicks += affiliate.totalClicks || 0;
        stats.totalConversions += affiliate.totalConversions || 0;
        stats.totalRevenue += affiliate.totalRevenue || 0;
        stats.totalCommission += affiliate.totalCommission || 0;
        
        affiliatesData.push({
          id: affiliate.id,
          name: affiliate.name,
          clicks: affiliate.totalClicks || 0,
          conversions: affiliate.totalConversions || 0,
          revenue: affiliate.totalRevenue || 0,
          commission: affiliate.totalCommission || 0
        });
      }
    }
    
    // 수익 기준 상위 5명
    stats.topAffiliates = affiliatesData
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
    
    stats.overallConversionRate = stats.totalClicks > 0
      ? ((stats.totalConversions / stats.totalClicks) * 100).toFixed(2)
      : 0;
    
    return c.json({ success: true, stats });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 8. 어필리에이트 정보 수정
app.put("/make-server-3be37bca/affiliate/:id", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    const body = await c.req.json();
    const { name, email, notes, commissionRate } = body;
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    if (!name || !email) {
      return c.json({ error: "Name and email are required" }, 400);
    }
    
    // 기존 데이터 유지하면서 새 데이터로 업데이트
    affiliate.name = name;
    affiliate.email = email;
    affiliate.notes = notes || "";
    affiliate.commissionRate = commissionRate !== undefined ? commissionRate : affiliate.commissionRate;
    affiliate.updatedAt = new Date().toISOString();
    
    await kv.set(`affiliate:${affiliateId}`, affiliate);
    
    console.log(`✅ 어필리에이트 정보 수정: ${affiliateId} (수수료율: ${affiliate.commissionRate}%)`);
    return c.json({ success: true, affiliate });
  } catch (error) {
    console.error("Affiliate update error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 9. 어필리에이트 삭제
app.delete("/make-server-3be37bca/affiliate/:id", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    // 어필리에이트 데이터 삭제
    await kv.del(`affiliate:${affiliateId}`);
    
    // 리스트에서 제거
    const affiliatesList = await kv.get("affiliates:list") || [];
    const updatedList = affiliatesList.filter(id => id !== affiliateId);
    await kv.set("affiliates:list", updatedList);
    
    console.log(`✅ 어필리에이트 삭제: ${affiliateId}`);
    return c.json({ success: true });
  } catch (error) {
    console.error("Affiliate deletion error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 10. 월별 정산 조회 (특정 어필리에이트)
app.get("/make-server-3be37bca/affiliate/:id/monthly/:month", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    const month = c.req.param("month"); // YYYY-MM 형식
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    // 정산 상태 조회
    const settlementKey = `settlement:${affiliateId}:${month}`;
    const settlement = await kv.get(settlementKey) || {
      status: "pending",
      settledAt: null
    };
    
    // 해당 월의 전환 목록 조회
    const monthlyConversions = await kv.get(`conversions:${affiliateId}:${month}`) || [];
    const conversions = [];
    let totalAmount = 0;
    let totalCommission = 0;
    
    for (const convId of monthlyConversions) {
      const conversion = await kv.get(`conversion:${convId}`);
      if (conversion) {
        conversions.push(conversion);
        totalAmount += conversion.amount || 0;
        totalCommission += conversion.commission || 0;
      }
    }
    
    const monthlyStats = {
      affiliateId,
      affiliateName: affiliate.name,
      month,
      commissionRate: affiliate.commissionRate,
      conversionsCount: conversions.length,
      totalAmount,
      totalCommission,
      status: settlement.status,
      settledAt: settlement.settledAt,
      conversions: conversions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    };
    
    return c.json({ success: true, stats: monthlyStats });
  } catch (error) {
    console.error("Monthly stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 10-1. 정산 상태 업데이트
app.put("/make-server-3be37bca/affiliate/:id/settlement/:month", async (c) => {
  try {
    const affiliateId = c.req.param("id");
    const month = c.req.param("month");
    const body = await c.req.json();
    const { status } = body;
    
    if (!["pending", "processing", "completed"].includes(status)) {
      return c.json({ error: "Invalid status" }, 400);
    }
    
    const affiliate = await kv.get(`affiliate:${affiliateId}`);
    if (!affiliate) {
      return c.json({ error: "Affiliate not found" }, 404);
    }
    
    const settlementKey = `settlement:${affiliateId}:${month}`;
    const settlement = await kv.get(settlementKey) || {};
    
    settlement.status = status;
    if (status === "completed") {
      settlement.settledAt = new Date().toISOString();
    }
    
    await kv.set(settlementKey, settlement);
    
    console.log(`✅ 정산 상태 업데이트: ${affiliateId} - ${month} - ${status}`);
    return c.json({ success: true, settlement });
  } catch (error) {
    console.error("Settlement status update error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 11. 전체 월별 정산 조회 (모든 어필리에이트)
app.get("/make-server-3be37bca/dashboard/monthly/:month", async (c) => {
  try {
    const month = c.req.param("month"); // YYYY-MM 형식
    const affiliatesList = await kv.get("affiliates:list") || [];
    
    const monthlyReport = [];
    let grandTotalAmount = 0;
    let grandTotalCommission = 0;
    
    for (const affiliateId of affiliatesList) {
      const affiliate = await kv.get(`affiliate:${affiliateId}`);
      if (!affiliate) continue;
      
      const monthlyConversions = await kv.get(`conversions:${affiliateId}:${month}`) || [];
      let affiliateTotalAmount = 0;
      let affiliateTotalCommission = 0;
      
      for (const convId of monthlyConversions) {
        const conversion = await kv.get(`conversion:${convId}`);
        if (conversion) {
          affiliateTotalAmount += conversion.amount || 0;
          affiliateTotalCommission += conversion.commission || 0;
        }
      }
      
      if (monthlyConversions.length > 0) {
        monthlyReport.push({
          affiliateId,
          affiliateName: affiliate.name,
          email: affiliate.email,
          commissionRate: affiliate.commissionRate,
          conversionsCount: monthlyConversions.length,
          totalAmount: affiliateTotalAmount,
          totalCommission: affiliateTotalCommission
        });
        
        grandTotalAmount += affiliateTotalAmount;
        grandTotalCommission += affiliateTotalCommission;
      }
    }
    
    // 수수료 금액 기준 내림차순 정렬
    monthlyReport.sort((a, b) => b.totalCommission - a.totalCommission);
    
    const summary = {
      month,
      affiliatesCount: monthlyReport.length,
      grandTotalAmount,
      grandTotalCommission,
      affiliates: monthlyReport
    };
    
    return c.json({ success: true, summary });
  } catch (error) {
    console.error("Dashboard monthly stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// ========================================
// URL 파라미터 추적 시스템 (parent/grade/rate)
// ========================================

// 12. URL 파라미터 추적 (parent, grade, rate)
app.post("/make-server-3be37bca/track/params", async (c) => {
  try {
    const body = await c.req.json();
    const { parent, grade, rate, referrer, userAgent, timestamp } = body;
    
    // 추적 ID 생성
    const trackId = `track_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const trackData = {
      id: trackId,
      parent: parent || "",
      grade: grade || "",
      rate: rate || "",
      referrer: referrer || "",
      userAgent: userAgent || "",
      timestamp: timestamp || new Date().toISOString(),
      redirected: true
    };
    
    // 추적 데이터 저장
    await kv.set(`urltrack:${trackId}`, trackData);
    
    // 전체 추적 리스트에 추가
    const trackList = await kv.get("urltrack:list") || [];
    trackList.push(trackId);
    await kv.set("urltrack:list", trackList);
    
    // parent별 그룹핑 (분석용)
    if (parent) {
      const parentTracks = await kv.get(`urltrack:parent:${parent}`) || [];
      parentTracks.push(trackId);
      await kv.set(`urltrack:parent:${parent}`, parentTracks);
    }
    
    console.log(`✅ URL 파라미터 추적: ${trackId} - parent: ${parent}, grade: ${grade}, rate: ${rate}`);
    return c.json({ success: true, trackId, data: trackData });
  } catch (error) {
    console.error("URL params tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 13. 모든 URL 파라미터 추적 조회
app.get("/make-server-3be37bca/track/params/list", async (c) => {
  try {
    const trackList = await kv.get("urltrack:list") || [];
    const tracks = [];
    
    // 최근 100개만 조회
    const recentTracks = trackList.slice(-100).reverse();
    
    for (const trackId of recentTracks) {
      const track = await kv.get(`urltrack:${trackId}`);
      if (track) {
        tracks.push(track);
      }
    }
    
    return c.json({ success: true, total: trackList.length, tracks });
  } catch (error) {
    console.error("URL params list error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 14. 특정 parent의 추적 데이터 조회
app.get("/make-server-3be37bca/track/params/parent/:parent", async (c) => {
  try {
    const parent = c.req.param("parent");
    const parentTracks = await kv.get(`urltrack:parent:${parent}`) || [];
    const tracks = [];
    
    for (const trackId of parentTracks) {
      const track = await kv.get(`urltrack:${trackId}`);
      if (track) {
        tracks.push(track);
      }
    }
    
    return c.json({ success: true, parent, total: tracks.length, tracks: tracks.reverse() });
  } catch (error) {
    console.error("Parent tracks error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 15. URL 파라미터 통계
app.get("/make-server-3be37bca/track/params/stats", async (c) => {
  try {
    const trackList = await kv.get("urltrack:list") || [];
    
    const stats = {
      totalTracks: trackList.length,
      uniqueParents: new Set(),
      gradeDistribution: {},
      rateDistribution: {},
      recentTracks: []
    };
    
    // 최근 100개만 분석
    const recentTracks = trackList.slice(-100);
    
    for (const trackId of recentTracks) {
      const track = await kv.get(`urltrack:${trackId}`);
      if (track) {
        if (track.parent) stats.uniqueParents.add(track.parent);
        if (track.grade) {
          stats.gradeDistribution[track.grade] = (stats.gradeDistribution[track.grade] || 0) + 1;
        }
        if (track.rate) {
          stats.rateDistribution[track.rate] = (stats.rateDistribution[track.rate] || 0) + 1;
        }
        
        if (stats.recentTracks.length < 10) {
          stats.recentTracks.push(track);
        }
      }
    }
    
    stats.uniqueParents = stats.uniqueParents.size;
    stats.recentTracks.reverse();
    
    return c.json({ success: true, stats });
  } catch (error) {
    console.error("URL params stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// ========================================
// 방문자 추적 시스템 API
// ========================================

// 16. 방문자 추적 저장
app.post("/make-server-3be37bca/track/visitor", async (c) => {
  try {
    const body = await c.req.json();
    const {
      sessionId,
      timestamp,
      referrer,
      source,
      medium,
      campaign,
      term,
      content,
      searchEngine,
      searchKeyword,
      userAgent,
      language,
      screenResolution,
      viewport,
      currentUrl,
      pathname,
      visitCount,
      scrollDepth,
      timeOnPage
    } = body;
    
    // 방문자 ID 생성 (sessionId 사용)
    const visitorId = sessionId || `visitor_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const visitorData = {
      id: visitorId,
      sessionId: sessionId || visitorId,
      timestamp: timestamp || new Date().toISOString(),
      referrer: referrer || "",
      source: source || "direct",
      medium: medium || "none",
      campaign: campaign || "",
      term: term || "",
      content: content || "",
      searchEngine: searchEngine || "",
      searchKeyword: searchKeyword || "",
      userAgent: userAgent || "",
      language: language || "",
      screenResolution: screenResolution || "",
      viewport: viewport || "",
      currentUrl: currentUrl || "",
      pathname: pathname || "/",
      visitCount: visitCount || 1,
      scrollDepth: scrollDepth || 0,
      timeOnPage: timeOnPage || 0,
      lastUpdated: new Date().toISOString(),
      date: new Date(timestamp || Date.now()).toISOString().split('T')[0] // YYYY-MM-DD
    };
    
    // 방문자 데이터 저장
    await kv.set(`visitor:${visitorId}`, visitorData);
    
    // 전체 방문자 리스트에 추가
    const visitorsList = await kv.get("visitors:list") || [];
    visitorsList.push(visitorId);
    await kv.set("visitors:list", visitorsList);
    
    // 날짜별 방문자 리스트에 추가
    const dateKey = visitorData.date;
    const dailyVisitors = await kv.get(`visitors:date:${dateKey}`) || [];
    dailyVisitors.push(visitorId);
    await kv.set(`visitors:date:${dateKey}`, dailyVisitors);
    
    // 검색 키워드가 있으면 키워드별로 저장
    if (searchKeyword) {
      const keywordVisitors = await kv.get(`visitors:keyword:${searchKeyword}`) || [];
      keywordVisitors.push(visitorId);
      await kv.set(`visitors:keyword:${searchKeyword}`, keywordVisitors);
    }
    
    // 소스별로 저장
    if (source && source !== "direct") {
      const sourceVisitors = await kv.get(`visitors:source:${source}`) || [];
      sourceVisitors.push(visitorId);
      await kv.set(`visitors:source:${source}`, sourceVisitors);
    }
    
    console.log(`✅ 방문자 추적: ${visitorId} - source: ${source}, keyword: ${searchKeyword || 'none'}, visit: ${visitCount}`);
    return c.json({ success: true, visitorId });
  } catch (error) {
    console.error("Visitor tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 16-1. 방문자 세션 데이터 업데이트 (체류시간, 스크롤 깊이)
app.post("/make-server-3be37bca/track/visitor/update", async (c) => {
  try {
    const body = await c.req.json();
    const { sessionId, timeOnPage, scrollDepth } = body;
    
    if (!sessionId) {
      return c.json({ error: "Session ID is required" }, 400);
    }
    
    // 세션 ID로 방문자 데이터 찾기
    const visitor = await kv.get(`visitor:${sessionId}`);
    
    if (visitor) {
      // 기존 방문자 데이터 업데이트
      visitor.timeOnPage = timeOnPage || visitor.timeOnPage || 0;
      visitor.scrollDepth = scrollDepth || visitor.scrollDepth || 0;
      visitor.lastUpdated = new Date().toISOString();
      
      await kv.set(`visitor:${sessionId}`, visitor);
      
      console.log(`✅ 방문자 업데이트: ${sessionId} - 체류: ${timeOnPage}초, 스크롤: ${scrollDepth}%`);
      return c.json({ success: true });
    } else {
      // 방문자 데이터가 없으면 새로 생성하지 않고 무시
      console.log(`⚠️ 방문자 세션 없음: ${sessionId}`);
      return c.json({ success: true, message: "Session not found, skipped" });
    }
  } catch (error) {
    console.error("Visitor update error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 16-2. 방문자 클릭 수 업데이트
app.post("/make-server-3be37bca/track/visitor/clicks", async (c) => {
  try {
    const body = await c.req.json();
    const { sessionId, clickCount } = body;
    
    if (!sessionId) {
      return c.json({ error: "Session ID is required" }, 400);
    }
    
    // 세션 ID로 방문자 데이터 찾기
    const visitor = await kv.get(`visitor:${sessionId}`);
    
    if (visitor) {
      // 클릭 수 업데이트
      visitor.clickCount = clickCount || 0;
      visitor.lastUpdated = new Date().toISOString();
      
      await kv.set(`visitor:${sessionId}`, visitor);
      
      console.log(`✅ 방문자 클릭 업데이트: ${sessionId} - 클릭: ${clickCount}회`);
      return c.json({ success: true });
    } else {
      console.log(`⚠️ 방문자 세션 없음: ${sessionId}`);
      return c.json({ success: true, message: "Session not found, skipped" });
    }
  } catch (error) {
    console.error("Visitor clicks update error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// ========================================
// 버튼 클릭 추적 시스템 API
// ========================================

// 18. 버튼 클릭 추적 저장
app.post("/make-server-3be37bca/track/button", async (c) => {
  try {
    const body = await c.req.json();
    const { sessionId, buttonName, category, timestamp, pathname, url, visitCount } = body;
    
    if (!buttonName) {
      return c.json({ error: "Button name is required" }, 400);
    }
    
    // 클릭 ID 생성
    const clickId = `btnclick_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const clickData = {
      id: clickId,
      sessionId: sessionId || "",
      buttonName,
      category: category || "general",
      timestamp: timestamp || new Date().toISOString(),
      pathname: pathname || "/",
      url: url || "",
      visitCount: visitCount || 1,
      date: new Date(timestamp || Date.now()).toISOString().split('T')[0] // YYYY-MM-DD
    };
    
    // 버튼 클릭 데이터 저장
    await kv.set(`buttonclick:${clickId}`, clickData);
    
    // 전체 버튼 클릭 리스트에 추가
    const clicksList = await kv.get("buttonclicks:list") || [];
    clicksList.push(clickId);
    await kv.set("buttonclicks:list", clicksList);
    
    // 날짜별 버튼 클릭 리스트에 추가
    const dateKey = clickData.date;
    const dailyClicks = await kv.get(`buttonclicks:date:${dateKey}`) || [];
    dailyClicks.push(clickId);
    await kv.set(`buttonclicks:date:${dateKey}`, dailyClicks);
    
    // 버튼 이름별로 저장 (통계용)
    const buttonClicks = await kv.get(`buttonclicks:name:${buttonName}`) || [];
    buttonClicks.push(clickId);
    await kv.set(`buttonclicks:name:${buttonName}`, buttonClicks);
    
    // 카테고리별로 저장
    if (category) {
      const categoryClicks = await kv.get(`buttonclicks:category:${category}`) || [];
      categoryClicks.push(clickId);
      await kv.set(`buttonclicks:category:${category}`, categoryClicks);
    }
    
    // 세션별로 저장 (사용자별 클릭 추적)
    if (sessionId) {
      const sessionClicks = await kv.get(`buttonclicks:session:${sessionId}`) || [];
      sessionClicks.push(clickId);
      await kv.set(`buttonclicks:session:${sessionId}`, sessionClicks);
    }
    
    console.log(`✅ 버튼 클릭 추적: ${buttonName} (${category}) - ${pathname} - Session: ${sessionId}`);
    return c.json({ success: true, clickId });
  } catch (error) {
    console.error("Button click tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 19-1. 특정 세션의 버튼 클릭 조회
app.get("/make-server-3be37bca/track/button/session/:sessionId", async (c) => {
  try {
    const sessionId = c.req.param("sessionId");
    
    let sessionClicks = [];
    try {
      const result = await kv.get(`buttonclicks:session:${sessionId}`);
      sessionClicks = result || [];
    } catch (error) {
      console.log(`Error fetching session clicks for ${sessionId}:`, error.message);
      sessionClicks = [];
    }
    
    const clicks = [];
    for (const clickId of sessionClicks) {
      try {
        const click = await kv.get(`buttonclick:${clickId}`);
        if (click) {
          clicks.push(click);
        }
      } catch (error) {
        console.log(`Error fetching button click ${clickId}:`, error.message);
      }
    }
    
    // 시간 역순 정렬
    clicks.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    
    return c.json({
      success: true,
      sessionId,
      totalClicks: clicks.length,
      clicks
    });
  } catch (error) {
    console.error("Session button clicks error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 19. 버튼 클릭 통계 조회
app.get("/make-server-3be37bca/track/button/stats", async (c) => {
  try {
    const filter = c.req.query("filter") || "all"; // all, today, yesterday, dayBeforeYesterday, week, lastWeek, twoWeeksAgo, custom
    const startDateParam = c.req.query("startDate"); // YYYY-MM-DD
    const endDateParam = c.req.query("endDate"); // YYYY-MM-DD
    
    let clicksList = [];
    try {
      const result = await kv.get("buttonclicks:list");
      clicksList = result || [];
    } catch (error) {
      console.log("Error fetching button clicks list, using empty array:", error.message);
      clicksList = [];
    }
    
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const yesterday = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const dayBeforeYesterday = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    // 이번 주 시작일 (일요일 기준)
    const currentWeekStart = new Date(now);
    currentWeekStart.setDate(now.getDate() - now.getDay());
    const currentWeekStartStr = currentWeekStart.toISOString().split('T')[0];
    
    // 지난주 시작일과 종료일
    const lastWeekStart = new Date(currentWeekStart);
    lastWeekStart.setDate(currentWeekStart.getDate() - 7);
    const lastWeekStartStr = lastWeekStart.toISOString().split('T')[0];
    const lastWeekEnd = new Date(currentWeekStart);
    lastWeekEnd.setDate(currentWeekStart.getDate() - 1);
    const lastWeekEndStr = lastWeekEnd.toISOString().split('T')[0];
    
    // 지지난주 시작일과 종료일
    const twoWeeksAgoStart = new Date(lastWeekStart);
    twoWeeksAgoStart.setDate(lastWeekStart.getDate() - 7);
    const twoWeeksAgoStartStr = twoWeeksAgoStart.toISOString().split('T')[0];
    const twoWeeksAgoEnd = new Date(lastWeekStart);
    twoWeeksAgoEnd.setDate(lastWeekStart.getDate() - 1);
    const twoWeeksAgoEndStr = twoWeeksAgoEnd.toISOString().split('T')[0];
    
    const stats = {
      totalClicks: 0,
      buttonStats: new Map<string, number>(),
      categoryStats: new Map<string, number>(),
      pageStats: new Map<string, number>(),
      recentClicks: []
    };
    
    // 최근 클릭부터 처리 (역순)
    const clicks = [];
    for (let i = clicksList.length - 1; i >= 0 && clicks.length < 1000; i--) {
      try {
        const click = await kv.get(`buttonclick:${clicksList[i]}`);
        if (click) {
          clicks.push(click);
        }
      } catch (error) {
        console.log(`Error fetching button click ${clicksList[i]}:`, error.message);
      }
    }
    
    // 필터링 및 통계 계산
    const filteredClicks = clicks.filter(click => {
      if (filter === "today") {
        return click.date === today;
      } else if (filter === "yesterday") {
        return click.date === yesterday;
      } else if (filter === "dayBeforeYesterday") {
        return click.date === dayBeforeYesterday;
      } else if (filter === "week") {
        return click.date >= currentWeekStartStr;
      } else if (filter === "lastWeek") {
        return click.date >= lastWeekStartStr && click.date <= lastWeekEndStr;
      } else if (filter === "twoWeeksAgo") {
        return click.date >= twoWeeksAgoStartStr && click.date <= twoWeeksAgoEndStr;
      } else if (filter === "custom" && startDateParam && endDateParam) {
        return click.date >= startDateParam && click.date <= endDateParam;
      }
      return true; // all
    });
    
    filteredClicks.forEach(click => {
      stats.totalClicks++;
      
      // 버튼별 카운트
      const buttonCount = stats.buttonStats.get(click.buttonName) || 0;
      stats.buttonStats.set(click.buttonName, buttonCount + 1);
      
      // 카테고리별 카운트
      if (click.category) {
        const categoryCount = stats.categoryStats.get(click.category) || 0;
        stats.categoryStats.set(click.category, categoryCount + 1);
      }
      
      // 페이지별 카운트
      if (click.pathname) {
        const pageCount = stats.pageStats.get(click.pathname) || 0;
        stats.pageStats.set(click.pathname, pageCount + 1);
      }
      
      // 최근 클릭 (최대 50개)
      if (stats.recentClicks.length < 50) {
        stats.recentClicks.push(click);
      }
    });
    
    // Map을 배열로 변환하고 정렬
    const topButtons = Array.from(stats.buttonStats.entries())
      .map(([buttonName, count]) => ({ buttonName, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 20);
    
    const topCategories = Array.from(stats.categoryStats.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
    
    const topPages = Array.from(stats.pageStats.entries())
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    return c.json({
      success: true,
      stats: {
        totalClicks: stats.totalClicks,
        topButtons,
        topCategories,
        topPages,
        recentClicks: stats.recentClicks
      }
    });
  } catch (error) {
    console.error("Button click stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 17. 방문자 통계 조회
app.get("/make-server-3be37bca/track/visitor/stats", async (c) => {
  try {
    const filter = c.req.query("filter") || "all"; // all, today, yesterday, dayBeforeYesterday, week, lastWeek, twoWeeksAgo, custom
    const startDateParam = c.req.query("startDate"); // YYYY-MM-DD
    const endDateParam = c.req.query("endDate"); // YYYY-MM-DD
    
    let visitorsList = [];
    try {
      const result = await kv.get("visitors:list");
      visitorsList = result || [];
    } catch (error) {
      console.log("Error fetching visitors list, using empty array:", error.message);
      visitorsList = [];
    }
    
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const yesterday = new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const dayBeforeYesterday = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    // 이번 주 시작일 (일요일 기준)
    const currentWeekStart = new Date(now);
    currentWeekStart.setDate(now.getDate() - now.getDay());
    const currentWeekStartStr = currentWeekStart.toISOString().split('T')[0];
    
    // 지난주 시작일과 종료일
    const lastWeekStart = new Date(currentWeekStart);
    lastWeekStart.setDate(currentWeekStart.getDate() - 7);
    const lastWeekStartStr = lastWeekStart.toISOString().split('T')[0];
    const lastWeekEnd = new Date(currentWeekStart);
    lastWeekEnd.setDate(currentWeekStart.getDate() - 1);
    const lastWeekEndStr = lastWeekEnd.toISOString().split('T')[0];
    
    // 지지난주 시작일과 종료일
    const twoWeeksAgoStart = new Date(lastWeekStart);
    twoWeeksAgoStart.setDate(lastWeekStart.getDate() - 7);
    const twoWeeksAgoStartStr = twoWeeksAgoStart.toISOString().split('T')[0];
    const twoWeeksAgoEnd = new Date(lastWeekStart);
    twoWeeksAgoEnd.setDate(lastWeekStart.getDate() - 1);
    const twoWeeksAgoEndStr = twoWeeksAgoEnd.toISOString().split('T')[0];
    
    const stats = {
      totalVisitors: 0,
      organicSearch: 0,
      directTraffic: 0,
      referralTraffic: 0,
      socialTraffic: 0,
      topSources: new Map<string, number>(),
      topKeywords: new Map<string, number>(),
      topPages: new Map<string, number>(),
      recentVisitors: []
    };
    
    // 최근 방문자부터 처리 (역순)
    const visitors = [];
    for (let i = visitorsList.length - 1; i >= 0 && visitors.length < 1000; i--) {
      try {
        const visitor = await kv.get(`visitor:${visitorsList[i]}`);
        if (visitor) {
          visitors.push(visitor);
        }
      } catch (error) {
        console.log(`Error fetching visitor ${visitorsList[i]}:`, error.message);
      }
    }
    
    // 필터링 및 통계 계산
    const filteredVisitors = visitors.filter(visitor => {
      if (filter === "today") {
        return visitor.date === today;
      } else if (filter === "yesterday") {
        return visitor.date === yesterday;
      } else if (filter === "dayBeforeYesterday") {
        return visitor.date === dayBeforeYesterday;
      } else if (filter === "week") {
        return visitor.date >= currentWeekStartStr;
      } else if (filter === "lastWeek") {
        return visitor.date >= lastWeekStartStr && visitor.date <= lastWeekEndStr;
      } else if (filter === "twoWeeksAgo") {
        return visitor.date >= twoWeeksAgoStartStr && visitor.date <= twoWeeksAgoEndStr;
      } else if (filter === "custom" && startDateParam && endDateParam) {
        return visitor.date >= startDateParam && visitor.date <= endDateParam;
      }
      return true; // all
    });
    
    filteredVisitors.forEach(visitor => {
      stats.totalVisitors++;
      
      // 매체별 분류
      if (visitor.medium === "organic") {
        stats.organicSearch++;
      } else if (visitor.medium === "none" || visitor.source === "direct") {
        stats.directTraffic++;
      } else if (visitor.medium === "referral") {
        stats.referralTraffic++;
      } else if (visitor.medium === "social") {
        stats.socialTraffic++;
      }
      
      // 소스별 카운트
      if (visitor.source && visitor.source !== "direct") {
        const count = stats.topSources.get(visitor.source) || 0;
        stats.topSources.set(visitor.source, count + 1);
      }
      
      // 키워드별 카운트
      if (visitor.searchKeyword) {
        const count = stats.topKeywords.get(visitor.searchKeyword) || 0;
        stats.topKeywords.set(visitor.searchKeyword, count + 1);
      }
      
      // 페��지별 카운트
      if (visitor.pathname) {
        const count = stats.topPages.get(visitor.pathname) || 0;
        stats.topPages.set(visitor.pathname, count + 1);
      }
    });
    
    // 최근 방문자 50개
    stats.recentVisitors = filteredVisitors.slice(0, 50);
    
    // Map을 배열로 변환하고 정렬
    const topSourcesArray = Array.from(stats.topSources.entries())
      .map(([source, count]) => ({ source, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    const topKeywordsArray = Array.from(stats.topKeywords.entries())
      .map(([keyword, count]) => ({ keyword, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    const topPagesArray = Array.from(stats.topPages.entries())
      .map(([page, count]) => ({ page, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    const result = {
      totalVisitors: stats.totalVisitors,
      organicSearch: stats.organicSearch,
      directTraffic: stats.directTraffic,
      referralTraffic: stats.referralTraffic,
      socialTraffic: stats.socialTraffic,
      topSources: topSourcesArray,
      topKeywords: topKeywordsArray,
      topPages: topPagesArray,
      recentVisitors: stats.recentVisitors
    };
    
    return c.json({ success: true, stats: result });
  } catch (error) {
    console.error("Visitor stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 18. 특정 키워드로 유입된 방문자 조회
app.get("/make-server-3be37bca/track/visitor/keyword/:keyword", async (c) => {
  try {
    const keyword = decodeURIComponent(c.req.param("keyword"));
    
    let keywordVisitors = [];
    try {
      const result = await kv.get(`visitors:keyword:${keyword}`);
      keywordVisitors = result || [];
    } catch (error) {
      console.log(`Error fetching keyword visitors for ${keyword}:`, error.message);
      keywordVisitors = [];
    }
    
    const visitors = [];
    for (const visitorId of keywordVisitors) {
      try {
        const visitor = await kv.get(`visitor:${visitorId}`);
        if (visitor) {
          visitors.push(visitor);
        }
      } catch (error) {
        console.log(`Error fetching visitor ${visitorId}:`, error.message);
      }
    }
    
    return c.json({ 
      success: true, 
      keyword, 
      total: visitors.length, 
      visitors: visitors.reverse().slice(0, 100) 
    });
  } catch (error) {
    console.error("Keyword visitors error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 19. 특정 소스로 유입된 방문자 조회
app.get("/make-server-3be37bca/track/visitor/source/:source", async (c) => {
  try {
    const source = decodeURIComponent(c.req.param("source"));
    
    let sourceVisitors = [];
    try {
      const result = await kv.get(`visitors:source:${source}`);
      sourceVisitors = result || [];
    } catch (error) {
      console.log(`Error fetching source visitors for ${source}:`, error.message);
      sourceVisitors = [];
    }
    
    const visitors = [];
    for (const visitorId of sourceVisitors) {
      try {
        const visitor = await kv.get(`visitor:${visitorId}`);
        if (visitor) {
          visitors.push(visitor);
        }
      } catch (error) {
        console.log(`Error fetching visitor ${visitorId}:`, error.message);
      }
    }
    
    return c.json({ 
      success: true, 
      source, 
      total: visitors.length, 
      visitors: visitors.reverse().slice(0, 100) 
    });
  } catch (error) {
    console.error("Source visitors error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// ========================================
// Video Upload System API
// ========================================

import { createClient } from 'jsr:@supabase/supabase-js@2';

// Supabase 클라이언트 초기화
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// 버킷 이름
const BUCKET_NAME = 'make-3be37bca-videos';

// 서버 시작 시 버킷 생성
async function initializeStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
    
    if (!bucketExists) {
      const { error } = await supabase.storage.createBucket(BUCKET_NAME, {
        public: true, // 공개 버킷으로 설정 (signed URL 불필요)
        allowedMimeTypes: ['video/mp4', 'video/webm', 'video/quicktime']
      });
      
      if (error) {
        console.error('❌ 버킷 생성 실패:', error);
      } else {
        console.log(`✅ 영상 저장소 버킷 생성 완료: ${BUCKET_NAME}`);
      }
    } else {
      console.log(`✅ 영상 저장소 버킷 이미 존재: ${BUCKET_NAME}`);
    }
  } catch (error) {
    console.error('Storage initialization error:', error);
  }
}

// 서버 시작 시 버킷 초기화
initializeStorage();

// 20. 영상 업로드
app.post("/make-server-3be37bca/video/upload", async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('video');
    
    if (!file || !(file instanceof File)) {
      return c.json({ error: 'No video file provided' }, 400);
    }
    
    // 파일 크기 체크 (500MB 제한)
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      return c.json({ error: 'File size exceeds 500MB limit' }, 400);
    }
    
    // 허용된 MIME 타입 체크
    const allowedTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: 'Invalid file type. Only MP4, WebM, and MOV are allowed' }, 400);
    }
    
    // 파일명 생성 (타임스탬프 + 원본 확장자)
    const timestamp = Date.now();
    const extension = file.name.split('.').pop();
    const fileName = `marketing-video-${timestamp}.${extension}`;
    
    // 파일을 ArrayBuffer로 변환
    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Supabase Storage에 업로드
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, uint8Array, {
        contentType: file.type,
        upsert: false
      });
    
    if (error) {
      console.error('Upload error:', error);
      return c.json({ error: `Upload failed: ${error.message}` }, 500);
    }
    
    // 공개 URL 생성
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName);
    
    const videoUrl = urlData.publicUrl;
    
    // KV store에 현재 영상 URL 저장
    await kv.set('marketing:video:current', {
      url: videoUrl,
      fileName: fileName,
      originalName: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString()
    });
    
    console.log(`✅ 영상 업로드 완료: ${fileName}`);
    
    return c.json({ 
      success: true, 
      url: videoUrl,
      fileName: fileName,
      message: 'Video uploaded successfully'
    });
  } catch (error) {
    console.error('Video upload error:', error);
    return c.json({ error: error.message }, 500);
  }
});

// 21. 현재 영상 정보 조회
app.get("/make-server-3be37bca/video/current", async (c) => {
  try {
    const videoInfo = await kv.get('marketing:video:current');
    
    if (!videoInfo) {
      return c.json({ success: true, video: null });
    }
    
    return c.json({ success: true, video: videoInfo });
  } catch (error) {
    console.error('Get current video error:', error);
    return c.json({ error: error.message }, 500);
  }
});

// 22. 영상 삭제
app.delete("/make-server-3be37bca/video/:fileName", async (c) => {
  try {
    const fileName = c.req.param('fileName');
    
    // Supabase Storage에서 삭제
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .remove([fileName]);
    
    if (error) {
      console.error('Delete error:', error);
      return c.json({ error: `Delete failed: ${error.message}` }, 500);
    }
    
    // 현재 영상 정보 확인 후 삭제
    const currentVideo = await kv.get('marketing:video:current');
    if (currentVideo && currentVideo.fileName === fileName) {
      await kv.del('marketing:video:current');
    }
    
    console.log(`✅ 영상 삭제 완료: ${fileName}`);
    
    return c.json({ 
      success: true, 
      message: 'Video deleted successfully'
    });
  } catch (error) {
    console.error('Video delete error:', error);
    return c.json({ error: error.message }, 500);
  }
});

// ========================================
// 컨버전 추적 시스템 API (방문자 → 회원가입/결제)
// ========================================

// 23. 컨버전 추적 (회원가입/결제)
app.post("/make-server-3be37bca/track/conversion", async (c) => {
  try {
    const body = await c.req.json();
    const { sessionId, type, amount, email, userId } = body;
    
    if (!sessionId || !type) {
      return c.json({ error: "sessionId and type are required" }, 400);
    }
    
    // 컨버전 ID 생성
    const conversionId = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const conversionData = {
      id: conversionId,
      sessionId,
      type, // 'signup' | 'payment'
      amount: amount || 0,
      email: email || '',
      userId: userId || '',
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0] // YYYY-MM-DD
    };
    
    // 컨버전 데이터 저장
    await kv.set(`conversion:${conversionId}`, conversionData);
    
    // 전체 컨버전 리스트에 추가
    const conversionsList = await kv.get("conversions:list") || [];
    conversionsList.push(conversionId);
    await kv.set("conversions:list", conversionsList);
    
    // 세션별 컨버전 저장 (방문자와 연결)
    const sessionConversions = await kv.get(`conversions:session:${sessionId}`) || [];
    sessionConversions.push(conversionId);
    await kv.set(`conversions:session:${sessionId}`, sessionConversions);
    
    // 방문자 데이터에 컨버전 플래그 추가
    const visitor = await kv.get(`visitor:${sessionId}`);
    if (visitor) {
      visitor.hasConversion = true;
      visitor.conversionType = type;
      visitor.conversionTimestamp = conversionData.timestamp;
      await kv.set(`visitor:${sessionId}`, visitor);
    }
    
    console.log(`✅ 컨버전 추적: ${conversionId} - Session: ${sessionId}, Type: ${type}, Amount: ¥${amount}`);
    return c.json({ success: true, conversionId });
  } catch (error) {
    console.error("Conversion tracking error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 24. 특정 세션의 컨버전 조회
app.get("/make-server-3be37bca/track/conversion/session/:sessionId", async (c) => {
  try {
    const sessionId = c.req.param("sessionId");
    
    let sessionConversions = [];
    try {
      const result = await kv.get(`conversions:session:${sessionId}`);
      sessionConversions = result || [];
    } catch (error) {
      console.log(`Error fetching conversions for session ${sessionId}:`, error.message);
      sessionConversions = [];
    }
    
    const conversions = [];
    for (const conversionId of sessionConversions) {
      try {
        const conversion = await kv.get(`conversion:${conversionId}`);
        if (conversion) {
          conversions.push(conversion);
        }
      } catch (error) {
        console.log(`Error fetching conversion ${conversionId}:`, error.message);
      }
    }
    
    return c.json({ 
      success: true, 
      sessionId,
      conversions: conversions.reverse() 
    });
  } catch (error) {
    console.error("Session conversions error:", error);
    return c.json({ error: error.message }, 500);
  }
});

// 25. 컨버전 통계 조회
app.get("/make-server-3be37bca/track/conversion/stats", async (c) => {
  try {
    const filter = c.req.query("filter") || "all"; // all, today, yesterday, week, custom
    const startDateParam = c.req.query("startDate"); // YYYY-MM-DD
    const endDateParam = c.req.query("endDate"); // YYYY-MM-DD
    
    const conversionsList = await kv.get("conversions:list") || [];
    
    let totalConversions = 0;
    let signupCount = 0;
    let paymentCount = 0;
    let totalRevenue = 0;
    const recentConversions = [];
    
    // 날짜 계산
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const yesterday = new Date(now.getTime() - 86400000).toISOString().split('T')[0];
    
    for (let i = conversionsList.length - 1; i >= 0 && recentConversions.length < 100; i--) {
      try {
        const conversion = await kv.get(`conversion:${conversionsList[i]}`);
        if (conversion) {
          // 필터링
          let include = false;
          if (filter === "today") {
            include = conversion.date === today;
          } else if (filter === "yesterday") {
            include = conversion.date === yesterday;
          } else if (filter === "custom" && startDateParam && endDateParam) {
            include = conversion.date >= startDateParam && conversion.date <= endDateParam;
          } else {
            include = true; // all
          }
          
          if (include) {
            totalConversions++;
            if (conversion.type === 'signup') signupCount++;
            if (conversion.type === 'payment') {
              paymentCount++;
              totalRevenue += conversion.amount || 0;
            }
            recentConversions.push(conversion);
          }
        }
      } catch (error) {
        console.log(`Error fetching conversion ${conversionsList[i]}:`, error.message);
      }
    }
    
    const stats = {
      totalConversions,
      signupCount,
      paymentCount,
      totalRevenue,
      recentConversions: recentConversions.slice(0, 50)
    };
    
    return c.json({ success: true, stats });
  } catch (error) {
    console.error("Conversion stats error:", error);
    return c.json({ error: error.message }, 500);
  }
});

Deno.serve(app.fetch);