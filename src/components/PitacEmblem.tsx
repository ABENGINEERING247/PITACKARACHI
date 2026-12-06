import { useState } from 'react';
import { CAMPUS_INFO } from '../data/campusInfo';

interface PitacEmblemProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function PitacEmblem({ size = 'md', className = '' }: PitacEmblemProps) {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'lg'
        ? 'w-20 h-20'
        : size === 'xl'
          ? 'w-28 h-28'
          : 'w-16 h-16';

  return (
    <div
      className={`${dims} shrink-0 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center overflow-hidden ${className}`}
    >
      {!imgError ? (
        <img
          src={CAMPUS_INFO.logoPath}
          alt="PITAC Official Logo - Prosperity Through Productivity"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="text-xs font-bold tracking-wider text-[#01411C]">PITAC</span>
      )}
    </div>
  );
}
