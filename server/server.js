const path = require('node:path')
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const connectDatabase = require('./config/db')

require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true })

const app = express()
const port = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535')
}

const origins = process.env.CLIENT_ORIGINS ?? 'http://localhost:5173,http://127.0.0.1:5173'
app.use(morgan('dev'))
app.use(cors({ origin: origins.split(',').map(origin => origin.trim()) }))

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(port, '127.0.0.1', (error) => {
  if (error) throw error
  console.log(`🚀 Server running at http://127.0.0.1:${port}`)
  connectDatabase()
})
