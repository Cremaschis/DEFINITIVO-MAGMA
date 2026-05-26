import {
  Zap, Brain, Droplets, Ban, Lock, Truck, MapPin,
  Package, Backpack, Flame, Star, Tag, Check, X,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  zap: Zap,
  brain: Brain,
  droplets: Droplets,
  ban: Ban,
  lock: Lock,
  truck: Truck,
  "map-pin": MapPin,
  package: Package,
  backpack: Backpack,
  flame: Flame,
  star: Star,
  tag: Tag,
  check: Check,
  x: X,
};

interface Props {
  name: string;
  size?: number;
  className?: string;
}

export function SiteIcon({ name, size = 16, className }: Props) {
  const Icon = MAP[name];
  if (!Icon) return null;
  return <Icon size={size} className={className} aria-hidden />;
}
