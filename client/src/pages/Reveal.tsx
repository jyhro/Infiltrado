import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CategoryIcon } from '../components/CategoryIcon'
import { PlayerList } from '../components/PlayerList'
import { RoomHeader } from '../components/RoomHeader'
import { SecretRevealSheet } from '../components/SecretRevealSheet'
import { useGame } from '../context/gameContext'
import { getCategoryLabel, getDifficultyLabel } from '../lib/gameMeta'

export function Reveal() {
	const { isHost, room, run, secret } = useGame()

	if (!room) return null

	const isBlankImpostor = secret?.role === 'impostor' && secret.word === null
	const visibleWord = isBlankImpostor ? 'No tienes palabra' : secret?.word
	const roleText = secret?.role === 'impostor' ? 'Eres impostor' : 'Eres civil'
	const difficultyLabel = secret?.difficulty ? getDifficultyLabel(secret.difficulty) : 'No aplica'

	return (
		<div className="page-stack">
			<RoomHeader />

			<Card className="secret-card">
				<p className="eyebrow">
					Ronda {room.currentRound} de {room.totalRounds}
				</p>
				<div className="round-context">
					<span>
						<CategoryIcon category={room.settings.category} size={18} />
						{getCategoryLabel(room.settings.category)}
					</span>
					<span>{difficultyLabel}</span>
				</div>
				<h2>{secret ? roleText : 'Recibiendo palabra...'}</h2>
				{secret ? (
					<SecretRevealSheet
						danger={isBlankImpostor}
						difficultyLabel={difficultyLabel}
						key={`${room.currentRound}-${roleText}-${visibleWord ?? ''}`}
						roleText={roleText}
						word={visibleWord ?? '...'}
					/>
				) : (
					<div className="secret-loading">...</div>
				)}
				<p className="small-text">
					No muestres esta pantalla. Da una pista relacionada sin decir tu palabra
					directamente.
				</p>
			</Card>

			<Card>
				<h2>Jugadores en sala</h2>
				<PlayerList players={room.players} />
			</Card>

			<Card className="center-card">
				{isHost ? (
					<Button onClick={() => void run('game:begin_discussion')}>
						Todos vieron su palabra
					</Button>
				) : (
					<p className="small-text">Cuando todos vean su palabra, el host avanzará.</p>
				)}
			</Card>
		</div>
	)
}
