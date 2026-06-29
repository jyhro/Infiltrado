// @ts-nocheck
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useGame } from '../context/gameContext'
import { Discussion } from '../pages/Discussion'
import { Finished } from '../pages/Finished'
import { Lobby } from '../pages/Lobby'
import { Results } from '../pages/Results'
import { Reveal } from '../pages/Reveal'
import { Voting } from '../pages/Voting'

export const Route = createFileRoute('/room')({
	beforeLoad: ({ context }) => {
		if (!context.game.room && !hasSavedSession()) {
			throw redirect({ to: '/' })
		}
	},
	component: RoomPage,
})

function RoomPage() {
	const navigate = useNavigate()
	const { room } = useGame()

	if (!room) {
		return (
			<Card className="center-card">
				<h1>Recuperando sala...</h1>
				<p className="small-text">Si la sesión expiró, vuelve al inicio y entra con el código.</p>
				<Button onClick={() => void navigate({ to: '/' })} variant="secondary">
					Ir al inicio
				</Button>
			</Card>
		)
	}

	switch (room.status) {
		case 'waiting':
			return <Lobby />
		case 'revealing':
			return <Reveal />
		case 'discussion':
			return <Discussion />
		case 'voting':
			return <Voting />
		case 'results':
			return <Results />
		case 'finished':
			return <Finished />
		default:
			return null
	}
}

function hasSavedSession(): boolean {
	try {
		return Boolean(window.localStorage.getItem('impostor-game-session'))
	} catch {
		return false
	}
}
