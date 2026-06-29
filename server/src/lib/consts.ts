export type Difficulty = 'facil' | 'media' | 'dificil' | 'mixta'

export interface RelatedWord {
	word: string
	difficulty: Exclude<Difficulty, 'mixta'>
}

export interface WordSet {
	word: string
	difficulty: Exclude<Difficulty, 'mixta'>
	related: RelatedWord[]
}

export interface GameModePreset {
	name: string
	category: keyof typeof WORD_BANK
	difficulty: Difficulty
	impostorMode: 'related' | 'blank'
	secondsPerPlayer: number
	extraSeconds: number
	description: string
}

export const WORD_BANK = {
	comida: [
		{
			word: 'Pizza',
			difficulty: 'facil',
			related: [
				{ word: 'Calzone', difficulty: 'media' },
				{ word: 'Lasaña', difficulty: 'facil' },
				{ word: 'Focaccia', difficulty: 'dificil' },
				{ word: 'Panini', difficulty: 'media' },
			],
		},
		{
			word: 'Sancocho',
			difficulty: 'media',
			related: [
				{ word: 'Asopao', difficulty: 'media' },
				{ word: 'Cocido', difficulty: 'media' },
				{ word: 'Guiso', difficulty: 'facil' },
				{ word: 'Mondongo', difficulty: 'dificil' },
			],
		},
		{
			word: 'Mofongo',
			difficulty: 'media',
			related: [
				{ word: 'Mangú', difficulty: 'facil' },
				{ word: 'Tostones', difficulty: 'facil' },
				{ word: 'Pastelón', difficulty: 'media' },
				{ word: 'Fufú', difficulty: 'dificil' },
			],
		},
		{
			word: 'Ceviche',
			difficulty: 'media',
			related: [
				{ word: 'Tiradito', difficulty: 'dificil' },
				{ word: 'Aguachile', difficulty: 'dificil' },
				{ word: 'Ensalada de mariscos', difficulty: 'media' },
				{ word: 'Tartar', difficulty: 'media' },
			],
		},
		{
			word: 'Helado',
			difficulty: 'facil',
			related: [
				{ word: 'Gelato', difficulty: 'media' },
				{ word: 'Sorbete', difficulty: 'media' },
				{ word: 'Paleta', difficulty: 'facil' },
				{ word: 'Granizado', difficulty: 'media' },
			],
		},
		{
			word: 'Taco',
			difficulty: 'facil',
			related: [
				{ word: 'Burrito', difficulty: 'facil' },
				{ word: 'Quesadilla', difficulty: 'facil' },
				{ word: 'Tostada', difficulty: 'media' },
				{ word: 'Sope', difficulty: 'dificil' },
			],
		},
		{
			word: 'Risotto',
			difficulty: 'dificil',
			related: [
				{ word: 'Arroz meloso', difficulty: 'media' },
				{ word: 'Paella', difficulty: 'media' },
				{ word: 'Orzotto', difficulty: 'dificil' },
				{ word: 'Arancini', difficulty: 'dificil' },
			],
		},
		{
			word: 'Arepa',
			difficulty: 'facil',
			related: [
				{ word: 'Gordita', difficulty: 'media' },
				{ word: 'Pupusa', difficulty: 'media' },
				{ word: 'Cachapa', difficulty: 'dificil' },
				{ word: 'Tortilla', difficulty: 'facil' },
			],
		},
		{
			word: 'Croissant',
			difficulty: 'media',
			related: [
				{ word: 'Brioche', difficulty: 'media' },
				{ word: 'Danish', difficulty: 'dificil' },
				{ word: 'Pan de mantequilla', difficulty: 'facil' },
				{ word: 'Napolitana', difficulty: 'media' },
			],
		},
		{
			word: 'Ramen',
			difficulty: 'media',
			related: [
				{ word: 'Udon', difficulty: 'media' },
				{ word: 'Pho', difficulty: 'dificil' },
				{ word: 'Soba', difficulty: 'dificil' },
				{ word: 'Sopa de fideos', difficulty: 'facil' },
			],
		},
	],
	animales: [
		{
			word: 'Perro',
			difficulty: 'facil',
			related: [
				{ word: 'Lobo', difficulty: 'facil' },
				{ word: 'Coyote', difficulty: 'media' },
				{ word: 'Zorro', difficulty: 'media' },
				{ word: 'Dingo', difficulty: 'dificil' },
			],
		},
		{
			word: 'Tiburón',
			difficulty: 'facil',
			related: [
				{ word: 'Orca', difficulty: 'media' },
				{ word: 'Barracuda', difficulty: 'dificil' },
				{ word: 'Pez espada', difficulty: 'media' },
				{ word: 'Manta raya', difficulty: 'media' },
			],
		},
		{
			word: 'Águila',
			difficulty: 'facil',
			related: [
				{ word: 'Halcón', difficulty: 'facil' },
				{ word: 'Gavilán', difficulty: 'media' },
				{ word: 'Cóndor', difficulty: 'media' },
				{ word: 'Milano', difficulty: 'dificil' },
			],
		},
		{
			word: 'León',
			difficulty: 'facil',
			related: [
				{ word: 'Tigre', difficulty: 'facil' },
				{ word: 'Jaguar', difficulty: 'media' },
				{ word: 'Puma', difficulty: 'media' },
				{ word: 'Leopardo', difficulty: 'media' },
			],
		},
		{
			word: 'Caballo',
			difficulty: 'facil',
			related: [
				{ word: 'Burro', difficulty: 'facil' },
				{ word: 'Mula', difficulty: 'media' },
				{ word: 'Cebra', difficulty: 'media' },
				{ word: 'Pony', difficulty: 'facil' },
			],
		},
		{
			word: 'Pulpo',
			difficulty: 'media',
			related: [
				{ word: 'Calamar', difficulty: 'media' },
				{ word: 'Sepia', difficulty: 'dificil' },
				{ word: 'Medusa', difficulty: 'media' },
				{ word: 'Nautilo', difficulty: 'dificil' },
			],
		},
		{
			word: 'Flamenco',
			difficulty: 'media',
			related: [
				{ word: 'Garza', difficulty: 'media' },
				{ word: 'Cigüeña', difficulty: 'media' },
				{ word: 'Pelícano', difficulty: 'media' },
				{ word: 'Ibis', difficulty: 'dificil' },
			],
		},
		{
			word: 'Murciélago',
			difficulty: 'media',
			related: [
				{ word: 'Zorro volador', difficulty: 'dificil' },
				{ word: 'Lechuza', difficulty: 'media' },
				{ word: 'Topo', difficulty: 'media' },
				{ word: 'Ratón', difficulty: 'facil' },
			],
		},
		{
			word: 'Camaleón',
			difficulty: 'dificil',
			related: [
				{ word: 'Iguana', difficulty: 'media' },
				{ word: 'Gecko', difficulty: 'dificil' },
				{ word: 'Lagarto', difficulty: 'facil' },
				{ word: 'Salamandra', difficulty: 'dificil' },
			],
		},
		{
			word: 'Colibrí',
			difficulty: 'dificil',
			related: [
				{ word: 'Picaflor', difficulty: 'dificil' },
				{ word: 'Canario', difficulty: 'media' },
				{ word: 'Golondrina', difficulty: 'media' },
				{ word: 'Abejaruco', difficulty: 'dificil' },
			],
		},
	],
	lugares: [
		{
			word: 'Playa',
			difficulty: 'facil',
			related: [
				{ word: 'Isla', difficulty: 'facil' },
				{ word: 'Bahía', difficulty: 'media' },
				{ word: 'Malecón', difficulty: 'media' },
				{ word: 'Cayo', difficulty: 'dificil' },
			],
		},
		{
			word: 'Escuela',
			difficulty: 'facil',
			related: [
				{ word: 'Colegio', difficulty: 'facil' },
				{ word: 'Universidad', difficulty: 'facil' },
				{ word: 'Aula', difficulty: 'media' },
				{ word: 'Biblioteca', difficulty: 'media' },
			],
		},
		{
			word: 'Hospital',
			difficulty: 'facil',
			related: [
				{ word: 'Clínica', difficulty: 'facil' },
				{ word: 'Consultorio', difficulty: 'media' },
				{ word: 'Emergencia', difficulty: 'media' },
				{ word: 'Laboratorio', difficulty: 'media' },
			],
		},
		{
			word: 'Aeropuerto',
			difficulty: 'facil',
			related: [
				{ word: 'Terminal', difficulty: 'media' },
				{ word: 'Pista', difficulty: 'media' },
				{ word: 'Hangar', difficulty: 'dificil' },
				{ word: 'Puerto', difficulty: 'facil' },
			],
		},
		{
			word: 'Iglesia',
			difficulty: 'facil',
			related: [
				{ word: 'Capilla', difficulty: 'media' },
				{ word: 'Templo', difficulty: 'facil' },
				{ word: 'Santuario', difficulty: 'media' },
				{ word: 'Catedral', difficulty: 'media' },
			],
		},
		{
			word: 'Mercado',
			difficulty: 'facil',
			related: [
				{ word: 'Colmado', difficulty: 'media' },
				{ word: 'Supermercado', difficulty: 'facil' },
				{ word: 'Bazar', difficulty: 'media' },
				{ word: 'Feria', difficulty: 'media' },
			],
		},
		{
			word: 'Museo',
			difficulty: 'media',
			related: [
				{ word: 'Galería', difficulty: 'media' },
				{ word: 'Archivo', difficulty: 'dificil' },
				{ word: 'Exposición', difficulty: 'media' },
				{ word: 'Centro cultural', difficulty: 'media' },
			],
		},
		{
			word: 'Teatro',
			difficulty: 'media',
			related: [
				{ word: 'Auditorio', difficulty: 'media' },
				{ word: 'Ópera', difficulty: 'dificil' },
				{ word: 'Cine', difficulty: 'facil' },
				{ word: 'Escenario', difficulty: 'media' },
			],
		},
		{
			word: 'Monasterio',
			difficulty: 'dificil',
			related: [
				{ word: 'Convento', difficulty: 'media' },
				{ word: 'Abadía', difficulty: 'dificil' },
				{ word: 'Ermita', difficulty: 'dificil' },
				{ word: 'Santuario', difficulty: 'media' },
			],
		},
		{
			word: 'Observatorio',
			difficulty: 'dificil',
			related: [
				{ word: 'Planetario', difficulty: 'media' },
				{ word: 'Telescopio', difficulty: 'media' },
				{ word: 'Laboratorio', difficulty: 'media' },
				{ word: 'Mirador', difficulty: 'facil' },
			],
		},
	],
	objetos: [
		{
			word: 'Teléfono',
			difficulty: 'facil',
			related: [
				{ word: 'Tablet', difficulty: 'facil' },
				{ word: 'Reloj inteligente', difficulty: 'media' },
				{ word: 'Radio', difficulty: 'media' },
				{ word: 'Walkie-talkie', difficulty: 'dificil' },
			],
		},
		{
			word: 'Silla',
			difficulty: 'facil',
			related: [
				{ word: 'Butaca', difficulty: 'media' },
				{ word: 'Banco', difficulty: 'facil' },
				{ word: 'Sofá', difficulty: 'facil' },
				{ word: 'Taburete', difficulty: 'media' },
			],
		},
		{
			word: 'Llave',
			difficulty: 'facil',
			related: [
				{ word: 'Candado', difficulty: 'facil' },
				{ word: 'Cerradura', difficulty: 'media' },
				{ word: 'Tarjeta de acceso', difficulty: 'media' },
				{ word: 'Control remoto', difficulty: 'media' },
			],
		},
		{
			word: 'Mochila',
			difficulty: 'facil',
			related: [
				{ word: 'Maleta', difficulty: 'facil' },
				{ word: 'Bolso', difficulty: 'facil' },
				{ word: 'Cartera', difficulty: 'media' },
				{ word: 'Riñonera', difficulty: 'dificil' },
			],
		},
		{
			word: 'Lápiz',
			difficulty: 'facil',
			related: [
				{ word: 'Bolígrafo', difficulty: 'facil' },
				{ word: 'Marcador', difficulty: 'media' },
				{ word: 'Crayón', difficulty: 'media' },
				{ word: 'Portaminas', difficulty: 'dificil' },
			],
		},
		{
			word: 'Sombrilla',
			difficulty: 'media',
			related: [
				{ word: 'Paraguas', difficulty: 'facil' },
				{ word: 'Toldo', difficulty: 'media' },
				{ word: 'Gorra', difficulty: 'media' },
				{ word: 'Visera', difficulty: 'media' },
			],
		},
		{
			word: 'Brújula',
			difficulty: 'dificil',
			related: [
				{ word: 'Mapa', difficulty: 'facil' },
				{ word: 'GPS', difficulty: 'media' },
				{ word: 'Astrolabio', difficulty: 'dificil' },
				{ word: 'Clinómetro', difficulty: 'dificil' },
			],
		},
		{
			word: 'Micrófono',
			difficulty: 'media',
			related: [
				{ word: 'Altavoz', difficulty: 'facil' },
				{ word: 'Audífonos', difficulty: 'facil' },
				{ word: 'Grabadora', difficulty: 'media' },
				{ word: 'Intercomunicador', difficulty: 'dificil' },
			],
		},
		{
			word: 'Linterna',
			difficulty: 'media',
			related: [
				{ word: 'Lámpara', difficulty: 'facil' },
				{ word: 'Farol', difficulty: 'media' },
				{ word: 'Reflector', difficulty: 'media' },
				{ word: 'Candil', difficulty: 'dificil' },
			],
		},
		{
			word: 'Termo',
			difficulty: 'media',
			related: [
				{ word: 'Botella', difficulty: 'facil' },
				{ word: 'Cantimplora', difficulty: 'dificil' },
				{ word: 'Taza térmica', difficulty: 'media' },
				{ word: 'Jarra', difficulty: 'facil' },
			],
		},
	],
	tecnologia: [
		{
			word: 'JavaScript',
			difficulty: 'media',
			related: [
				{ word: 'TypeScript', difficulty: 'media' },
				{ word: 'React', difficulty: 'media' },
				{ word: 'Node.js', difficulty: 'media' },
				{ word: 'Python', difficulty: 'facil' },
			],
		},
		{
			word: 'Servidor',
			difficulty: 'facil',
			related: [
				{ word: 'Cliente', difficulty: 'media' },
				{ word: 'API', difficulty: 'media' },
				{ word: 'Base de datos', difficulty: 'facil' },
				{ word: 'Hosting', difficulty: 'media' },
			],
		},
		{
			word: 'Contraseña',
			difficulty: 'facil',
			related: [
				{ word: 'PIN', difficulty: 'facil' },
				{ word: 'Token', difficulty: 'media' },
				{ word: 'Clave', difficulty: 'facil' },
				{ word: 'Autenticación', difficulty: 'dificil' },
			],
		},
		{
			word: 'Robot',
			difficulty: 'facil',
			related: [
				{ word: 'Dron', difficulty: 'media' },
				{ word: 'Android', difficulty: 'media' },
				{ word: 'Brazo mecánico', difficulty: 'dificil' },
				{ word: 'IA', difficulty: 'media' },
			],
		},
		{
			word: 'Internet',
			difficulty: 'facil',
			related: [
				{ word: 'WiFi', difficulty: 'facil' },
				{ word: 'Navegador', difficulty: 'facil' },
				{ word: 'Red', difficulty: 'media' },
				{ word: 'Protocolo', difficulty: 'dificil' },
			],
		},
		{
			word: 'Algoritmo',
			difficulty: 'dificil',
			related: [
				{ word: 'Función', difficulty: 'media' },
				{ word: 'Modelo', difficulty: 'media' },
				{ word: 'Recursión', difficulty: 'dificil' },
				{ word: 'Flujo', difficulty: 'media' },
			],
		},
		{
			word: 'Bluetooth',
			difficulty: 'media',
			related: [
				{ word: 'WiFi', difficulty: 'facil' },
				{ word: 'NFC', difficulty: 'dificil' },
				{ word: 'Infrarrojo', difficulty: 'dificil' },
				{ word: 'Emparejamiento', difficulty: 'media' },
			],
		},
		{
			word: 'Firewall',
			difficulty: 'dificil',
			related: [
				{ word: 'Antivirus', difficulty: 'media' },
				{ word: 'Proxy', difficulty: 'dificil' },
				{ word: 'VPN', difficulty: 'media' },
				{ word: 'Cifrado', difficulty: 'dificil' },
			],
		},
		{
			word: 'Nube',
			difficulty: 'media',
			related: [
				{ word: 'Servidor', difficulty: 'facil' },
				{ word: 'Almacenamiento', difficulty: 'facil' },
				{ word: 'Backup', difficulty: 'media' },
				{ word: 'Data center', difficulty: 'dificil' },
			],
		},
		{
			word: 'Código QR',
			difficulty: 'media',
			related: [
				{ word: 'Código de barras', difficulty: 'facil' },
				{ word: 'Escáner', difficulty: 'media' },
				{ word: 'Enlace', difficulty: 'facil' },
				{ word: 'NFC', difficulty: 'dificil' },
			],
		},
	],
	biblia: [
		{
			word: 'Moisés',
			difficulty: 'facil',
			related: [
				{ word: 'Aarón', difficulty: 'media' },
				{ word: 'Josué', difficulty: 'media' },
				{ word: 'Faraón', difficulty: 'facil' },
				{ word: 'Éxodo', difficulty: 'media' },
			],
		},
		{
			word: 'David',
			difficulty: 'facil',
			related: [
				{ word: 'Goliat', difficulty: 'facil' },
				{ word: 'Saúl', difficulty: 'media' },
				{ word: 'Salomón', difficulty: 'media' },
				{ word: 'Pastor', difficulty: 'facil' },
			],
		},
		{
			word: 'Noé',
			difficulty: 'facil',
			related: [
				{ word: 'Arca', difficulty: 'facil' },
				{ word: 'Diluvio', difficulty: 'facil' },
				{ word: 'Sem', difficulty: 'dificil' },
				{ word: 'Pacto', difficulty: 'media' },
			],
		},
		{
			word: 'Daniel',
			difficulty: 'media',
			related: [
				{ word: 'Leones', difficulty: 'facil' },
				{ word: 'Babilonia', difficulty: 'media' },
				{ word: 'Nabucodonosor', difficulty: 'dificil' },
				{ word: 'Profeta', difficulty: 'media' },
			],
		},
		{
			word: 'Jesús',
			difficulty: 'facil',
			related: [
				{ word: 'Mesías', difficulty: 'media' },
				{ word: 'Nazaret', difficulty: 'media' },
				{ word: 'Cristo', difficulty: 'facil' },
				{ word: 'Rabí', difficulty: 'dificil' },
			],
		},
		{
			word: 'Jonás',
			difficulty: 'media',
			related: [
				{ word: 'Nínive', difficulty: 'dificil' },
				{ word: 'Ballena', difficulty: 'facil' },
				{ word: 'Profeta', difficulty: 'media' },
				{ word: 'Barco', difficulty: 'facil' },
			],
		},
		{
			word: 'Rut',
			difficulty: 'dificil',
			related: [
				{ word: 'Noemí', difficulty: 'dificil' },
				{ word: 'Booz', difficulty: 'dificil' },
				{ word: 'Moab', difficulty: 'dificil' },
				{ word: 'Espigas', difficulty: 'media' },
			],
		},
		{
			word: 'Pedro',
			difficulty: 'media',
			related: [
				{ word: 'Discípulo', difficulty: 'facil' },
				{ word: 'Pescador', difficulty: 'facil' },
				{ word: 'Apóstol', difficulty: 'media' },
				{ word: 'Roca', difficulty: 'media' },
			],
		},
		{
			word: 'Pascua',
			difficulty: 'dificil',
			related: [
				{ word: 'Cordero', difficulty: 'media' },
				{ word: 'Éxodo', difficulty: 'media' },
				{ word: 'Cena', difficulty: 'facil' },
				{ word: 'Redención', difficulty: 'dificil' },
			],
		},
		{
			word: 'Jericó',
			difficulty: 'dificil',
			related: [
				{ word: 'Trompetas', difficulty: 'media' },
				{ word: 'Murallas', difficulty: 'media' },
				{ word: 'Josué', difficulty: 'media' },
				{ word: 'Rahab', difficulty: 'dificil' },
			],
		},
	],
	deportes: [
		{
			word: 'Fútbol',
			difficulty: 'facil',
			related: [
				{ word: 'Futsal', difficulty: 'media' },
				{ word: 'Baloncesto', difficulty: 'facil' },
				{ word: 'Rugby', difficulty: 'media' },
				{ word: 'Balonmano', difficulty: 'dificil' },
			],
		},
		{
			word: 'Portero',
			difficulty: 'facil',
			related: [
				{ word: 'Defensa', difficulty: 'facil' },
				{ word: 'Arquero', difficulty: 'media' },
				{ word: 'Guardameta', difficulty: 'dificil' },
				{ word: 'Capitán', difficulty: 'media' },
			],
		},
		{
			word: 'Pelota',
			difficulty: 'facil',
			related: [
				{ word: 'Balón', difficulty: 'facil' },
				{ word: 'Raqueta', difficulty: 'media' },
				{ word: 'Guante', difficulty: 'media' },
				{ word: 'Bate', difficulty: 'media' },
			],
		},
		{
			word: 'Estadio',
			difficulty: 'facil',
			related: [
				{ word: 'Cancha', difficulty: 'facil' },
				{ word: 'Arena', difficulty: 'media' },
				{ word: 'Gimnasio', difficulty: 'media' },
				{ word: 'Pista', difficulty: 'media' },
			],
		},
		{
			word: 'Medalla',
			difficulty: 'media',
			related: [
				{ word: 'Trofeo', difficulty: 'facil' },
				{ word: 'Copa', difficulty: 'facil' },
				{ word: 'Podio', difficulty: 'media' },
				{ word: 'Récord', difficulty: 'media' },
			],
		},
		{
			word: 'Maratón',
			difficulty: 'media',
			related: [
				{ word: 'Carrera', difficulty: 'facil' },
				{ word: 'Triatlón', difficulty: 'dificil' },
				{ word: 'Atletismo', difficulty: 'media' },
				{ word: 'Kilómetro', difficulty: 'media' },
			],
		},
		{
			word: 'Surf',
			difficulty: 'media',
			related: [
				{ word: 'Bodyboard', difficulty: 'dificil' },
				{ word: 'Skate', difficulty: 'media' },
				{ word: 'Ola', difficulty: 'facil' },
				{ word: 'Tabla', difficulty: 'media' },
			],
		},
		{
			word: 'Judo',
			difficulty: 'dificil',
			related: [
				{ word: 'Karate', difficulty: 'media' },
				{ word: 'Taekwondo', difficulty: 'media' },
				{ word: 'Aikido', difficulty: 'dificil' },
				{ word: 'Lucha', difficulty: 'facil' },
			],
		},
		{
			word: 'Béisbol',
			difficulty: 'facil',
			related: [
				{ word: 'Softbol', difficulty: 'media' },
				{ word: 'Cricket', difficulty: 'dificil' },
				{ word: 'Bate', difficulty: 'facil' },
				{ word: 'Diamante', difficulty: 'media' },
			],
		},
		{
			word: 'Tenis',
			difficulty: 'facil',
			related: [
				{ word: 'Pádel', difficulty: 'media' },
				{ word: 'Bádminton', difficulty: 'media' },
				{ word: 'Ping-pong', difficulty: 'facil' },
				{ word: 'Squash', difficulty: 'dificil' },
			],
		},
	],
} satisfies Record<string, WordSet[]>

