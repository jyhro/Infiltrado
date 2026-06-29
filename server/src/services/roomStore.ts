import {
	GAME_MODE_PRESETS,
	WORD_BANK,
	type Difficulty,
	type RelatedWord,
	type WordSet,
} from '@server/lib/consts'
import {
	clampNumber,
	createRoomCode,
	getCategories,
	randomItem,
	sanitizeName,
	shuffle,
} from '@server/lib/utils'
import { v4 as uuidv4 } from 'uuid'

type RoomStatus = 'waiting' | 'revealing' | 'discussion' | 'voting' | 'results' | 'finished'
type PlayerRole = 'civil' | 'impostor'
type Winner = 'impostors' | 'civilians'
type WordDifficulty = Exclude<Difficulty, 'mixta'>
type GameModeKey = keyof typeof GAME_MODE_PRESETS
type CategoryKey = keyof typeof WORD_BANK

export interface SettingsTypes {
	impostorCount: number
	rounds: number
	secondsPerPlayer: number
	extraSeconds: number
	category: CategoryKey
	difficulty: Difficulty
	gameMode: string
	impostorMode: 'related' | 'blank'
	tieRule: 'impostor_wins' | 'revote'
}

type RoomPlayer = {
	id: string
	socketId: string | null
	name: string
	isHost: boolean
	connected: boolean
	role: PlayerRole | null
	word: string | null
	wordDifficulty: WordDifficulty | null
	hasVoted: boolean
	score: number
}

type RoundType = {
	number: number
	timerEndsAt: number | null
	timerSeconds: number
	impostorIds: Set<string>
	revoteCandidates: Set<string> | null
	impostorRelatedWords: string[]
	votes: Map<string, string>
	category: string
	civilWord: string
	civilDifficulty: WordDifficulty
} | null

interface RoomTypes {
	players: RoomPlayer[]
	code: string
	hostId: string
	status: RoomStatus
	settings: SettingsTypes
	totalRounds: number
	currentRound: number
	round: RoundType
	lastImpostorIds: string[]
	lastResult:
		| {
				round: number
				winner: Winner
				isTie: boolean
				votedOutIds: string[]
				votedOutNames: string[]
				impostors: Array<{
					id: string
					name: string
				}>
				civilWord: string
				votes: Array<{
					voterId: string
					voterName: string
					votedId: string
					votedName: string
				}>
			}
		| {
				final: true
				ranking: Array<{
					id: string
					name: string
					score: number
				}>
			}
		| null
	createdAt: number
	updatedAt: number
}

type RoomType = Map<string, RoomTypes>

const rooms: RoomType = new Map()

