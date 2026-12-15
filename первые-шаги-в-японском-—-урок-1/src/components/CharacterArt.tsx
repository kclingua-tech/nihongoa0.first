import React, { useState } from 'react';
import { PortraitId } from '../data/lessonData';

const SANA_ABOUT_URL = './assets/aistudio/IMG_7382_e0182be9.jpeg';
const PEOPLE_GRID_URL = './assets/aistudio/IMG_9804_72d67ac9.png';

// Exact pixel crops inside the white grid borders of IMG_9804_72d67ac9.png (1024x1024)
const PEOPLE_CROP_MAP: Record<PortraitId, string> = {
  takeda: '4 4 248 336',
  maria: '256 4 252 336',
  leo: '513 4 252 336',
  kim: '769 4 251 336',
  julie: '4 344 248 336',
  ken: '256 344 252 336',
  sato: '513 344 252 336',
  emily: '769 344 251 336',
  haru: '4 684 248 336',
  daichi: '256 684 252 336',
  yumi: '513 684 252 336',
  ren: '769 684 251 336',
};

const JOB_TO_PORTRAIT: Record<string, PortraitId> = {
  kaishain: 'takeda',
  sensei: 'maria',
  gakusei: 'leo',
  isha: 'kim',
  shufu: 'julie',
  enjinia: 'ken',
  koumuin: 'sato',
  haiyuu: 'emily',
  gaka: 'haru',
  keisatsukan: 'daichi',
  kisha: 'yumi',
  puroguramaa: 'ren',
};

