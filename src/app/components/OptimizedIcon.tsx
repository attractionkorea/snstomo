/**
 * 🔥 Tree Shaking 최적화: Lucide React 아이콘 개별 import
 * 전체 번들 크기를 줄이기 위해 필요한 아이콘만 명시적으로 import
 */

// 🎯 실제 사용되는 아이콘만 import (Tree Shaking 활성화)
export { 
  Instagram,
  Youtube,
  Music2 as TikTok,
  Twitter,
  Facebook,
  MessageCircle as Discord,
  Music as Spotify,
  Radio as SoundCloud,
  Twitch,
  MessageSquare as Line,
  Mic as Clubhouse,
  Image as Pinterest,
  Linkedin,
  Reddit,
  Star,
  Shield,
  Clock,
  Users,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  ExternalLink,
  TrendingUp,
  Award,
  Zap,
  Heart,
  Share2,
  MessageCircle,
  BarChart3,
  Globe,
  Lock,
  CreditCard,
  Smartphone,
  Mail,
  Phone,
  Calendar,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  HelpCircle,
  Info,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Copy,
  Plus,
  Minus,
  Edit,
  Trash2,
  MoreVertical,
  LogOut,
  User,
  Home,
  FileText,
  PieChart,
  DollarSign,
  TrendingDown,
  RefreshCw,
  MousePointerClick,
  Clock3 as ClockIcon,
  Target
} from 'lucide-react';

/**
 * 💡 사용 예시:
 * 
 * Before (전체 번들 포함):
 * import { Instagram } from 'lucide-react';
 * 
 * After (Tree Shaking 활성화):
 * import { Instagram } from './components/OptimizedIcon';
 * 
 * 결과: 사용되지 않는 아이콘 코드 자동 제거 → 번들 크기 감소
 */
