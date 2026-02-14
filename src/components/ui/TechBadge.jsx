import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { TECH_ICON_MAP } from '../../data/portfolioData.js';

const TechBadge = ({ tech, isDark }) => {
  const [iconLoadFailed, setIconLoadFailed] = useState(false);
  const iconSlug = TECH_ICON_MAP[tech];
  const iconOverrideMap = {
    "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    "Redis": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg"
  };
  const iconUrl = iconOverrideMap[tech] || (iconSlug ? `https://cdn.simpleicons.org/${iconSlug}` : null);

  return (
    <span className={`text-[11px] px-3.5 py-1.5 rounded-xl font-mono font-bold border transition-colors inline-flex items-center gap-2 ${
      isDark ? 'border-white/10 bg-gradient-to-r from-white/10 to-cyan-400/10 text-gray-200' : 'border-slate-200 bg-gradient-to-r from-white to-cyan-50 text-slate-700'
    }`}>
      {iconUrl && !iconLoadFailed ? (
        <img
          src={iconUrl}
          alt={`${tech} logo`}
          className="w-3.5 h-3.5 shrink-0"
          loading="lazy"
          onError={() => setIconLoadFailed(true)}
        />
      ) : (
        <Code2 className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{tech}</span>
    </span>
  );
};

export default TechBadge;
