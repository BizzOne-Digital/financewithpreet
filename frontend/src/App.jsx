import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ScrollToTop from './components/common/ScrollToTop'
import FloatingActions from './components/common/FloatingActions'
import Home from './pages/Home'
import About from './pages/About'
import FinancialProtection from './pages/FinancialProtection'
import InsuranceSub from './pages/InsuranceSub'
import ProtectionAssessment from './pages/ProtectionAssessment'
import HomeFinancing from './pages/HomeFinancing'
import HomeFinancingSub from './pages/HomeFinancingSub'
import WealthPlanning from './pages/WealthPlanning'
import WealthPlanningSub from './pages/WealthPlanningSub'
import LearningCentre from './pages/LearningCentre'
import LearningArticles from './pages/LearningArticles'
import LearningResources from './pages/LearningResources'
import ArticleDetail from './pages/ArticleDetail'
import { Navigate, useParams } from 'react-router-dom'
function ExternalRedirect({ to }) { if (typeof window !== 'undefined') window.location.replace(to); return null }
function BlogRedirect() { const { slug } = useParams(); return <Navigate to={`/learning-centre/articles/${slug}`} replace /> }
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminBlogs from './pages/admin/AdminBlogs'
import AdminLeads from './pages/admin/AdminLeads'
import AdminBookings from './pages/admin/AdminBookings'
import AdminServices from './pages/admin/AdminServices'
import AdminSubscribers from './pages/admin/AdminSubscribers'
import ProtectedRoute from './components/common/ProtectedRoute'

// Routes are split out so the build-time prerender (src/entry-server.jsx) can render them with a StaticRouter.
export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Toaster position="top-right" toastOptions={{ duration: 4000, style: { borderRadius: '12px', fontFamily: 'Inter, sans-serif' } }} />
      <FloatingActions />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Navigate to="/" replace />} />
        <Route path="/financial-protection" element={<FinancialProtection />} />
        <Route path="/protection-assessment" element={<ProtectionAssessment />} />
        <Route path="/financial-protection/life-insurance" element={<InsuranceSub slug="life-insurance" />} />
        <Route path="/financial-protection/life-insurance/term-life-insurance" element={<InsuranceSub slug="life-insurance/term-life-insurance" />} />
        <Route path="/financial-protection/life-insurance/whole-life-insurance" element={<InsuranceSub slug="life-insurance/whole-life-insurance" />} />
        <Route path="/financial-protection/life-insurance/universal-life-insurance" element={<InsuranceSub slug="life-insurance/universal-life-insurance" />} />
        <Route path="/financial-protection/critical-illness-insurance" element={<InsuranceSub slug="critical-illness-insurance" />} />
        <Route path="/financial-protection/disability-insurance" element={<InsuranceSub slug="disability-insurance" />} />
        <Route path="/financial-protection/health-dental-insurance" element={<InsuranceSub slug="health-dental-insurance" />} />
        <Route path="/financial-protection/children-insurance" element={<InsuranceSub slug="children-insurance" />} />
        <Route path="/financial-protection/visitors-to-canada-super-visa-insurance" element={<InsuranceSub slug="visitors-to-canada-super-visa-insurance" />} />
        <Route path="/life-insurance" element={<Navigate to="/financial-protection/life-insurance" replace />} />
        <Route path="/critical-illness-insurance" element={<Navigate to="/financial-protection/critical-illness-insurance" replace />} />
        <Route path="/disability-insurance" element={<Navigate to="/financial-protection/disability-insurance" replace />} />
        <Route path="/super-visa-insurance" element={<Navigate to="/financial-protection/visitors-to-canada-super-visa-insurance" replace />} />
        <Route path="/childrens-insurance" element={<Navigate to="/financial-protection/children-insurance" replace />} />
        <Route path="/health-dental-insurance" element={<Navigate to="/financial-protection/health-dental-insurance" replace />} />
        <Route path="/financial-protection/childrens-insurance" element={<Navigate to="/financial-protection/children-insurance" replace />} />
        <Route path="/home-financing" element={<HomeFinancing />} />
        <Route path="/home-financing/:slug" element={<HomeFinancingSub />} />
        <Route path="/wealth-planning" element={<WealthPlanning />} />
        <Route path="/wealth-planning/:slug" element={<WealthPlanningSub />} />
        <Route path="/learning-centre" element={<LearningCentre />} />
        <Route path="/learning-centre/articles" element={<LearningArticles />} />
        <Route path="/learning-centre/home-financing-resources" element={<LearningResources topic="home-financing" />} />
        <Route path="/learning-centre/wealth-planning-resources" element={<LearningResources topic="wealth-planning" />} />
        <Route path="/learning-centre/financial-protection-resources" element={<LearningResources topic="financial-protection" />} />
        <Route path="/learning-centre/articles/:slug" element={<ArticleDetail />} />
        <Route path="/blog" element={<Navigate to="/learning-centre/articles" replace />} />
        <Route path="/blog/:slug" element={<BlogRedirect />} />
        <Route path="/faq" element={<Navigate to="/learning-centre" replace />} />
        <Route path="/booking" element={<ExternalRedirect to="https://meet.zoho.ca/preet/intro" />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/blogs" element={<ProtectedRoute><AdminBlogs /></ProtectedRoute>} />
        <Route path="/admin/leads" element={<ProtectedRoute><AdminLeads /></ProtectedRoute>} />
        <Route path="/admin/bookings" element={<ProtectedRoute><AdminBookings /></ProtectedRoute>} />
        <Route path="/admin/services" element={<ProtectedRoute><AdminServices /></ProtectedRoute>} />
        <Route path="/admin/subscribers" element={<ProtectedRoute><AdminSubscribers /></ProtectedRoute>} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  )
}
