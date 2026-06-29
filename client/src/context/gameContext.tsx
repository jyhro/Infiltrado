import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
	type ReactNode,
} from 'react'
import { playSound, stopMusic } from '../lib/sounds'
import { socket } from '../lib/socket'
import type {
	CreateJoinAck,
	GameContextValue,
	GameSettings,
	PlayerSecret,
	PublicPlayer,
	PublicRoom,
	SocketAck,
} from '../types/game'

const STORAGE_KEY = 'impostor-game-session'

interface SavedSession {
	roomCode: string
	playerId: string
}

const GameContext = createContext<GameContextValue | null>(null)

async function emitAsync(
	event: string,
	payload: Record<string, unknown> = {},
): Promise<SocketAck> {
	const connected = await ensureSocketConnected()
	if (!connected.ok) return connected

	return new Promise((resolve) => {
		const timedSocket = socket.timeout(8000) as unknown as {
			emit: (
				eventName: string,
				payloadValue: Record<string, unknown>,
				callback: (error: Error | null, response?: SocketAck) => void,
			) => void
		}

		timedSocket.emit(event, payload, (error, response) => {
			if (error) {
				resolve({ ok: false, error: 'El servidor no respondió a tiempo.' })
				return
			}
			resolve(response ?? { ok: false, error: 'El servidor no respondió.' })
		})
	})
}

function ensureSocketConnected(): Promise<{ ok: true } | { ok: false; error: string }> {
	if (socket.connected) return Promise.resolve({ ok: true })

	return new Promise((resolve) => {
		const timeoutId = window.setTimeout(() => {
			cleanup()
			resolve({ ok: false, error: 'No se pudo conectar con el servidor.' })
		}, 5000)

		const onConnect = () => {
			cleanup()
			resolve({ ok: true })
		}

		const onConnectError = () => {
			cleanup()
			resolve({ ok: false, error: 'No se pudo conectar con el servidor.' })
		}

		const cleanup = () => {
			window.clearTimeout(timeoutId)
			socket.off('connect', onConnect)
			socket.off('connect_error', onConnectError)
		}

		socket.once('connect', onConnect)
		socket.once('connect_error', onConnectError)
		socket.connect()
	})
}

export function GameProvider({ children }: { children: ReactNode }) {
	const [room, setRoom] = useState<PublicRoom | null>(null)
	const [playerId, setPlayerId] = useState<string | null>(null)
	const [secret, setSecret] = useState<PlayerSecret | null>(null)
	const [error, setError] = useState('')
	const [connected, setConnected] = useState(socket.connected)
	const previousStatusRef = useRef<string | null>(null)

	useEffect(() => {
		const onConnect = () => {
			setConnected(true)
			const saved = readSession()
			if (saved?.roomCode && saved?.playerId) {
				emitAsync('room:resume', {
					roomCode: saved.roomCode,
					playerId: saved.playerId,
				}).then((res) => {
					if (res.ok) {
						const resumeAck = res as { ok: true; room: PublicRoom; playerId: string }
						setRoom(resumeAck.room)
						setPlayerId(resumeAck.playerId)
					} else {
						clearSession()
					}
				})
			}
		}

		const onDisconnect = () => setConnected(false)
		const onRoomUpdated = (updatedRoom: PublicRoom) => setRoom(updatedRoom)
		const onSecret = (payload: PlayerSecret | null) => setSecret(payload)

		socket.on('connect', onConnect)
		socket.on('disconnect', onDisconnect)
		socket.on('room:updated', onRoomUpdated)
		socket.on('player:secret', onSecret)

		if (socket.connected) onConnect()

		return () => {
			socket.off('connect', onConnect)
			socket.off('disconnect', onDisconnect)
			socket.off('room:updated', onRoomUpdated)
			socket.off('player:secret', onSecret)
		}
	}, [])

	const currentPlayer = useMemo<PublicPlayer | null>(() => {
		if (!room || !playerId) return null
		return room.players.find((player) => player.id === playerId) ?? null
	}, [room, playerId])

	const isHost = currentPlayer?.isHost ?? false

	useEffect(() => {
		const status = room?.status ?? null
		if (!status || status === previousStatusRef.current) {
			previousStatusRef.current = status
			return
		}

		if (status === 'revealing' || status === 'voting') playSound('beep')
		if (status === 'results' || status === 'finished') playSound('victory')
		previousStatusRef.current = status
	}, [room?.status])

	const run = useCallback(async (
		event: string,
		payload: Record<string, unknown> = {},
	): Promise<SocketAck> => {
		setError('')
		const res = await emitAsync(event, payload)

		if (!res.ok) {
			setError(res.error || 'Ocurrió un error.')
			return res
		}

		if ('room' in res) {
			setRoom((res.room as PublicRoom | null) ?? null)
		}
		if ('playerId' in res && typeof res.playerId === 'string') {
			setPlayerId(res.playerId)
		}
		if (
			'room' in res &&
			res.room &&
			typeof res.room === 'object' &&
			'code' in res.room &&
			'playerId' in res &&
			typeof res.playerId === 'string'
		) {
			saveSession(String(res.room.code), res.playerId)
		}

		return res
	}, [])

	const createRoom = useCallback(async (
		hostName: string,
		settings: Partial<GameSettings>,
	): Promise<CreateJoinAck> => {
		return run('room:create', { hostName, settings }) as Promise<CreateJoinAck>
	}, [run])

	const joinRoom = useCallback(async (
		roomCode: string,
		playerName: string,
	): Promise<CreateJoinAck> => {
		return run('room:join', { roomCode, playerName }) as Promise<CreateJoinAck>
	}, [run])

	const leaveRoom = useCallback(async (): Promise<void> => {
		await run('room:leave')
		clearSession()
		stopMusic()
		setRoom(null)
		setPlayerId(null)
		setSecret(null)
	}, [run])

	const value = useMemo<GameContextValue>(
		() => ({
			room,
			playerId,
			currentPlayer,
			isHost,
			secret,
			error,
			connected,
			createRoom,
			joinRoom,
			leaveRoom,
			run,
		}),
		[
			room,
			playerId,
			currentPlayer,
			isHost,
			secret,
			error,
			connected,
			createRoom,
			joinRoom,
			leaveRoom,
			run,
		],
	)

	return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame(): GameContextValue {
	const value = useContext(GameContext)
	if (!value) throw new Error('useGame debe usarse dentro de GameProvider.')
	return value
}

function saveSession(roomCode: string, playerId: string): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify({ roomCode, playerId }))
}

function readSession(): SavedSession | null {
	try {
		const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') as SavedSession | null
		if (!parsed?.roomCode || !parsed?.playerId) return null
		return parsed
	} catch {
		return null
	}
}

function clearSession(): void {
	localStorage.removeItem(STORAGE_KEY)
}
