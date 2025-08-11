import type { Project } from '../data/profile';
import { motion } from 'motion/react';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="rounded-lg border border-gray-200 p-5 bg-white shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base md:text-lg font-semibold text-gray-900">{project.name}</h3>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-blue-700 hover:underline"
          >
            Visit
          </a>
        )}
      </div>
      <p className="mt-1 text-gray-700 leading-relaxed">{project.description}</p>
      <ul className="mt-3 list-disc list-inside space-y-1 text-gray-700">
        {project.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      {project.technologies && project.technologies.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800 border border-gray-200">
              {t}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
export default ProjectCard; 