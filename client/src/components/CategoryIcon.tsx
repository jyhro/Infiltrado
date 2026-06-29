import {
	BookOpen,
	Cpu,
	MapPin,
	Package,
	PawPrint,
	Sparkles,
	Trophy,
	Utensils,
	type LucideIcon,
} from 'lucide-react'
import type { Category } from '../types/game'

const ICONS: Record<Category, LucideIcon> = {
	comida: Utensils,
	animales: PawPrint,
	lugares: MapPin,
	objetos: Package,
	tecnologia: Cpu,
	biblia: BookOpen,
	deportes: Trophy,
}

export function CategoryIcon({
	category,
	size = 22,
}: {
	category: string
	size?: number
}) {
	const Icon = ICONS[category as Category] ?? Sparkles
	return <Icon aria-hidden="true" size={size} strokeWidth={2.2} />
}
