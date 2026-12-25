import type { ReactNode } from 'react';
import Image from 'next/image';
import {
  GraduationCap, Heart, MapPin, MessageCircle, Play, Send, type LucideIcon,
} from 'lucide-react';
import { Parallax } from '@/animations/Parallax';
import { getIcon } from '@/data/icons';
import type { PortfolioItem, PortfolioTone } from '@/data/types';

const C = {
  orange: '#F59E0B',
  yellow: '#FACC15',
  petrol: '#083D4A',
  petrolLight: '#0A4F5E',
  petrolLighter: '#0E6B80',
  blue: '#0EA5E9',
  red: '#EF4444',
  white: '#FFFFFF',
  light: '#F3F4F6',
  line: '#E5E7EB',
};

const TONES: Record<PortfolioTone, { background: string; accent: string; second: string }> = {
  petrol: { background: 'bg-petrol', accent: C.orange, second: C.blue },
  orange: { background: 'bg-orange', accent: C.petrol, second: C.white },
  blue: { background: 'bg-blue', accent: C.petrol, second: C.yellow },
  yellow: { background: 'bg-yellow', accent: C.petrol, second: C.orange },
};

interface SceneProps {
  Icon: LucideIcon;
  accent: string;
  second: string;
}

/** Plan de l'illustration : plus `depth` est grand, plus il bouge au défilement. */
const Layer = ({ depth, children }: { depth: number; children: ReactNode }) => (
  <g data-depth={depth}>{children}</g>
);

const Branding = ({ Icon, accent, second }: SceneProps) => (
  <>
    <Layer depth={14}>
      <g transform="rotate(-10 230 210)">
        <rect x="120" y="40" width="230" height="320" rx="8" fill={C.white} />
        <Icon x={148} y={68} size={44} color={C.petrol} />
        <rect x="148" y="136" width="120" height="10" rx="5" fill={C.petrol} />
        {[166, 184, 202, 220, 238].map((y, i) => (
          <rect key={y} x="148" y={y} width={i % 2 ? 150 : 172} height="6" rx="3" fill={C.line} />
        ))}
        <rect x="148" y="322" width="60" height="8" rx="4" fill={C.orange} />
      </g>
    </Layer>
    <Layer depth={30}>
      <g transform="rotate(7 430 150)">
        <rect x="320" y="70" width="230" height="138" rx="10" fill={accent === C.petrol ? C.petrol : C.orange} />
        <Icon x={400} y={104} size={70} color={accent === C.petrol ? C.orange : C.petrol} />
      </g>
    </Layer>
    <Layer depth={46}>
      <g transform="rotate(-5 420 280)">
        <rect x="300" y="222" width="230" height="138" rx="10" fill={C.white} />
        <Icon x={324} y={246} size={34} color={C.petrol} />
        <rect x="324" y="300" width="96" height="9" rx="4" fill={C.petrol} />
        <rect x="324" y="320" width="140" height="6" rx="3" fill={C.line} />
        <rect x="518" y="222" width="12" height="138" fill={C.orange} />
      </g>
      {[C.petrolLighter, C.orange, C.yellow, second].map((color, i) => (
        <circle key={i} cx={574} cy={246 + i * 34} r="13" fill={color} stroke={C.white} strokeWidth="3" />
      ))}
    </Layer>
  </>
);

const Web = ({ Icon }: SceneProps) => (
  <>
    <Layer depth={16}>
      <rect x="70" y="52" width="470" height="330" rx="12" fill={C.white} />
      <path d="M70 64a12 12 0 0 1 12-12h446a12 12 0 0 1 12 12v22H70z" fill={C.petrol} />
      {[C.red, C.yellow, '#22C55E'].map((color, i) => (
        <circle key={color} cx={90 + i * 16} cy="69" r="5" fill={color} />
      ))}
      <rect x="160" y="62" width="250" height="14" rx="7" fill={C.petrolLighter} />
      <Icon x={92} y={102} size={26} color={C.petrol} />
      {[330, 390, 450].map((x) => <rect key={x} x={x} y="112" width="42" height="7" rx="3" fill={C.line} />)}
      <rect x="92" y="146" width="426" height="112" rx="8" fill={C.light} />
      <rect x="114" y="168" width="170" height="13" rx="6" fill={C.petrol} />
      <rect x="114" y="190" width="126" height="8" rx="4" fill="#C9CED6" />
      <rect x="114" y="214" width="78" height="24" rx="6" fill={C.orange} />
      <Icon x={390} y={158} size={88} color={C.petrolLighter} strokeWidth={1.25} />
      {[92, 238, 384].map((x, i) => (
        <g key={x}>
          <rect x={x} y="274" width="134" height="70" rx="8" fill={[C.yellow, C.blue, C.orange][i]} />
          <rect x={x} y="354" width="80" height="8" rx="4" fill={C.petrol} />
        </g>
      ))}
    </Layer>
    <Layer depth={44}>
      <rect x="452" y="188" width="120" height="196" rx="16" fill={C.petrol} stroke={C.white} strokeWidth="5" />
      <rect x="464" y="206" width="96" height="78" rx="6" fill={C.orange} />
      <Icon x={492} y={225} size={40} color={C.petrol} />
      <rect x="464" y="296" width="66" height="8" rx="4" fill={C.white} />
      <rect x="464" y="312" width="96" height="6" rx="3" fill={C.petrolLighter} />
      <rect x="464" y="338" width="96" height="26" rx="6" fill={C.yellow} />
    </Layer>
  </>
);

