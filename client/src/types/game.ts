export type RoomStatus =
	| 'waiting'
	| 'revealing'
	| 'discussion'
	| 'voting'
	| 'results'
	| 'finished'

export type ImpostorMode = 'related' | 'blank'
export type TieRule = 'impostor_wins' | 'revote'
export type PlayerRole = 'civil' | 'impostor'
export type Winner = 'civilians' | 'impostors'
export type Difficulty = 'facil' | 'media' | 'dificil' | 'mixta'
export type GameMode = 'clasico' | 'rapido' | 'experto' | 'fe' | 'caos'
export type Category =
	| 'comida'
	| 'animales'
	| 'lugares'
	| 'objetos'
	| 'tecnologia'
	| 'biblia'
	| 'deportes'

export interface PublicPlayer {
	id: string
	name: string
	isHost: boolean
	connected: boolean
	hasVoted: boolean
	score: number
}

export interface GameSettings {
	impostorCount: number
	rounds: number
	secondsPerPlayer: number
	extraSeconds: number
	category: Category
	difficulty: Difficulty
	gameMode: GameMode
	impostorMode: ImpostorMode
	tieRule: TieRule
}

export interface PublicRound {
	number: number
	timerEndsAt: number | null
	votesCount: number
	totalVoters: number
	wordCategory: string
	phase: RoomStatus
}

export interface VoteDetail {
	voterId: string
	voterName: string
	votedId: string
	votedName: string
}

export interface ImpostorInfo {
	id: string
	name: string
}

export interface RoundResult {
	round: number
	winner: Winner
	isTie: boolean
	votedOutIds: string[]
	votedOutNames: string[]
	impostors: ImpostorInfo[]
	civilWord: string
	votes: VoteDetail[]
}

export interface RankingEntry {
	id: string
	name: string
	score: number
}

export interface FinalResult {
	final: true
	ranking: RankingEntry[]
}

export type LastResult = RoundResult | FinalResult

export interface PublicRoom {
	code: string
	hostId: string
	status: RoomStatus
	settings: GameSettings
	currentRound: number
	totalRounds: number
	players: PublicPlayer[]
	round: PublicRound | null
	lastResult: LastResult | null
	createdAt: number
	updatedAt: number
}

export interface PlayerSecret {
	role: PlayerRole
	word: string | null
	difficulty: Exclude<Difficulty, 'mixta'> | null
	category: string
	round: number
	impostorMode: ImpostorMode
}

export type SocketAckOk<
	T extends Record<string, unknown> = Record<string, unknown>,
> = { ok: true } & T
export type SocketAckErr = { ok: false; error: string }
export type SocketAck<
	T extends Record<string, unknown> = Record<string, unknown>,
> = SocketAckOk<T> | SocketAckErr

export type CreateJoinAck = SocketAck<{ room: PublicRoom; playerId: string }>
export type RoomAck = SocketAck<{ room: PublicRoom | null }>
export type CategoriesAck = SocketAck<{ categories: string[] }>

export interface ServerToClientEvents {
	'room:updated': (room: PublicRoom) => void
	'player:secret': (secret: PlayerSecret | null) => void
	connect: () => void
	disconnect: () => void
}

export interface ClientToServerEvents {
	'meta:categories': (callback: (ack: CategoriesAck) => void) => void
	'room:create': (
		payload: { hostName?: string; settings?: Partial<GameSettings> },
		callback: (ack: CreateJoinAck) => void,
	) => void
	'room:join': (
		payload: { roomCode: string; playerName?: string },
		callback: (ack: CreateJoinAck) => void,
	) => void
	'room:resume': (
		payload: { roomCode: string; playerId: string },
		callback: (ack: CreateJoinAck) => void,
	) => void
	'room:update_settings': (
		payload: { settings: Partial<GameSettings> },
		callback: (ack: RoomAck) => void,
	) => void
	'room:leave': (payload: Record<string, never>, callback: (ack: RoomAck) => void) => void
	'game:start': (payload: Record<string, never>, callback: (ack: RoomAck) => void) => void
	'game:begin_discussion': (
		payload: Record<string, never>,
		callback: (ack: RoomAck) => void,
	) => void
	'game:begin_voting': (
		payload: Record<string, never>,
		callback: (ack: RoomAck) => void,
	) => void
	'game:vote': (
		payload: { votedPlayerId: string },
		callback: (ack: RoomAck) => void,
	) => void
	'game:next_round': (
		payload: Record<string, never>,
		callback: (ack: RoomAck) => void,
	) => void
	'game:reset': (payload: Record<string, never>, callback: (ack: RoomAck) => void) => void
}

export interface GameContextValue {
	room: PublicRoom | null
	playerId: string | null
	currentPlayer: PublicPlayer | null
	isHost: boolean
	secret: PlayerSecret | null
	error: string
	connected: boolean
	createRoom: (
		hostName: string,
		settings: Partial<GameSettings>,
	) => Promise<CreateJoinAck>
	joinRoom: (roomCode: string, playerName: string) => Promise<CreateJoinAck>
	leaveRoom: () => Promise<void>
	run: (event: string, payload?: Record<string, unknown>) => Promise<SocketAck>
}
