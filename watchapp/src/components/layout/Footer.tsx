import { motion } from 'motion/react'
import { Heart, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      category: 'Collections',
      links: ['Men', 'Women', 'Limited Edition', 'New Arrivals'],
    },
    {
      category: 'Support',
      links: ['Shipping', 'Returns', 'FAQ', 'Contact'],
    },
    {
      category: 'Company',
      links: ['About Us', 'Craftsmanship', 'Careers', 'Press'],
    },
    {
      category: 'Legal',
      links: ['Privacy', 'Terms', 'Cookies', 'Accessibility'],
    },
  ]

  const socialLinks = [
    { icon: Heart, href: '#', label: 'Follow' },
    { icon: Mail, href: '#', label: 'Contact' },
    { icon: Heart, href: '#', label: 'Like' },
    { icon: Heart, href: '#', label: 'Share' },
  ]

  return (
    <motion.footer
      className="bg-luxury-charcoal border-t border-luxury-gold/10 mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 pb-12 border-b border-luxury-gold/10">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-rose-gold rounded-lg flex items-center justify-center">
                <span className="text-luxury-black font-bold">⌚</span>
              </div>
              <span className="font-heading text-luxury-white text-lg">Chronova</span>
            </div>
            <p className="text-luxury-light-gray text-sm mb-6">
              Crafting timeless luxury watches for collectors and modern connoisseurs.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg bg-luxury-graphite/50 text-luxury-light-gray hover:text-luxury-gold hover:bg-luxury-gold/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Grid */}
          {footerLinks.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-luxury-white text-sm font-bold mb-4 uppercase tracking-wider">
                {section.category}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-luxury-light-gray hover:text-luxury-gold transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-luxury-light-gray text-sm">
            © {currentYear} Chronova. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-luxury-light-gray text-sm">Made with</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-luxury-gold fill-luxury-gold" />
            </motion.div>
            <span className="text-luxury-light-gray text-sm">
              in Switzerland
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
