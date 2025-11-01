import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, ExternalLink } from 'lucide-react'

const Blog = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // For now, using dummy data. You can integrate with Medium RSS later
    const fetchPosts = async () => {
      try {
        const dummyPosts = [
          {
            title: "Building Scalable Laravel Applications",
            excerpt: "Best practices and architecture patterns for building scalable Laravel applications that can handle millions of requests.",
            link: "https://medium.com/@peterochieng008/building-scalable-laravel-applications",
            published: "2024-01-15",
            readingTime: "5 min read",
            categories: ["Laravel", "Backend", "Scalability"]
          },
          {
            title: "Mastering React Hooks in 2024",
            excerpt: "A comprehensive guide to React Hooks with practical examples and real-world use cases for modern React development.",
            link: "https://medium.com/@peterochieng008/mastering-react-hooks",
            published: "2024-01-10",
            readingTime: "8 min read",
            categories: ["React", "Frontend", "JavaScript"]
          },
          {
            title: "Automated Testing Strategies with Selenium",
            excerpt: "Implementing effective automated testing strategies using Selenium for web application testing and quality assurance.",
            link: "https://medium.com/@peterochieng008/automated-testing-selenium",
            published: "2024-01-05",
            readingTime: "6 min read",
            categories: ["Testing", "Automation", "Selenium"]
          }
        ]

        setPosts(dummyPosts)
      } catch (error) {
        console.error('Error fetching blog posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) {
    return (
      <section id="blog" className="py-20 px-4 bg-white dark:bg-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading blog posts...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="blog" className="py-20 px-4 bg-white dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-[#7C3AED] mb-4">
            Latest Articles
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Insights, tutorials, and thoughts on software development and technology
          </p>
          <div className="mt-6">
            <a
              href="https://medium.com/@peterochieng008"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-violet font-semibold transition-colors"
            >
              Read more on Medium
              <ExternalLink size={20} />
            </a>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-background dark:bg-slate-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
            >
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.categories.map((category, catIndex) => (
                    <span
                      key={catIndex}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-charcoal dark:text-white mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    {new Date(post.published).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    {post.readingTime}
                  </div>
                </div>

                <a
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-violet font-semibold transition-colors"
                >
                  Read Article
                  <ExternalLink size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Updated Integration Note */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center p-6 bg-primary/10 rounded-2xl"
        >
          <h3 className="text-xl font-bold text-charcoal dark:text-white mb-2">
            Blog Integration Ready
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            This section is configured to display articles from Medium. To enable live updates, 
            integrate with the Medium RSS feed.
          </p>
          <code className="bg-charcoal text-white px-3 py-1 rounded text-sm">
            https://medium.com/feed/@peterochieng008
          </code>
        </motion.div> */}
      </div>
    </section>
  )
}

export default Blog