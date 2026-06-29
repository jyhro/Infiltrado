import { RouterProvider } from '@tanstack/react-router'
import { useGame } from './context/gameContext'
import { router } from './router'

function App() {
	const game = useGame()
	return <RouterProvider context={{ game }} router={router} />
}

export default App
