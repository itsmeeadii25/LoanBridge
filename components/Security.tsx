'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Lock, 
  Eye, 
  FileCheck, 
  Users, 
  CheckCircle,
  AlertTriangle
} from 'lucide-react'

const securityFeatures = [
  {
    icon: Shield,
    title: "Bank-Level Security",
    description: "256-bit SSL encryption and multi-factor authentication protect all your data and transactions.",
    color: "text-primary-blue"
  },
  {
    icon: Lock,
    title: "Secure Identity Verification",
    description: "KYC and AML compliance with government-issued ID verification for all users.",
    color: "text-primary-green"
  },
  {
    icon: Eye,
    title: "Transparent Transactions",
    description: "All loan agreements and transactions are recorded on secure, auditable ledgers.",
    color: "text-primary-blue"
  },
  {
    icon: FileCheck,
    title: "Legal Documentation",
    description: "Legally binding contracts with clear terms and conditions for all parties involved.",
    color: "text-primary-green"
  },
  {
    icon: Users,
    title: "Community Monitoring",
    description: "Active community monitoring and reporting system to prevent fraud and abuse.",
    color: "text-primary-blue"
  },
  {
    icon: CheckCircle,
    title: "Insurance Protection",
    description: "Optional insurance coverage available for lenders to protect against defaults.",
    color: "text-primary-green"
  }
]

const safetyStats = [
  { label: "Fraud Prevention Rate", value: "99.9%" },
  { label: "Data Encryption", value: "256-bit SSL" },
  { label: "Verification Success", value: "100%" },
  { label: "Dispute Resolution", value: "<24 hours" }
]

export default function Security() {
  return (
    <section className="py-20 bg-white">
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
            How Safe Is <span className="text-gradient">LoanBridge</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your security is our top priority. We implement industry-leading security measures to protect your data and transactions.
          </p>
        </motion.div>

        {/* Security Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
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

        {/* Safety Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-blue to-primary-green rounded-2xl p-8 lg:p-12 text-white mb-16"
        >
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {safetyStats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-heading font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Trust Building Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-heading font-bold text-gray-900 mb-6">
              Why Trust LoanBridge?
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-green rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">
                    Regulated & Compliant
                  </h4>
                  <p className="text-gray-600">
                    We operate under strict financial regulations and maintain compliance with all applicable laws.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">
                    Insurance Protection
                  </h4>
                  <p className="text-gray-600">
                    Optional insurance coverage protects lenders against potential defaults and losses.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-primary-green rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-gray-900 mb-2">
                    Community-Driven
                  </h4>
                  <p className="text-gray-600">
                    Our community actively monitors and reports suspicious activities to maintain platform integrity.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Security Badge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-primary-blue">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-primary-blue to-primary-green rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-heading font-bold text-gray-900 mb-4">
                  Security Verified
                </h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center justify-between">
                    <span>SSL Encryption</span>
                    <CheckCircle className="w-4 h-4 text-primary-green" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>KYC Verified</span>
                    <CheckCircle className="w-4 h-4 text-primary-green" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Legal Compliance</span>
                    <CheckCircle className="w-4 h-4 text-primary-green" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Fraud Protection</span>
                    <CheckCircle className="w-4 h-4 text-primary-green" />
                  </div>
                </div>
                <div className="mt-6 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2 text-green-700">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-sm font-medium">Platform Status: Secure</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 