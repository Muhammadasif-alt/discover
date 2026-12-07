import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BadgeDollarSign,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CircleCheck,
  ClipboardList,
  Clock,
  CreditCard,
  FileCheck,
  FilePen,
  FileText,
  Fingerprint,
  Globe,
  HandCoins,
  Handshake,
  HeartHandshake,
  Hourglass,
  House,
  Inbox,
  KeyRound,
  Landmark,
  Leaf,
  ListChecks,
  Lock,
  Mail,
  MailCheck,
  MapPin,
  MessageCircleQuestionMark,
  MonitorSmartphone,
  Phone,
  PiggyBank,
  Plane,
  Receipt,
  RefreshCw,
  Scale,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  ThumbsUp,
  TrendingUp,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";
import { cn } from "cn";

export { ArrowRight, ArrowUpRight, Check, Star };

/**
 * The icons content can reference by name (stored in Supabase as text, for
 * example "heart-handshake"). Add an icon here to make it available in content
 * and in the admin icon picker.
 */
const iconMap = {
  "file-text": FileText,
  "file-pen": FilePen,
  "file-check": FileCheck,
  "clipboard-list": ClipboardList,
  "list-checks": ListChecks,
  "badge-check": BadgeCheck,
  "shield-check": ShieldCheck,
  "scale": Scale,
  "landmark": Landmark,
  "globe": Globe,
  "plane": Plane,
  "house": House,
  "building": Building2,
  "fingerprint": Fingerprint,
  "key-round": KeyRound,
  "wallet": Wallet,
  "piggy-bank": PiggyBank,
  "credit-card": CreditCard,
  "hand-coins": HandCoins,
  "receipt": Receipt,
  "badge-dollar-sign": BadgeDollarSign,
  "trending-up": TrendingUp,
  "users": Users,
  "user-round": UserRound,
  "handshake": Handshake,
  "heart-handshake": HeartHandshake,
  "smile": Smile,
  "thumbs-up": ThumbsUp,
  "award": Award,
  "lock": Lock,
  "clock": Clock,
  "hourglass": Hourglass,
  "calendar-days": CalendarDays,
  "leaf": Leaf,
  "sparkles": Sparkles,
  "mail": Mail,
  "mail-check": MailCheck,
  "phone": Phone,
  "map-pin": MapPin,
  "message-circle-question": MessageCircleQuestionMark,
  "inbox": Inbox,
  "book-open": BookOpen,
  "monitor-smartphone": MonitorSmartphone,
  "circle-check": CircleCheck,
  "refresh": RefreshCw,
} satisfies Record<string, LucideIcon>;

const toLabel = (value: string) =>
  value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

/** Options for the icon picker in the admin panel. */
export const iconOptions = Object.keys(iconMap).map((value) => ({ value, label: toLabel(value) }));

export type IconProps = Omit<React.ComponentProps<"svg">, "name"> & {
  /** Icon key such as "wallet" or "heart-handshake". Falls back to a document icon. */
  name: string;
};

export function Icon({ name, className, ...props }: IconProps) {
  const IconComponent = iconMap[name as keyof typeof iconMap] ?? FileText;
  return <IconComponent aria-hidden="true" className={cn("size-5 shrink-0", className)} {...props} />;
}
