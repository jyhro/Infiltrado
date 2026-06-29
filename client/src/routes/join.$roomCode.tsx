// @ts-nocheck
import { createFileRoute } from '@tanstack/react-router'
import { Home } from '../pages/Home'

export const Route = createFileRoute('/join/$roomCode')({
	component: JoinPage,
})

function JoinPage() {
	const { roomCode } = Route.useParams()
	return <Home initialRoomCode={roomCode} />
}
