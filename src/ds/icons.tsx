import {
  IconAffiliate,
  IconBriefcase,
  IconCamera,
  IconChartBar,
  IconCode,
  IconFlask,
  IconHeartbeat,
  IconLanguage,
  IconPencil,
  IconPlant,
  IconShape,
  IconSpeakerphone,
  type Icon,
} from '@tabler/icons-react';
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const strokeProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export type TopicIconName =
  | 'marketing'
  | 'finance'
  | 'coding'
  | 'business'
  | 'data'
  | 'writing'
  | 'languages'
  | 'growth'
  | 'health'
  | 'design'
  | 'science'
  | 'photography';

const topicIcons: Record<TopicIconName, Icon> = {
  marketing: IconSpeakerphone,
  finance: IconChartBar,
  coding: IconCode,
  business: IconBriefcase,
  data: IconAffiliate,
  writing: IconPencil,
  languages: IconLanguage,
  growth: IconPlant,
  health: IconHeartbeat,
  design: IconShape,
  science: IconFlask,
  photography: IconCamera,
};

export function TopicIcon({ name, ...props }: IconProps & { name: TopicIconName }) {
  const TopicGlyph = topicIcons[name];
  return <TopicGlyph size={36} stroke={1.25} aria-hidden="true" {...props} />;
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 28.8 28.8" aria-hidden="true" {...props}>
      <path
        d="M6 14.4H22.8M15.6 7.2L22.8 14.4 15.6 21.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PencilIcon(props: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type LevelValue = 1 | 2 | 3;

/**
 * Signal-strength glyph used by the experience cards.
 * `level` bars are "filled"; the rest are muted. Colors come from CSS custom
 * properties on the parent so the selected state can recolor them.
 */
export function LevelBarsIcon({ level, ...props }: IconProps & { level: LevelValue }) {
  const bars = [
    { x: 11, y: 23, h: 7 },
    { x: 18, y: 17, h: 13 },
    { x: 25, y: 11, h: 19 },
  ];
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="level-bars" {...props}>
      <rect width="40" height="40" rx="12" className="level-bars__bg" />
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={b.y}
          width="5"
          height={b.h}
          rx="1.5"
          className="level-bars__bar"
          data-filled={i < level}
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </svg>
  );
}

/* ── Discover ─────────────────────────────────────────────────────────────── */

export function SearchIcon(props: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="10.5" cy="10.5" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14.5 14.5L18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" {...props}>
      <path
        d="M5 3L9 7 5 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" {...props}>
      <path d="M3 1.5L12 7 3 12.5Z" fill="currentColor" />
    </svg>
  );
}

export function PathIcon(props: IconProps) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <circle cx="6" cy="18" r="2.25" />
        <circle cx="18" cy="6" r="2.25" />
        <path d="M8.25 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.75" />
      </g>
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" {...props}>
      <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/* ── Lesson card menu (24px grid, drawn at 18px) ─────────────────────────── */

function MenuSvg({ children, ...props }: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <g {...strokeProps} strokeWidth={1.75}>
        {children}
      </g>
    </svg>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" {...props}>
      <g fill="currentColor">
        <circle cx="10" cy="4.5" r="1.5" />
        <circle cx="10" cy="10" r="1.5" />
        <circle cx="10" cy="15.5" r="1.5" />
      </g>
    </svg>
  );
}

export function BookmarkIcon({ filled, ...props }: IconProps & { filled?: boolean }) {
  return (
    <MenuSvg {...props}>
      <path d="M6.5 4.5h11v15l-5.5-3.75L6.5 19.5z" fill={filled ? 'currentColor' : 'none'} />
    </MenuSvg>
  );
}

export function PlusCircleIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8.5v7M8.5 12h7" />
    </MenuSvg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <path d="M12 4l1.9 5.1L19 11l-5.1 1.9L12 18l-1.9-5.1L5 11l5.1-1.9z" />
    </MenuSvg>
  );
}

export function ShareIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <path d="M12 14.5V4M8 7.5L12 4l4 3.5" />
      <path d="M8.5 10.5H7a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 7 19.5h10a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5h-1.5" />
    </MenuSvg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5l-1 1" />
      <path d="M13.5 10.5a3.5 3.5 0 0 0-5 0L6 13a3.5 3.5 0 0 0 5 5l1-1" />
    </MenuSvg>
  );
}

export function EyeOffIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <path d="M4 4l16 16" />
      <path d="M9.9 6.2A8.9 8.9 0 0 1 12 6c5 0 8 6 8 6a14.6 14.6 0 0 1-2.4 3.2M6.6 7.6C4.9 9 4 12 4 12s3 6 8 6a8 8 0 0 0 3.4-.8" />
      <path d="M10 10.1a2.5 2.5 0 0 0 3.9 3.9" />
    </MenuSvg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <MenuSvg {...props}>
      <path d="M5.5 12.5l4 4 9-9" />
    </MenuSvg>
  );
}
