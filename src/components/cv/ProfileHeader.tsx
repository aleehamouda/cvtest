import { CV } from '@/types';

interface ProfileHeaderProps {
  cv: CV;
}

export function ProfileHeader({ cv }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row gap-6 items-start">
      <img
        src={cv.avatar}
        alt={`${cv.name} avatar`}
        className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 bg-gray-50"
      />
      <div className="flex-1">
        <h1 className="text-3xl font-bold text-gray-900">{cv.name}</h1>
        <p className="text-lg text-gray-700 mt-1">{cv.title}</p>
        <p className="text-sm text-gray-500 mt-1">{cv.location}</p>
        <p className="mt-4 text-gray-700 leading-relaxed">{cv.bio}</p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {cv.socials.map((social) => (
            <li key={social.platform}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-gray-100 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {social.platform}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
