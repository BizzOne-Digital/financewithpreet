// Upserts the Learning Centre articles by slug. Never deletes anything.
// Usage (from backend/): node seed-articles.js
require('dotenv').config()
const mongoose = require('mongoose')
const Blog = require('./models/Blog')
const articles = require('./data/articles')

;(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    for (const a of articles) {
      const r = await Blog.updateOne({ slug: a.slug }, { $set: { ...a, date: new Date(a.date) } }, { upsert: true, runValidators: true })
      console.log(`${r.upsertedCount ? 'Inserted' : 'Updated '}: ${a.slug}`)
    }
    console.log(`Done — ${articles.length} articles upserted.`)
  } catch (e) {
    console.error('Seed failed:', e.message)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
})()
