import type { LucideIcon } from "lucide-react";
import {
  Award,
  Braces,
  Cloud,
  Database,
  LayoutTemplate,
  Server,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { PortfolioIconKey } from "@/types/portfolio";

export const portfolioIconMap: Record<PortfolioIconKey, LucideIcon> = {
  award: Award,
  braces: Braces,
  cloud: Cloud,
  database: Database,
  "layout-template": LayoutTemplate,
  server: Server,
  sparkles: Sparkles,
  "trending-up": TrendingUp,
  users: Users,
  zap: Zap,
};

export function getPortfolioIcon(key: PortfolioIconKey): LucideIcon {
  return portfolioIconMap[key];
}