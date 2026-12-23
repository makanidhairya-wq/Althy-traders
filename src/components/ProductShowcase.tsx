import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Heart, Zap, Sparkles, Car, ChefHat, Star, Wheat, ChevronDown } from 'lucide-react';
import groundnutOilImage from './assets/groundnutoil.png';
import cowGheeImage from './assets/cowghee.png';
import kodMilletImage from './assets/kodomillet.png';
import barnyardMilletImage from './assets/barnyardmillet.png';
import browntopMilletImage from './assets/browntopmillet.png';
import foxtailMilletImage from './assets/foxtailmillet.png';
import mustardOilImage from './assets/mustardoil.png';
import sesameOilImage from './assets/sesameoil.png';
import coconutOilImage from './assets/coconutoil.png';
import flaxSeedOilImage from './assets/flaxseedoil.png';
import walnutOilImage from './assets/walnutoil.png';
import almondOilImage from './assets/almondoil.png';
import girGoldGheeImage from './assets/girgoldcowghee.png';
import pregaGheeImage from './assets/pregaghee.png';

interface Product {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  benefits: { label: string; value: string }[];
  features: string[];
  uses: string[];
}

const mainProducts: Product[] = [
  {
    id: 'cooking-oils',
    title: 'Pure Cooking Oils',
    category: 'Kitchen Essentials',
    description: 'Traditional wooden-pressed oils that bring authentic taste to your family meals',
    icon: <ChefHat className="w-8 h-8" />,
    image: groundnutOilImage,
    benefits: [
      { label: 'Zero Chemicals', value: '100% Natural' },
      { label: 'Wooden Pressed', value: 'Traditional Method' },
      { label: 'Rich Flavor', value: 'Authentic Taste' }
    ],
    features: [
      'Made from finest groundnuts sourced directly from farmers',
      'Cold-pressed using traditional wooden mills to preserve nutrients',
      'No artificial colors, preservatives or chemical additives',
      'Rich in natural vitamins and healthy fats for your family'
    ],
    uses: ['Daily cooking', 'Deep frying', 'Salad dressing', 'Traditional recipes']
  },
  {
    id: 'ghee',
    title: 'Pure Cow Ghee',
    category: 'Traditional Dairy',
    description: 'Premium quality ghee made from pure cow milk using age-old methods',
    icon: <Heart className="w-8 h-8" />,
    image: cowGheeImage,
    benefits: [
      { label: 'Pure Cow Milk', value: '100% Authentic' },
      { label: 'Rich Aroma', value: 'Traditional Taste' },
      { label: 'High Quality', value: 'Premium Grade' }
    ],
    features: [
      'Made from milk of grass-fed cows for superior quality',
      'Slow-churned using traditional methods passed down generations',
      'Rich in vitamins A, D, E, and K for family health',
      'Perfect for cooking, sweets, and daily consumption'
    ],
    uses: ['Indian cooking', 'Sweet making', 'Daily meals', 'Ayurvedic benefits']
  },
  {
    id: 'millets',
    title: 'Natural Millets',
    category: 'Super Grains',
    description: 'Ancient grains packed with nutrition for modern healthy living',
    icon: <Wheat className="w-8 h-8" />,
    image: kodMilletImage,
    benefits: [
      { label: 'Gluten Free', value: '100% Natural' },
      { label: 'High Protein', value: 'Nutritious' },
      { label: 'Low Glycemic', value: 'Diabetic Friendly' }
    ],
    features: [
      'Sourced from organic farms with traditional farming methods',
      'Rich in fiber, protein, and essential minerals',
      'Perfect substitute for rice and wheat in daily meals',
      'Helps in weight management and blood sugar control'
    ],
    uses: ['Rice substitute', 'Healthy breakfast', 'Traditional porridge', 'Modern recipes']
  }
];

