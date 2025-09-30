import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Courses', 'Payments', 'Technical', 'Community', 'Certificates'];

  const faqData = [
    {
      id: 1,
      category: 'Courses',
      question: 'How do I enroll in a course?',
      answer: 'To enroll in a course, simply browse our course catalog, select the course you\'re interested in, and click the "Enroll Now" button. You\'ll be guided through the payment process and will have immediate access to the course materials upon completion.'
    },
    {
      id: 2,
      category: 'Courses',
      question: 'Can I access courses after completion?',
      answer: 'Yes! Once you enroll in a course, you have lifetime access to all course materials, including future updates. You can revisit the content anytime and learn at your own pace.'
    },
    {
      id: 3,
      category: 'Payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All payments are processed securely through our payment partners.'
    },
    {
      id: 4,
      category: 'Payments',
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with a course within the first 30 days of enrollment, you can request a full refund, no questions asked.'
    },
    {
      id: 5,
      category: 'Technical',
      question: 'What are the system requirements?',
      answer: 'Our platform works on any device with a modern web browser (Chrome, Firefox, Safari, Edge). For coding exercises, you\'ll need a computer with internet access. Mobile devices work great for watching videos and reading materials.'
    },
    {
      id: 6,
      category: 'Technical',
      question: 'I\'m having trouble accessing my course. What should I do?',
      answer: 'First, try clearing your browser cache and cookies, then log out and log back in. If the problem persists, contact our support team at support@codeharborhub.io with details about the issue.'
    },
    {
      id: 7,
      category: 'Community',
      question: 'How do I join the CodeHarborHub community?',
      answer: 'Once you create an account, you automatically get access to our community features. You can join discussions, ask questions, and connect with other learners through our Discord server and community forums.'
    },
    {
      id: 8,
      category: 'Community',
      question: 'Can I get help with my code from instructors?',
      answer: 'Absolutely! Our instructors and community mentors are available to help. You can ask questions in the course forums, join office hours, or get help in our Discord channels.'
    },
    {
      id: 9,
      category: 'Certificates',
      question: 'Do I get a certificate upon course completion?',
      answer: 'Yes! Upon successfully completing a course and passing all assessments, you\'ll receive a digital certificate that you can share on LinkedIn, add to your resume, or showcase in your professional portfolio.'
    },
    {
      id: 10,
      category: 'Certificates',
      question: 'Are the certificates recognized by employers?',
      answer: 'Our certificates demonstrate your commitment to learning and the skills you\'ve acquired. While recognition varies by employer, many of our graduates have successfully used their certificates to advance their careers or land new jobs.'
    }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <>
      <Hero
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our courses, platform, and community."
      />

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Search and Filter */}
          <div className="mb-12">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="overflow-hidden">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-center justify-between text-left p-0 focus:outline-none"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <HelpCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {faq.question}
                        </h3>
                        <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full">
                          {faq.category}
                        </span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: openItem === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="h-5 w-5 text-gray-500" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {openItem === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-10">
                          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No FAQs found
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Try adjusting your search terms or category filter.
              </p>
            </motion.div>
          )}

          {/* Contact Section */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <HelpCircle className="h-16 w-16 text-blue-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Can't find what you're looking for? Our support team is here to help!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Contact Support
                </a>
                <a
                  href="/community"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-colors"
                >
                  Join Community
                </a>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default FAQPage;