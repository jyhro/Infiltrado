import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PlayerList } from '../components/PlayerList'
import { RoomHeader } from '../components/RoomHeader'
import { useGame } from '../context/gameContext'

export function Voting() {
	const { currentPlayer, room, run } = useGame()

	if (!room) return null

	const hasVoted = currentPlayer?.hasVoted ?? false
	const votesCount = room.round?.votesCount ?? room.players.filter((player) => player.hasVoted).length
	const totalVoters = room.round?.totalVoters ?? room.players.length

	return (
		<div className="page-stack">
			<RoomHeader />

			<Card>
				<h2>Votación</h2>
				<p>¿Quién crees que es el impostor?</p>

				{hasVoted ? (
					<p className="small-text">Tu voto fue enviado. Esperando a los demás jugadores.</p>
				) : (
					<div className="vote-grid">
						{room.players.map((player) => (
							<Button
								disabled={player.id === currentPlayer?.id}
								key={player.id}
								onClick={() => void run('game:vote', { votedPlayerId: player.id })}
								variant="secondary"
							>
								{player.name}
							</Button>
						))}
					</div>
				)}
			</Card>

			<Card>
				<div className="section-title">
					<h2>Estado de votos</h2>
					<span>
						{votesCount}/{totalVoters}
					</span>
				</div>
				<PlayerList players={room.players} showVotes />
			</Card>
		</div>
	)
}
