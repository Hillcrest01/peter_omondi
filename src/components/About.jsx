import React from 'react'
import { motion } from 'framer-motion'
import { Code2, TestTube2, Database, Cloud, Workflow } from 'lucide-react'

const About = () => {
    const stats = [
        { icon: Code2, number: '20+', label: 'Projects Completed' },
        { icon: TestTube2, number: '1000+', label: 'Tests Written' },
        { icon: Workflow, number: '25+', label: 'ERP Systems Configured' },
        { icon: Cloud, number: '15+', label: 'Apps Deployed' }
    ]

    return (
        <section id="about" className="py-20 px-4 bg-gradient-to-br from-purple-50 via-white to-cyan-50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-[#7C3AED] mb-4">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-gradientFrom to-gradientTo mx-auto mb-6 rounded-full"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Passionate about creating digital solutions that make a difference
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-3xl font-bold text-[#7C3AED] mb-6">
                            Building the Future, One Line of Code at a Time
                        </h3>

                        <div className="space-y-4 text-gray-600 leading-relaxed">
                            <p>
                                I’m a passionate Software Engineer and Tester who loves turning complex 
                                challenges into clean, functional solutions. My curiosity and commitment 
                                to quality drive everything I build.
                            </p>

                            <p>
                                With experience in Django, Flask, React, and Laravel, I specialize in 
                                building scalable, high-performance applications that deliver exceptional 
                                user experiences. I’m also skilled in Microsoft Business Central (AL) 
                                development, ERP setup and customization, API integrations, automated 
                                testing, and system optimization. 
                            </p>

                            <p>
                                When I’m not coding, you’ll find me exploring new technologies,  
                                automation ideas, or sharing knowledge with fellow developers. I also 
                                enjoy mentorship, personal development, and occasionally diving into design
                                 or product strategy that fuels creativity and impact.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-6 mt-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg card-hover border border-gray-100"
                                >
                                    <stat.icon className="h-8 w-8 text-[#7C3AED] mx-auto mb-2" />
                                    <div className="text-2xl font-bold text-charcoal">
                                        {stat.number}
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Skills Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-2 gap-4"
                    >
                        {[
                            'Full-Stack Development',
                            'Software Testing',
                            'AL Programming',
                            'ERP Setup & Configuration',
                            'Business Process Analysis',
                            'API Development',
                            'DevOps & CI/CD',
                            'Cloud Computing',
                            'UI/UX Design',
                            'Agile Methodology'
                        ].map((skill, index) => (
                            <motion.div
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, background: 'linear-gradient(135deg, #7C3AED, #0EA5E9)' }}
                                className="bg-gradient-to-r from-white to-gray-50 text-charcoal p-4 rounded-xl text-center font-semibold shadow-lg hover:shadow-xl transition-all border border-gray-200 hover:text-white cursor-default"
                            >
                                {skill}
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About