import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Stats } from '../components/ui/Stats';
import { Button } from '../components/ui/Button';
import { BookOpen, Users, Award, Rocket, Code, Globe } from 'lucide-react';

const HomePage: React.FC = () => {
  const stats = [
    { label: 'Active Learners', value: '50K+', icon: <Users className="h-8 w-8" /> },
    { label: 'Courses Available', value: '200+', icon: <BookOpen className="h-8 w-8" /> },
    { label: 'Expert Instructors', value: '100+', icon: <Award className="h-8 w-8" /> },
    { label: 'Countries Reached', value: '150+', icon: <Globe className="h-8 w-8" /> },
  ];

  const features = [
    {
      icon: <Code className="h-12 w-12 text-blue-600" />,
      title: 'Hands-on Learning',
      description: 'Learn by doing with interactive coding exercises and real-world projects.'
    },
    {
      icon: <Users className="h-12 w-12 text-purple-600" />,
      title: 'Expert Community',
      description: 'Connect with industry professionals and fellow learners in our vibrant community.'
    },
    {
      icon: <Rocket className="h-12 w-12 text-emerald-600" />,
      title: 'Career Growth',
      description: 'Build skills that matter and advance your career with our comprehensive curriculum.'
    }
  ];

  return (
    <>
      <Hero
        title="Master the Art of Coding"
        subtitle="Join thousands of developers learning cutting-edge technologies through our comprehensive courses and hands-on projects."
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/courses">
            <Button size="lg" className="w-full sm:w-auto">
              Explore Courses
            </Button>
          </Link>
          <Link to="/about">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Learn More
            </Button>
          </Link>
        </div>
      </Hero>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <Stats stats={stats} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose CodeHarborHub?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We provide world-class education with a focus on practical skills and real-world applications.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="flex justify-center mb-6">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join our community of passionate developers and start building amazing things today.
            </p>
            <Link to="/courses">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                Get Started Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;