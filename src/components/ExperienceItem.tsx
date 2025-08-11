import type { Experience } from '../data/profile';
import { motion } from 'motion/react';

export function ExperienceItem({ exp }: { exp: Experience }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      className="rounded-lg border border-gray-200 p-5 bg-white shadow-sm"
    >
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
        <div className="text-gray-900 font-medium">
          {exp.title} • <span className="text-gray-700">{exp.company}</span>
        </div>
        <div className="text-sm text-gray-600">
          {exp.location} • {exp.start} – {exp.end}
        </div>
      </div>
      <ul className="mt-3 list-disc list-inside space-y-1 text-gray-700 leading-relaxed">
        {exp.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </motion.div>
  );
}
export default ExperienceItem; 