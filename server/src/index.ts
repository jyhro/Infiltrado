import cors from 'cors'
import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import http from 'node:http'
import morgan from 'morgan'
import { Server } from 'socket.io'
import { registerGameSocket } from './gameSocketIO'
import { cleanupInactiveRooms, getRoomPublic, listCategories } from './services/roomStore'

const PORT = Number(process.env.PORT) || 4000
const CLIENT_ORIGINS = new Set(
	[
		...(process.env.CLIENT_ORIGIN || '')
			.split(',')
			.map((origin) => origin.trim())
			.filter(Boolean),
		'http://localhost:5173',
		'http://127.0.0.1:5173',
		'http://localhost:3000',
		'http://127.0.0.1:3000',
	]
)

function isAllowedOrigin(origin: string | undefined) {
	if (!origin || CLIENT_ORIGINS.has(origin)) return true
	try {
		const { hostname } = new URL(origin)
		return hostname === 'devtunnels.ms' || hostname.endsWith('.devtunnels.ms')
	} catch {
		return false
	}
}

const corsOptions: cors.CorsOptions = {
	origin(origin, callback) {
		if (isAllowedOrigin(origin)) {
			callback(null, true)
			return
		}
		callback(new Error(`Origen no permitido por CORS: ${origin}`))
	},
	credentials: true,
}

const app = express()
app.use(helmet())
app.use(cors(corsOptions))
app.use(express.json())
app.use(morgan('combined'))

app.get('/health', (_, res) => {
	res.json({
		ok: true,
		service: 'Infiltrado Server',
		uptime: process.uptime(),
		timestamp: new Date().toISOString(),
	})
})

app.get('/api/categories', (_, res) => {
	res.json({ categories: listCategories() })
})

app.get('/api/rooms/:code', (req, res) => {
	const room = getRoomPublic(String(req.params.code || '').toUpperCase())
	if (!room) return res.status(404).json({ error: 'Sala no encontrada.' })
	return res.json({ room })
})

const server = http.createServer(app)

const io = new Server(server, {
	cors: {
		origin(origin, callback) {
			if (isAllowedOrigin(origin)) {
				callback(null, true)
				return
			}
			callback(new Error(`Origen no permitido por CORS: ${origin}`))
		},
		methods: ['GET', 'POST'],
		credentials: true,
	},
	pingTimeout: 30000,
	pingInterval: 10000,
})

io.on('connection', (socket) => registerGameSocket(io, socket))

setInterval(() => cleanupInactiveRooms(), 1000 * 60 * 30)

server.listen(PORT, () => {
	console.log(`Server running on port http://localhost:${PORT}`)
})
