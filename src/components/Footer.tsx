import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-100">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div>
          <div>{profile.email}</div>
          <div>{profile.phone}</div>
        </div>
        <div className="flex items-center gap-4">
          {profile.links.map((l) => (
            <a key={l.label} href={l.url} className="hover:underline" target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
export default Footer; 