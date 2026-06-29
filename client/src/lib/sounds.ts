import beepUrl from '../assets/sounds/Beep_full.mp3'
import buttonUrl from '../assets/sounds/Game_button.mp3'
import buyUrl from '../assets/sounds/Game_buy.mp3'
import countdownUrl from '../assets/sounds/Game_countdown.mp3'
import musicUrl from '../assets/sounds/Game_music.mp3'
import victoryUrl from '../assets/sounds/Game_victory.mp3'

export type SoundName = 'beep' | 'button' | 'buy' | 'countdown' | 'victory'

const SOUND_SOURCES: Record<SoundName, string> = {
	beep: beepUrl,
	button: buttonUrl,
	buy: buyUrl,
	countdown: countdownUrl,
	victory: victoryUrl,
}

const BASE_VOLUME: Record<SoundName, number> = {
	beep: 0.42,
	button: 0.22,
	buy: 0.34,
	countdown: 0.28,
	victory: 0.48,
}

const cache = new Map<SoundName, HTMLAudioElement>()
let music: HTMLAudioElement | null = null

export function playSound(name: SoundName, volume = BASE_VOLUME[name]) {
	try {
		const source = cache.get(name) ?? new Audio(SOUND_SOURCES[name])
		cache.set(name, source)
		const audio = source.cloneNode(true) as HTMLAudioElement
		audio.volume = volume
		void audio.play()
	} catch {
		// Browser audio can fail before the first trusted user gesture.
	}
}

export function startMusic() {
	try {
		if (!music) {
			music = new Audio(musicUrl)
			music.loop = true
			music.volume = 0.08
		}
		void music.play()
	} catch {
		// Music is optional; ignore autoplay restrictions.
	}
}

export function stopMusic() {
	if (!music) return
	music.pause()
	music.currentTime = 0
}
