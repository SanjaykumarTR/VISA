import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plane, Search, Globe, ArrowRight, CheckCircle, Users, Award, Clock } from 'lucide-react'
import { countriesData } from '../data/countriesData'

const Hero = () => {
  const [searchData, setSearchData] = useState({
    country: '',
    visaType: '',
  })

  const visaTypes = ['Tourist Visa', 'Student Visa', 'Work Visa', 'Business Visa', 'PR Visa']

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-luxury-gradient" />

      <div className="gradient-blob w-96 h-96 bg-secondary/30 top-20 left-10 animate-pulse" />
      <div className="gradient-blob w-80 h-80 bg-accent/20 bottom-20 right-10 animate-pulse delay-1000" />
      <div className="gradient-blob w-64 h-64 bg-secondary/20 top-1/2 left-1/2 transform -translate-x-1/2 animate-pulse delay-500" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-2 h-2 bg-white rounded-full animate-ping" />
        <div className="absolute top-40 right-1/3 w-2 h-2 bg-secondary rounded-full animate-ping delay-300" />
        <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-accent rounded-full animate-ping delay-700" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="text-center lg:text-left">
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-medium">
                <Globe className="w-4 h-4 mr-2" />
                Trusted by 10,000+ Clients Worldwide
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Your Global Visa Partner for{' '}
              <span className="text-gradient">40+ Countries</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Fast, Reliable, Secure Visa Processing. Expert guidance for tourists, students, workers, and businesses seeking global opportunities.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/eligibility-form"
                className="btn-primary inline-flex items-center justify-center space-x-2 text-lg"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Check Eligibility</span>
              </Link>
              <Link
                to="/contact"
                className="btn-secondary inline-flex items-center justify-center space-x-2 text-lg"
              >
                <Users className="w-5 h-5" />
                <span>Book Consultation</span>
              </Link>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-3 gap-6 justify-center lg:justify-start"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white">10K+</div>
                <div className="text-white/60 text-sm">Applications</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-white/60 text-sm">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-white/60 text-sm">Support</div>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative"
            >
              <div className="w-full max-w-lg mx-auto">
                <div className="glass-card p-8 relative">
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-accent rounded-full flex items-center justify-center animate-pulse">
                    <Plane className="w-10 h-10 text-primary" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-6">
                    Find Your Visa
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-white/80 mb-2">Destination Country</label>
                      <select
                        className="w-full"
                        value={searchData.country}
                        onChange={(e) => setSearchData({ ...searchData, country: e.target.value })}
                      >
                        <option value="">Select Country</option>
                        {countriesData.slice(0, 20).map((country) => (
                          <option key={country.id} value={country.name}>
                            {country.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/80 mb-2">Visa Type</label>
                      <select
                        className="w-full"
                        value={searchData.visaType}
                        onChange={(e) => setSearchData({ ...searchData, visaType: e.target.value })}
                      >
                        <option value="">Select Visa Type</option>
                        {visaTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Link
                      to="/eligibility-form"
                      className="btn-primary w-full inline-flex items-center justify-center space-x-2"
                    >
                      <Search className="w-5 h-5" />
                      <span>Check Eligibility</span>
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-10 -right-10 w-40 h-40 border-2 border-secondary/30 rounded-full border-dashed"
                />
                <motion.div
                  animate={{ rotate: [0, -360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -bottom-10 -left-10 w-32 h-32 border-2 border-accent/30 rounded-full border-dashed"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary to-transparent" />
    </section>
  )
}

export default Hero