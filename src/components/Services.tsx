import { motion } from 'framer-motion';

const packages = [
  {
    id: 'social',
    name: 'The Social',
    guests: 'Up to 30 guests',
    description: 'Perfect for intimate dinners, birthdays, and private events. Curated menus designed to spark conversation.',
  },
  {
    id: 'celebration',
    name: 'The Celebration',
    guests: 'Up to 100 guests',
    description: 'Ideal for weddings, anniversaries, and milestone events. Comprehensive service with our signature touch.',
    featured: true,
  },
  {
    id: 'grand',
    name: 'The Grand',
    guests: '100+ guests',
    description: 'For corporate galas and large-scale gatherings. Seamless execution and premium culinary experiences at scale.',
  }
];

export function Services() {
  return (
    <section className="bg-[#0a0a0a] py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <img src="/assets/img/icon/titleIconWhite.svg" alt="icon" className="w-4 h-4 md:w-5 md:h-5 object-contain" />
            <span className="text-gold font-medium uppercase tracking-widest text-sm">Services</span>
            <img src="/assets/img/icon/titleIconWhite.svg" alt="icon" className="w-4 h-4 md:w-5 md:h-5 object-contain rotate-180" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Curated Packages</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg/relaxed font-light">
            Whether you're hosting an intimate gathering or a grand affair, our expertly crafted packages elevate any occasion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className={`relative flex flex-col p-8 md:p-10 rounded-2xl border ${
                pkg.featured 
                  ? 'bg-gradient-to-b from-white/10 to-transparent border-gold/40' 
                  : 'bg-white/5 border-white/10'
              } backdrop-blur-xl transition-all duration-300 hover:border-gold/60`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 * index, ease: "easeOut" }}
            >
              {pkg.featured && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-dark text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <p className="text-gold font-medium text-sm tracking-wide uppercase mb-6 pb-6 border-b border-white/10">
                {pkg.guests}
              </p>
              
              <p className="text-white/60 leading-relaxed font-light mb-10 flex-grow">
                {pkg.description}
              </p>
              
              <a 
                href="#booking"
                className={`block w-full text-center py-4 rounded-full font-semibold transition-colors duration-300 ${
                  pkg.featured
                    ? 'bg-gold text-dark hover:bg-gold/80'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Book This Package
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
