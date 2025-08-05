'use client'

import { motion } from 'framer-motion'
import { 
  UserPlus, 
  FileText, 
  MessageSquare, 
  Shield, 
  DollarSign,
  ArrowRight
} from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    title: "Create Account & Subscribe",
    description: "Sign up for free and choose your subscription plan based on your lending or borrowing needs.",
    color: "bg-primary-blue"
  },
  {
    icon: FileText,
    title: "List Lending or Borrowing Need",
    description: "Create a listing with your requirements, amount, and preferred terms. Set your own interest rates.",
    color: "bg-primary-green"
  },
  {
    icon: MessageSquare,
    title: "Chat & Negotiate Terms",
    description: "Connect directly with potential lenders or borrowers through our secure messaging system.",
    color: "bg-primary-blue"
  },
  {
    icon: Shield,
    title: "Submit Documents & Verify Identity",
    description: "Complete KYC verification and submit required documents for secure loan processing.",
    color: "bg-primary-green"
  },
  {
    icon: DollarSign,
    title: "Loan Disbursal & Repayment Tracking",
    description: "Get your loan disbursed quickly and track repayments through our transparent system.",
    color: "bg-primary-blue"
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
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
            How <span className="text-gradient">LoanBridge</span> Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in just 5 simple steps. Our streamlined process makes lending and borrowing easier than ever.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-blue via-primary-green to-primary-blue transform -translate-y-1/2 z-0"></div>
          
          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                {/* Step Number */}
                <div className="relative mb-6">
                  <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto shadow-lg`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-primary-blue">
                    <span className="text-sm font-bold text-primary-blue">{index + 1}</span>
                  </div>
                </div>
                
                {/* Step Content */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-heading font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow (except for last step) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block mt-6">
                    <ArrowRight className="w-6 h-6 text-primary-blue mx-auto" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of users who are already benefiting from direct peer-to-peer lending.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Lending
              </button>
              <button className="btn-secondary">
                Start Borrowing
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 