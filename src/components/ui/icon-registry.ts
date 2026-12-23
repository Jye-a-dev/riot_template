import {
  ArrowRight,
  CircleCheck,
  Layers,
  Plus,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  Trash,
} from 'lucide-static'

export const ICON_MAP = {
  'arrow-right': ArrowRight,
  'circle-check': CircleCheck,
  layers: Layers,
  plus: Plus,
  'refresh-cw': RefreshCw,
  server: Server,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  trash: Trash,
} as const

export type IconName = keyof typeof ICON_MAP

export function getIconSvg(name: string | undefined): string {
  if (name && name in ICON_MAP) {
    return ICON_MAP[name as IconName]
  }
  return ICON_MAP.sparkles
}
