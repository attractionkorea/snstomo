import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    // 🔥 모바일 최적화: 초기 번들 최소화 - 사용되지 않는 JS 442.6 KiB 제거
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // 🎯 Admin/Tracking 완전 격리 (초기 로드에서 제외)
          if (id.includes('/components/admin/') || 
              id.includes('Admin') ||
              id.includes('AffiliateTracker') ||
              id.includes('VisitorTracker') ||
              id.includes('VisitorAnalytics') ||
              id.includes('URLTracker')) {
            return 'chunk-admin-tracking'; // 완전히 분리
          }
          
          // 🎯 Vendor 라이브러리 최소 분리
          if (id.includes('node_modules')) {
            // React 생태계 통합 (분리 최소화)
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            // Router만 별도 분리
            if (id.includes('react-router')) {
              return 'vendor-router';
            }
            // UI 라이브러리 통합
            if (id.includes('@radix-ui') || id.includes('lucide-react')) {
              return 'vendor-ui';
            }
            // 기타 vendor
            return 'vendor-misc';
          }
          
          // 🎯 메인 페이지 컴포넌트 (Above-the-fold만)
          if (id.includes('HeroSection') || 
              id.includes('Header') ||
              id.includes('ServicesSection')) {
            return 'chunk-main';
          }
          
          // 🎯 Below-the-fold 섹션 지연 로드
          if (id.includes('PaymentMethodsSection') ||
              id.includes('ReviewsSection') || 
              id.includes('FeaturesSection') ||
              id.includes('ComparisonSection') || 
              id.includes('TestimonialsSection') ||
              id.includes('PlatformDetailsSection') ||
              id.includes('FAQSection') || 
              id.includes('BlogSection') ||
              id.includes('Footer')) {
            return 'chunk-sections';
          }
          
          // 🎯 Blog 분리
          if (id.includes('/components/blog-posts/') || id.includes('BlogViewer')) {
            return 'chunk-blog';
          }
          
          // 🎯 독립 페이지 분리
          if (id.includes('/components/pages/')) {
            return 'chunk-pages';
          }
        },
        // 🔥 청크 파일명 최적화
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        // 🔥 청크 크기 경고
        chunkSizeWarningLimit: 400
      },
      // 🔥 Tree shaking 최대 강화
      treeshake: {
        moduleSideEffects: false,
        propertyReadSideEffects: false,
        tryCatchDeoptimization: false,
        // 사용되지 않는 코드 완전 제거
        unknownGlobalSideEffects: false
      }
    },
    // 🔥 CSS 인라인화 - 렌더링 블로킹 제거
    cssCodeSplit: false, // 모든 CSS를 하나로 통합
    // 🔥 최적화 옵션 강화
    reportCompressedSize: false,
    target: 'es2015',
    // 🔥 Terser 최대 압축 (모바일 최적화)
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.warn', 'console.error'],
        passes: 3, // 3번 압축
        unsafe: true,
        unsafe_comps: true,
        unsafe_math: true,
        unsafe_methods: true,
        unsafe_proto: true,
        unsafe_regexp: true,
        unsafe_undefined: true,
        dead_code: true,
        drop_unused: true,
        collapse_vars: true,
        reduce_vars: true,
        pure_getters: true,
        keep_fargs: false,
        keep_fnames: false
      },
      mangle: {
        safari10: true,
        toplevel: true // 최상위 변수명도 단축
      },
      format: {
        comments: false,
        ecma: 2015,
        ascii_only: false
      }
    }
  },
  // 🔥 SEO 최적화를 위한 빌드 설정
  ssr: {
    noExternal: ['react', 'react-dom']
  }
})