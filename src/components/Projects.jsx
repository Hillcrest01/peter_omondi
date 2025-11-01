import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with Laravel and React, featuring user authentication, payment integration, and admin dashboard.",
      fullDescription: "This comprehensive e-commerce solution includes customer management, inventory tracking, order processing, and real-time analytics. Built with a microservices architecture for scalability.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "React", "MySQL", "Stripe API", "Redis"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["User Authentication", "Payment Processing", "Admin Dashboard", "Inventory Management", "Order Tracking"]
    },
    {
      id: 2,
      title: "SaaS Business Platform",
      description: "A subscription-based SaaS platform with multi-tenant architecture, built using Laravel and Vue.js.",
      fullDescription: "Multi-tenant SaaS platform supporting multiple businesses with isolated data, subscription management, and comprehensive reporting features.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "Vue.js", "PostgreSQL", "Docker", "AWS"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Multi-tenancy", "Subscription Billing", "Role-based Access", "Analytics Dashboard", "API Integration"]
    },
    {
      id: 3,
      title: "CRM System",
      description: "Customer Relationship Management system with lead tracking, sales pipeline, and client management features.",
      fullDescription: "Advanced CRM system designed for sales teams, featuring lead scoring, email integration, task management, and performance analytics.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "Livewire", "MySQL", "Bootstrap", "Chart.js"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Lead Management", "Sales Pipeline", "Email Integration", "Reporting", "Team Collaboration"]
    },
    {
      id: 4,
      title: "Real Estate Portal",
      description: "Modern real estate platform with property listings, agent profiles, and advanced search functionality.",
      fullDescription: "Comprehensive real estate portal featuring property search with filters, virtual tours, agent management, and mortgage calculator.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "Inertia.js", "React", "Mapbox", "Algolia"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Property Search", "Virtual Tours", "Agent Profiles", "Mortgage Calculator", "Favorite Listings"]
    },
    {
      id: 5,
      title: "Learning Management System",
      description: "Feature-rich LMS with course creation, student progress tracking, and interactive learning tools.",
      fullDescription: "Modern learning management system supporting video courses, quizzes, progress tracking, and certificate generation.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "Vue.js", "MySQL", "FFmpeg", "WebRTC"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["Course Creation", "Video Streaming", "Progress Tracking", "Quizzes", "Certificates"]
    },
    {
      id: 6,
      title: "API Backend System",
      description: "RESTful API backend with authentication, rate limiting, and comprehensive documentation.",
      fullDescription: "Scalable API backend built with Laravel Sanctum, featuring API versioning, rate limiting, webhook support, and automated documentation.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      technologies: ["Laravel", "Sanctum", "Redis", "Swagger", "Docker"],
      category: "laravel",
      liveUrl: "#",
      githubUrl: "#",
      features: ["RESTful API", "Authentication", "Rate Limiting", "Webhooks", "Auto-documentation"]
    }
  ]

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'laravel', name: 'Laravel' },
    { id: 'react', name: 'React' },
    { id: 'python', name: 'Python' }
  ]

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section id="projects" className="py-20 px-4 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark text-[#7C3AED] mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                filter === category.id
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {project.liveUrl && (
                      <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        Live
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-3 py-1 rounded-full text-sm">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <button className="text-primary font-semibold hover:text-blue-700 transition-colors">
                      View Details
                    </button>
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 object-cover"
                  />
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 bg-white/90 dark:bg-slate-800/90 rounded-full p-2 hover:bg-white dark:hover:bg-slate-700 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="p-8">
                  <h3 className="text-3xl font-bold text-dark dark:text-white mb-4">
                    {selectedProject.title}
                  </h3>

                  <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-xl font-semibold text-dark dark:text-white mb-3">
                      Key Features
                    </h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-600 dark:text-gray-400">
                          <span className="text-primary mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-xl font-semibold text-dark dark:text-white mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-primary/10 text-primary px-4 py-2 rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink size={20} />
                        Live Demo
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        className="flex items-center gap-2 border-2 border-primary text-primary dark:text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
                      >
                        <Github size={20} />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects