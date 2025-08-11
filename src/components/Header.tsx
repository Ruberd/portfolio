import { profile } from '../data/profile';

export function Header() {
  return (
    <header className="bg-white/80 sticky top-0 z-20 border-b border-gray-100/60 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
        <div className="min-w-0 flex items-center gap-3">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white text-sm font-semibold">DR</span>
          <div className="min-w-0">
            <h1 className="truncate text-xl md:text-2xl font-semibold text-gray-900">{profile.name}</h1>
            <p className="text-sm text-gray-600">{profile.title} • {profile.location}</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-sm text-gray-700">
          {[
            { id: '#profile', label: 'Profile' },
            { id: '#skills', label: 'Skills' },
            { id: '#experience', label: 'Experience' },
            { id: '#projects', label: 'Projects' },
            { id: '#education', label: 'Education' },
          ].map((item) => (
            <a key={item.id} href={item.id} className="relative hover:text-gray-900 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:after:w-full after:transition-[width] after:duration-300">
              {item.label}
            </a>
          ))}
        </nav>
        <nav className="flex items-center gap-2 shrink-0">
          <a
            href={`mailto:${profile.email}`}
            className="px-3 py-2 text-sm rounded-md border border-gray-200 hover:bg-gray-50"
          >
            Email
          </a>
          <a
            href={profile.links.find(l => l.label === 'LinkedIn')?.url}
            target="_blank" rel="noreferrer"
            className="px-3 py-2 text-sm rounded-md border border-gray-200 hover:bg-gray-50"
          >
            LinkedIn
          </a>
          <a
            href={profile.links.find(l => l.label === 'GitHub')?.url}
            target="_blank" rel="noreferrer"
            className="px-3 py-2 text-sm rounded-md bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white hover:from-indigo-700 hover:to-fuchsia-700"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
export default Header; 