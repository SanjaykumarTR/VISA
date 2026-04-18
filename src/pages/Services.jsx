import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight, Clock, DollarSign, CheckCircle } from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import { servicesData } from '../data/servicesData'

const Services = () => {
  const [selectedService, setSelectedService] = useState(null)

  return (
    <div className="min-h-screen pt-24">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Our <span className="text-gradient">Visa Services</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Comprehensive visa solutions for every need - from tourism to permanent residency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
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
            className="glass-card p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Additional Services We Offer
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                'Visa Translation Services',
                'Document Attestation',
                'Travel Insurance',
                'Flight Booking Assistance',
                'Accommodation Support',
                'Currency Exchange Guidance',
                'Pre-departure Briefings',
                'Post-landing Support',
              ].map((service, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-white">{service}</span>
                </div>
              ))}
            </div>
          </motion.div>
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
            <h2 className="text-3xl font-bold text-white mb-4">
              Need Help Choosing the Right Service?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              Our experts will assess your profile and recommend the best visa option for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/eligibility-form" className="btn-primary">
                Check Eligibility
              </Link>
              <Link to="/contact" className="btn-secondary">
                Get Expert Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {selectedService.title}
                </h3>
                <p className="text-white/70 mb-6">{selectedService.description}</p>

                <div className="flex items-center space-x-6 mb-6">
                  <div className="flex items-center space-x-2 text-white/60">
                    <Clock className="w-5 h-5" />
                    <span>{selectedService.processingTime}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-accent">
                    <DollarSign className="w-5 h-5" />
                    <span>{selectedService.price}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">What's Included:</h4>
                  <ul className="space-y-2">
                    {selectedService.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-white/70">
                        <CheckCircle className="w-4 h-4 text-secondary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/eligibility-form"
                  className="btn-primary w-full inline-flex items-center justify-center space-x-2"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Services