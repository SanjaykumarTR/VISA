import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Globe, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Send } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const services = [
    { name: 'Tourist Visa', path: '/services' },
    { name: 'Student Visa', path: '/services' },
    { name: 'Work Visa', path: '/services' },
    { name: 'Business Visa', path: '/services' },
    { name: 'PR & Migration', path: '/services' },
  ]

  const countries = [
    { name: 'USA', path: '/countries' },
    { name: 'UK', path: '/countries' },
    { name: 'Canada', path: '/countries' },
    { name: 'Australia', path: '/countries' },
    { name: 'Germany', path: '/countries' },
  ]

  const quickLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Countries', path: '/countries' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ]

  const socialLinks = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Linkedin, label: 'Linkedin' },
    { icon: Youtube, label: 'Youtube' },
  ]

  return (
    <footer className="bg-primary/90 backdrop-blur-lg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <Globe className="w-7 h-7 text-primary" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">PRIME GO</span>
                <span className="text-xs text-secondary block">INTERNATIONAL</span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Your trusted partner for visa and immigration services. We make your global dreams a reality with expert guidance for 40+ countries.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:text-secondary hover:bg-secondary/20 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to={service.path}
                    className="text-white/70 hover:text-secondary transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Countries</h4>
            <ul className="space-y-3">
              {countries.map((country, index) => (
                <li key={index}>
                  <Link
                    to={country.path}
                    className="text-white/70 hover:text-secondary transition-colors"
                  >
                    {country.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-white/70">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>123 Business Avenue, Suite 100, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-white/70">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>info@primegointl.com</span>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-l-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-secondary"
                />
                <button className="px-4 py-3 bg-gradient-to-r from-secondary to-accent rounded-r-lg text-primary hover:opacity-90 transition-opacity">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/50 text-sm">
              © {currentYear} Prime Go International. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-white/50 text-sm hover:text-secondary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer