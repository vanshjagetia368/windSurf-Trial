import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: '2022 - Present',
      type: 'full-time',
      description: 'Leading development of enterprise web applications, mentoring junior developers, and architecting scalable solutions. Improved application performance by 40% and reduced server costs by 25%.',
      achievements: [
        'Architected microservices infrastructure serving 1M+ users',
        'Led team of 5 developers in agile development',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'Digital Solutions Ltd.',
      location: 'Austin, TX',
      period: '2020 - 2022',
      type: 'full-time',
      description: 'Developed responsive user interfaces and improved application performance. Collaborated with UX team to implement design systems and accessibility standards.',
      achievements: [
        'Improved page load speed by 50%',
        'Built reusable component library used across 10+ projects',
        'Achieved 95+ Lighthouse performance scores'
      ],
      technologies: ['Vue.js', 'TypeScript', 'TailwindCSS', 'GraphQL']
    },
    {
      id: 3,
      title: 'Junior Developer',
      company: 'StartUp Hub',
      location: 'Remote',
      period: '2018 - 2020',
      type: 'full-time',
      description: 'Built RESTful APIs and contributed to various client projects. Gained experience in full-stack development and modern web technologies.',
      achievements: [
        'Developed 15+ client websites and applications',
        'Integrated third-party APIs and payment gateways',
        'Participated in code reviews and agile ceremonies'
      ],
      technologies: ['React', 'Express.js', 'MongoDB', 'Stripe API']
    },
    {
      id: 4,
      title: 'Freelance Web Developer',
      company: 'Self-Employed',
      location: 'Remote',
      period: '2017 - 2018',
      type: 'freelance',
      description: 'Provided web development services to small businesses and startups. Managed projects from conception to deployment.',
      achievements: [
        'Completed 20+ freelance projects',
        'Maintained 95% client satisfaction rate',
        'Managed project timelines and client communications'
      ],
      technologies: ['HTML/CSS', 'JavaScript', 'WordPress', 'PHP']
    }
  ]

  const TimelineItem = ({ experience, index, isLeft }) => (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      viewport={{ once: true }}
      className={`flex items-center mb-12 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      <div className={`flex-1 ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl shadow-soft-lg p-6 hover:shadow-soft-xl transition-all duration-300"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center">
              <span className="text-xl">
                {experience.type === 'full-time' ? '🏢' : experience.type === 'freelance' ? '💼' : '🎓'}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{experience.title}</h3>
              <p className="text-primary font-semibold">{experience.company}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {experience.period}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {experience.location}
            </span>
          </div>

          <p className="text-gray-600 mb-4 leading-relaxed">{experience.description}</p>

          <div className="mb-4">
            <h4 className="font-semibold text-gray-800 mb-2">Key Achievements:</h4>
            <ul className="space-y-1">
              {experience.achievements.map((achievement, achIndex) => (
                <li key={achIndex} className="flex items-start gap-2 text-sm text-gray-600">
                  <svg className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/20 rounded-full text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Timeline Dot */}
      <div className="relative flex items-center justify-center w-12 h-12 mx-4">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-white shadow-soft"
        />
      </div>

      <div className="flex-1 hidden md:block" />
    </motion.div>
  )

  return (
    <section id="experience" className="section-padding bg-white">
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
              Professional Experience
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
            My journey through professional development, showcasing growth and expertise in web technologies.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary to-secondary hidden md:block" />

          {/* Experience Items */}
          <div className="space-y-0">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.id}
                experience={experience}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              Interested in my background?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Download my complete resume to learn more about my experience, skills, and qualifications.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Download Full Resume
              <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
