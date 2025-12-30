const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/productdb')

// Mongoose Schema & Model
const productSchema = new mongoose.Schema({
  productCode: { type: String, required: true, unique: true },
  productName: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true }
})

const Product = mongoose.model('Product', productSchema)

// CREATE
app.post('/api/products', async (req, res) => {
  try {
    const product = new Product(req.body)
    const saved = await product.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// READ ALL (always array)
app.get('/api/products', async (req, res) => {
  const products = await Product.find()
  res.json(products)
})

// READ BY ID (returns array)
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json([])
    res.json([product])
  } catch {
    res.status(400).json([])
  }
})

// UPDATE
app.put('/api/products/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(updated)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// DELETE
app.delete('/api/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ message: 'Deleted successfully' })
  } catch {
    res.status(400).json({ message: 'Invalid ID' })
  }
})

// Server Start
app.listen(3000, () => {
  console.log('Server running on port 3000')
})