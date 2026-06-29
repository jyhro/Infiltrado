import {
	attachSocket,
	beginDiscussion,
	beginVoting,
	createRoom,
	getRoomPublic,
	getRoomRaw,
	getSecretForPlayer,
	joinRoom,
	leaveRoom,
	listCategories,
	nextRound,
	removePlayer,
	resetRoom,
	startGame,
	submitVote,
	updateSettings,
	type SettingsTypes,
} from './services/roomStore'
import type { Server, Socket } from 'socket.io'

type AckResponse = ({ ok: true } & Record<string, unknown>) | { ok: false; error: string }
type AckCallback = (response: AckResponse) => void
type GameSocket = Socket & {
	data: {
		roomCode?: string | null
		playerId?: string | null
	}
}

function ok(callback: AckCallback | undefined, payload: Record<string, unknown>) {
	if (typeof callback === 'function') callback({ ok: true, ...payload })
}

function fail(callback: AckCallback | undefined, error: unknown) {
	if (typeof callback === 'function')
		callback({ ok: false, error: error instanceof Error ? error.message : 'Error inesperado.' })
}

function emitRoom(io: Server, roomCode: string | null | undefined) {
	if (!roomCode) return
	const room = getRoomPublic(roomCode)
	if (room) io.to(roomCode).emit('room:updated', room)
}

function emitSecrets(io: Server, roomCode: string | null | undefined) {
	if (!roomCode) return
	const room = getRoomRaw(roomCode)
	if (!room || !['revealing', 'discussion', 'voting', 'results'].includes(room.status)) return
	for (const player of room.players) {
		const secret = getSecretForPlayer({ roomCode: room.code, playerId: player.id })
		if (player.socketId && secret) io.to(player.socketId).emit('player:secret', secret)
	}
}

function getSession(socket: GameSocket) {
	const { roomCode, playerId } = socket.data
	if (!roomCode || !playerId) throw new Error('No estás en una sala.')
	return { roomCode, playerId }
}

export function registerGameSocket(io: Server, socket: GameSocket) {
	socket.on('meta:categories', (...args: Array<unknown>) => {
		const callback = args.find((arg) => typeof arg === 'function') as AckCallback | undefined
		ok(callback, { categories: listCategories() })
	})

	socket.on(
		'room:create',
		(
			payload: { hostName?: string; settings?: Partial<SettingsTypes> } = {},
			callback?: AckCallback,
		) => {
			try {
				const { room, player } = createRoom({
					hostName: payload.hostName || '',
					settings: payload.settings,
				})
				player.socketId = socket.id
				socket.data.roomCode = room.code
				socket.data.playerId = player.id
				socket.join(room.code)
				ok(callback, { room, playerId: player.id })
				emitRoom(io, room.code)
			} catch (error) {
				fail(callback, error)
			}
		}
	)

	socket.on(
		'room:join',
		(payload: { roomCode?: string; playerName?: string } = {}, callback?: AckCallback) => {
			try {
				const { room, player } = joinRoom({
					roomCode: payload.roomCode || '',
					playerName: payload.playerName || '',
				})
				player.socketId = socket.id
				socket.data.roomCode = room.code
				socket.data.playerId = player.id
				socket.join(room.code)
				ok(callback, { room, playerId: player.id })
				emitRoom(io, room.code)
			} catch (error) {
				fail(callback, error)
			}
		}
	)

	socket.on(
		'room:resume',
		(payload: { roomCode?: string; playerId?: string } = {}, callback?: AckCallback) => {
			try {
				const roomCode = String(payload?.roomCode || '')
					.trim()
					.toUpperCase()
				const playerId = payload?.playerId || ''
				const result = attachSocket({ roomCode, playerId, socketId: socket.id })
				if (!result) throw new Error('No se pudo recuperar la sesión.')
				socket.data.roomCode = roomCode
				socket.data.playerId = playerId
				socket.join(roomCode)
				ok(callback, { room: result.room, playerId })
				const secret = getSecretForPlayer({ roomCode, playerId })
				if (secret) socket.emit('player:secret', secret)
				emitRoom(io, roomCode)
			} catch (error) {
				fail(callback, error)
			}
		}
	)

	socket.on(
		'room:update_settings',
		(payload: { settings?: Partial<SettingsTypes> } = {}, callback?: AckCallback) => {
			try {
				const { roomCode, playerId } = getSession(socket)
				const room = updateSettings({
					roomCode,
					playerId,
					settings: payload?.settings || {},
				})
				ok(callback, { room })
				emitRoom(io, roomCode)
			} catch (error) {
				fail(callback, error)
			}
		}
	)

	socket.on('game:start', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = startGame({
				roomCode,
				playerId,
			})
			ok(callback, { room })
			emitRoom(io, roomCode)
			emitSecrets(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on('game:begin_discussion', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = beginDiscussion({
				roomCode,
				playerId,
			})
			ok(callback, { room })
			emitRoom(io, roomCode)
			emitSecrets(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on('game:begin_voting', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = beginVoting({
				roomCode,
				playerId,
			})
			ok(callback, { room })
			emitRoom(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on(
		'game:vote',
		(payload: { votedPlayerId?: string } = {}, callback?: AckCallback) => {
			try {
				const { roomCode, playerId } = getSession(socket)
				const room = submitVote({
					roomCode,
					playerId,
					votedPlayerId: payload?.votedPlayerId || '',
				})
				ok(callback, { room })
				emitRoom(io, roomCode)
			} catch (error) {
				fail(callback, error)
			}
		}
	)

	socket.on('game:next_round', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = nextRound({
				roomCode,
				playerId,
			})
			ok(callback, { room })
			emitRoom(io, roomCode)
			emitSecrets(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on('game:reset', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = resetRoom({
				roomCode,
				playerId,
			})
			ok(callback, { room })
			io.to(roomCode).emit('player:secret', null)
			emitRoom(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on('room:leave', (_: unknown, callback?: AckCallback) => {
		try {
			const { roomCode, playerId } = getSession(socket)
			const room = leaveRoom({ roomCode, playerId })
			socket.leave(roomCode)
			socket.data.roomCode = null
			socket.data.playerId = null
			ok(callback, { room })
			if (roomCode) emitRoom(io, roomCode)
		} catch (error) {
			fail(callback, error)
		}
	})

	socket.on('disconnect', () => {
		const roomCode = socket.data.roomCode
		const playerId = socket.data.playerId
		if (!roomCode || !playerId) return
		removePlayer({ roomCode, playerId })
		emitRoom(io, roomCode)
	})
}
