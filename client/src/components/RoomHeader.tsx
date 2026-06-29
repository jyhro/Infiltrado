import { LogOut } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { Button } from './Button'
import { useGame } from '../context/gameContext'

export function RoomHeader() {
	const navigate = useNavigate()
	const { currentPlayer, leaveRoom, room } = useGame()

	async function handleLeave() {
		await leaveRoom()
		void navigate({ to: '/' })
	}

	if (!room) return null

	return (
		<header className="room-header">
			<div>
				<p className="eyebrow">Sala {room.code}</p>
				<h1>El Impostor</h1>
				<p>Jugador: {currentPlayer?.name ?? 'Invitado'}</p>
			</div>
			<Button onClick={handleLeave} variant="ghost">
				<LogOut aria-hidden="true" size={18} />
				Salir
			</Button>
		</header>
	)
}
