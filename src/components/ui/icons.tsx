import { Brain, Cloud, Code2, Leaf, ShieldCheck, Sparkles, Users, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  cloud: Cloud,
  brain: Brain,
  shield: ShieldCheck,
  code: Code2,
  users: Users,
  sparkles: Sparkles,
  leaf: Leaf,
};

export function Icon({ name, className = "size-6" }: { name: string; className?: string }) {
  const C = map[name] ?? Sparkles;
  return <C aria-hidden className={className} />;
}
