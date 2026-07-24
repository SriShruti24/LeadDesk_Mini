import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import leadsRouter from './routes/leads.js'
import authRouter from './routes/auth.js'
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js'

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
)
app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (req, res) => {
  res.json({ data: { status: 'ok' } })
})

app.use('/api/leads', leadsRouter)
app.use('/api/auth', authRouter)

app.use(notFoundHandler)
app.use(errorHandler)

export default app
