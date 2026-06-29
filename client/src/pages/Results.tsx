import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PlayerList } from '../components/PlayerList'
import { RoomHeader } from '../components/RoomHeader'
import { useGame } from '../context/gameContext'
import type { RoundResult } from '../types/game'

export function Results() {
	const { isHost, room, run } = useGame()

	if (!room) return null

	const result = room.lastResult && !('final' in room.lastResult) ? room.lastResult : null
	const isLastRound = room.currentRound >= room.totalRounds

	return (
		<div className="page-stack">
			<RoomHeader />

			{result ? <RoundSummary result={result} /> : null}

			<Card>
				<h2>Votos</h2>
				<div className="vote-list">
					{result?.votes.map((vote) => (
						<div className="vote-row" key={`${vote.voterId}-${vote.votedId}`}>
							<strong>{vote.voterName}</strong>
							<span>votó por</span>
							<strong>{vote.votedName}</strong>
						</div>
					))}
				</div>
			</Card>

			<Card>
				<h2>Puntuación</h2>
				<PlayerList players={room.players} />
			</Card>

			<Card className="center-card">
				{isHost ? (
					<Button onClick={() => void run('game:next_round')}>
						{isLastRound ? 'Ver resultado final' : 'Siguiente ronda'}
					</Button>
				) : (
					<p className="small-text">Esperando al host.</p>
				)}
			</Card>
		</div>
	)
}

function RoundSummary({ result }: { result: RoundResult }) {
	const winnerLabel =
		result.winner === 'civilians' ? 'Ganaron los civiles' : 'Ganaron los impostores'

	return (
		<Card className="center-card">
			<p className="eyebrow">Resultado ronda {result.round}</p>
			<h2>{winnerLabel}</h2>
			<p>
				Palabra civil: <strong>{result.civilWord}</strong>
			</p>
			<p>
				Más votado: <strong>{result.votedOutNames.join(', ') || 'Nadie'}</strong>
			</p>
			<p>
				Impostor/es:{' '}
				<strong>{result.impostors.map((impostor) => impostor.name).join(', ')}</strong>
			</p>
			{result.isTie ? <p className="small-text">Hubo empate en la votación.</p> : null}
		</Card>
	)
}
