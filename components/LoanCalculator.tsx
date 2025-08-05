'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, TrendingUp, Calendar, Percent } from 'lucide-react'

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(500000)
  const [interestRate, setInterestRate] = useState(8)
  const [loanTerm, setLoanTerm] = useState(12)
  const [emi, setEmi] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)
  const [totalAmount, setTotalAmount] = useState(0)

  // Calculate EMI and related values
  useEffect(() => {
    const principal = loanAmount
    const rate = interestRate / 100 / 12 // Monthly interest rate
    const time = loanTerm

    if (rate > 0) {
      const emiValue = (principal * rate * Math.pow(1 + rate, time)) / (Math.pow(1 + rate, time) - 1)
      const totalAmountValue = emiValue * time
      const totalInterestValue = totalAmountValue - principal

      setEmi(emiValue)
      setTotalInterest(totalInterestValue)
      setTotalAmount(totalAmountValue)
    } else {
      setEmi(principal / time)
      setTotalInterest(0)
      setTotalAmount(principal)
    }
  }, [loanAmount, interestRate, loanTerm])

  return (
    <section id="calculator" className="py-20 bg-white">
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
            Loan <span className="text-gradient">Calculator</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate your monthly EMI and understand the total cost of your loan with our interactive calculator.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Calculator Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Calculator className="w-6 h-6 text-primary-blue" />
              <h3 className="text-xl font-heading font-semibold text-gray-900">
                Calculate Your EMI
              </h3>
            </div>

            {/* Loan Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Amount (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 font-medium">₹</span>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  placeholder="Enter loan amount"
                />
              </div>
              <input
                type="range"
                min="50000"
                max="5000000"
                step="50000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>₹50,000</span>
                <span>₹50,00,000</span>
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Interest Rate (% per year)
              </label>
              <div className="relative">
                <Percent className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  placeholder="Enter interest rate"
                />
              </div>
              <input
                type="range"
                min="1"
                max="20"
                step="0.5"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1%</span>
                <span>20%</span>
              </div>
            </div>

            {/* Loan Term */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Term (months)
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  placeholder="Enter loan term"
                />
              </div>
              <input
                type="range"
                min="6"
                max="60"
                step="6"
                value={loanTerm}
                onChange={(e) => setLoanTerm(Number(e.target.value))}
                className="w-full mt-2"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>6 months</span>
                <span>60 months</span>
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* EMI Result */}
            <div className="card bg-gradient-to-r from-primary-blue to-primary-green text-white">
              <div className="flex items-center space-x-3 mb-4">
                <TrendingUp className="w-6 h-6" />
                <h3 className="text-xl font-heading font-semibold">
                  Monthly EMI
                </h3>
              </div>
              <div className="text-3xl font-heading font-bold mb-2">
                ₹{emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
              <p className="text-blue-100">
                Payable monthly for {loanTerm} months
              </p>
            </div>

            {/* Breakdown */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="card bg-gray-50">
                <div className="text-sm text-gray-600 mb-1">Principal Amount</div>
                <div className="text-2xl font-heading font-bold text-gray-900">
                  ₹{loanAmount.toLocaleString('en-IN')}
                </div>
              </div>
              
              <div className="card bg-gray-50">
                <div className="text-sm text-gray-600 mb-1">Total Interest</div>
                <div className="text-2xl font-heading font-bold text-gray-900">
                  ₹{totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
              </div>
              
              <div className="card bg-gray-50 md:col-span-2">
                <div className="text-sm text-gray-600 mb-1">Total Amount</div>
                <div className="text-2xl font-heading font-bold text-gray-900">
                  ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="card">
              <h4 className="font-heading font-semibold text-gray-900 mb-4">
                Payment Breakdown
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Principal</span>
                    <span>{((loanAmount / totalAmount) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-blue h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(loanAmount / totalAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Interest</span>
                    <span>{((totalInterest / totalAmount) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-green h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(totalInterest / totalAmount) * 100}%` }}
                    ></div>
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