interface CharacterPortraitProps {
  id: PortraitId;
  className?: string;
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  id,
  className = 'w-full aspect-[3/4]',
}) => {
  const [imgError, setImgError] = useState(false);
  const viewBox = PEOPLE_CROP_MAP[id];

  if (!imgError && viewBox) {
    return (
      <div className={`relative overflow-hidden rounded-xl bg-[#F4EFFB] border border-[#E2D9F3] ${className}`}>
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full block"
          role="img"
          aria-label={`Иллюстрация: ${id}`}
        >
          <image
            href={PEOPLE_GRID_URL}
            width={1024}
            height={1024}
            onError={() => setImgError(true)}
          />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#F2EEFA] border border-[#E2D9F3] flex items-center justify-center p-4 ${className}`}>
      <span className="font-display text-lg font-semibold text-[#5C4B9E] capitalize">{id}</span>
    </div>
  );
};

export const SanaAboutPhoto: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div className={`rounded-xl bg-[#F3EFFB] border border-[#E2D9F3] flex items-center justify-center p-6 ${className}`}>
        <span className="font-display text-lg text-[#5C4B9E]">Сана</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#F3EFFB] border border-[#E2D9F3] ${className}`}>
      <img
        src={SANA_ABOUT_URL}
        alt="Сана в своей комнате в Токио с пластинками City Pop"
        referrerPolicy="no-referrer"
        onError={() => setErr(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

export const DialogueSceneIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F5EFFC] via-[#FDF8FC] to-[#EFE9FA] border border-[#E2D9F3] p-4 sm:p-6 ${className}`}>
      <div className="grid grid-cols-2 gap-4 items-end max-w-xl mx-auto">
        <div className="flex flex-col items-center">
          <CharacterPortrait id="takeda" className="w-full aspect-[3/4] max-w-[190px]" />
          <span className="mt-2 text-xs font-medium text-[#5E557A]">たけだ (Такеда)</span>
        </div>

        <div className="flex flex-col items-center">
          <SanaAboutPhoto className="w-full aspect-[3/4] max-w-[190px]" />
          <span className="mt-2 text-xs font-medium text-[#5C4B9E]">サナ / あなた (Сана / Вы)</span>
        </div>
      </div>
    </div>
  );
};

export const VocabVisualBadge: React.FC<{ id: string; category: 'job' | 'country'; className?: string }> = ({
  id,
  category,
  className = 'w-14 h-14',
}) => {
  if (category === 'country') {
    const flagMap: Record<string, React.ReactNode> = {
      nihon: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="44" fill="#FFFFFF" />
          <circle cx="32" cy="22" r="11" fill="#D9385A" />
        </svg>
      ),
      roshia: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="15" y="0" fill="#FFFFFF" />
          <rect width="64" height="15" y="14.5" fill="#3B6FD8" />
          <rect width="64" height="15" y="29" fill="#D94B5A" />
        </svg>
      ),
      amerika: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="44" fill="#FFFFFF" />
          {[0, 8, 16, 24, 32, 40].map((y) => (
            <rect key={y} width="64" height="4" y={y} fill="#D94B5A" />
          ))}
          <rect width="28" height="24" fill="#3B4F9E" />
          <circle cx="8" cy="7" r="1.6" fill="#FFFFFF" />
          <circle cx="16" cy="7" r="1.6" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="1.6" fill="#FFFFFF" />
          <circle cx="8" cy="17" r="1.6" fill="#FFFFFF" />
          <circle cx="16" cy="17" r="1.6" fill="#FFFFFF" />
        </svg>
      ),
      kankoku: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="44" fill="#FFFFFF" />
          <path d="M32 13 A9 9 0 0 1 32 31 A4.5 4.5 0 0 1 32 22 A4.5 4.5 0 0 0 32 13 Z" fill="#D94B5A" />
          <path d="M32 31 A9 9 0 0 1 32 13 A4.5 4.5 0 0 0 32 22 A4.5 4.5 0 0 1 32 31 Z" fill="#3B6FD8" />
          <line x1="12" y1="12" x2="18" y2="8" stroke="#272042" strokeWidth="2.5" />
          <line x1="46" y1="8" x2="52" y2="12" stroke="#272042" strokeWidth="2.5" />
          <line x1="12" y1="32" x2="18" y2="36" stroke="#272042" strokeWidth="2.5" />
          <line x1="46" y1="36" x2="52" y2="32" stroke="#272042" strokeWidth="2.5" />
        </svg>
      ),
      igirisu: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="44" fill="#354B9C" />
          <line x1="0" y1="0" x2="64" y2="44" stroke="#FFFFFF" strokeWidth="7" />
          <line x1="64" y1="0" x2="0" y2="44" stroke="#FFFFFF" strokeWidth="7" />
          <line x1="0" y1="0" x2="64" y2="44" stroke="#D94B5A" strokeWidth="3" />
          <line x1="64" y1="0" x2="0" y2="44" stroke="#D94B5A" strokeWidth="3" />
          <rect x="26" y="0" width="12" height="44" fill="#FFFFFF" />
          <rect x="0" y="16" width="64" height="12" fill="#FFFFFF" />
          <rect x="28" y="0" width="8" height="44" fill="#D94B5A" />
          <rect x="0" y="18" width="64" height="8" fill="#D94B5A" />
        </svg>
      ),
      furansu: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="21.5" height="44" x="0" fill="#3B5CB8" />
          <rect width="21.5" height="44" x="21.2" fill="#FFFFFF" />
          <rect width="21.5" height="44" x="42.5" fill="#D94B5A" />
        </svg>
      ),
      chuugoku: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="44" fill="#DE3535" />
          <polygon points="13,7 14.5,11.5 19,11.5 15.3,14.2 16.7,18.7 13,16 9.3,18.7 10.7,14.2 7,11.5 11.5,11.5" fill="#FCD34D" />
          <circle cx="23" cy="8" r="1.5" fill="#FCD34D" />
          <circle cx="26" cy="12" r="1.5" fill="#FCD34D" />
          <circle cx="26" cy="17" r="1.5" fill="#FCD34D" />
          <circle cx="23" cy="21" r="1.5" fill="#FCD34D" />
        </svg>
      ),
      doitsu: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="15" y="0" fill="#1E1B2E" />
          <rect width="64" height="15" y="14.5" fill="#D9383A" />
          <rect width="64" height="15" y="29" fill="#F5B82E" />
        </svg>
      ),
      ejiputo: (
        <svg viewBox="0 0 64 44" className="w-full h-full rounded-lg border border-[#E2D9F3]">
          <rect width="64" height="15" y="0" fill="#D9383A" />
          <rect width="64" height="15" y="14.5" fill="#FFFFFF" />
          <rect width="64" height="15" y="29" fill="#1E1B2E" />
          <path d="M29 17 L35 17 L34 25 L32 27 L30 25 Z" fill="#C79A28" />
        </svg>
      ),
    };
    return <div className={`shrink-0 ${className}`}>{flagMap[id] ?? null}</div>;
  }

  const portraitId = JOB_TO_PORTRAIT[id];
  if (portraitId) {
    return <CharacterPortrait id={portraitId} className={`shrink-0 ${className}`} />;
  }
  return null;
};
