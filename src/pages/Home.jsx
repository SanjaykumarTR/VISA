import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Clock, Globe, Users, Award, Zap, CheckCircle, ArrowRight, MapPin, FileText, UserCheck, Plane as PlaneIcon } from 'lucide-react'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import CountryCard from '../components/CountryCard'
import TestimonialCarousel from '../components/TestimonialCarousel'
import FAQAccordion from '../components/FAQAccordion'
import { servicesData } from '../data/servicesData'
import { countriesData } from '../data/countriesData'

const ProcessStep = ({ step, title, description, icon: Icon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <div className="glass-card p-6 text-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mx-auto mb-4">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
          {index + 1}
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
        <p className="text-white/70 text-sm">{description}</p>
      </div>
    </motion.div>
  )
}

const Home = () => {
  const processSteps = [
    {
      title: 'Eligibility Check',
      description: 'We assess your profile and find the best visa option for you',
      icon: UserCheck,
    },
    {
      title: 'Document Verification',
      description: 'Our experts verify all documents for accuracy',
      icon: FileText,
    },
    {
      title: 'Application Submission',
      description: 'We submit your complete application to the embassy',
      icon: PlaneIcon,
    },
    {
      title: 'Visa Approval',
      description: 'Receive your visa approval and travel with confidence',
      icon: Award,
    },
  ]

  const metrics = [
    { value: '10K+', label: 'Applications Processed', icon: FileText },
    { value: '98%', label: 'Success Rate', icon: Award },
    { value: '40+', label: 'Countries Served', icon: Globe },
    { value: '24/7', label: 'Customer Support', icon: Clock },
  ]

  const whyChooseUs = [
    {
      title: 'Expert Consultants',
      description: 'Certified immigration experts with 15+ years of experience',
      icon: Users,
    },
    {
      title: 'Fast Processing',
      description: 'Get your visa processed quickly with our priority service',
      icon: Zap,
    },
    {
      title: 'Secure & Confidential',
      description: 'Your data is protected with bank-level security',
      icon: Shield,
    },
    {
      title: '98% Success Rate',
      description: 'Proven track record of visa approvals',
      icon: Award,
    },
    {
      title: 'Transparent Pricing',
      description: 'No hidden fees - pay only for approved services',
      icon: Clock,
    },
    {
      title: 'Global Reach',
      description: 'Services for 40+ countries worldwide',
      icon: Globe,
    },
  ]

  return (
    <div className="min-h-screen">
      <Hero />

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why <span className="text-gradient">Prime Go International</span>?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              We are committed to making your international dreams a reality with premium visa services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Our <span className="text-gradient">Visa Services</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Comprehensive visa solutions for every need - from tourism to permanent residency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.slice(0, 6).map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-secondary inline-flex items-center space-x-2">
              <span>View All Services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Our <span className="text-gradient">Process</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Simple, transparent, and efficient visa processing
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <ProcessStep key={index} {...step} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Countries We <span className="text-gradient">Serve</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Explore visa options for 40+ countries worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countriesData.slice(0, 12).map((country, index) => (
              <CountryCard key={country.id} country={country} index={index} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/countries" className="btn-secondary inline-flex items-center space-x-2">
              <span>View All Countries</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Our <span className="text-gradient">Success Metrics</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Numbers that speak for our commitment to excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 text-center"
              >
                <metric.icon className="w-10 h-10 text-secondary mx-auto mb-4" />
                <div className="text-4xl font-bold text-gradient mb-2">{metric.value}</div>
                <div className="text-white/70">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our <span className="text-gradient">Clients Say</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Real feedback from our satisfied clients worldwide
            </p>
          </motion.div>

          <TestimonialCarousel />
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Find answers to common questions about our visa services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <FAQAccordion limit={6} />
          </div>

          <div className="text-center mt-10">
            <Link to="/faq" className="btn-secondary inline-flex items-center space-x-2">
              <span>View All FAQs</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 bg-gradient-to-r from-secondary/20 to-accent/20 text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Start Your Visa Journey?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              Check your eligibility now and get expert guidance for your visa application
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/eligibility-form" className="btn-primary">
                Check Eligibility
              </Link>
              <Link to="/contact" className="btn-secondary">
                Book Free Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home