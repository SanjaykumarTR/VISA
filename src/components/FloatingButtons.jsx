import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Calendar, X, MessageSquare, Send, Bot } from 'lucide-react'

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/1234567890"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="whatsapp-float w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg hover:shadow-green-500/50 transition-all"
    >
      <MessageCircle className="w-7 h-7" />
    </motion.a>
  )
}

const AppointmentButton = () => {
  return (
    <motion.a
      href="/contact"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="appointment-float w-14 h-14 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center text-primary shadow-lg hover:shadow-secondary/50 transition-all"
    >
      <Calendar className="w-7 h-7" />
    </motion.a>
  )
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  return (
    <motion.div className="chatbot-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-card w-80 h-96 mb-4 flex flex-col"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-secondary" />
                <span className="font-semibold text-white">Prime Go Assistant</span>
              </div>
              <button onClick={toggleChat} className="text-white/60">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
              <div className="bg-white/10 rounded-lg p-3 mb-2">
                <p className="text-white/80 text-sm">
                  Hello! I'm your virtual assistant. How can I help you today?
                </p>
              </div>
              <div className="flex flex-col space-y-2">
                {[
                  'Check visa eligibility',
                  'Book consultation',
                  'Track application',
                  'Ask about services',
                ].map((option, index) => (
                  <button
                    key={index}
                    className="text-left px-3 py-2 rounded-lg bg-secondary/10 text-secondary text-sm hover:bg-secondary/20 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 border-t border-white/10">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <button className="ml-2 p-2 rounded-lg bg-secondary text-primary">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleChat}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all ${
          isOpen ? 'bg-red-500' : 'bg-gradient-to-r from-secondary to-accent'
        }`}
      >
        <MessageSquare className="w-6 h-6 text-white" />
      </motion.button>
    </motion.div>
  )
}

export { WhatsAppButton, AppointmentButton, ChatbotWidget }