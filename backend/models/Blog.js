const mongoose = require('mongoose')
const schema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: String,
  content: String,
  image: String,
  imageAlt: String,
  category: String,
  subcategory: String,
  author: { type: String, default: 'Preet Kamal Singh' },
  date: { type: Date, default: Date.now },
  updatedDate: Date,
  featured: { type: Boolean, default: false },
  popular: { type: Boolean, default: false },
  readingTime: Number, // minutes
  seoTitle: String,
  seoDescription: String,
  relatedArticles: [String], // slugs
  relatedService: String, // site path, e.g. /home-financing/first-time-home-buyers
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published' },
}, { timestamps: true })
module.exports = mongoose.model('Blog', schema)
