import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plane, GraduationCap, Briefcase, Building2, Users, Home, RefreshCcw, Calendar, FileText, ArrowRight, Clock, DollarSign } from 'lucide-react'

const iconMap = {
  Plane: Plane,
  GraduationCap: GraduationCap,
  Briefcase: Briefcase,
  Building2: Building2,
  Users: Users,
  Home: Home,
  RefreshCcw: RefreshCcw,
  Calendar: Calendar,
  FileText: FileText,
}

const ServiceCard = ({ service, index }) => {
  const Icon = iconMap[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-card p-6 group cursor-pointer"
    >
      <div className="relative mb-6 overflow-hidden rounded-xl">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
          {Icon && <Icon className="w-6 h-6 text-primary" />}
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">
        {service.title}
      </h3>

      <p className="text-white/70 text-sm mb-4 line-clamp-2">
        {service.description}
      </p>

      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="flex items-center space-x-1 text-white/60">
          <Clock className="w-4 h-4" />
          <span>{service.processingTime}</span>
        </div>
        <div className="flex items-center space-x-1 text-accent">
          <DollarSign className="w-4 h-4" />
          <span>{service.price}</span>
        </div>
      </div>

      <ul className="space-y-2 mb-6">
        {service.features.slice(0, 3).map((feature, idx) => (
          <li key={idx} className="flex items-center space-x-2 text-white/60 text-sm">
            <ArrowRight className="w-4 h-4 text-secondary flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/eligibility-form"
        className="btn-secondary w-full inline-flex items-center justify-center space-x-2"
      >
        <span>Apply Now</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  )
}

export default ServiceCard