const completeProductCatalog = {
  'Cooking Oils': [
    {
      name: 'Groundnut Oil',
      image: groundnutOilImage,
      description: 'Cold-pressed groundnut oil with rich natural flavor',
      benefits: ['100% Natural', 'Heart Healthy', 'High Smoke Point'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Almond Oil',
      image: almondOilImage,
      description: 'Pure almond oil with natural almonds for cooking and wellness',
      benefits: ['Vitamin E Rich', 'Natural Antioxidants', 'Multi-Purpose'],
      aspectRatio: 'aspect-[4/3]'
    },
    {
      name: 'Mustard Oil',
      image: mustardOilImage,
      description: 'Traditional mustard oil perfect for authentic cooking',
      benefits: ['Natural Antimicrobial', 'Rich in Omega-3', 'Traditional Taste'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Sesame Oil',
      image: sesameOilImage,
      description: 'Premium sesame oil for cooking and wellness',
      benefits: ['Antioxidant Rich', 'Skin & Hair Care', 'Natural Flavor'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Coconut Oil',
      image: coconutOilImage,
      description: 'Wooden pressed coconut oil with natural goodness',
      benefits: ['Chemical Free', 'Natural Antioxidants', 'Traditional Method'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Flax Seed Oil',
      image: flaxSeedOilImage,
      description: 'Omega-3 rich flax seed oil for wellness',
      benefits: ['Rich in Omega-3', 'Heart Healthy', 'Natural Source'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Walnut Oil',
      image: walnutOilImage,
      description: 'Premium walnut oil for health and beauty',
      benefits: ['Brain Health', 'Rich in Nutrients', 'Natural Wellness'],
      aspectRatio: 'aspect-[4/3]'
    }
  ],
  'Ghee': [
    {
      name: 'Pure Cow Ghee',
      image: cowGheeImage,
      description: 'Traditional cow ghee made using authentic methods',
      benefits: ['Pure Cow Milk', 'Rich in Vitamins', 'Ayurvedic Benefits'],
      aspectRatio: 'aspect-[3/4]'
    },
    {
      name: 'Gir Gold Cow Ghee',
      image: girGoldGheeImage,
      description: 'Premium Gir cow ghee from Katyayani traditional methods',
      benefits: ['Gir Cow Milk', 'Traditional Bilona', 'Premium Quality'],
      aspectRatio: 'aspect-[4/3]'
    },
    {
      name: 'Prega Ghee',
      image: pregaGheeImage,
      description: 'Specially formulated ghee for expecting mothers',
      benefits: ['Pregnancy Care', 'Natural Nutrients', 'Mother & Baby'],
      aspectRatio: 'aspect-[4/3]'
    }
  ],
  'Millets': [
    {
      name: 'Kodo Millet',
      image: kodMilletImage,
      description: 'Nutrient-rich kodo millet for healthy meals',
      benefits: ['Gluten Free', 'High Fiber', 'Low Glycemic Index'],
      aspectRatio: 'aspect-[4/3]'
    },
    {
      name: 'Barnyard Millet',
      image: barnyardMilletImage,
      description: 'High-protein barnyard millet perfect for rice substitute',
      benefits: ['Rich in Protein', 'Digestive Health', 'Weight Management'],
      aspectRatio: 'aspect-[4/3]'
    },
    {
      name: 'Browntop Millet',
      image: browntopMilletImage,
      description: 'Calcium-rich browntop millet for bone health',
      benefits: ['High in Calcium', 'Iron Rich', 'Natural Energy'],
      aspectRatio: 'aspect-[4/3]'
    },
    {
      name: 'Foxtail Millet',
      image: foxtailMilletImage,
      description: 'Versatile foxtail millet for traditional and modern recipes',
      benefits: ['High Fiber', 'Heart Healthy', 'Blood Sugar Control'],
      aspectRatio: 'aspect-[4/3]'
    }
  ]
};

export function ProductShowcase() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [showCompleteRange, setShowCompleteRange] = useState(false);

  return (
    <section id="products" className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Simplified background patterns */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-light mb-4 md:mb-6 tracking-wide">
            Pure. Natural.
            <span className="block text-muted-foreground">Traditional.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4 md:px-0">
            Bringing you the finest quality oils made using time-tested traditional methods. 
            From kitchen to wellness, experience the difference purity makes.
          </p>
        </motion.div>

        {/* Interactive Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
          {mainProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              onClick={() => setActiveProduct(activeProduct === product.id ? null : product.id)}
            >
              <motion.div
                className={`relative p-4 md:p-8 rounded-2xl md:rounded-3xl border backdrop-blur-sm overflow-hidden transition-all duration-300
                  ${activeProduct === product.id ? 'bg-muted/50 border-primary/30' : 'bg-muted/20 border-border'}
                  ${hoveredProduct === product.id ? 'border-primary/20' : ''}
                `}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Product Image */}
                <div className="mb-4 md:mb-6 rounded-xl md:rounded-2xl overflow-hidden bg-white/5 flex items-center justify-center p-3 md:p-4">
                  <img
                    src={product.image} 
                    alt={product.title}
                    className="w-full h-40 md:h-56 object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-primary">{product.icon}</div>
                    <motion.div
                      animate={{ rotate: activeProduct === product.id ? 90 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronRight className="w-6 h-6 text-muted-foreground" />
                    </motion.div>
                  </div>

                  <h3 className="text-lg md:text-2xl font-light mb-2 text-foreground">{product.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 uppercase tracking-wider">{product.category}</p>
                  <p className="text-foreground/80 leading-relaxed">{product.description}</p>

                  {/* Benefits Preview */}
                  <div className="mt-6 space-y-2">
                    {product.benefits.slice(0, 1).map((benefit, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">{benefit.label}</span>
                        <span className="text-foreground font-medium">{benefit.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Expanded Product Details */}
        <AnimatePresence>
          {activeProduct && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="overflow-hidden mb-20"
            >
              {mainProducts
                .filter(p => p.id === activeProduct)
                .map(product => (
                  <motion.div
                    key={product.id}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-muted/30 rounded-2xl md:rounded-3xl border border-border p-6 md:p-12 backdrop-blur-sm"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                      {/* Benefits Section */}
                      <div>
                        <h4 className="text-xl md:text-2xl font-light mb-6 md:mb-8 text-foreground">Why Choose This?</h4>
                        <div className="space-y-6">
                          {product.benefits.map((benefit, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ duration: 0.3, delay: idx * 0.1 }}
                              className="flex justify-between items-center py-4 border-b border-border"
                            >
                              <span className="text-muted-foreground">{benefit.label}</span>
                              <span className="text-foreground font-light text-xl">{benefit.value}</span>
                            </motion.div>
                          ))}
                        </div>
                        
                        <div className="mt-8">
                          <h5 className="text-lg font-light mb-4 text-foreground">Perfect For:</h5>
                          <div className="flex flex-wrap gap-2">
                            {product.uses.map((use, idx) => (
                              <span 
                                key={idx}
                                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20"
                              >
                                {use}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Features Section */}
                      <div>
                        <h4 className="text-2xl font-light mb-8 text-foreground">What Makes It Special</h4>
                        <div className="space-y-6">
                          {product.features.map((feature, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ x: 20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ duration: 0.3, delay: idx * 0.15 }}
                              className="flex items-start space-x-4"
                            >
                              <Star className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                              <p className="text-foreground/80 leading-relaxed">{feature}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Every drop carries the love and care of traditional methods, 
            bringing you the goodness your family deserves.
          </p>
          
          <motion.button 
            className="px-8 py-4 bg-primary/10 hover:bg-primary/20 border border-primary/20 rounded-full text-foreground transition-all duration-300 backdrop-blur-sm flex items-center space-x-3 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCompleteRange(!showCompleteRange)}
          >
            <span>Discover Our Complete Range</span>
            <motion.div
              animate={{ rotate: showCompleteRange ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </motion.div>

        {/* Complete Product Range */}
        <AnimatePresence>
          {showCompleteRange && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="mt-16 overflow-hidden"
            >
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-muted/20 rounded-3xl border border-border p-12 backdrop-blur-sm"
              >
                <h2 className="text-4xl font-light text-center mb-12 text-foreground">
                  Our Complete Product Range
                </h2>

                <div className="space-y-16">
                  {Object.entries(completeProductCatalog).map(([category, products], categoryIndex) => (
                    <motion.div
                      key={category}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 + categoryIndex * 0.1 }}
                    >
                      <h3 className="text-xl md:text-2xl font-light mb-6 md:mb-8 text-foreground border-b border-border pb-3 md:pb-4">
                        {category}
                      </h3>
                      
                      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                        {products.map((product, productIndex) => (
                          <motion.div
                            key={product.name}
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.4 + categoryIndex * 0.1 + productIndex * 0.1 }}
                            className="bg-background/50 rounded-xl md:rounded-2xl p-3 md:p-6 border border-border hover:border-primary/20 transition-all duration-300 group"
                            whileHover={{ y: -5 }}
                          >
                            <div className={`mb-3 md:mb-4 rounded-lg md:rounded-xl overflow-hidden bg-white/5 flex items-center justify-center p-2 md:p-3 ${product.aspectRatio || 'aspect-[3/4]'}`}>
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            
                            <h4 className="text-sm md:text-lg font-medium mb-1 md:mb-2 text-foreground">{product.name}</h4>
                            <p className="text-muted-foreground text-xs md:text-sm mb-2 md:mb-4 leading-relaxed hidden md:block">
                              {product.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-1 md:gap-1">
                              {product.benefits.map((benefit, idx) => (
                                <span
                                  key={idx}
                                  className="px-1.5 md:px-2 py-0.5 md:py-1 bg-primary/5 text-primary text-xs rounded-full border border-primary/10"
                                >
                                  {benefit}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}