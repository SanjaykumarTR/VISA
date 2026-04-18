import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import { testimonialsData } from '../data/testimonialsData'
import 'swiper/css'
import 'swiper/css/pagination'

const TestimonialCard = ({ testimonial, isActive }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="glass-card p-8 md:p-12"
    >
      <div className="absolute top-8 right-8 text-secondary/20">
        <Quote className="w-16 h-16" />
      </div>

      <div className="flex items-center mb-6">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-secondary"
        />
        <div className="ml-4">
          <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
          <p className="text-secondary text-sm">{testimonial.country}</p>
        </div>
      </div>

      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 text-accent fill-accent" />
        ))}
      </div>

      <p className="text-white/80 text-lg italic leading-relaxed">
        "{testimonial.quote}"
      </p>
    </motion.div>
  )
}

const TestimonialCarousel = () => {
  return (
    <section className="py-20">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ 
          clickable: true,
          bulletClass: 'w-3 h-3 rounded-full mx-1 cursor-pointer',
          bulletActiveClass: 'bg-secondary'
        }}
        loop={true}
        className="testimonial-swiper"
      >
        {testimonialsData.map((testimonial, index) => (
          <SwiperSlide key={testimonial.id}>
            <TestimonialCard testimonial={testimonial} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default TestimonialCarousel