const Mobile = ({ Icon }: SceneProps) => (
  <>
    <Layer depth={14}>
      <g transform="rotate(9 430 210)">
        <rect x="350" y="46" width="172" height="336" rx="24" fill={C.white} />
        <rect x="366" y="72" width="140" height="60" rx="8" fill={C.petrol} />
        <Icon x={380} y={86} size={32} color={C.orange} />
        <rect x="424" y="92" width="62" height="8" rx="4" fill={C.white} />
        <rect x="424" y="108" width="44" height="6" rx="3" fill={C.petrolLighter} />
        {[148, 204, 260, 316].map((y, i) => (
          <g key={y}>
            <rect x="366" y={y} width="140" height="46" rx="8" fill={C.light} />
            <circle cx="388" cy={y + 23} r="11" fill={[C.orange, C.blue, C.yellow, C.petrolLighter][i]} />
            <rect x="408" y={y + 13} width="68" height="7" rx="3" fill={C.petrol} />
            <rect x="408" y={y + 27} width="48" height="5" rx="2" fill="#C9CED6" />
          </g>
        ))}
      </g>
    </Layer>
    <Layer depth={38}>
      <g transform="rotate(-6 220 210)">
        <rect x="130" y="26" width="188" height="368" rx="28" fill={C.petrol} stroke={C.white} strokeWidth="5" />
        <rect x="144" y="42" width="160" height="336" rx="18" fill={C.light} />
        <path d="M144 120h160M144 210h160M190 42v240M258 42v240" stroke={C.white} strokeWidth="13" />
        <path d="M168 252V208h88v-88h26" fill="none" stroke={C.orange} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="168" cy="252" r="11" fill={C.petrol} stroke={C.white} strokeWidth="4" />
        <MapPin x={262} y={78} size={40} color={C.petrol} fill={C.orange} />
        <path d="M144 288h160v72a18 18 0 0 1-18 18H162a18 18 0 0 1-18-18z" fill={C.white} />
        <Icon x={160} y={304} size={30} color={C.petrol} />
        <rect x="200" y="308" width="80" height="8" rx="4" fill={C.petrol} />
        <rect x="200" y="323" width="56" height="6" rx="3" fill="#C9CED6" />
        <rect x="160" y="344" width="128" height="22" rx="6" fill={C.orange} />
      </g>
    </Layer>
  </>
);

const Social = ({ Icon }: SceneProps) => (
  <>
    {[
      { x: 78, y: 92, angle: -9, color: C.yellow, depth: 14 },
      { x: 382, y: 82, angle: 8, color: C.blue, depth: 22 },
      { x: 226, y: 44, angle: -1, color: C.orange, depth: 42 },
    ].map(({ x, y, angle, color, depth }) => (
      <Layer key={x} depth={depth}>
        <g transform={`rotate(${angle} ${x + 95} ${y + 145})`}>
          <rect x={x} y={y} width="190" height="294" rx="12" fill={C.white} stroke={C.line} />
          <circle cx={x + 28} cy={y + 28} r="13" fill={C.petrol} />
          <rect x={x + 50} y={y + 18} width="74" height="8" rx="4" fill={C.petrol} />
          <rect x={x + 50} y={y + 32} width="46" height="6" rx="3" fill={C.line} />
          <rect x={x} y={y + 54} width="190" height="164" fill={color} />
          <Icon x={x + 50} y={y + 91} size={90} color={C.petrol} strokeWidth={1.5} />
          <Heart x={x + 14} y={y + 232} size={22} color={C.red} fill={C.red} />
          <MessageCircle x={x + 46} y={y + 232} size={22} color={C.petrol} />
          <Send x={x + 78} y={y + 232} size={22} color={C.petrol} />
          <rect x={x + 14} y={y + 266} width="130" height="7" rx="3" fill={C.line} />
        </g>
      </Layer>
    ))}
  </>
);

