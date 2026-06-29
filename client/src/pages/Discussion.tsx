import { useCallback } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PlayerList } from '../components/PlayerList'
import { RoomHeader } from '../components/RoomHeader'
import { Timer } from '../components/Timer'
import { useGame } from '../context/gameContext'

export function Discussion() {
	const { isHost, room, run, secret } = useGame()

	const beginVoting = useCallback(() => {
		if (isHost) void run('game:begin_voting')
	}, [isHost, run])

	if (!room) return null

	return (
		<div className="page-stack">
			<RoomHeader />

			<Card className="center-card">
				<h2>Discusión</h2>
				<Timer endsAt={room.round?.timerEndsAt ?? null} onDone={beginVoting} />
				<p>Da una pista relacionada. No digas tu palabra directamente.</p>
				<div className="mini-secret">Tu palabra: {secret?.word ?? 'Sin palabra'}</div>
				{isHost ? (
					<Button onClick={beginVoting}>Iniciar votación ahora</Button>
				) : (
					<p className="small-text">La votación iniciará cuando termine el tiempo.</p>
				)}
			</Card>

			<Card>
				<h2>Orden sugerido</h2>
				<PlayerList players={room.players} />
			</Card>
		</div>
	)
}
