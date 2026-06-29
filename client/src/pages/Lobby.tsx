import { Play, Share2 } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CategoryIcon } from '../components/CategoryIcon'
import { PlayerList } from '../components/PlayerList'
import { RoomHeader } from '../components/RoomHeader'
import { useGame } from '../context/gameContext'
import { GAME_MODE_PRESETS, getCategoryLabel, getDifficultyLabel } from '../lib/gameMeta'

export function Lobby() {
	const { isHost, room, run } = useGame()

	if (!room) return null

	const joinUrl = `${window.location.origin}/join/${room.code}`
	const modeLabel = GAME_MODE_PRESETS[room.settings.gameMode]?.label ?? 'Personalizado'

	return (
		<div className="page-stack">
			<RoomHeader />

			<Card className="lobby-share-card">
				<div>
					<p className="eyebrow">Código de sala</p>
					<div className="room-code">{room.code}</div>
					<p className="small-text">Comparte este QR o el enlace: {joinUrl}</p>
				</div>
				<div className="qr-wrap">
					<QRCodeSVG bgColor="transparent" fgColor="#f0f8ff" size={172} value={joinUrl} />
				</div>
				<div className="share-badge">
					<Share2 aria-hidden="true" size={16} />
					Listo para invitar
				</div>
			</Card>

			<Card>
				<div className="section-title">
					<h2>Jugadores</h2>
					<span>{room.players.length}/20</span>
				</div>
				<PlayerList players={room.players} />
			</Card>

			<Card>
				<h2>Configuración</h2>
				<div className="settings-summary">
					<div>
						<span>Modo</span>
						<strong>{modeLabel}</strong>
					</div>
					<div>
						<span>Categoria</span>
						<strong className="inline-icon-label">
							<CategoryIcon category={room.settings.category} size={18} />
							{getCategoryLabel(room.settings.category)}
						</strong>
					</div>
					<div>
						<span>Dificultad</span>
						<strong>{getDifficultyLabel(room.settings.difficulty)}</strong>
					</div>
					<div>
						<span>Impostor</span>
						<strong>
							{room.settings.impostorMode === 'blank'
								? 'Sin palabra'
								: 'Palabra relacionada'}
						</strong>
					</div>
					<div>
						<span>Rondas</span>
						<strong>{room.settings.rounds}</strong>
					</div>
					<div>
						<span>Tiempo</span>
						<strong>
							{room.settings.secondsPerPlayer}s + {room.settings.extraSeconds}s
						</strong>
					</div>
				</div>

				{isHost ? (
					<Button onClick={() => void run('game:start')}>
						<Play aria-hidden="true" size={18} />
						Iniciar partida
					</Button>
				) : (
					<p className="small-text">Esperando que el host inicie...</p>
				)}
			</Card>
		</div>
	)
}
