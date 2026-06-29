import { RotateCcw } from 'lucide-react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { RoomHeader } from '../components/RoomHeader'
import { useGame } from '../context/gameContext'
import type { RankingEntry } from '../types/game'

export function Finished() {
	const { isHost, room, run } = useGame()

	if (!room) return null

	const ranking: RankingEntry[] =
		room.lastResult && 'final' in room.lastResult
			? room.lastResult.ranking
			: [...room.players]
					.sort((a, b) => b.score - a.score)
					.map((player) => ({
						id: player.id,
						name: player.name,
						score: player.score,
					}))

	return (
		<div className="page-stack">
			<RoomHeader />

			<Card className="center-card">
				<p className="eyebrow">Final</p>
				<h2>Partida terminada</h2>
				<div className="ranking-list">
					{ranking.map((entry, index) => (
						<div className="ranking-row" key={entry.id}>
							<strong>#{index + 1}</strong>
							<span>{entry.name}</span>
							<strong>{entry.score} pts</strong>
						</div>
					))}
				</div>
				{isHost ? (
					<Button onClick={() => void run('game:reset')}>
						<RotateCcw aria-hidden="true" size={18} />
						Volver al lobby
					</Button>
				) : (
					<p className="small-text">Esperando al host.</p>
				)}
			</Card>
		</div>
	)
}
