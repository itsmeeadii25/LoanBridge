'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock, User } from 'lucide-react'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Ways Peer-to-Peer Lending Can Save You Money",
    excerpt: "Discover how P2P lending can offer better rates than traditional banks and help you save thousands on interest payments.",
    author: "LoanBridge Team",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    category: "Lending Tips",
    image: "/blog-1.jpg"
  },
  {
    id: 2,
    title: "Student Loans Made Easy: Negotiating Lower Interest Rates",
    excerpt: "Learn the strategies students can use to negotiate better loan terms and reduce their debt burden significantly.",
    author: "Sarah Johnson",
    date: "Dec 12, 2024",
    readTime: "7 min read",
    category: "Student Loans",
    image: "/blog-2.jpg"
  },
  {
    id: 3,
    title: "How to Earn Passive Income through Peer Lending",
    excerpt: "A comprehensive guide for investors looking to diversify their portfolio and earn consistent returns through P2P lending.",
    author: "Michael Chen",
    date: "Dec 10, 2024",
    readTime: "8 min read",
    category: "Investment",
    image: "/blog-3.jpg"
  },
  {
    id: 4,
    title: "Understanding Loan Agreements: What to Look For",
    excerpt: "Essential tips for reviewing loan agreements and understanding the fine print before signing any contract.",
    author: "Legal Team",
    date: "Dec 8, 2024",
    readTime: "6 min read",
    category: "Legal Guide",
    image: "/blog-4.jpg"
  },
  {
    id: 5,
    title: "Building Credit Through Peer-to-Peer Lending",
    excerpt: "How responsible borrowing and lending on P2P platforms can help improve your credit score over time.",
    author: "Credit Expert",
    date: "Dec 5, 2024",
    readTime: "4 min read",
    category: "Credit Building",
    image: "/blog-5.jpg"
  },
  {
    id: 6,
    title: "The Future of Finance: Why P2P Lending is Growing",
    excerpt: "Explore the trends driving the growth of peer-to-peer lending and what it means for the future of personal finance.",
    author: "Finance Analyst",
    date: "Dec 3, 2024",
    readTime: "9 min read",
    category: "Industry Trends",
    image: "/blog-6.jpg"
  }
]

const categories = [
  "All",
  "Lending Tips",
  "Student Loans", 
  "Investment",
  "Legal Guide",
  "Credit Building",
  "Industry Trends"
]

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-gray-50">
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
            Latest <span className="text-gradient">Resources</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with our latest articles, guides, and insights on peer-to-peer lending and personal finance.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                index === 0 
                  ? 'bg-primary-blue text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-primary-blue to-primary-green p-8 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-2">Featured Article</h3>
                  <p className="text-blue-100">Most popular this week</p>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="px-3 py-1 bg-primary-green bg-opacity-10 text-primary-green rounded-full text-sm font-medium">
                    {blogPosts[0].category}
                  </span>
                  <div className="flex items-center space-x-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{blogPosts[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>
                  <Link href={`/blog/${blogPosts[0].id}`} className="btn-primary">
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              {/* Post Image Placeholder */}
              <div className="w-full h-48 bg-gradient-to-br from-primary-blue to-primary-green rounded-lg mb-6 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-2">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                  <span className="text-sm">Article Image</span>
                </div>
              </div>

              {/* Post Content */}
              <div className="flex items-center space-x-4 mb-4">
                <span className="px-3 py-1 bg-primary-blue bg-opacity-10 text-primary-blue rounded-full text-sm font-medium">
                  {post.category}
                </span>
                <div className="flex items-center space-x-2 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                </div>
              </div>

              <h3 className="text-xl font-heading font-bold text-gray-900 mb-3 group-hover:text-primary-blue transition-colors">
                {post.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <Link 
                  href={`/blog/${post.id}`} 
                  className="text-primary-blue hover:text-primary-green transition-colors"
                >
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">
              Stay Updated with LoanBridge
            </h3>
            <p className="text-gray-600 mb-6">
              Get the latest insights on peer-to-peer lending, financial tips, and platform updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
} 