const DEFAULT_SETTINGS: SettingsTypes = {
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

function publicPlayer(player: {
	id: string
	name: string
	isHost: boolean
	connected: boolean
	hasVoted?: boolean
	score?: number
}) {
	return {
		id: player.id,
		name: player.name,
		isHost: player.isHost,
		connected: player.connected,
		hasVoted: Boolean(player.hasVoted),
		score: player.score || 0,
	}
}

function publicRoom(room: RoomTypes) {
	return {
		code: room.code,
		hostId: room.hostId,
		status: room.status,
		settings: room.settings,
		currentRound: room.currentRound,
		totalRounds: room.totalRounds,
		players: room.players.map(publicPlayer),
		round: room.round
			? {
					number: room.round.number,
					timerEndsAt: room.round.timerEndsAt,
					votesCount: room.round.votes.size,
					totalVoters: room.players.length,
					wordCategory: room.round.category,
					phase: room.status,
				}
			: null,
		lastResult: room.lastResult,
		createdAt: room.createdAt,
		updatedAt: room.updatedAt,
	}
}

function getUniqueCode() {
	let code = createRoomCode()
	while (rooms.has(code)) code = createRoomCode()
	return code
}

export function createRoom({
	hostName,
	settings,
}: {
	hostName: string
	settings?: Partial<SettingsTypes>
}) {
	const code = getUniqueCode()
	const hostId = uuidv4()
	const normalizedSettings = normalizeSettings(settings)
	const host: RoomPlayer = {
		id: hostId,
		socketId: null,
		name: sanitizeName(hostName),
		isHost: true,
		connected: true,
		role: null,
		word: null,
		wordDifficulty: null,
		hasVoted: false,
		score: 0,
	}

	const room: RoomTypes = {
		code,
		hostId,
		status: 'waiting' as const,
		settings: normalizedSettings,
		totalRounds: normalizedSettings.rounds,
		players: [host],
		currentRound: 0,
		round: null,
		lastImpostorIds: [],
		lastResult: null,
		createdAt: Date.now(),
		updatedAt: Date.now(),
	}
	rooms.set(code, room)
	return {
		room: publicRoom(room),
		player: host,
	}
}

function normalizeSettings(settings?: Partial<SettingsTypes>): SettingsTypes {
	const gameMode = isGameModeKey(settings?.gameMode)
		? settings.gameMode
		: (DEFAULT_SETTINGS.gameMode as GameModeKey)
	const preset = GAME_MODE_PRESETS[gameMode]
	const category = isCategoryKey(settings?.category) ? settings.category : preset.category

	const impostorMode = settings?.impostorMode
	const tieRule = settings?.tieRule
	const difficulty = settings?.difficulty

	return {
		impostorCount: clampNumber(
			settings?.impostorCount || 0,
			1,
			5,
			DEFAULT_SETTINGS.impostorCount
		),
		rounds: clampNumber(settings?.rounds || 0, 1, 20, DEFAULT_SETTINGS.rounds),
		secondsPerPlayer: clampNumber(
			settings?.secondsPerPlayer || 0,
			5,
			90,
			preset.secondsPerPlayer
		),
		extraSeconds: clampNumber(
			settings?.extraSeconds || 0,
			0,
			300,
			preset.extraSeconds
		),
		category,
		difficulty: ['facil', 'media', 'dificil', 'mixta'].includes(difficulty ?? '')
			? (difficulty as Difficulty)
			: preset.difficulty,
		gameMode,
		impostorMode: ['related', 'blank'].includes(impostorMode ?? '')
			? (impostorMode as 'related' | 'blank')
			: preset.impostorMode,
		tieRule: ['impostor_wins', 'revote'].includes(tieRule ?? '')
			? (tieRule as 'impostor_wins' | 'revote')
			: DEFAULT_SETTINGS.tieRule,
	}
}

function isGameModeKey(value: unknown): value is GameModeKey {
	return typeof value === 'string' && value in GAME_MODE_PRESETS
}

function isCategoryKey(value: unknown): value is CategoryKey {
	return typeof value === 'string' && value in WORD_BANK
}

export function attachSocket({
	roomCode,
	playerId,
	socketId,
}: {
	roomCode: string
	playerId: string
	socketId: string
}) {
	const room = rooms.get(roomCode)
	if (!room) return null
	const player = room.players.find((p) => p.id === playerId)
	if (!player) return null
	player.socketId = socketId
	player.connected = true
	room.updatedAt = Date.now()
	return { room: publicRoom(room), player }
}

export function joinRoom({ roomCode, playerName }: { roomCode: string; playerName: string }) {
	const code = String(roomCode || '')
		.trim()
		.toUpperCase()
	const room = rooms.get(code)
	if (!room) throw new Error('La sala no existe.')
	if (room.status !== 'waiting') throw new Error('La partida ya inició.')
	if (room.players.length >= 20) throw new Error('La sala está llena.')

	const player: RoomPlayer = {
		id: uuidv4(),
		socketId: null,
		name: sanitizeName(playerName),
		isHost: false,
		connected: true,
		role: null,
		word: null,
		wordDifficulty: null,
		hasVoted: false,
		score: 0,
	}
	room.players.push(player)
	room.updatedAt = Date.now()
	return { room: publicRoom(room), player }
}

export function updateSettings({
	roomCode,
	playerId,
	settings,
}: {
	roomCode: string
	playerId: string
	settings: Partial<SettingsTypes>
}) {
	const room = requireHost(roomCode, playerId)
	if (room.status !== 'waiting')
		throw new Error('Solo puedes cambiar la configuración antes de iniciar.')
	room.settings = normalizeSettings({ ...room.settings, ...settings })
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function removePlayer({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = rooms.get(roomCode)
	if (!room) return null
	const player = room.players.find((p) => p.id === playerId)
	if (!player) return null
	player.connected = false
	player.socketId = null
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function leaveRoom({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = rooms.get(roomCode)
	if (!room) return null
	room.players = room.players.filter((p) => p.id !== playerId)
	if (room.players.length === 0) {
		rooms.delete(roomCode)
		return null
	}
	if (room.hostId === playerId) {
		const newHost = room.players[0]
		if (newHost) {
			newHost.isHost = true
			room.hostId = newHost.id
		}
	}
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function startGame({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = requireHost(roomCode, playerId)
	if (room.players.length < 3) throw new Error('Se necesitan al menos 3 jugadores.')
	if (room.settings.impostorCount >= room.players.length)
		throw new Error('Debe haber menos impostores que jugadores.')
	room.currentRound = 0
	room.lastResult = null
	room.lastImpostorIds = []
	room.players.forEach((p) => {
		p.score = 0
	})
	return startNextRound(room)
}

export function startNextRound(room: RoomTypes) {
	if (room.currentRound >= room.settings.rounds) {
		room.status = 'finished'
		room.round = null
		room.lastResult = buildFinalResult(room)
		room.updatedAt = Date.now()
		return publicRoom(room)
	}

	room.currentRound += 1
	room.status = 'revealing'
	room.lastResult = null

	const categoryWords = WORD_BANK[room.settings.category]
	if (!categoryWords) throw new Error('Categoría no válida.')
	const wordSet = selectWordSet(categoryWords, room.settings.difficulty)
	const impostorIds = selectImpostorIds(room)
	const timerSeconds =
		room.players.length * room.settings.secondsPerPlayer + room.settings.extraSeconds

	room.players.forEach((player) => {
		player.hasVoted = false
		player.role = impostorIds.has(player.id) ? 'impostor' : 'civil'
		if (player.role === 'civil') {
			player.word = wordSet.word
			player.wordDifficulty = wordSet.difficulty
			return
		}

		if (room.settings.impostorMode === 'blank') {
			player.word = null
			player.wordDifficulty = null
			return
		}

		const relatedWord = selectRelatedWord(wordSet.related, room.settings.difficulty)
		player.word = relatedWord.word
		player.wordDifficulty = relatedWord.difficulty
	})

	room.round = {
		number: room.currentRound,
		civilWord: wordSet.word,
		civilDifficulty: wordSet.difficulty,
		impostorRelatedWords: wordSet.related.map((related) => related.word),
		impostorIds,
		category: room.settings.category,
		timerSeconds,
		timerEndsAt: null,
		votes: new Map(),
		revoteCandidates: null,
	}

	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function beginDiscussion({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = requireHost(roomCode, playerId)
	if (room.status !== 'revealing') throw new Error('La sala no está en fase de revelar palabra.')
	if (!room.round) throw new Error('No hay ronda activa.')
	room.status = 'discussion'
	room.round.timerEndsAt = Date.now() + room.round.timerSeconds * 1000
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function beginVoting({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = requireHost(roomCode, playerId)
	if (!['discussion', 'revealing'].includes(room.status))
		throw new Error('No se puede iniciar votación ahora.')
	room.status = 'voting'
	room.players.forEach((p) => {
		p.hasVoted = false
	})
	if (!room.round) throw new Error('No hay ronda activa.')
	room.round.votes = new Map()
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function submitVote({
	roomCode,
	playerId,
	votedPlayerId,
}: {
	roomCode: string
	playerId: string
	votedPlayerId: string
}) {
	const room = rooms.get(roomCode)
	if (!room) throw new Error('La sala no existe.')
	if (room.status !== 'voting') throw new Error('La sala no está en votación.')
	const voter = room.players.find((p) => p.id === playerId)
	const voted = room.players.find((p) => p.id === votedPlayerId)
	if (!voter || !voted) throw new Error('Voto inválido.')
	if (voter.id === voted.id) throw new Error('No puedes votarte a ti mismo.')

	if (!room.round) throw new Error('No hay ronda activa.')
	room.round.votes.set(playerId, votedPlayerId)
	voter.hasVoted = true
	room.updatedAt = Date.now()

	if (room.round.votes.size >= room.players.length) {
		return finishVoting(room)
	}

	return publicRoom(room)
}

export function finishVoting(room: RoomTypes) {
	if (!room.round) throw new Error('No hay ronda activa.')
	const round = room.round
	const counts = new Map<string, number>()
	for (const votedId of round.votes.values()) {
		counts.set(votedId, (counts.get(votedId) || 0) + 1)
	}

	let maxVotes = 0
	for (const count of counts.values()) maxVotes = Math.max(maxVotes, count)
	const topIds = [...counts.entries()].filter(([, count]) => count === maxVotes).map(([id]) => id)

	if (!round) throw new Error('No hay ronda activa.')

	const impostorIds = [...round.impostorIds]

	const caughtImpostors = topIds.filter((id) => round.impostorIds.has(id))
	const isTie = topIds.length > 1
	const civiliansWin =
		caughtImpostors.length > 0 &&
		(!isTie || room.settings.tieRule === 'impostor_wins' ? !isTie : true)
	const winner =
		isTie && room.settings.tieRule === 'impostor_wins'
			? 'impostors'
			: civiliansWin
				? 'civilians'
				: 'impostors'

	if (winner === 'civilians') {
		room.players
			.filter((p) => p.role === 'civil')
			.forEach((p) => {
				p.score += 1
			})
	} else {
		room.players
			.filter((p) => p.role === 'impostor')
			.forEach((p) => {
				p.score += 1
			})
	}

	room.status = 'results'
	room.lastResult = {
		round: room.currentRound,
		winner,
		isTie,
		votedOutIds: topIds,
		votedOutNames: topIds
			.map((id) => room.players.find((p) => p.id === id)?.name)
			.filter((name): name is string => Boolean(name)),
			impostors: impostorIds.map((id) => {
				const player = room.players.find((p) => p.id === id)
				return { id, name: player?.name || 'Impostor' }
			}),
		civilWord: room.round.civilWord,
		votes: [...room.round.votes.entries()].map(([voterId, votedId]) => ({
			voterId,
			voterName: room.players.find((p) => p.id === voterId)?.name || 'Jugador',
			votedId,
			votedName: room.players.find((p) => p.id === votedId)?.name || 'Jugador',
		})),
	}
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function nextRound({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = requireHost(roomCode, playerId)
	if (room.status !== 'results') throw new Error('Primero debe terminar la ronda actual.')
	return startNextRound(room)
}

export function resetRoom({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = requireHost(roomCode, playerId)
	room.status = 'waiting'
	room.currentRound = 0
	room.round = null
	room.lastResult = null
	room.players.forEach((p) => {
		p.role = null
		p.word = null
		p.wordDifficulty = null
		p.hasVoted = false
		p.score = 0
	})
	room.lastImpostorIds = []
	room.updatedAt = Date.now()
	return publicRoom(room)
}

export function getSecretForPlayer({ roomCode, playerId }: { roomCode: string; playerId: string }) {
	const room = rooms.get(roomCode)
	if (!room) return null
	const player = room.players.find((p) => p.id === playerId)
	if (!player) return null
	if (!room.round || !player.role) return null
	return {
		role: player.role,
		word: player.word,
		difficulty: player.wordDifficulty,
		category: room.settings.category,
		round: room.currentRound,
		impostorMode: room.settings.impostorMode,
	}
}

export function getRoomPublic(roomCode: string) {
	const room = rooms.get(roomCode)
	return room ? publicRoom(room) : null
}

export function getRoomRaw(roomCode: string) {
	return rooms.get(roomCode) || null
}

export function listCategories() {
	return getCategories()
}

function requireHost(roomCode: string, playerId: string) {
	const room = rooms.get(roomCode)
	if (!room) throw new Error('La sala no existe.')
	if (room.hostId !== playerId) throw new Error('Solo el host puede hacer esta acción.')
	return room
}

function buildFinalResult(room: RoomTypes) {
	const ordered = [...room.players]
		.sort((a, b) => (b.score || 0) - (a.score || 0))
		.map((p) => ({ id: p.id, name: p.name, score: p.score || 0 }))
	return {
		final: true as const,
		ranking: ordered,
	}
}

function selectWordSet(words: WordSet[], difficulty: Difficulty) {
	const candidates =
		difficulty === 'mixta' ? words : words.filter((word) => word.difficulty === difficulty)
	return randomItem(candidates.length > 0 ? candidates : words)
}

function selectRelatedWord(relatedWords: RelatedWord[], difficulty: Difficulty) {
	const candidates =
		difficulty === 'mixta'
			? relatedWords
			: relatedWords.filter((related) => related.difficulty === difficulty)
	return randomItem(candidates.length > 0 ? candidates : relatedWords)
}

function selectImpostorIds(room: RoomTypes) {
	const recentImpostors = new Set(room.lastImpostorIds)
	let pool = room.players.filter((player) => !recentImpostors.has(player.id))

	if (pool.length < room.settings.impostorCount) {
		const previousRoundImpostors = new Set(
			room.lastImpostorIds.slice(-room.settings.impostorCount)
		)
		pool = room.players.filter((player) => !previousRoundImpostors.has(player.id))
		room.lastImpostorIds = []
	}

	if (pool.length < room.settings.impostorCount) pool = room.players

	const impostorIds = new Set(
		shuffle(pool)
			.slice(0, room.settings.impostorCount)
			.map((player) => player.id)
	)
	room.lastImpostorIds.push(...impostorIds)
	return impostorIds
}

export function cleanupInactiveRooms(maxAgeMs = 1000 * 60 * 60 * 6) {
	const now = Date.now()
	for (const [code, room] of rooms.entries()) {
		const allDisconnected = room.players.every((p) => !p.connected)
		if (allDisconnected || now - room.updatedAt > maxAgeMs) rooms.delete(code)
	}
}
