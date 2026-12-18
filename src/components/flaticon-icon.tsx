import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Building2,
  CalendarDays,
  Camera,
  ChevronDown,
  Code2,
  FileText,
  Handshake,
  Heart,
  LayoutDashboard,
  Mail,
  Megaphone,
  Menu,
  MessageSquare,
  MousePointerClick,
  Palette,
  PenTool,
  Phone,
  Rocket,
  Search,
  Settings2,
  Share2,
  ShoppingCart,
  Smartphone,
  Star,
  Target,
  UserRound,
  Users,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  analytics: BarChart3,
  "app-development": Smartphone,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  "brand-design": Palette,
  calendar: CalendarDays,
  "chevron-down": ChevronDown,
  close: X,
  "content-marketing": FileText,
  "digital-marketing": Megaphone,
  ecommerce: ShoppingCart,
  "email-marketing": Mail,
  email: Mail,
  enterprise: Building2,
  facebook: Users,
  "graphic-design": PenTool,
  handshake: Handshake,
  influencer: UserRound,
  instagram: Camera,
  linkedin: Briefcase,
  menu: Menu,
  nonprofit: Heart,
  optimization: Settings2,
  partnership: UsersRound,
  phone: Phone,
  ppc: MousePointerClick,
  "public-relations": MessageSquare,
  reputation: Star,
  "search-visibility": Search,
  seo: Search,
  "social-media": Share2,
  startup: Rocket,
  target: Target,
  "ui-design": LayoutDashboard,
  "web-development": Code2,
} satisfies Record<string, LucideIcon>;

export type FlatIconName = keyof typeof icons;

type FlatIconProps = {
  name: FlatIconName;
  size?: number;
  className?: string;
};

export function FlatIcon({ name, size = 28, className = "" }: FlatIconProps) {
  const Icon = icons[name];

  return (
    <Icon
      className={`agency-icon ${className}`.trim()}
      size={size}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
