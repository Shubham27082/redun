import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { products, productCategories } from '../../data/content';

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="products" ref={ref} className="section-padding bg-gradient-to-br from-ivory via-white to-blush/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-6 md:mb-8 lg:mb-10 px-4"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-burgundy mb-4">
            Our Products
          </h2>
        </motion.div>

        {/* Product Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-6 md:mb-8 lg:mb-10 px-4"
        >
          <div className="inline-flex flex-col sm:flex-row bg-white rounded-lg shadow-md border border-primary/20 p-1 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold transition-all duration-300 text-sm md:text-base ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-primary to-rose text-white shadow-md'
                  : 'text-charcoal hover:bg-gray-50'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setSelectedCategory('existing')}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold transition-all duration-300 text-sm md:text-base ${
                selectedCategory === 'existing'
                  ? 'bg-gradient-to-r from-primary to-rose text-white shadow-md'
                  : 'text-charcoal hover:bg-gray-50'
              }`}
            >
              {productCategories.existing}
            </button>
            <button
              onClick={() => setSelectedCategory('development')}
              className={`px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold transition-all duration-300 text-sm md:text-base ${
                selectedCategory === 'development'
                  ? 'bg-gradient-to-r from-primary to-rose text-white shadow-md'
                  : 'text-charcoal hover:bg-gray-50'
              }`}
            >
              {productCategories.development}
            </button>
          </div>
        </motion.div>

        <div className="space-y-8 md:space-y-10 lg:space-y-12 px-4">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center ${
                index % 2 === 1 ? 'lg:direction-rtl' : ''
              }`}
            >
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-strong bg-white border-4 border-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                      // Fallback for missing images - show elegant placeholder
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                    className="w-full h-96 object-cover hover:scale-105 transition-transform duration-700"
                  />
                  {/* Elegant placeholder for missing images */}
                  <div className="hidden w-full h-96 bg-gradient-to-br from-primary/10 via-rose/20 to-burgundy/10 items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-primary to-burgundy rounded-2xl flex items-center justify-center shadow-strong">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                      </div>
                      <div className="text-2xl font-bold text-burgundy mb-2">{product.name}</div>
                      <div className="text-sm text-charcoal/60">Pharmaceutical Product</div>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`inline-block px-4 py-2 rounded-full text-xs font-bold shadow-md ${
                      product.status === 'Available' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-orange-500 text-white'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="inline-block bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                  {product.therapeuticClass}
                </div>
                <h3 className="text-3xl font-bold text-burgundy mb-4">{product.name}</h3>
                <p className="text-lg text-charcoal/80 mb-6 leading-relaxed">{product.description}</p>
                
                <div className="space-y-3">
                  {product.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-charcoal/80">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <a href="#contact" className="btn-primary text-lg">
            Enquire About Our Products
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Products;
