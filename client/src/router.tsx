import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import type { GameContextValue } from './types/game'

export type RouterContext = { game: GameContextValue }

export const router = createRouter({
	routeTree,
	context: {} as RouterContext,
})

declare module '@tanstack/react-router' {
	interface Register {
		router: typeof router
	}
}
