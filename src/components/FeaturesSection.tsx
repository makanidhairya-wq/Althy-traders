import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wheat, Droplets, Award, Sun, Eye, ArrowRight } from 'lucide-react';

const qualityFeatures = [
  {
    id: 'sourcing',
    icon: <Wheat className="w-12 h-12" />,
    title: 'Farm Fresh Sourcing',
    subtitle: 'Direct from Farmers',
    description: 'We work directly with farmers to source the finest raw materials',
    content: {
      process: 'We carefully select and work with local farmers who follow traditional farming methods.',
      quality: 'Every batch is tested for purity, freshness, and quality before processing.',
      impact: 'Supporting farmers while ensuring you get the freshest, highest quality oils.',
      visual: 'From farm to your family - a journey of trust and quality.'
    },
    color: 'from-primary/20 to-primary/5'
  },
  {
    id: 'processing',
    icon: <Droplets className="w-12 h-12" />,
    title: 'Traditional Methods',
    subtitle: 'Time-Tested Process',
    description: 'Cold-pressed using wooden mills that preserve natural goodness',
    content: {
      process: 'Our wooden mills operate at low temperatures, preserving nutrients and natural flavors.',
      quality: 'No heat, no chemicals, no shortcuts - just the way it was done for generations.',
      impact: 'Maximum nutrition retention and authentic taste in every drop.',
      visual: 'Ancient wisdom meets modern quality standards.'
    },
    color: 'from-primary/15 to-primary/5'
  },
  {
    id: 'purity',
    icon: <Award className="w-12 h-12" />,
    title: 'Quality Assurance',
    subtitle: 'Rigorous Testing',
    description: 'Multiple quality checks ensure only the best reaches your family',
    content: {
      process: 'Every batch undergoes strict quality testing for purity, freshness, and safety.',
      quality: 'We test for adulterants, moisture content, and nutritional value.',
      impact: 'Peace of mind knowing every bottle meets our high standards.',
      visual: 'Trust built through transparency and consistent quality.'
    },
    color: 'from-primary/10 to-primary/5'
  },
  {
    id: 'freshness',
    icon: <Sun className="w-12 h-12" />,
    title: 'Fresh Packaging',
    subtitle: 'Locks in Goodness',
    description: 'Specially designed packaging that keeps oils fresh and nutritious',
    content: {
      process: 'Air-tight containers protect oils from light, heat, and contamination.',
      quality: 'UV-resistant packaging prevents degradation and maintains freshness.',
      impact: 'Longer shelf life with maximum nutrition preserved until consumption.',
      visual: 'Freshness sealed in, goodness locked in.'
    },
    color: 'from-primary/12 to-primary/5'
  }
];

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  return (
    <section id="features" className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Simplified background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-light mb-8 tracking-wide">
            Our Promise
            <span className="block text-muted-foreground">of Quality</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From sourcing to packaging, every step is designed to bring you 
            the purest, most nutritious oils. Here's how we ensure quality.
          </p>
        </motion.div>

        {/* Quality Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {qualityFeatures.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
              onClick={() => setActiveFeature(activeFeature === feature.id ? null : feature.id)}
            >
              <motion.div
                className={`relative p-8 rounded-3xl border backdrop-blur-sm overflow-hidden
                  ${activeFeature === feature.id 
                    ? 'bg-muted/50 border-primary/30' 
                    : 'bg-muted/20 border-border'
                  }
                  ${hoveredFeature === feature.id ? 'border-primary/25' : ''}
                `}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-50 group-hover:opacity-70 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-primary">{feature.icon}</div>
                    <motion.div
                      animate={{ 
                        rotate: activeFeature === feature.id ? 90 : 0,
                        scale: hoveredFeature === feature.id ? 1.2 : 1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="w-6 h-6 text-muted-foreground" />
                    </motion.div>
                  </div>

                  <h3 className="text-2xl font-light mb-2 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 uppercase tracking-wider">{feature.subtitle}</p>
                  <p className="text-foreground/80 leading-relaxed">{feature.description}</p>

                  {/* Interaction hint */}
                  <div className={`mt-6 flex items-center text-muted-foreground text-sm transition-opacity duration-300 ${
                    hoveredFeature === feature.id ? 'opacity-100' : 'opacity-60'
                  }`}>
                    <Eye className="w-4 h-4 mr-2" />
                    <span>Click to learn more</span>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Expanded Feature Details */}
        <AnimatePresence>
          {activeFeature && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden mb-16"
            >
              {qualityFeatures
                .filter(f => f.id === activeFeature)
                .map(feature => (
                  <motion.div
                    key={feature.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-muted/30 rounded-3xl border border-border p-12 backdrop-blur-sm"
                  >
                    <div className="text-center mb-12">
                      <div className="text-primary mb-6 flex justify-center">
                        {feature.icon}
                      </div>
                      <h3 className="text-3xl font-light text-foreground mb-4">{feature.title}</h3>
                      <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{feature.content.visual}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {[
                        { title: 'Our Process', content: feature.content.process, color: 'border-blue-500/20 bg-blue-500/5' },
                        { title: 'Quality Control', content: feature.content.quality, color: 'border-green-500/20 bg-green-500/5' },
                        { title: 'Your Benefit', content: feature.content.impact, color: 'border-orange-500/20 bg-orange-500/5' }
                      ].map((section, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.4, delay: idx * 0.1 }}
                          className={`p-6 rounded-2xl border ${section.color} backdrop-blur-sm`}
                        >
                          <h4 className="text-foreground font-light mb-4 text-lg">{section.title}</h4>
                          <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quality Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="max-w-4xl mx-auto p-12 bg-muted/20 rounded-3xl border border-border backdrop-blur-sm">
            <h3 className="text-3xl font-light text-foreground mb-6">Our Quality Promise</h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Every bottle represents our commitment to bringing you oils that are pure, fresh, and full of natural goodness. 
              We don't just make oils - we craft healthy choices for your family.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '100%', label: 'Natural Ingredients' },
                { value: '0', label: 'Chemical Additives' },
                { value: '24hrs', label: 'Farm to Process' },
                { value: '15+', label: 'Quality Checks' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-light text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}