const Marketing = ({ Icon }: SceneProps) => (
  <>
    <Layer depth={14}>
      <rect x="78" y="56" width="440" height="296" rx="12" fill={C.white} />
      <Icon x={102} y={78} size={30} color={C.petrol} />
      <rect x="144" y="88" width="120" height="10" rx="5" fill={C.petrol} />
      {[150, 200, 250, 300].map((y) => <path key={y} d={`M102 ${y}h392`} stroke={C.line} strokeWidth="2" />)}
      {[48, 66, 58, 92, 110, 134, 158].map((height, i) => (
        <rect key={height} x={112 + i * 55} y={320 - height} width="30" height={height} rx="5" fill={i > 4 ? C.orange : C.petrolLighter} />
      ))}
      <path d="M127 256 182 232l55 12 55-46 55-22 55-34 55-26" fill="none" stroke={C.blue} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="457" cy="140" r="9" fill={C.white} stroke={C.blue} strokeWidth="6" />
    </Layer>
    <Layer depth={42}>
      <rect x="438" y="216" width="146" height="156" rx="12" fill={C.petrol} stroke={C.white} strokeWidth="5" />
      <circle cx="511" cy="282" r="38" fill="none" stroke={C.petrolLighter} strokeWidth="15" />
      <path d="M511 244a38 38 0 1 1-36 50" fill="none" stroke={C.orange} strokeWidth="15" />
      <rect x="466" y="340" width="90" height="8" rx="4" fill={C.white} />
    </Layer>
  </>
);

const Video = ({ Icon }: SceneProps) => (
  <>
    <Layer depth={14}>
      <rect x="86" y="38" width="468" height="262" rx="12" fill={C.petrol} stroke={C.white} strokeWidth="5" />
      <circle cx="452" cy="106" r="38" fill={C.yellow} />
      <circle cx="437" cy="97" r="34" fill={C.petrol} />
      <path d="M89 250c70-62 120-60 180-20s120 30 282-34v90a12 12 0 0 1-12 12H101a12 12 0 0 1-12-12z" fill={C.petrolLighter} />
      <Icon x={116} y={62} size={40} color={C.orange} />
      <circle cx="320" cy="168" r="42" fill={C.orange} />
      <Play x={301} y={146} size={44} color={C.petrol} fill={C.petrol} />
    </Layer>
    <Layer depth={40}>
      <rect x="54" y="268" width="532" height="112" rx="12" fill={C.white} />
      {[[74, 132, C.orange], [212, 92, C.blue], [310, 158, C.yellow], [474, 92, C.petrolLighter]].map(([x, width, color]) => (
        <rect key={x} x={x} y="290" width={width} height="30" rx="6" fill={String(color)} />
      ))}
      {Array.from({ length: 44 }, (_, i) => {
        const height = 8 + ((i * 7) % 5) * 5;
        return <rect key={i} x={76 + i * 11.2} y={348 - height / 2} width="5" height={height} rx="2" fill={C.petrol} opacity="0.35" />;
      })}
      <path d="M352 278v92" stroke={C.red} strokeWidth="4" strokeLinecap="round" />
      <circle cx="352" cy="278" r="7" fill={C.red} />
    </Layer>
  </>
);

const Training = ({ Icon }: SceneProps) => (
  <>
    <Layer depth={12}>
      <rect x="128" y="40" width="384" height="230" rx="12" fill={C.white} />
      <Icon x={154} y={66} size={38} color={C.petrol} />
      <rect x="208" y="78" width="140" height="12" rx="6" fill={C.petrol} />
      {[128, 162, 196].map((y, i) => (
        <g key={y}>
          <circle cx="166" cy={y + 6} r="9" fill={[C.orange, C.blue, C.yellow][i]} />
          <rect x="188" y={y} width={[130, 104, 118][i]} height="11" rx="5" fill={C.line} />
        </g>
      ))}
      <GraduationCap x={366} y={118} size={116} color={C.petrolLighter} strokeWidth={1.25} />
    </Layer>
    <Layer depth={34}>
      {[118, 218, 318, 418, 518].map((x, i) => (
        <g key={x} fill={[C.petrolLighter, C.blue, C.petrolLighter, C.white, C.petrolLighter][i]} stroke={C.petrol} strokeWidth="5">
          <path d={`M${x - 44} 408v-34a44 44 0 0 1 88 0v34z`} />
          <circle cx={x} cy="304" r="25" />
        </g>
      ))}
    </Layer>
  </>
);

const SCENES: Record<string, (props: SceneProps) => ReactNode> = {
  Branding, Web, Mobile, 'Social Media': Social, Marketing, Audiovisuel: Video, Formation: Training,
};

interface ProjectVisualProps {
  item: Pick<PortfolioItem, 'title' | 'image' | 'category' | 'tone' | 'icon'>;
  /** Largeur de la photo à l'écran, pour charger la bonne taille. */
  sizes?: string;
  className?: string;
}

/** Photo du projet si elle existe, sinon illustration de son type. */
export const ProjectVisual = ({ item, sizes = '(min-width: 1024px) 60vw, 100vw', className = '' }: ProjectVisualProps) => {
  const tone = TONES[item.tone];
  const Scene = SCENES[item.category] ?? Web;

  return (
    <Parallax className={`relative overflow-hidden ${tone.background} ${className}`}>
      {item.image ? (
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={sizes}
          className="object-cover transition-[scale] duration-700 group-hover:scale-105"
        />
      ) : (
        <svg
          viewBox="0 0 640 420"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full p-4 overflow-visible transition-[scale,rotate] duration-700 ease-out group-hover:scale-106 group-hover:-rotate-1"
        >
          <Scene Icon={getIcon(item.icon)} accent={tone.accent} second={tone.second} />
        </svg>
      )}
    </Parallax>
  );
};
