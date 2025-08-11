import { motion } from 'motion/react';
import { profile } from '../data/profile';

function GitHubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.596 2 12.254c0 4.53 2.865 8.367 6.839 9.722.5.097.683-.22.683-.488 0-.24-.01-1.038-.015-1.882-2.78.615-3.366-1.202-3.366-1.202-.455-1.178-1.11-1.492-1.11-1.492-.908-.637.07-.624.07-.624 1.004.072 1.532 1.05 1.532 1.05.893 1.566 2.344 1.114 2.914.852.091-.663.35-1.114.636-1.371-2.22-.258-4.555-1.137-4.555-5.06 0-1.118.39-2.032 1.03-2.748-.104-.26-.447-1.3.098-2.708 0 0 .84-.273 2.75 1.05A9.34 9.34 0 0 1 12 7.32c.852.004 1.71.116 2.51.34 1.908-1.323 2.747-1.05 2.747-1.05.547 1.408.204 2.448.1 2.708.64.716 1.028 1.63 1.028 2.748 0 3.933-2.34 4.798-4.566 5.052.359.318.68.944.68 1.906 0 1.375-.013 2.484-.013 2.823 0 .27.18.588.69.487C19.14 20.616 22 16.786 22 12.254 22 6.596 17.523 2 12 2Z" clipRule="evenodd"/>
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3A2.94 2.94 0 0 1 22 6v12a2.94 2.94 0 0 1-3 3H6a2.94 2.94 0 0 1-3-3V6a2.94 2.94 0 0 1 3-3h13zM8.34 18.33v-7.5H5.67v7.5h2.67zm-1.33-8.52c.86 0 1.4-.56 1.4-1.26-.02-.72-.54-1.26-1.38-1.26S5.62 5.83 5.6 6.55c0 .7.54 1.26 1.38 1.26h.03zM18.33 18.33v-4.03c0-2.16-1.16-3.17-2.7-3.17-1.25 0-1.81.69-2.13 1.17v-1h-2.66s.04.82 0 7.5h2.66v-4.19c0-.22.02-.45.08-.61.18-.45.6-.93 1.31-.93.92 0 1.29.7 1.29 1.72v4.01h2.66z" />
    </svg>
  );
}

export default function Hero() {
  const linkedIn = profile.links.find(l => l.label.toLowerCase().includes('linkedin'))?.url;
  const github = profile.links.find(l => l.label.toLowerCase().includes('github'))?.url;

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 pt-12 md:pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-gray-700">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
              Open to opportunities
            </span>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-indigo-700 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className="mt-2 text-lg text-gray-800">{profile.title}</p>
            <p className="mt-4 max-w-2xl text-gray-700 leading-relaxed">
              {profile.summary[0]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center rounded-md bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-2 text-sm font-medium text-white shadow hover:from-indigo-700 hover:to-fuchsia-700"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
              >
                Download CV
              </a>
              {github && (
                <a href={github} target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 hover:bg-gray-50">
                  <GitHubIcon className="h-5 w-5" />
                </a>
              )}
              {linkedIn && (
                <a href={linkedIn} target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#0a66c2] hover:bg-gray-50">
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-5 flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-fuchsia-400/40 via-purple-400/30 to-indigo-400/30 blur-2xl" />
              <div className="relative h-36 w-36 md:h-44 md:w-44 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
                <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-700 to-fuchsia-700 bg-clip-text text-transparent">DR</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
