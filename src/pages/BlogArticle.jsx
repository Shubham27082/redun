import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Clock, ArrowLeft, Share2 } from 'lucide-react';
import { blogArticles } from '../data/blogContent';

const BlogArticle = () => {
  const { slug } = useParams();
  const article = blogArticles.find(a => a.slug === slug);

  // Redirect to blog if article not found
  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      }).catch(() => {});
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <>
      <Helmet>
        <title>{article.title} - Redun Pharma Blog</title>
        <meta name="description" content={article.excerpt} />
        <meta name="keywords" content={`${article.category}, pharmaceutical industry, API manufacturing, Redun Pharma`} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:image" content={article.image} />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={article.image} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-ivory via-white to-rose/30">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-primary hover:text-burgundy transition-colors font-semibold"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Blog
              </Link>
            </motion.div>

            {/* Category badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6"
            >
              <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                {article.category}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight"
            >
              {article.title}
            </motion.h1>

            {/* Meta info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6 text-gray-600 mb-8"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span>{article.readTime}</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-primary hover:text-burgundy transition-colors font-semibold ml-auto"
                aria-label="Share article"
              >
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </button>
            </motion.div>

            {/* Featured image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl mb-12 bg-white"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-contain object-center"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.classList.add('bg-gradient-to-br', 'from-primary/10', 'via-burgundy/10', 'to-rose');
                }}
              />
            </motion.div>
          </div>
        </section>

        {/* Article Content */}
        <section className="pb-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <article className="prose prose-lg max-w-none">
              <div
                className="article-content text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </article>
          </motion.div>
        </section>

        {/* Related Articles / CTA */}
        <section className="py-16 px-4 bg-gradient-to-br from-ivory to-rose/30">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-lg text-center"
            >
              <h2 className="text-3xl font-bold text-charcoal mb-4">
                Want to Learn More?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Explore more insights from Redun Pharma or get in touch to discuss how we can support your pharmaceutical manufacturing needs.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  to="/blog"
                  className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-burgundy transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Read More Articles
                </Link>
                <a
                  href="/#contact"
                  className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogArticle;
