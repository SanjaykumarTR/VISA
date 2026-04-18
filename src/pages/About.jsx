import { useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, Users, Calendar, MapPin, Globe, Shield, CheckCircle } from 'lucide-react'

const TimelineItem = ({ year, title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 border-l-2 border-secondary/30"
    >
      <div className="absolute -left-2 w-4 h-4 rounded-full bg-secondary" />
      <div className="text-secondary font-bold mb-2">{year}</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/70">{description}</p>
    </motion.div>
  )
}

const TeamMember = ({ name, role, image, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass-card p-6 text-center"
    >
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-secondary"
      />
      <h3 className="text-lg font-bold text-white mb-1">{name}</h3>
      <p className="text-secondary text-sm">{role}</p>
    </motion.div>
  )
}

const About = () => {
  const timeline = [
    {
      year: '2015',
      title: 'Founded',
      description: 'Prime Go International was established with a vision to simplify global mobility',
    },
    {
      year: '2017',
      title: 'First Office',
      description: 'Opened our first office in New York with a team of 5 consultants',
    },
    {
      year: '2019',
      title: 'Expansion',
      description: 'Expanded services to 20+ countries and reached 1000+ clients',
    },
    {
      year: '2021',
      title: 'Global Reach',
      description: 'Opened offices in London, Dubai, and Singapore',
    },
    {
      year: '2023',
      title: 'Milestone',
      description: 'Served over 10,000Clients with 98% success rate',
    },
    {
      year: '2025',
      title: 'Leadership',
      description: 'Market leader in visa and immigration services',
    },
  ]

  const team = [
    {
      name: 'John Anderson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1560250097-0b93523c771d?w=300&h=300&fit=crop&crop=face',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Chief Operations Officer',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&h=300&fit=crop&crop=face',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Legal',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
    },
    {
      name: 'Emily Roberts',
      role: 'Senior Consultant',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',
    },
  ]

  const values = [
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'We put our clients at the heart of everything we do',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We maintain highest ethical standards in all our dealings',
    },
    {
      icon: Globe,
      title: 'Excellence',
      description: 'We strive for excellence in every application we handle',
    },
    {
      icon: Users,
      title: 'Teamwork',
      description: 'We collaborate to deliver the best results for our clients',
    },
  ]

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
              About <span className="text-gradient">Prime Go International</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Your trusted partner in global mobility, making international dreams a reality since 2015
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Our Story</h2>
            <p className="text-white/70 mb-6 leading-relaxed">
              Prime Go International was founded with a simple mission: to make the complex visa and immigration process accessible, transparent, and stress-free for everyone seeking global opportunities.
            </p>
            <p className="text-white/70 mb-6 leading-relaxed">
              Over the years, we've grown from a small consultancy to a global leader in visa services, helping thousands of clients achieve their dreams of studying, working, and living in their desired countries.
            </p>
            <p className="text-white/70 leading-relaxed">
              Today, we continue to innovate and improve our services, leveraging technology and expertise to deliver exceptional results for our clients across 40+ countries.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-primary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/70">
                To provide exceptional visa and immigration services that empower individuals and businesses to achieve their global potential through seamless, reliable, and personalized solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-white/70">
                To be the globally recognized leader in visa and immigration services, setting the standard for excellence, integrity, and client satisfaction in the industry.
              </p>
            </motion.div>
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
              Our <span className="text-gradient">Core Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <value.icon className="w-10 h-10 text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-white/70 text-sm">{value.description}</p>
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
              Our <span className="text-gradient">Journey</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-8">
            {timeline.map((item, index) => (
              <TimelineItem key={index} {...item} index={index} />
            ))}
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
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Our experienced team of immigration experts is dedicated to your success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <TeamMember key={index} {...member} index={index} />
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
            className="glass-card p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Why Trust Prime Go International?
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              We're committed to transparency, integrity, and results. Here's why thousands choose us:
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              {[
                '98% Success Rate',
                '10,000+ Happy Clients',
                '40+ Countries served',
                '24/7 Support',
                'Certified Experts',
                'No Hidden Fees',
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About