export const GAME_MODE_PRESETS = {
	clasico: {
		name: 'Clásico',
		category: 'comida',
		difficulty: 'media',
		impostorMode: 'related',
		secondsPerPlayer: 20,
		extraSeconds: 30,
		description: 'Rondas equilibradas para grupos nuevos.',
	},
	rapido: {
		name: 'Rápido',
		category: 'objetos',
		difficulty: 'facil',
		impostorMode: 'related',
		secondsPerPlayer: 12,
		extraSeconds: 15,
		description: 'Palabras simples y tiempo corto.',
	},
	experto: {
		name: 'Experto',
		category: 'tecnologia',
		difficulty: 'dificil',
		impostorMode: 'related',
		secondsPerPlayer: 25,
		extraSeconds: 20,
		description: 'Pistas más técnicas y margen menor para improvisar.',
	},
	fe: {
		name: 'Biblia',
		category: 'biblia',
		difficulty: 'media',
		impostorMode: 'related',
		secondsPerPlayer: 22,
		extraSeconds: 30,
		description: 'Personajes, lugares y conceptos bíblicos.',
	},
	caos: {
		name: 'Sin palabra',
		category: 'animales',
		difficulty: 'mixta',
		impostorMode: 'blank',
		secondsPerPlayer: 20,
		extraSeconds: 25,
		description: 'El impostor improvisa sin palabra privada.',
	},
} satisfies Record<string, GameModePreset>
