import express from 'express'
import { createClient } from '@supabase/supabase-js'

const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
const app = express()
app.use(express.json())

// On purpose: anyone can read every order, no sign-in.
app.get('/api/orders', async (_req, res) => {
  const { data } = await db.from('orders').select('*')
  res.json(data)
})

// On purpose: the browser says whether the order is paid.
app.post('/api/orders', async (req, res) => {
  const { data, error } = await db.from('orders').insert(req.body).select()
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

app.listen(3000)
