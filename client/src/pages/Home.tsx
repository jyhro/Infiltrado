import { useNavigate } from '@tanstack/react-router'
import {
	CheckCircle2,
	Clock,
	Eye,
	LogIn,
	Plus,
	Share2,
	SlidersHorizontal,
	Sparkles,
	Users,
} from 'lucide-react'
import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { CategoryIcon } from '../components/CategoryIcon'
import { useGame } from '../context/gameContext'
import {
	CATEGORY_META,
	DEFAULT_SETTINGS,
	DIFFICULTY_META,
	GAME_MODE_PRESETS,
	getCategoryLabel,
} from '../lib/gameMeta'
import { playSound, startMusic } from '../lib/sounds'
import type { Category, Difficulty, GameMode, GameSettings, ImpostorMode } from '../types/game'

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:4000'

const FALLBACK_CATEGORIES: Category[] = [
	'comida',
	'animales',
	'lugares',
	'objetos',
	'tecnologia',
	'biblia',
	'deportes',
]

interface HomeProps {
	initialRoomCode?: string
}

type NumericSettingKey =
	| 'impostorCount'
	| 'rounds'
	| 'secondsPerPlayer'
	| 'extraSeconds'

const ONBOARDING_STEPS = [
	{
		icon: Users,
		title: 'Crea la sala',
		text: 'El host define modo, categoria y dificultad.',
	},
	{
		icon: Share2,
		title: 'Comparte el codigo',
		text: 'Los demas entran por codigo o QR.',
	},
	{
		icon: Eye,
		title: 'Revela en privado',
		text: 'Cada jugador desliza para ver su palabra.',
	},
]

