import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Software Developer Intern → Full Stack Developer",
      company: "DSL Systems & Solutions Ltd",
      period: "June 2025 – Present",
      location: "Nairobi, Kenya (Onsite)",
      description: [
        "Started as an intern and transitioned to a full-time role due to exceptional performance",
        "Developed and maintained robust, well-tested code for various client projects",
        "Collaborated with cross-functional teams to deliver high-quality software solutions",
        "Participated in multiple projects gaining technical skills and collaboration experience"
      ],
      technologies: ["Laravel", "ASP.NET", "Dynamics 365", "AL", "Windows Server", "API & Bank Integration"],
      link: "https://dsl.ke"
    },
    {
      title: "Software Tester",
      company: "uTest",
      period: "January 2022 – April 2025",
      location: "Remote",
      description: [
        "Ensured software quality and compliance with customer needs and specifications",
        "Served as Dedicated Tester for uTest platform and client projects",
        "Interacted with data collection systems for machine learning and analytics"
      ],
      technologies: ["Selenium", "Appium", "Postman", "JIRA", "TestRail"],
      link: "https://utest.com"
    },
    {
      title: "Developer & QA Analyst",
      company: "YourNextHome",
      period: "June 2024 – July 2025",
      location: "Remote",
      description: [
        "Led frontend design and implementation for real estate platform",
        "Served as QA Analyst to ensure high-quality code deployment to production",
        "Implemented testing strategies and quality assurance processes"
      ],
      technologies: ["React", "TestRail", "Jira", "Git", "Manual Testing"],
      link: "https://yournexthome.co.ke"
    },
    {
      title: "Software Engineering Intern",
      company: "what Networks",
      period: "August 2024 – October 2024",
      location: "Remote",
      description: [
        "Full-stack development using modern technologies and best practices",
        "Built dynamic software solutions dedicated to crafting innovative applications",
        "Collaborated on robust, scalable software applications with security prioritization"
      ],
      technologies: ["Python", "Django", "JavaScript", "AWS"],
      link: "https://whatnetworks.com"
    },
    {
      title: "Computer Science Attachee",
      company: "Nakuru Provincial Hospital, Kenya",
      period: "May 2024 – July 2024",
      location: "Nakuru, Kenya",
      description: [
        "Hospital Management Information System administration and support",
        "ICT support and network installation, repair, and infrastructure maintenance",
        "Data backup, recovery, and server maintenance operations"
      ],
      technologies: ["Windows Server", "Network Protocols", "Backup Systems", "IT Support"],
      link: "#"
    }
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-background dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal text-[#7C3AED] mb-4">
            Professional Experience
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My journey through various roles and responsibilities in the tech industry
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-accent"></div>

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } items-center`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-slate-900 z-10"></div>

                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-charcoal dark:text-white">
                          {exp.title}
                        </h3>
                        <div className="flex items-center text-[#7C3AED] font-semibold mt-1">
                          {exp.company}
                          {exp.link !== "#" && (
                            <a href={exp.link} target="_blank" rel="noopener noreferrer" className="ml-2">
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <Calendar size={16} className="mr-1" />
                          {exp.period}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                          <MapPin size={16} className="mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-gray-600 dark:text-gray-400 flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience