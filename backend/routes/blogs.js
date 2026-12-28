const router = require('express').Router()
const Blog = require('../models/Blog')
const auth = require('../middleware/auth')

const PUBLISHED = { $or: [{ status: 'published' }, { status: { $exists: false } }] } // missing status = published (legacy)

const calcReadingTime = html => {
  const words = String(html || '').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}
const prepare = body => {
  const data = { ...body }
  if (typeof data.relatedArticles === 'string') {
    data.relatedArticles = data.relatedArticles.split(',').map(s => s.trim()).filter(Boolean)
  }
  if (data.readingTime === '' || data.readingTime == null) {
    if (data.content !== undefined) data.readingTime = calcReadingTime(data.content)
    else delete data.readingTime
  }
  if (data.updatedDate === '') data.updatedDate = null
  if (data.date === '') delete data.date
  return data
}

router.get('/', async (req, res) => {
  try {
    const filter = { ...PUBLISHED }
    if (req.query.category) filter.category = req.query.category
    if (req.query.featured === 'true') filter.featured = true
    if (req.query.popular === 'true') filter.popular = true
    let q = Blog.find(filter).sort({ date: -1 })
    const limit = parseInt(req.query.limit, 10)
    if (limit > 0) q = q.limit(limit)
    res.json(await q)
  } catch (e) { res.status(500).json({ error: e.message }) }
})
router.get('/admin/all', auth, async (req, res) => {
  try { res.json(await Blog.find().sort({ date: -1 })) } catch (e) { res.status(500).json({ error: e.message }) }
})
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, ...PUBLISHED })
    if (!blog) return res.status(404).json({ message: 'Not found' })
    res.json(blog)
  } catch (e) { res.status(500).json({ error: e.message }) }
})
router.post('/', auth, async (req, res) => {
  try { res.status(201).json(await Blog.create(prepare(req.body))) } catch (e) { res.status(400).json({ error: e.message }) }
})
router.put('/:id', auth, async (req, res) => {
  try { res.json(await Blog.findByIdAndUpdate(req.params.id, prepare(req.body), { new: true, runValidators: true })) } catch (e) { res.status(400).json({ error: e.message }) }
})
router.delete('/:id', auth, async (req, res) => {
  try { await Blog.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }) } catch (e) { res.status(400).json({ error: e.message }) }
})
module.exports = router
