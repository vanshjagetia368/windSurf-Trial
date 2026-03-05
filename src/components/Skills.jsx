import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillsData = {
    frontend: [
      { name: 'React', level: 90, icon: '⚛️' },
      { name: 'Vue.js', level: 85, icon: '💚' },
      { name: 'TypeScript', level: 80, icon: '📘' },
      { name: 'TailwindCSS', level: 95, icon: '🎨' },
      { name: 'Next.js', level: 75, icon: '▲' },
      { name: 'HTML/CSS', level: 90, icon: '🌐' }
    ],
    backend: [
      { name: 'Node.js', level: 85, icon: '🟢' },
      { name: 'Python', level: 80, icon: '🐍' },
      { name: 'Express.js', level: 85, icon: '🚂' },
      { name: 'MongoDB', level: 75, icon: '🍃' },
      { name: 'PostgreSQL', level: 80, icon: '🐘' },
      { name: 'GraphQL', level: 70, icon: '◈' }
    ],
    tools: [
      { name: 'Git', level: 90, icon: '📦' },
      { name: 'Docker', level: 75, icon: '🐳' },
      { name: 'AWS', level: 70, icon: '☁️' },
      { name: 'Figma', level: 85, icon: '🎯' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Webpack', level: 70, icon: '📦' }
    ]
  }

  const SkillBar = ({ skill, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-4"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{skill.icon}</span>
          <span className="font-medium text-gray-800">{skill.name}</span>
        </div>
        <span className="text-sm font-semibold text-primary">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ delay: 0.3 + index * 0.1, duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </motion.div>
      </div>
    </motion.div>
  )

  const SkillCard = ({ category, skills, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl shadow-soft-lg p-8 hover:shadow-soft-xl transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center">
          {category === 'Frontend' && '🎨'}
          {category === 'Backend' && '⚙️'}
          {category === 'Tools' && '🛠️'}
        </div>
        <h3 className="text-xl font-bold text-gray-800">{category}</h3>
      </div>
      <div className="space-y-4">
        {skills.map((skill, skillIndex) => (
          <SkillBar key={skill.name} skill={skill} index={skillIndex} />
        ))}
      </div>
    </motion.div>
  )

  return (
    <section id="skills" className="section-padding bg-gradient-subtle">
      <div className="container-max">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Comprehensive skill set covering modern web development technologies and tools.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard category="Frontend" skills={skillsData.frontend} index={0} />
          <SkillCard category="Backend" skills={skillsData.backend} index={1} />
          <SkillCard category="Tools" skills={skillsData.tools} index={2} />
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              Always Learning & Growing
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies 
              and best practices in web development.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Web3', 'Rust', 'Kubernetes', 'Machine Learning'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.0 + index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 border border-gray-200 hover:border-primary hover:text-primary transition-all duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
