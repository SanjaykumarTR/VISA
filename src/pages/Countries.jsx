import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Globe, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CountryCard from '../components/CountryCard'
import { countriesData } from '../data/countriesData'

const Countries = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('All')

  const regions = ['All', 'Europe', 'Asia', 'Americas', 'Middle East']

  const filteredCountries = useMemo(() => {
    return countriesData.filter((country) => {
      const matchesSearch = country.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
      const matchesRegion =
        selectedRegion === 'All' || country.region === selectedRegion
      return matchesSearch && matchesRegion
    })
  }, [searchTerm, selectedRegion])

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
              Countries We <span className="text-gradient">Serve</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Explore visa options for 40+ countries across Europe, Asia, Americas, and Middle East
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50" />
                <input
                  type="text"
                  placeholder="Search countries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedRegion === region
                        ? 'bg-secondary text-primary'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCountries.map((country, index) => (
              <CountryCard key={country.id} country={country} index={index} />
            ))}
          </div>

          {filteredCountries.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Globe className="w-16 h-16 text-white/30 mx-auto mb-4" />
              <p className="text-white/60 text-lg">No countries found matching your criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-20 bg-primary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 bg-gradient-to-r from-secondary/20 to-accent/20 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Can't Find Your Destination?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-8">
              Contact us for visa assistance to countries not listed here. We constantly expand our network.
            </p>
            <Link to="/contact" className="btn-primary inline-flex items-center space-x-2">
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Countries