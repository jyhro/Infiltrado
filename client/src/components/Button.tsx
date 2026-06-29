import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react'
import { playSound, type SoundName } from '../lib/sounds'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: 'primary' | 'secondary' | 'ghost'
	className?: string
	sound?: SoundName | 'none'
	children: ReactNode
}

export function Button({
	variant = 'primary',
	className = '',
	sound = 'button',
	onClick,
	disabled,
	children,
	...props
}: ButtonProps) {
	function handleClick(event: MouseEvent<HTMLButtonElement>) {
		if (!disabled && sound !== 'none') playSound(sound)
		onClick?.(event)
	}

	return (
		<button
			className={`btn btn-${variant} ${className}`.trim()}
			disabled={disabled}
			onClick={handleClick}
			type="button"
			{...props}
		>
			{children}
		</button>
	)
}
