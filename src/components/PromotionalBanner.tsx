import { motion } from 'motion/react';
import { Clock, Tag } from 'lucide-react';

export function PromotionalBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            className="inline-flex items-center bg-white/10 rounded-full px-4 py-2 mb-6"
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Clock className="w-4 h-4 text-yellow-400 mr-2" />
            <span className="text-white text-sm">Limited Time Offer</span>
          </motion.div>

          <h2 className="text-white mb-4">
            Save Up to 25% on All Oil Products
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Stock up on premium automotive, cooking, and essential oils at our best prices of the year.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <motion.div
              className="flex items-center bg-white/10 rounded-lg px-6 py-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Tag className="w-5 h-5 text-green-400 mr-2" />
              <span className="text-white">Use code: OILSAVE25</span>
            </motion.div>
            <div className="text-gray-400">
              Expires in: 7 days, 12 hours, 45 minutes
            </div>
          </div>

          <motion.button
            className="bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            Shop Now & Save
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}