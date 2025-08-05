'use client'

import { motion } from 'framer-motion'
import { 
  MessageSquare, 
  Shield, 
  Zap, 
  GraduationCap, 
  TrendingUp, 
  CheckCircle 
} from 'lucide-react'

const features = [
  {
    icon: MessageSquare,
    title: "Flexible Interest Negotiation",
    description: "Directly negotiate interest rates with lenders or borrowers to get the best deal for both parties.",
    color: "text-primary-blue"
  },
  {
    icon: Shield,
    title: "Secure & Verified Loan Agreements",
    description: "All agreements are legally binding and verified through our secure platform with identity verification.",
    color: "text-primary-green"
  },
  {
    icon: Zap,
    title: "Fast Approval & Minimal Paperwork",
    description: "Streamlined process with minimal documentation required. Get approved in hours, not days.",
    color: "text-primary-blue"
  },
  {
    icon: GraduationCap,
    title: "Best Platform for Students & Personal Loans",
    description: "Specialized support for student loans and personal financing with competitive rates.",
    color: "text-primary-green"
  },
  {
    icon: TrendingUp,
    title: "Earn More by Lending Directly",
    description: "Cut out the middleman and earn higher returns by lending directly to borrowers.",
    color: "text-primary-blue"
  },
  {
    icon: CheckCircle,
    title: "Transparent & Trusted Platform",
    description: "Complete transparency in all transactions with detailed reporting and tracking.",
    color: "text-primary-green"
  }
]

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
            Why Choose <span className="text-gradient">LoanBridge</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of lending with our innovative peer-to-peer platform designed for transparency, security, and better rates.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg bg-gray-50 group-hover:bg-blue-50 transition-colors duration-300 ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-primary-blue to-primary-green rounded-2xl p-8 lg:p-12 text-white"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Active Users</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold mb-2">$50M+</div>
              <div className="text-blue-100">Loans Facilitated</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold mb-2">4.9★</div>
              <div className="text-blue-100">User Rating</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-heading font-bold mb-2">99.9%</div>
              <div className="text-blue-100">Success Rate</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 