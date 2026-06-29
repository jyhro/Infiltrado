import { WORD_BANK } from "./consts"

export function createRoomCode(length = 6) {
	const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
	let code = ''
	for (let i = 0; i < length; i += 1) {
		code += chars[Math.floor(Math.random() * chars.length)]
	}
	return code
}

export function shuffle<T>(array: Array<T>) {
	const copy = [...array]
	for (let i = copy.length - 1; i > 0; i -= 1) {
		const j = Math.floor(Math.random() * (i + 1))
		const current = copy[i] as T
		copy[i] = copy[j] as T
		copy[j] = current
	}
	return copy
}

export function randomItem<T>(array: Array<T>) {
	if (array.length === 0) throw new Error('No se puede elegir de una lista vacía.')
	return array[Math.floor(Math.random() * array.length)] as T
}

export function sanitizeName(name: string) {
	const clean = String(name || '')
		.trim()
		.slice(0, 24)
	return clean || 'Jugador'
}

export function clampNumber(value: number, min: number, max: number, fallback: number) {
	const number = Number(value)
	if (!Number.isFinite(number)) return fallback
	return Math.min(max, Math.max(min, Math.floor(number)))
}

export function getCategories() {
	return Object.keys(WORD_BANK)
}
