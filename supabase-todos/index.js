import express from 'express'
import dotenv from 'dotenv'
import supabase from './supabase.js'

dotenv.config()
const app = express()
app.use(express.json())

// GET all todos
app.get('/todos', async (req, res) => {
  const { data, error } = await supabase.from('todos').select('*')
  if (error) return res.status(500).json({ error })
  res.json(data)
})

// GET single todo
app.get('/todos/:id', async (req, res) => {
  const { data, error } = await supabase.from('todos').select('*').eq('id', req.params.id).single()
  if (error) return res.status(404).json({ error })
  res.json(data)
})

// POST - create todo
app.post('/todos', async (req, res) => {
  const { title } = req.body
  const { data, error } = await supabase.from('todos').insert({ title, done: false }).select()
  if (error) return res.status(500).json({ error })
  res.status(201).json(data[0])
})

// PUT - update todo
app.put('/todos/:id', async (req, res) => {
  const { title, done } = req.body
  const { data, error } = await supabase.from('todos').update({ title, done }).eq('id', req.params.id).select()
  if (error) return res.status(500).json({ error })
  res.json(data[0])
})

// DELETE - delete todo
app.delete('/todos/:id', async (req, res) => {
  const { error } = await supabase.from('todos').delete().eq('id', req.params.id)
  if (error) return res.status(500).json({ error })
  res.json({ message: 'Todo deleted' })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))