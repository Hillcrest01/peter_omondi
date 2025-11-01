import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react'
import myImage from '../assets/me.jpg'
import cv from '../assets/Peter_Omondi_CV.pdf'

const Hero = () => {
    return (
        <div className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-float"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-200 mb-6"
                    >
                        <Sparkles size={16} className="text-purple-500" />
                        <span className="text-sm font-medium text-charcoal">Full Stack Developer</span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl font-bold text-charcoal mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        Peter{' '}
                        <span className="text-violet-600">
                            Omondi
                        </span>
                    </motion.h1>

                    <motion.div
                        className="text-xl md:text-2xl text-gray-600 mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <span className="typewriter inline-block font-semibold">Crafting Digital Excellence</span>
                    </motion.div>

                    <motion.p
                        className="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        Passionate Software Developer, Microsoft Business Central Developer, ERP 
                        Implementation Specialist, and Software Tester — focused on building scalable, 
                        high-performance solutions with clean architecture and seamless user experiences.                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(124, 58, 237, 0.3)' }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#7C3AED] text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg"
                        >
                            <Mail size={20} />
                            Get In Touch
                        </motion.a>

                        <motion.a
                            href={cv}
                            target='_blank'
                            whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(124, 58, 237, 0.2)' }}
                            whileTap={{ scale: 0.95 }}
                            className="border-2 border-primary text-primary bg-white/80 backdrop-blur-sm px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all shadow-lg"
                        >
                            <Download size={20} />
                            Download CV
                        </motion.a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className="flex justify-center md:justify-start gap-6 mt-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        {[
                            { icon: Github, href: "https://github.com/Hillcrest01", label: "GitHub" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/peter-omondi-51ba54240/", label: "LinkedIn" },
                            { icon: Mail, href: "mailto:peterochieng008@gmail.com", label: "Email" }
                        ].map((social, index) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                whileHover={{ scale: 1.2, y: -5 }}
                                target='_blank'
                                className="w-12 h-12 bg-white/80 text-purple-700 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all border border-gray-200 hover:border-primary"
                                aria-label={social.label}
                            >
                                <social.icon size={20} className="text-charcoal" />
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Avatar Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex justify-center"
                >
                    <div className="relative">
                        <motion.div
                            className="w-80 h-80 md:w-96 md:h-96 rounded-3xl bg-gradient-to-br from-gradientFrom to-gradientTo p-1 shadow-2xl float-animation"
                            whileHover={{ scale: 1.05, rotate: 2 }}
                        >
                            <div className="w-full h-full rounded-3xl bg-white p-2">
                                <img
                                    src={myImage}
                                    alt="Peter Ochieng Omondi"
                                    className="w-full h-full rounded-2xl object-cover object-top shadow-inner"
                                />

                            </div>
                        </motion.div>

                        {/* Updated floating element */}
                        <motion.div
                            className="absolute -top-4 -right-4 bg-gradient-to-r from-gradientFrom to-gradientTo text-[#7C3AED] px-4 py-2 rounded-full font-semibold shadow-xl"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            🚀 Available
                        </motion.div>

                        {/* Decorative elements */}
                        <motion.div
                            className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-400 rounded-full blur-xl opacity-30"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        />
                        <motion.div
                            className="absolute -top-6 -right-6 w-20 h-20 bg-purple-400 rounded-full blur-xl opacity-30"
                            animate={{ scale: [1.2, 1, 1.2] }}
                            transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Hero