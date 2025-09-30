import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Stats } from '../components/ui/Stats';
import { Target, Users, Heart, Lightbulb, Award, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
  const stats = [
    { label: 'Students Taught', value: '50K+', icon: <Users className="h-8 w-8" /> },
    { label: 'Courses Created', value: '200+', icon: <Award className="h-8 w-8" /> },
    { label: 'Countries Reached', value: '150+', icon: <Globe className="h-8 w-8" /> },
    { label: 'Success Stories', value: '95%', icon: <Heart className="h-8 w-8" /> },
  ];

  const values = [
    {
      icon: <Target className="h-12 w-12 text-blue-600" />,
      title: 'Quality Education',
      description: 'We believe in providing high-quality, practical education that prepares students for real-world challenges.'
    },
    {
      icon: <Users className="h-12 w-12 text-purple-600" />,
      title: 'Community First',
      description: 'Our vibrant community of learners and instructors creates an environment of mutual support and growth.'
    },
    {
      icon: <Lightbulb className="h-12 w-12 text-emerald-600" />,
      title: 'Innovation',
      description: 'We stay at the forefront of technology trends to ensure our curriculum remains relevant and cutting-edge.'
    },
    {
      icon: <Heart className="h-12 w-12 text-red-500" />,
      title: 'Accessibility',
      description: 'Education should be accessible to everyone, regardless of background, location, or financial situation.'
    }
  ];

  const timeline = [
    {
      year: '2020',
      title: 'Foundation',
      description: 'CodeHarborHub was founded with a vision to democratize coding education.'
    },
    {
      year: '2021',
      title: 'First 1000 Students',
      description: 'Reached our first milestone with 1000 active students across 20 countries.'
    },
    {
      year: '2022',
      title: 'Community Launch',
      description: 'Launched our community platform, connecting learners and mentors worldwide.'
    },
    {
      year: '2023',
      title: 'Industry Partnerships',
      description: 'Partnered with leading tech companies to provide real-world project opportunities.'
    },
    {
      year: '2024',
      title: 'Global Impact',
      description: 'Reached 50,000+ students and launched advanced certification programs.'
    }
  ];

  return (
    <>
      <Hero
        title="About CodeHarborHub"
        subtitle="Empowering the next generation of developers through innovative education and community support."
      />

      {/* Mission Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto">
              At CodeHarborHub, we're committed to making quality programming education accessible to everyone. 
              Our mission is to create a supportive learning environment where aspiring developers can gain 
              practical skills, build meaningful projects, and connect with a global community of learners and professionals.
            </p>
          </motion.div>

          <Stats stats={stats} />
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              These core principles guide everything we do and help us create the best possible learning experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">{value.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              From a simple idea to a global community - here's how we've grown.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-600"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  className="relative flex items-start gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {item.year}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Built by Developers, for Developers
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Our team consists of experienced developers, educators, and industry professionals who are 
              passionate about sharing knowledge and helping others succeed in their coding journey.
            </p>
            <div className="flex justify-center">
              <Card className="max-w-2xl">
                <p className="text-lg text-gray-700 dark:text-gray-300 italic">
                  "We believe that everyone deserves access to quality education. Our platform is designed 
                  to break down barriers and make learning programming an enjoyable and rewarding experience."
                </p>
                <div className="mt-6 font-semibold text-gray-900 dark:text-white">
                  - CodeHarborHub Team
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;