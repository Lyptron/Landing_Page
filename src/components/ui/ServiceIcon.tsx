import React from 'react'
import {
  Globe2,
  Smartphone,
  Bot,
  Cloud,
  TrendingUp,
  Sparkles,
  Palette,
  LayoutDashboard,
  Code2,
  Box,
  Megaphone,
} from 'lucide-react'

interface ServiceIconProps {
  id: string
  className?: string
  size?: number
}

export default function ServiceIcon({ id, className = '', size = 28 }: ServiceIconProps) {
  switch (id) {
    case 'web-dev':
      return <Globe2 className={className} size={size} strokeWidth={1.5} />
    case 'mobile-dev':
      return <Smartphone className={className} size={size} strokeWidth={1.5} />
    case 'ai-automation':
      return <Bot className={className} size={size} strokeWidth={1.5} />
    case 'ui-ux-design':
      return <Palette className={className} size={size} strokeWidth={1.5} />
    case 'cloud-devops':
      return <Cloud className={className} size={size} strokeWidth={1.5} />
    case 'brand-strategy':
      return <TrendingUp className={className} size={size} strokeWidth={1.5} />
    case 'web-apps':
      return <LayoutDashboard className={className} size={size} strokeWidth={1.5} />
    case 'custom-software':
      return <Code2 className={className} size={size} strokeWidth={1.5} />
    case '3d-modelling':
      return <Box className={className} size={size} strokeWidth={1.5} />
    case 'marketing':
      return <Megaphone className={className} size={size} strokeWidth={1.5} />
    default:
      return <Sparkles className={className} size={size} strokeWidth={1.5} />
  }
}
