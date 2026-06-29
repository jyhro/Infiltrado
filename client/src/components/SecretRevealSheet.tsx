import { ChevronUp, Eye } from 'lucide-react'
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { playSound } from '../lib/sounds'
import { Button } from './Button'

interface SecretRevealSheetProps {
	word: string
	roleText: string
	difficultyLabel: string
	danger?: boolean
}

export function SecretRevealSheet({
	word,
	roleText,
	difficultyLabel,
	danger = false,
}: SecretRevealSheetProps) {
	const [revealed, setRevealed] = useState(false)
	const [drag, setDrag] = useState(0)
	const startYRef = useRef<number | null>(null)

	function reveal() {
		if (revealed) return
		setRevealed(true)
		setDrag(0)
		playSound('beep')
	}

	function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
		if (revealed) return
		startYRef.current = event.clientY
		event.currentTarget.setPointerCapture(event.pointerId)
	}

	function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
		if (revealed || startYRef.current === null) return
		const delta = Math.max(0, startYRef.current - event.clientY)
		setDrag(Math.min(delta, 96))
	}

	function handlePointerUp() {
		if (drag >= 64) reveal()
		else setDrag(0)
		startYRef.current = null
	}

	return (
		<div
			className={`secret-reveal ${revealed ? 'revealed' : ''} ${
				danger ? 'danger' : ''
			}`.trim()}
		>
			<div
				className="secret-drag-zone"
				onPointerCancel={handlePointerUp}
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
				style={{ '--drag-y': `${drag * -1}px` } as CSSProperties}
			>
				<div className="drag-handle" />
				{revealed ? (
					<>
						<p className="eyebrow">{roleText}</p>
						<div className={`secret-word ${danger ? 'danger' : ''}`.trim()}>{word}</div>
						<span className="difficulty-pill">Dificultad: {difficultyLabel}</span>
					</>
				) : (
					<>
						<ChevronUp aria-hidden="true" size={28} />
						<h2>Desliza hacia arriba</h2>
						<p className="small-text">Revela tu palabra solo cuando nadie mire.</p>
						<Button onClick={reveal} sound="none" variant="secondary">
							<Eye aria-hidden="true" size={18} />
							Ver palabra
						</Button>
					</>
				)}
			</div>
		</div>
	)
}
