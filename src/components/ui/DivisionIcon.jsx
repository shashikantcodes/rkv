import {
  Briefcase,
  Building2,
  Receipt,
  Calculator,
  FileCheck2,
  Stamp,
  Award,
  BadgeCheck,
  Landmark,
  Banknote,
  TrendingUp,
  Globe,
  Smartphone,
  Cpu,
  Megaphone,
  Target,
  Users,
  RefreshCw,
  Ship,
  Layers,
  ShieldAlert,
} from "lucide-react";

const ICON_MAP = {
  Briefcase,
  Building2,
  Receipt,
  Calculator,
  FileCheck2,
  Stamp,
  Award,
  BadgeCheck,
  Landmark,
  Banknote,
  TrendingUp,
  Globe,
  Smartphone,
  Cpu,
  Megaphone,
  Target,
  Users,
  RefreshCw,
  Ship,
  Layers,
  ShieldAlert,
};

export default function DivisionIcon({ name, className = "w-5 h-5" }) {
  const IconComponent = ICON_MAP[name] || Briefcase;
  return <IconComponent className={className} aria-hidden="true" />;
}

