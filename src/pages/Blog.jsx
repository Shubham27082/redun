import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import BlogCard from '../components/BlogCard';
import { blogArticles } from '../data/blogContent';

const Blog = () => {
  return (
    <>
      <Helmet>
        <title>Blog - Redun Pharma | Industry Insights & Expert Analysis</title>
        <meta name="description" content="Explore pharmaceutical industry insights, API manufacturing trends, and expert analysis from Redun Pharma. Stay informed about the latest in pharma innovation." />
        <meta name="keywords" content="pharmaceutical blog, API manufacturing, pharma industry insights, pharmaceutical marketing, Indian pharma" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-ivory via-white to-rose/30">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <span className="bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-semibold">
                  INSIGHTS & PERSPECTIVES
                </span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold text-charcoal mb-6">
                Redun <span className="text-primary">Blog</span>
              </h1>

              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Explore the latest insights on pharmaceutical manufacturing, API development, 
                and industry trends shaping the future of global healthcare.
              </p>

              {/* Decorative line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100px' }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="h-1 bg-gradient-to-r from-primary to-burgundy mx-auto rounded-full"
              />
            </motion.div>
          </div>

          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-5">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-burgundy rounded-full blur-3xl" />
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogArticles.map((article, index) => (
                <BlogCard key={article.id} article={article} index={index} />
              ))}
            </div>

            {/* Empty state message if no articles */}
            {blogArticles.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-xl text-gray-500">No articles available at the moment.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-burgundy via-primary to-burgundy-dark rounded-2xl p-12 text-center text-white relative overflow-hidden"
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-full h-full" 
                  style={{
                    backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                  }}
                />
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Stay Updated with Redun Pharma
                </h2>
                <p className="text-lg mb-8 text-white/90">
                  Want to learn more about our capabilities and how we can support your pharmaceutical needs?
                </p>
                <a
                  href="/#contact"
                  className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-ivory transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Get In Touch
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;
