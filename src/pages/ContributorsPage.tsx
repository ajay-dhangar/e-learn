import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Github, Linkedin, Award, Heart } from 'lucide-react';
import contributorsData from '../data/contributors.json';

const ContributorsPage: React.FC = () => {
  return (
    <>
      <Hero
        title="Our Amazing Contributors"
        subtitle="Meet the passionate developers and educators who make CodeHarborHub possible through their dedication and expertise."
      />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Contribution Stats */}
          <div className="text-center mb-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div>
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">500+</div>
                <div className="text-gray-600 dark:text-gray-300">Total Contributors</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">2.5K+</div>
                <div className="text-gray-600 dark:text-gray-300">Contributions</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">150+</div>
                <div className="text-gray-600 dark:text-gray-300">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-red-500 mb-2">95%</div>
                <div className="text-gray-600 dark:text-gray-300">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Featured Contributors */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              Featured Contributors
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {contributorsData.map((contributor, index) => (
                <motion.div
                  key={contributor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="text-center h-full">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4">
                      <img
                        src={contributor.avatar}
                        alt={contributor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {contributor.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {contributor.role}
                    </p>

                    <div className="flex items-center justify-center gap-1 mb-4">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {contributor.contributions} contributions
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center mb-6">
                      {contributor.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-center gap-3">
                      <a
                        href={contributor.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                      <a
                        href={contributor.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* How to Contribute */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="max-w-4xl mx-auto" glass>
              <Heart className="h-16 w-16 text-red-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Become a Contributor
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Join our community of passionate developers and help us create amazing educational content. 
                Whether you're a seasoned professional or just starting out, there's a place for you in our team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  Start Contributing
                </Button>
                <Button variant="outline" size="lg">
                  Learn How
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ContributorsPage;