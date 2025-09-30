import React from 'react';
import { motion } from 'framer-motion';
import { Hero } from '../components/ui/Hero';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ExternalLink, Heart, Star, Award, Zap } from 'lucide-react';
import sponsorsData from '../data/sponsors.json';

const SponsorsPage: React.FC = () => {
  const tierIcons = {
    Platinum: <Star className="h-6 w-6 text-gray-300" />,
    Gold: <Award className="h-6 w-6 text-yellow-500" />,
    Silver: <Award className="h-6 w-6 text-gray-400" />,
    Bronze: <Award className="h-6 w-6 text-orange-600" />
  };

  const tierColors = {
    Platinum: 'border-gray-300 bg-gray-50 dark:bg-gray-700/30',
    Gold: 'border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20',
    Silver: 'border-gray-300 bg-gray-50 dark:bg-gray-700/30',
    Bronze: 'border-orange-300 bg-orange-50 dark:bg-orange-900/20'
  };

  const sponsorsByTier = sponsorsData.reduce((acc, sponsor) => {
    if (!acc[sponsor.tier]) {
      acc[sponsor.tier] = [];
    }
    acc[sponsor.tier].push(sponsor);
    return acc;
  }, {} as Record<string, typeof sponsorsData>);

  const tiers = ['Platinum', 'Gold', 'Silver', 'Bronze'];

  return (
    <>
      <Hero
        title="Our Sponsors & Partners"
        subtitle="We're grateful to the amazing organizations that support our mission to provide quality education to developers worldwide."
      />

      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {tiers.map((tier) => {
            const tierSponsors = sponsorsByTier[tier] || [];
            if (tierSponsors.length === 0) return null;

            return (
              <motion.div
                key={tier}
                className="mb-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: tiers.indexOf(tier) * 0.1 }}
              >
                <div className="flex items-center justify-center gap-3 mb-8">
                  {tierIcons[tier as keyof typeof tierIcons]}
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {tier} Sponsors
                  </h2>
                </div>
                
                <div className={`grid ${tier === 'Platinum' ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                  {tierSponsors.map((sponsor, index) => (
                    <motion.div
                      key={sponsor.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (tiers.indexOf(tier) * 0.1) + (index * 0.1) }}
                    >
                      <Card className={`text-center h-full ${tierColors[tier as keyof typeof tierColors]} border-2`}>
                        <div className="w-20 h-20 rounded-xl overflow-hidden mx-auto mb-4">
                          <img
                            src={sponsor.logo}
                            alt={sponsor.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          {sponsor.name}
                        </h3>
                        
                        <div className="flex items-center justify-center gap-2 mb-4">
                          {tierIcons[sponsor.tier as keyof typeof tierIcons]}
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                            {sponsor.tier} Tier
                          </span>
                        </div>

                        <p className="text-gray-600 dark:text-gray-300 mb-6">
                          {sponsor.description}
                        </p>

                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => window.open(sponsor.website, '_blank')}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Visit Website
                        </Button>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Donation Section */}
          <motion.div
            className="text-center mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="max-w-4xl mx-auto bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 border-pink-200 dark:border-pink-800">
              <Heart className="h-16 w-16 text-pink-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Support Our Mission
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Help us continue providing free, quality education to developers worldwide. 
                Every contribution makes a difference in someone's learning journey.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-2">$10</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Coffee Supporter</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">$50</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Course Contributor</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">$100</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">Education Champion</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">
                  <Heart className="h-5 w-5 mr-2" />
                  Make a Donation
                </Button>
                <Button variant="outline" size="lg">
                  Become a Sponsor
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default SponsorsPage;