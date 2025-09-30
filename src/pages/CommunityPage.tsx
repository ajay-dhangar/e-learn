import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Stats } from '../components/ui/Stats';
import { MessageCircle, Users, Heart, Zap, Github, Twitter, Linkedin } from 'lucide-react';

const CommunityPage: React.FC = () => {
  const stats = [
    { label: 'Active Members', value: '15K+', icon: <Users className="h-8 w-8" /> },
    { label: 'Daily Messages', value: '500+', icon: <MessageCircle className="h-8 w-8" /> },
    { label: 'Projects Shared', value: '2K+', icon: <Github className="h-8 w-8" /> },
    { label: 'Success Stories', value: '300+', icon: <Heart className="h-8 w-8" /> },
  ];

  const communityFeatures = [
    {
      icon: <MessageCircle className="h-12 w-12 text-blue-600" />,
      title: 'Discussion Forums',
      description: 'Engage in meaningful discussions about technology, career advice, and coding challenges.'
    },
    {
      icon: <Users className="h-12 w-12 text-purple-600" />,
      title: 'Study Groups',
      description: 'Join or create study groups to learn together and stay motivated throughout your journey.'
    },
    {
      icon: <Zap className="h-12 w-12 text-emerald-600" />,
      title: 'Live Events',
      description: 'Participate in webinars, workshops, and coding challenges hosted by industry experts.'
    },
    {
      icon: <Heart className="h-12 w-12 text-red-500" />,
      title: 'Mentorship',
      description: 'Get guidance from experienced developers or become a mentor to help others grow.'
    }
  ];

  const socialChannels = [
    {
      name: 'Discord Server',
      icon: <MessageCircle className="h-6 w-6" />,
      description: 'Join our active Discord community for real-time discussions',
      members: '8K+ members',
      color: 'bg-indigo-600'
    },
    {
      name: 'GitHub Organization',
      icon: <Github className="h-6 w-6" />,
      description: 'Contribute to open-source projects and collaborate with others',
      members: '2K+ contributors',
      color: 'bg-gray-800'
    },
    {
      name: 'Twitter Community',
      icon: <Twitter className="h-6 w-6" />,
      description: 'Stay updated with the latest tech news and community highlights',
      members: '12K+ followers',
      color: 'bg-blue-500'
    },
    {
      name: 'LinkedIn Group',
      icon: <Linkedin className="h-6 w-6" />,
      description: 'Network with professionals and share career opportunities',
      members: '5K+ professionals',
      color: 'bg-blue-700'
    }
  ];

  return (
    <>
      <Hero
        title="Join Our Developer Community"
        subtitle="Connect with passionate developers, share knowledge, and grow together in our vibrant community."
      >
        <Button size="lg" className="mr-4">
          Join Discord
        </Button>
        <Button variant="outline" size="lg">
          Browse Forums
        </Button>
      </Hero>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <Stats stats={stats} />
        </div>
      </section>

      {/* Community Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Community Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover the various ways you can engage, learn, and contribute to our growing community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {communityFeatures.map((feature, index) => (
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

      {/* Social Channels */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Connect With Us
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Follow us on your favorite platforms and be part of our growing community.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {socialChannels.map((channel, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex items-center gap-4 hover:scale-105 transition-transform">
                  <div className={`p-3 rounded-lg text-white ${channel.color}`}>
                    {channel.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {channel.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-1">
                      {channel.description}
                    </p>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {channel.members}
                    </span>
                  </div>
                  <Button variant="outline" size="sm">
                    Join
                  </Button>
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
            <h2 className="text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Take the first step towards connecting with like-minded developers and accelerating your growth.
            </p>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              Get Started Today
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CommunityPage;