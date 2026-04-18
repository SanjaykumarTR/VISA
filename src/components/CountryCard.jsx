import { motion } from 'framer-motion'
import { Clock, Globe, ArrowRight } from 'lucide-react'

const CountryCard = ({ country, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="glass-card p-6 group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-white">
          <img
            src={country.flag}
            alt={country.name}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
          {country.region}
        </span>
      </div>

      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-secondary transition-colors">
        {country.name}
      </h3>

      <div className="mb-4">
        <div className="flex items-center space-x-2 text-white/60 text-sm mb-2">
          <Clock className="w-4 h-4" />
          <span>{country.processingTime}</span>
        </div>
        <p className="text-white/60 text-sm">
          {country.requirement}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {country.visaTypes.slice(0, 3).map((type, idx) => (
          <span
            key={idx}
            className="px-2 py-1 rounded-lg bg-white/10 text-white/80 text-xs"
          >
            {type}
          </span>
        ))}
        {country.visaTypes.length > 3 && (
          <span className="px-2 py-1 rounded-lg bg-white/10 text-white/60 text-xs">
            +{country.visaTypes.length - 3} more
          </span>
        )}
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-accent transform origin-left rounded-b-xl"
      />
    </motion.div>
  )
}

export default CountryCard