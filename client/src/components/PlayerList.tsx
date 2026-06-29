import type { PublicPlayer } from '../types/game'

interface PlayerListProps {
	players: PublicPlayer[]
	showVotes?: boolean
}

export function PlayerList({ players, showVotes = false }: PlayerListProps) {
	return (
		<div className="player-list">
			{players.map((player) => (
				<div className="player-row" key={player.id}>
					<div>
						<strong>{player.name}</strong>
						<span>{getPlayerStatus(player)}</span>
					</div>
					<div className="player-meta">
						{showVotes ? <span>{player.hasVoted ? 'Votó' : 'Pendiente'}</span> : null}
						<span>{player.score} pts</span>
					</div>
				</div>
			))}
		</div>
	)
}

function getPlayerStatus(player: PublicPlayer): string {
	if (player.isHost) return 'Host'
	return player.connected ? 'En línea' : 'Desconectado'
}
