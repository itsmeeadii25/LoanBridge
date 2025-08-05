'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Shield, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight"
            >
              Get Loans.{' '}
              <span className="text-gradient">Earn Interest</span>
              <br />
              — Lend & Borrow Directly.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0"
            >
              Directly connect with lenders or borrowers and negotiate loan interest rates that suit you.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link href="/signup" className="btn-primary inline-flex items-center justify-center">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="#how-it-works" className="btn-outline inline-flex items-center justify-center">
                Learn How It Works
              </Link>
            </motion.div>
            
            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-gray-600"
            >
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary-green" />
                <span>Secure & Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-primary-blue" />
                <span>Better Rates</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary-green" />
                <span>10,000+ Users</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Content - Hero Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              {/* Chat Interface Mockup */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-blue rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">L</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Lender Sarah</div>
                    <div className="text-sm text-gray-500">Verified • 4.9★</div>
                  </div>
                </div>
                
                <div className="bg-gray-100 rounded-lg p-4 max-w-xs">
                  <p className="text-sm text-gray-700">
                    "I can offer you a 7% interest rate for your $5,000 student loan. What do you think?"
                  </p>
                </div>
                
                <div className="flex items-center space-x-3 justify-end">
                  <div className="bg-primary-green rounded-lg p-4 max-w-xs">
                    <p className="text-sm text-white">
                      "That sounds great! Can we discuss the repayment terms?"
                    </p>
                  </div>
                  <div className="w-10 h-10 bg-primary-green rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">B</span>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-primary-blue">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-primary-blue" />
                    <span className="text-sm font-medium text-primary-blue">Secure Chat</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    All conversations are encrypted and monitored for safety
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary-green text-white rounded-full p-3 shadow-lg animate-bounce-gentle">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary-blue text-white rounded-full p-3 shadow-lg animate-bounce-gentle" style={{ animationDelay: '1s' }}>
              <Shield className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 