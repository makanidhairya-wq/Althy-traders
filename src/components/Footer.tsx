import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {

  return (
    <footer id="footer" className="bg-background text-foreground relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-primary rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 360]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-72 h-72 bg-primary rounded-full blur-2xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-light mb-6 tracking-wide">
            Get in
            <span className="block text-muted-foreground">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have questions about our oils? Want to place a bulk order? 
            We're here to help you choose the best oils for your family.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-16">
          {/* Contact Information & Store Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="p-8 bg-muted/20 rounded-3xl border border-border backdrop-blur-sm">
              <div className="flex items-center space-x-4 mb-6">
                <MapPin className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-light text-foreground">Visit Our Store</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-5 h-5 mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-foreground/90">Althy Natural Oils</p>
                    <p className="text-muted-foreground">Shop No- 2, Janpad Shopping Centre, Station Road,</p>
                    <p className="text-muted-foreground">Behind VVCMC office Vasai Road- West, Palghar 401202</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <p className="text-foreground/90">+91 92602 68075</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <p className="text-foreground/90">althyoils@gmail.com</p>
                </div>
              </div>
            </div>




          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center pt-12 border-t border-border"
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-muted-foreground leading-relaxed mb-6">
              Althy Oils is committed to bringing you the purest, most natural oils for your family's health and happiness. 
              Every bottle is made with love, care, and traditional methods passed down through generations.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-muted-foreground text-sm">
              <span>• 100% Natural</span>
              <span>• Chemical Free</span>
              <span>• Traditional Methods</span>
              <span>• Family Owned</span>
              <span>• Quality Assured</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}