import React from 'react';
import { motion } from 'motion/react';
import { Heart, Shield, Leaf, Zap, Baby, Clock } from 'lucide-react';

const healthBenefits = [
  {
    id: 1,
    icon: <Heart className="w-8 h-8" />,
    title: 'Heart Healthy',
    description: 'Rich in good fats that support cardiovascular health and overall wellness.',
    detail: 'Our cold-pressed oils retain natural antioxidants and healthy fats that help maintain cholesterol levels and support heart health.',
    benefit: 'Better Heart Health'
  },
  {
    id: 2,
    icon: <Shield className="w-8 h-8" />,
    title: 'Natural Immunity',
    description: 'Packed with vitamins and minerals that boost your family\'s natural immunity.',
    detail: 'Traditional processing preserves essential vitamins A, D, E, and K that strengthen immune system and fight infections.',
    benefit: 'Stronger Immunity'
  },
  {
    id: 3,
    icon: <Leaf className="w-8 h-8" />,
    title: 'Chemical Free',
    description: 'Zero artificial additives, colors, or preservatives - just pure natural goodness.',
    detail: 'We use only traditional methods without any chemicals, ensuring what reaches your family is 100% natural and safe.',
    benefit: '100% Natural'
  },
  {
    id: 4,
    icon: <Zap className="w-8 h-8" />,
    title: 'Energy Boost',
    description: 'Natural healthy fats provide sustained energy for active lifestyles.',
    detail: 'Essential fatty acids and natural nutrients give you steady energy throughout the day without crashes.',
    benefit: 'All-Day Energy'
  },
  {
    id: 5,
    icon: <Baby className="w-8 h-8" />,
    title: 'Family Safe',
    description: 'Gentle and safe for all ages - from babies to grandparents.',
    detail: 'Our gentle processing makes these oils perfect for baby massage, cooking for children, and elderly care.',
    benefit: 'Safe for All Ages'
  },
  {
    id: 6,
    icon: <Clock className="w-8 h-8" />,
    title: 'Time-Tested',
    description: 'Traditional methods used by generations for proven health benefits.',
    detail: 'Centuries-old techniques ensure you get the same quality and benefits that nourished previous generations.',
    benefit: 'Proven Results'
  }
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Simplified Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-primary rounded-full blur-2xl" />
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
            Why Families
            <span className="block text-muted-foreground">Trust Us</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            More than just oils - we bring you health, taste, and peace of mind. 
            Discover why families choose us as part of their daily wellness.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {healthBenefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative p-8 bg-muted/30 backdrop-blur-sm rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 h-full">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="text-primary mb-6">
                    {benefit.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-light mb-4 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{benefit.description}</p>
                  
                  {/* Benefit Tag */}
                  <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                    <span className="text-primary text-sm font-light">{benefit.benefit}</span>
                  </div>

                  {/* Expanded Detail on Hover */}
                  <div className="mt-4 pt-4 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-muted-foreground text-sm leading-relaxed">{benefit.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}