import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import { useGame } from '../context/gameContext'
import type { RouterContext } from '../router'

export const Route = createRootRouteWithContext<RouterContext>()({
	component: RootLayout,
})

function RootLayout() {
	const { connected, error } = useGame()

	return (
		<main className="app-shell">
			<div className="connection-pill">{connected ? 'Conectado' : 'Reconectando...'}</div>
			{error ? <div className="error-banner">{error}</div> : null}
			<Outlet />
		</main>
	)
}
