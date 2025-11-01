import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skills = [
    "AL", "Microsoft Dynamics 365", "Windows Server", "ASP.NET",
    "React", "JavaScript", "HTML/CSS", "Tailwind CSS", 
    "Laravel", "Python", "Django", "PHP", "Flask",
    "Selenium", "Postman", "Appium", "Jest",
    "MySQL", "MongoDB", "Docker", "Git",
    "RESTful APIs", "GraphQL", "Microservices", "AWS",
    "Azure", "CI/CD Pipelines", "Test Automation", "Agile/Scrum",
    
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-br from-white via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#7C3AED] text- mb-4">
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Technologies and tools I work with
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                whileHover={{ 
                  scale: 1.1, 
                  backgroundColor: '#7C3AED',
                  color: 'white'
                }}
                className="bg-white border border-gray-200 text-charcoal px-6 py-4 rounded-xl font-semibold shadow-md hover:shadow-xl transition-all cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills