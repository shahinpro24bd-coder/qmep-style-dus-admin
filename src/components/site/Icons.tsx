import {
  Award, Cctv, DraftingCompass, Droplets, Fan, Flame, Gauge, Handshake, PaintRoller, Target, Telescope, Zap,
  GraduationCap, HardHat, Leaf, TrendingUp, Users, type LucideIcon,
} from "lucide-react";

export type QiName =
  | "quality" | "speed" | "engineering" | "partnership" | "mission" | "vision"
  | "mechanical" | "electrical" | "plumbing" | "fire-protection" | "elv" | "interior"
  | "learning" | "safety" | "growth" | "team" | "sustainability";

const ICONS: Record<QiName, LucideIcon> = {
  quality: Award, speed: Gauge, engineering: DraftingCompass, partnership: Handshake,
  mission: Target, vision: Telescope,
  mechanical: Fan, electrical: Zap, plumbing: Droplets, "fire-protection": Flame, elv: Cctv, interior: PaintRoller,
  learning: GraduationCap, safety: HardHat, growth: TrendingUp, team: Users, sustainability: Leaf,
};

export const hasQi = (name: string): name is QiName => name in ICONS;

/** Brand icon badge: layered gradient tile with a gold accent, used wherever an icon should catch the eye. */
export function Qi({ name, tone = "blue", className = "" }: { name: QiName; tone?: "blue" | "gold"; className?: string }) {
  const Icon = ICONS[name];
  return (
    <span className={`qi qi-${tone} ${className}`} aria-hidden="true">
      <span className="qi-back" />
      <span className="qi-face"><Icon strokeWidth={1.7} /></span>
      <span className="qi-dot" />
    </span>
  );
}