export function Home({ initialRoomCode = '' }: HomeProps) {
	const navigate = useNavigate()
	const { createRoom, joinRoom, room } = useGame()
	const [mode, setMode] = useState<'create' | 'join'>(initialRoomCode ? 'join' : 'create')
	const [playerName, setPlayerName] = useState('')
	const [joinCode, setJoinCode] = useState(initialRoomCode.toUpperCase())
	const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS)
	const [categories, setCategories] = useState<string[]>(FALLBACK_CATEGORIES)
	const [submitting, setSubmitting] = useState(false)

	useEffect(() => {
		if (initialRoomCode) {
			setMode('join')
			setJoinCode(initialRoomCode.toUpperCase())
		}
	}, [initialRoomCode])

	useEffect(() => {
		fetch(`${SERVER_URL}/api/categories`)
			.then((response) => response.json() as Promise<{ categories?: string[] }>)
			.then((payload) => {
				if (payload.categories?.length) setCategories(payload.categories)
			})
			.catch(() => {
				setCategories(FALLBACK_CATEGORIES)
			})
	}, [])

	useEffect(() => {
		if (room) void navigate({ to: '/room' })
	}, [navigate, room])

	const categoryOptions = useMemo(
		() => categories.map((category) => category.toLowerCase()),
		[categories],
	)

	async function handleCreate(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		startMusic()
		setSubmitting(true)
		try {
			const res = await createRoom(playerName, settings)
			if (res.ok) {
				playSound('buy')
				void navigate({ to: '/room' })
			}
		} finally {
			setSubmitting(false)
		}
	}

	async function handleJoin(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		startMusic()
		setSubmitting(true)
		try {
			const res = await joinRoom(joinCode, playerName)
			if (res.ok) {
				playSound('buy')
				void navigate({ to: '/room' })
			}
		} finally {
			setSubmitting(false)
		}
	}

	function updateNumberSetting(key: NumericSettingKey, value: string) {
		setSettings((current) => ({
			...current,
			[key]: Number(value),
		}))
	}

	function applyGameMode(gameMode: GameMode) {
		const preset = GAME_MODE_PRESETS[gameMode]
		setSettings((current) => ({
			...current,
			gameMode,
			category: preset.category,
			difficulty: preset.difficulty,
			impostorMode: preset.impostorMode,
			secondsPerPlayer: preset.secondsPerPlayer,
			extraSeconds: preset.extraSeconds,
		}))
	}

	function updateCategory(category: string) {
		setSettings((current) => ({
			...current,
			category: category as Category,
		}))
	}

	function updateDifficulty(difficulty: Difficulty) {
		setSettings((current) => ({
			...current,
			difficulty,
		}))
	}

	return (
		<div className="home-grid">
			<section className="home-intro">
				<Card className="hero-card">
					<div className="app-mark">
						<Sparkles aria-hidden="true" size={20} />
					</div>
					<p className="eyebrow">Juego multijugador</p>
					<h1>El Impostor</h1>
					<p>
						Un jugador recibe una palabra cercana o ninguna. Los demas comparten una
						palabra secreta y deben descubrir quien esta improvisando.
					</p>

					<div className="mode-tabs" role="tablist" aria-label="Modo de entrada">
						<button
							aria-selected={mode === 'create'}
							className={mode === 'create' ? 'active' : ''}
							onClick={() => setMode('create')}
							role="tab"
							type="button"
						>
							<Plus aria-hidden="true" size={18} />
							Crear
						</button>
						<button
							aria-selected={mode === 'join'}
							className={mode === 'join' ? 'active' : ''}
							onClick={() => setMode('join')}
							role="tab"
							type="button"
						>
							<LogIn aria-hidden="true" size={18} />
							Unirse
						</button>
					</div>
				</Card>

				<section className="onboarding-strip" aria-label="Como funciona">
					{ONBOARDING_STEPS.map((step) => {
						const Icon = step.icon
						return (
							<div className="onboarding-step" key={step.title}>
								<div className="step-icon">
									<Icon aria-hidden="true" size={18} />
								</div>
								<div>
									<strong>{step.title}</strong>
									<span>{step.text}</span>
								</div>
							</div>
						)
					})}
				</section>
			</section>

			<Card className="setup-card">
				{mode === 'create' ? (
					<form className="form-stack" onSubmit={handleCreate}>
						<div className="form-heading">
							<div>
								<p className="eyebrow">Nueva partida</p>
								<h2>Configura tu sala</h2>
							</div>
							<SlidersHorizontal aria-hidden="true" size={22} />
						</div>

						<label>
							Tu nombre
							<input
								autoComplete="name"
								onChange={(event) => setPlayerName(event.target.value)}
								placeholder="Yeiser"
								value={playerName}
							/>
						</label>

						<fieldset className="control-group">
							<legend>Modo de juego</legend>
							<div className="preset-grid">
								{(Object.keys(GAME_MODE_PRESETS) as GameMode[]).map((gameMode) => {
									const preset = GAME_MODE_PRESETS[gameMode]
									const active = settings.gameMode === gameMode
									return (
										<button
											className={`preset-card ${active ? 'active' : ''}`.trim()}
											key={gameMode}
											onClick={() => applyGameMode(gameMode)}
											type="button"
										>
											<span>{preset.label}</span>
											<small>{preset.description}</small>
										</button>
									)
								})}
							</div>
						</fieldset>

						<fieldset className="control-group">
							<legend>Categoria</legend>
							<div className="category-grid">
								{categoryOptions.map((category) => {
									const meta = CATEGORY_META[category as Category]
									const active = settings.category === category
									return (
										<button
											className={`category-option ${active ? 'active' : ''}`.trim()}
											key={category}
											onClick={() => updateCategory(category)}
											style={
												{
													'--category-accent': meta?.accent ?? '#03dac6',
												} as CSSProperties
											}
											type="button"
										>
											<span className="category-icon">
												<CategoryIcon category={category} />
											</span>
											<strong>{getCategoryLabel(category)}</strong>
											<small>{meta?.description ?? 'Categoria personalizada.'}</small>
										</button>
									)
								})}
							</div>
						</fieldset>

						<fieldset className="control-group">
							<legend>Dificultad</legend>
							<div className="difficulty-grid">
								{(Object.keys(DIFFICULTY_META) as Difficulty[]).map((difficulty) => (
									<button
										className={`difficulty-chip ${
											settings.difficulty === difficulty ? 'active' : ''
										}`.trim()}
										key={difficulty}
										onClick={() => updateDifficulty(difficulty)}
										type="button"
									>
										<strong>{DIFFICULTY_META[difficulty].label}</strong>
										<span>{DIFFICULTY_META[difficulty].description}</span>
									</button>
								))}
							</div>
						</fieldset>

						<div className="form-row">
							<label>
								Impostores
								<input
									max={5}
									min={1}
									onChange={(event) =>
										updateNumberSetting('impostorCount', event.target.value)
									}
									type="number"
									value={settings.impostorCount}
								/>
							</label>
							<label>
								Rondas
								<input
									max={20}
									min={1}
									onChange={(event) => updateNumberSetting('rounds', event.target.value)}
									type="number"
									value={settings.rounds}
								/>
							</label>
						</div>

						<div className="form-row">
							<label>
								Seg/jugador
								<input
									max={90}
									min={5}
									onChange={(event) =>
										updateNumberSetting('secondsPerPlayer', event.target.value)
									}
									type="number"
									value={settings.secondsPerPlayer}
								/>
							</label>
							<label>
								Tiempo extra
								<input
									max={300}
									min={0}
									onChange={(event) =>
										updateNumberSetting('extraSeconds', event.target.value)
									}
									type="number"
									value={settings.extraSeconds}
								/>
							</label>
						</div>

						<label>
							Modo del impostor
							<select
								onChange={(event) =>
									setSettings((current) => ({
										...current,
										impostorMode: event.target.value as ImpostorMode,
									}))
								}
								value={settings.impostorMode}
							>
								<option value="related">Recibe palabra relacionada</option>
								<option value="blank">No recibe palabra</option>
							</select>
						</label>

						<Button disabled={submitting} type="submit">
							{submitting ? (
								'Creando...'
							) : (
								<>
									<CheckCircle2 aria-hidden="true" size={18} />
									Crear sala
								</>
							)}
						</Button>
					</form>
				) : (
					<form className="form-stack" onSubmit={handleJoin}>
						<div className="form-heading">
							<div>
								<p className="eyebrow">Entrar a partida</p>
								<h2>Unete a la sala</h2>
							</div>
							<LogIn aria-hidden="true" size={22} />
						</div>
						<label>
							Tu nombre
							<input
								autoComplete="name"
								onChange={(event) => setPlayerName(event.target.value)}
								placeholder="Maria"
								value={playerName}
							/>
						</label>
						<label>
							Codigo de sala
							<input
								autoCapitalize="characters"
								onChange={(event) => setJoinCode(event.target.value.toUpperCase())}
								placeholder="ABC123"
								value={joinCode}
							/>
						</label>
						<div className="join-hint">
							<Clock aria-hidden="true" size={18} />
							<span>Si vienes de un QR, el codigo ya queda listo aqui.</span>
						</div>
						<Button disabled={submitting} type="submit">
							{submitting ? (
								'Entrando...'
							) : (
								<>
									<LogIn aria-hidden="true" size={18} />
									Entrar a sala
								</>
							)}
						</Button>
					</form>
				)}
			</Card>
		</div>
	)
}
