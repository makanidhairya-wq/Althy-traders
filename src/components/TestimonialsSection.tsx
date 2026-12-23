import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import gheeImage from './assets/cowghee.png';
import groundnutOilImage from './assets/groundnutoil.png';

const customerStories = [
  {
    id: 1,
    name: 'Mansi Mehta',
    role: '',
    location: '',
    story: 'I recently bought A2 ghee, and I\'m really impressed with its quality. It has a rich aroma, smooth texture, and enhances the flavor of my dishes. Feels pure and authentic—definitely worth it!',
    experience: '',
    product: 'A2 Ghee',
    rating: 5
  },
  {
    id: 2,
    name: 'Ruchika Mahadeo Jadhav',
    role: '',
    location: '',
    story: '100% Pure, Tasty, Desi ghee, it\'s Aroma is Mesmerizing.. this is one of the best ghee I have ever purchased. This Ghee has a very natural fragrance, a balanced taste, perfect texture and a not at all heavy feel in the stomach. I Loved using it in my dishes. Healthiest Gheee !!',
    experience: '',
    product: 'Desi Ghee',
    rating: 5
  },
  {
    id: 3,
    name: 'Dhruti Chheda',
    role: '',
    location: '',
    story: 'I am using Althy products from many months. Taste & Flavour of oil is good. I personally recommend patients to use Althy products so they get more benefits on their health journey. Millets are clean and pure with good packaging, Ghee is super tasty and highly authentic. Genuine and trustworthy products! Highly recommended',
    experience: '',
    product: 'Althy Products',
    rating: 5
  }
];

export function TestimonialsSection() {
  const [currentStory, setCurrentStory] = useState(0);

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % customerStories.length);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + customerStories.length) % customerStories.length);
  };

  const currentStoryData = customerStories[currentStory];

  return (
    <section id="testimonials" className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Simplified animated background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-primary rounded-full blur-2xl" />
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
            Happy
            <span className="block text-muted-foreground">Families</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Real stories from real families who have experienced the difference 
            that pure, natural oils make in their daily lives.
          </p>
        </motion.div>

        {/* Featured Story */}
        <div className="max-w-6xl mx-auto mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStory}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Story Content */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center space-x-4 mb-6">
                    <Quote className="w-8 h-8 text-primary" />
                    <div>
                      <h3 className="text-2xl font-light text-foreground">{currentStoryData.name}</h3>
                    </div>
                  </div>
                  
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(currentStoryData.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className="text-xl text-foreground/90 leading-relaxed mb-8 italic">
                    "{currentStoryData.story}"
                  </blockquote>
                </div>

                {/* Customer Details */}
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 bg-muted/20 rounded-xl border border-border">
                    <div className="text-muted-foreground text-sm mb-1">Product</div>
                    <div className="text-foreground font-light">{currentStoryData.product}</div>
                  </div>
                </div>
              </div>

              {/* Product Image */}
              <div className="relative">
                <div className="relative max-w-md mx-auto">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="relative overflow-hidden rounded-3xl border border-border backdrop-blur-sm"
                  >
                    <img 
                      src={currentStory < 2 ? gheeImage : groundnutOilImage}
                      alt={currentStoryData.product}
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  </motion.div>
                  
                  {/* Floating element */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-muted/50 rounded-full backdrop-blur-sm border border-border flex items-center justify-center">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center space-x-8 mb-16">
          <motion.button
            onClick={prevStory}
            className="p-4 bg-muted/30 hover:bg-muted/50 rounded-full border border-border transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </motion.button>

          <div className="flex space-x-3">
            {customerStories.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentStory(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentStory ? 'bg-primary' : 'bg-muted-foreground'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          <motion.button
            onClick={nextStory}
            className="p-4 bg-muted/30 hover:bg-muted/50 rounded-full border border-border transition-all duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </motion.button>
        </div>

        {/* Mini Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerStories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-muted/20 rounded-2xl border border-border backdrop-blur-sm cursor-pointer group"
              onClick={() => setCurrentStory(index)}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-border flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-foreground font-light">{story.name}</h4>
                  <div className="flex items-center space-x-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 group-hover:text-foreground/90 transition-colors duration-300">
                {story.story}
              </p>
              <div className="mt-4 text-primary text-xs">
                Product: {story.product}
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
}