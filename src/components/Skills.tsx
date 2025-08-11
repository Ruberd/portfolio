import { profile } from '../data/profile';

const chipColors = [
  'from-indigo-100 to-indigo-50 text-indigo-800 border-indigo-200',
  'from-pink-100 to-pink-50 text-pink-800 border-pink-200',
  'from-emerald-100 to-emerald-50 text-emerald-800 border-emerald-200',
  'from-amber-100 to-amber-50 text-amber-800 border-amber-200',
  'from-sky-100 to-sky-50 text-sky-800 border-sky-200',
  'from-fuchsia-100 to-fuchsia-50 text-fuchsia-800 border-fuchsia-200',
];

export function Skills() {
  const categories = Object.entries(profile.skills);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {categories.map(([cat, items], idx) => (
        <div key={cat} className="rounded-lg border border-gray-200 p-5 bg-white">
          <div className="text-sm font-semibold bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">{cat}</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {items.map((i, j) => {
              const color = chipColors[(idx + j) % chipColors.length];
              return (
                <span
                  key={i}
                  className={`text-xs px-2.5 py-1 rounded-full bg-gradient-to-br ${color} border hover:scale-[1.03] transition`}
                >
                  {i}
                </span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
export default Skills; 