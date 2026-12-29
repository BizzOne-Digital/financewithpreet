import { motion } from 'framer-motion'

// Real client reviews live on Google. Do not add review text here unless it is
// copied from a genuine Google review supplied/approved by the client.
const GOOGLE_REVIEWS_URL = 'https://g.page/r/Cc2-XRvC-ArQEBM/review'

const StarIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#f59e0b" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
)
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
  </svg>
)

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#F8F5F0] relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold-600 font-semibold text-sm uppercase tracking-widest mb-3 inline-block">Client Testimonials</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">Trusted by Canadian Families</h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mb-5" />
          <p className="text-gray-600 text-lg mb-0 max-w-2xl mx-auto leading-relaxed">
            Read what our clients say about working with Preet Kamal Singh — verified reviews on our Google Business Profile.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative max-w-2xl mx-auto bg-white border border-gold-500/40 shadow-xl rounded-2xl p-8 md:p-10 text-center"
        >
          <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" />
          <div className="flex justify-center gap-1 mb-4" aria-hidden="true">
            {[...Array(5)].map((_, j) => <StarIcon key={j} />)}
          </div>
          <p className="font-serif text-xl md:text-2xl font-bold text-navy-900 mb-2">See Our Reviews on Google</p>
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Ottawa Mortgage Agent — Preet Kamal Singh
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 text-base">
              <GoogleIcon /> Read Our Google Reviews
            </a>
            <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 text-base">
              Leave a Review
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
