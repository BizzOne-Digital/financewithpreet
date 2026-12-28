import { useState, useEffect, useRef } from 'react'
import AdminLayout from '../../components/common/AdminLayout'
import API from '../../utils/api'
import toast from 'react-hot-toast'

const PlusIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
const TrashIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
const EditIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
const UploadIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>

const EMPTY = { title:'', slug:'', excerpt:'', content:'', category:'', subcategory:'', image:'', imageAlt:'', date:'', updatedDate:'', author:'Preet Kamal Singh', featured:false, popular:false, readingTime:'', seoTitle:'', seoDescription:'', relatedArticles:'', relatedService:'', status:'published' }
const CATEGORIES = ['Home Financing', 'Wealth Planning', 'Financial Protection']
const SUBCATEGORIES = {
  'Home Financing': ['First-Time Home Buying', 'Mortgage Pre-Approval', 'Mortgage Rates', 'Mortgage Renewals', 'Mortgage Refinancing', 'HELOC', 'Specialized Mortgages'],
  'Wealth Planning': ['FHSA', 'TFSA', 'RRSP', 'RESP', 'Investment Planning', 'Wealth Building', 'Retirement Planning'],
  'Financial Protection': ['Life Insurance', 'Critical Illness Insurance', 'Disability Insurance', 'Health & Dental Insurance', "Children's Insurance", 'Visitors to Canada & Super Visa Insurance'],
}
const STATUS_STYLE = {
  published: 'bg-green-100 text-green-700',
  draft: 'bg-yellow-100 text-yellow-800',
  archived: 'bg-gray-200 text-gray-700',
}
const STATUS_LABEL = { published: 'Published', draft: 'Draft', archived: 'Archived' }
const INPUT = 'w-full border border-gray-300 rounded-xl px-4 py-3 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500'
const LABEL = 'block text-sm font-medium text-gray-800 mb-2'

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([])
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [editing, setEditing] = useState(null)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef()

  const load = () => API.get('/blogs/admin/all').then(r => setBlogs(r.data)).catch(() => {})

  useEffect(() => { load() }, [])

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' })

  const handleChange = e => {
    const { name, type, checked, value } = e.target
    if (name === 'category') return setForm({ ...form, category: value, subcategory: '' })
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const toggleSort = key => setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'date' ? 'desc' : 'asc' })
  const q = search.trim().toLowerCase()
  const visible = blogs
    .filter(b => statusFilter === 'all' || (b.status || 'published') === statusFilter)
    .filter(b => !q || [b.title, b.slug, b.category, b.subcategory].some(v => String(v || '').toLowerCase().includes(q)))
    .sort((a, b) => {
      const av = sort.key === 'date' ? (a.date || '') : (a.status || 'published')
      const bv = sort.key === 'date' ? (b.date || '') : (b.status || 'published')
      const r = av < bv ? -1 : av > bv ? 1 : 0
      return sort.dir === 'asc' ? r : -r
    })
  const subOptions = SUBCATEGORIES[form.category] || []

  const handleImageUpload = async e => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)
    try {
      const { data } = await API.post('/upload', fd)
      setForm(f => ({ ...f, image: data.url }))
      toast.success('Image uploaded!')
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const payload = {
      ...form,
      readingTime: form.readingTime === '' ? '' : Number(form.readingTime),
      relatedArticles: form.relatedArticles.split(',').map(s => s.trim()).filter(Boolean),
    }
    try {
      if (editing) {
        await API.put(`/blogs/${editing}`, payload)
        toast.success('Blog updated!')
      } else {
        await API.post('/blogs', payload)
        toast.success('Blog created!')
      }
      setModal(false)
      setForm(EMPTY)
      setEditing(null)
      load()
    } catch {
      toast.error('Error saving blog.')
    }
  }

  const handleEdit = blog => {
    setForm({
      ...EMPTY,
      title:blog.title, slug:blog.slug, excerpt:blog.excerpt||'', content:blog.content||'', category:blog.category||'',
      subcategory:blog.subcategory||'', image:blog.image||'', imageAlt:blog.imageAlt||'', date:blog.date?.split('T')[0]||'',
      updatedDate:blog.updatedDate?.split('T')[0]||'', author:blog.author||'Preet Kamal Singh', featured:!!blog.featured,
      popular:!!blog.popular, readingTime:blog.readingTime ?? '', seoTitle:blog.seoTitle||'', seoDescription:blog.seoDescription||'',
      relatedArticles:(blog.relatedArticles||[]).join(', '), relatedService:blog.relatedService||'', status:blog.status||'published',
    })
    setEditing(blog._id)
    setModal(true)
  }

  const handleDelete = async id => {
    if (!confirm('Delete this blog post?')) return
    await API.delete(`/blogs/${id}`)
    toast.success('Deleted!')
    load()
  }

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary-800">Blog Posts</h1>
          <p className="text-gray-500 mt-1">Manage your blog content</p>
        </div>
        <button onClick={() => { setModal(true); setForm(EMPTY); setEditing(null) }}
          className="btn-primary flex items-center gap-2"><PlusIcon /> New Post</button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title, slug, category, subcategory..." className={`${INPUT} flex-1 min-w-[240px]`} />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className={`${INPUT} w-48`}>
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {visible.length === 0 ? (
          <p className="text-center text-gray-400 py-20">{blogs.length === 0 ? 'No blog posts yet. Create your first one!' : 'No posts match your filters.'}</p>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['Image','Title','Category','Status','Date','Actions'].map(h => {
                const key = h === 'Date' ? 'date' : h === 'Status' ? 'status' : null
                return <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase">
                  {key ? <button type="button" onClick={() => toggleSort(key)} className="uppercase hover:text-gray-800">{h}{sort.key === key ? (sort.dir === 'asc' ? ' ▲' : ' ▼') : ''}</button> : h}
                </th>
              })}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {visible.map(b => (
                <tr key={b._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4"><img src={b.image} className="w-12 h-12 rounded-lg object-cover" /></td>
                  <td className="px-6 py-4"><p className="font-medium text-gray-800 text-sm line-clamp-2 max-w-xs">{b.title}</p>
                    <div className="flex gap-1 mt-1">
                      {b.featured && <span className="bg-primary-100 text-primary-700 text-[10px] px-2 py-0.5 rounded-full">Featured</span>}
                      {b.popular && <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full">Popular</span>}
                    </div></td>
                  <td className="px-6 py-4"><span className="bg-gold-100 text-gold-700 text-xs px-2 py-1 rounded-full">{b.category}</span></td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2 py-1 rounded-full ${STATUS_STYLE[b.status || 'published'] || STATUS_STYLE.published}`}>{STATUS_LABEL[b.status || 'published'] || b.status}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{b.date?.split('T')[0]}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(b)} className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg"><EditIcon /></button>
                      <button onClick={() => handleDelete(b._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><TrashIcon /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8">
            <h2 className="font-serif text-2xl font-bold text-primary-700 mb-6">{editing ? 'Edit Post' : 'New Blog Post'}</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Title *</label>
                  <input name="title" value={form.title} onChange={handleChange} required className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Slug *</label>
                  <input name="slug" value={form.slug} onChange={handleChange} required className={INPUT} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} required className={INPUT}>
                    <option value="">Select category</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    {form.category && !CATEGORIES.includes(form.category) && <option value={form.category}>{form.category}</option>}
                  </select>
                </div>
                <div>
                  <label className={LABEL}>Subcategory</label>
                  <select name="subcategory" value={form.subcategory} onChange={handleChange} disabled={!form.category} className={`${INPUT} disabled:bg-gray-100 disabled:text-gray-400`}>
                    <option value="">{form.category ? 'Select subcategory' : 'Select a category first'}</option>
                    {subOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    {form.subcategory && !subOptions.includes(form.subcategory) && <option value={form.subcategory}>{form.subcategory} (legacy)</option>}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={LABEL}>Publication Date</label>
                  <input name="date" type="date" value={form.date} onChange={handleChange} className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Updated Date</label>
                  <input name="updatedDate" type="date" value={form.updatedDate} onChange={handleChange} className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Status</label>
                  <select name="status" value={form.status} onChange={handleChange} className={INPUT}>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Author</label>
                  <input name="author" value={form.author} onChange={handleChange} className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Reading Time (minutes)</label>
                  <input name="readingTime" type="number" min="1" value={form.readingTime} onChange={handleChange} placeholder="Auto-calculated if empty" className={INPUT} />
                </div>
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 text-sm text-gray-800"><input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} /> Featured Article</label>
                <label className="flex items-center gap-2 text-sm text-gray-800"><input type="checkbox" name="popular" checked={form.popular} onChange={handleChange} /> Popular Article</label>
              </div>
              {/* Image Upload */}
              <div>
                <label className={LABEL}>Featured Image</label>
                <div className="flex gap-3 items-center">
                  <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL or upload below" className={`${INPUT} flex-1`} />
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <button type="button" onClick={() => fileRef.current.click()} disabled={uploading}
                    className="flex items-center gap-2 px-4 py-3 border border-primary-300 rounded-xl text-primary-700 hover:bg-primary-50 text-sm">
                    <UploadIcon /> {uploading ? '...' : 'Upload'}
                  </button>
                </div>
                {form.image && <img src={form.image} alt={form.imageAlt} className="mt-2 h-24 rounded-lg object-cover" />}
              </div>
              <div>
                <label className={LABEL}>Image Alt Text</label>
                <input name="imageAlt" value={form.imageAlt} onChange={handleChange} className={INPUT} />
              </div>
              <div>
                <label className={LABEL}>Excerpt</label>
                <textarea name="excerpt" value={form.excerpt} onChange={handleChange} rows={2} className={INPUT} />
              </div>
              <div>
                <label className={LABEL}>Content (HTML supported)</label>
                <textarea name="content" value={form.content} onChange={handleChange} rows={8} className={`${INPUT} font-mono text-sm`} />
              </div>
              <div>
                <label className={LABEL}>SEO Title</label>
                <input name="seoTitle" value={form.seoTitle} onChange={handleChange} className={INPUT} />
              </div>
              <div>
                <label className={LABEL}>SEO / Meta Description</label>
                <textarea name="seoDescription" value={form.seoDescription} onChange={handleChange} rows={2} className={INPUT} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={LABEL}>Related Articles (comma-separated slugs)</label>
                  <input name="relatedArticles" value={form.relatedArticles} onChange={handleChange} placeholder="tfsa-vs-rrsp-canada, ..." className={INPUT} />
                </div>
                <div>
                  <label className={LABEL}>Related Service Page (path)</label>
                  <input name="relatedService" value={form.relatedService} onChange={handleChange} placeholder="/home-financing/first-time-home-buyers" className={INPUT} />
                </div>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-200 rounded-xl py-3 text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="flex-1 btn-primary py-3">{editing ? 'Update' : 'Publish'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
