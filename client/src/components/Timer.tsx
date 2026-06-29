import { useEffect, useRef, useState } from 'react'
import { playSound } from '../lib/sounds'

interface TimerProps {
	endsAt: number | null
	onDone?: () => void
}

export function Timer({ endsAt, onDone }: TimerProps) {
	const [remaining, setRemaining] = useState(() => getRemainingSeconds(endsAt))
	const hasFiredRef = useRef(false)
	const lastCountdownRef = useRef<number | null>(null)

	useEffect(() => {
		hasFiredRef.current = false
		lastCountdownRef.current = null
		setRemaining(getRemainingSeconds(endsAt))
	}, [endsAt])

	useEffect(() => {
		const interval = window.setInterval(() => {
			const next = getRemainingSeconds(endsAt)
			setRemaining(next)

			if (next > 0 && next <= 5 && next !== lastCountdownRef.current) {
				lastCountdownRef.current = next
				playSound('countdown')
			}

			if (next <= 0 && endsAt && !hasFiredRef.current) {
				hasFiredRef.current = true
				onDone?.()
			}
		}, 500)

		return () => window.clearInterval(interval)
	}, [endsAt, onDone])

	return <div className="timer">{formatSeconds(remaining)}</div>
}

function getRemainingSeconds(endsAt: number | null): number {
	if (!endsAt) return 0
	return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
}

function formatSeconds(totalSeconds: number): string {
	const minutes = Math.floor(totalSeconds / 60)
	const seconds = totalSeconds % 60
	return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
