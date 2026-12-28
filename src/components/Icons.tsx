import {
  BadgeCheck,
  UserSearch,
  Clock,
  CalendarCheck2,
  Banknote,
  TrendingUp,
  GraduationCap,
  Smartphone,
  Users,
  Network,
  ShieldCheck,
  LogOut,
  Database,
  ArrowLeftRight,
  Scale,
  Zap,
  Gauge,
  FolderKanban,
  Eye,
  BarChart3,
  Smile,
  Shield,
  User,
  Activity,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

export type IconName =
  | 'badge'
  | 'person_search'
  | 'schedule'
  | 'event_available'
  | 'payments'
  | 'trending_up'
  | 'school'
  | 'smartphone'
  | 'supervisor_account'
  | 'account_tree'
  | 'verified_user'
  | 'logout'
  | 'database'
  | 'sync_alt'
  | 'policy'
  | 'bolt'
  | 'speed'
  | 'folder_shared'
  | 'visibility'
  | 'insights'
  | 'sentiment_satisfied'
  | 'admin_panel_settings'
  | 'person'
  | 'monitoring'
  | 'dashboard';

export const ICON_MAP: Record<IconName, LucideIcon> = {
  badge: BadgeCheck,
  person_search: UserSearch,
  schedule: Clock,
  event_available: CalendarCheck2,
  payments: Banknote,
  trending_up: TrendingUp,
  school: GraduationCap,
  smartphone: Smartphone,
  supervisor_account: Users,
  account_tree: Network,
  verified_user: ShieldCheck,
  logout: LogOut,
  database: Database,
  sync_alt: ArrowLeftRight,
  policy: Scale,
  bolt: Zap,
  speed: Gauge,
  folder_shared: FolderKanban,
  visibility: Eye,
  insights: BarChart3,
  sentiment_satisfied: Smile,
  admin_panel_settings: Shield,
  person: User,
  monitoring: Activity,
  dashboard: LayoutDashboard,
};
