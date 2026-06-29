import type { Category, Difficulty, GameMode, GameSettings } from '../types/game'

export const CATEGORY_META: Record<
	Category,
	{ label: string; description: string; accent: string }
> = {
	comida: {
		label: 'Comida',
		description: 'Sabores, platos y antojos conocidos.',
		accent: '#ff7f50',
	},
	animales: {
		label: 'Animales',
		description: 'Criaturas comunes, salvajes y raras.',
		accent: '#90ee90',
	},
	lugares: {
		label: 'Lugares',
		description: 'Espacios de la ciudad, viajes y cultura.',
		accent: '#87cefa',
	},
	objetos: {
		label: 'Objetos',
		description: 'Cosas del dia a dia con pistas claras.',
		accent: '#ffd700',
	},
	tecnologia: {
		label: 'Tecnologia',
		description: 'Apps, seguridad, dispositivos y codigo.',
		accent: '#03dac6',
	},
	biblia: {
		label: 'Biblia',
		description: 'Personajes, lugares y relatos biblicos.',
		accent: '#d0bcff',
	},
	deportes: {
		label: 'Deportes',
		description: 'Cancha, competencia y terminos de juego.',
		accent: '#ff5722',
	},
}

export const DIFFICULTY_META: Record<
	Difficulty,
	{ label: string; description: string }
> = {
	facil: {
		label: 'Facil',
		description: 'Palabras conocidas y pistas directas.',
	},
	media: {
		label: 'Media',
		description: 'Equilibrada para grupos casuales.',
	},
	dificil: {
		label: 'Dificil',
		description: 'Mas matiz, mejores debates.',
	},
	mixta: {
		label: 'Mixta',
		description: 'Mezcla palabras simples y retadoras.',
	},
}

export const GAME_MODE_PRESETS = {
	clasico: {
		label: 'Clasico',
		description: 'La partida equilibrada para empezar.',
		category: 'comida',
		difficulty: 'media',
		impostorMode: 'related',
		secondsPerPlayer: 20,
		extraSeconds: 30,
	},
	rapido: {
		label: 'Rapido',
		description: 'Menos tiempo y palabras faciles.',
		category: 'objetos',
		difficulty: 'facil',
		impostorMode: 'related',
		secondsPerPlayer: 12,
		extraSeconds: 15,
	},
	experto: {
		label: 'Experto',
		description: 'Pistas tecnicas y palabras mas cerradas.',
		category: 'tecnologia',
		difficulty: 'dificil',
		impostorMode: 'related',
		secondsPerPlayer: 25,
		extraSeconds: 20,
	},
	fe: {
		label: 'Biblia',
		description: 'Modo tematico con dificultad media.',
		category: 'biblia',
		difficulty: 'media',
		impostorMode: 'related',
		secondsPerPlayer: 22,
		extraSeconds: 30,
	},
	caos: {
		label: 'Sin palabra',
		description: 'El impostor improvisa desde cero.',
		category: 'animales',
		difficulty: 'mixta',
		impostorMode: 'blank',
		secondsPerPlayer: 20,
		extraSeconds: 25,
	},
} satisfies Record<
	GameMode,
	Pick<
		GameSettings,
		'category' | 'difficulty' | 'impostorMode' | 'secondsPerPlayer' | 'extraSeconds'
	> & {
		label: string
		description: string
	}
>

export const DEFAULT_SETTINGS: GameSettings = {
	impostorCount: 1,
	rounds: 3,
	secondsPerPlayer: 20,
	extraSeconds: 30,
	category: 'comida',
	difficulty: 'media',
	gameMode: 'clasico',
	impostorMode: 'related',
	tieRule: 'impostor_wins',
}

export function getCategoryLabel(category: string) {
	return CATEGORY_META[category as Category]?.label ?? category
}

export function getDifficultyLabel(difficulty?: Difficulty) {
	return difficulty ? DIFFICULTY_META[difficulty].label : 'Media'
}
