import './index.css';
import Header from './components/Header';
import Section from './components/Section';
import ExperienceItem from './components/ExperienceItem';
import ProjectCard from './components/ProjectCard';
import Skills from './components/Skills';
import Footer from './components/Footer';
import { profile } from './data/profile';
import { motion } from 'motion/react';
import Hero from './components/Hero';

function App() {
  return (
    <div className="relative min-h-full bg-gradient-to-b from-indigo-50 via-white to-pink-50 text-gray-900">
      {/* Decorative gradient blob */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-64 w-64 md:h-96 md:w-96 rounded-full bg-gradient-to-tr from-fuchsia-400/40 via-purple-400/30 to-indigo-400/30 blur-3xl"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Header />

      <Hero />

      <main>
        <Section id="profile" title="Profile">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-3 text-gray-700 leading-relaxed"
          >
            {profile.summary.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
        </Section>

        <Section id="skills" title="Skills">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Skills />
          </motion.div>
        </Section>

        <Section id="experience" title="Professional Experience">
          <div className="space-y-4">
            {profile.experiences.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
              >
                <ExperienceItem exp={e} />
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.projects.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="space-y-3">
            {profile.education.map((e, i) => (
              <motion.div
                key={e.degree}
                className="rounded-lg border border-gray-200 p-5 bg-white"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20%' }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.08 }}
              >
                <div className="font-medium bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {e.degree}
                </div>
                <div className="text-sm text-gray-700">{e.institution} • {e.location}</div>
                <div className="text-sm text-gray-600">{e.years}</div>
              </motion.div>
            ))}
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
