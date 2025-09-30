import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ExternalLink, Tag } from 'lucide-react';
import toolsData from '../data/tools.json';

const ToolsPage: React.FC = () => {
  const categories = [...new Set(toolsData.map(tool => tool.category))];

  return (
    <>
      <Hero
        title="Developer Tools & Technologies"
        subtitle="Explore the essential tools and technologies that power modern software development."
      />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {categories.map((category, categoryIndex) => {
            const categoryTools = toolsData.filter(tool => tool.category === category);
            
            return (
              <motion.div
                key={category}
                className="mb-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  {category}
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryTools.map((tool, index) => (
                    <motion.div
                      key={tool.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (categoryIndex * 0.1) + (index * 0.1) }}
                    >
                      <Card className="h-full">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                            <img
                              src={tool.logo}
                              alt={tool.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                              {tool.name}
                            </h3>
                            <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full">
                              {tool.category}
                            </span>
                          </div>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                          {tool.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {tool.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                            >
                              <Tag className="h-3 w-3" />
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mt-auto">
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                            onClick={() => window.open(tool.link, '_blank')}
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Learn More
                          </Button>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default ToolsPage;