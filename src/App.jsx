import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { WhatsAppButton, AppointmentButton, ChatbotWidget } from './components/FloatingButtons'

import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Countries from './pages/Countries'
import EligibilityForm from './pages/EligibilityForm'
import Contact from './pages/Contact'
import Blog from './pages/Blog'
import FAQ from './pages/FAQ'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-primary">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/eligibility-form" element={<EligibilityForm />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <AppointmentButton />
        <ChatbotWidget />
        <BackToTop />
      </div>
    </Router>
  )
}

export default App