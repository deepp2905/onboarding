import { spring as createSpring } from 'motion';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import { PencilIcon } from './icons';
import { Indicator } from './Indicator';
import { easeInOut, itemVariants, spring } from './motion';

/* ────────────────────────────────────────────────────────────────────────────
 * Selection surfaces used by the onboarding flow. Selection is shown by a
 * background colour fade in CSS, keyed off `data-selected`.
 * ──────────────────────────────────────────────────────────────────────────── */

/* ── OptionTile — 96px topic tile with icon + radio ───────────────────────── */

export interface OptionTileProps {
  icon: ReactNode;
  label: string;
  selected: boolean;
  onSelect: () => void;
}

const iconLiftMs = 240;
const iconSettleMs = 340;
const iconReleaseMs = iconLiftMs + iconSettleMs;
const iconRestTransform = 'translateY(0px) scale(1)';
const iconSettle = createSpring({ keyframes: [0, 1], duration: iconSettleMs, bounce: 0 });

export function OptionTile({ icon, label, selected, onSelect }: OptionTileProps) {
  const [iconScope, animateIcon] = useAnimate<HTMLSpanElement>();
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      className="tile"
      data-selected={selected}
      onClick={(event) => {
        onSelect();
        if (!selected && !reduceMotion && event.detail > 0) {
          animateIcon(iconScope.current, {
            transform: [null, 'translateY(-3px) scale(1.025)', iconRestTransform],
          }, {
            duration: iconReleaseMs / 1000,
            times: [0, iconLiftMs / iconReleaseMs, 1],
            ease: [easeInOut, (progress) => iconSettle.next(progress * iconSettleMs).value],
          });
        }
      }}
      variants={itemVariants}
      whileTap={{ scale: 0.97 }}
      transition={spring.snappy}
    >
      <span className="tile__top">
        <span ref={iconScope} className="tile__icon" style={{ transform: iconRestTransform }}>
          {icon}
        </span>
        <Indicator type="radio" checked={selected} />
      </span>
      <span className="tile__label">{label}</span>
    </motion.button>
  );
}

/* ── Chip — pill toggle with a check ──────────────────────────────────────── */

export interface ChipProps {
  label: string;
  selected: boolean;
  onToggle: () => void;
}

export function Chip({ label, selected, onToggle }: ChipProps) {
  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={selected}
      className="chip"
      data-selected={selected}
      onClick={onToggle}
      variants={itemVariants}
      whileTap={{ scale: 0.97 }}
      transition={spring.snappy}
    >
      <span className="chip__label">{label}</span>
      <Indicator type="check" checked={selected} />
    </motion.button>
  );
}

/* ── ChoiceCard — larger card with glyph, serif title and description ───── */

export interface ChoiceCardProps {
  glyph: ReactNode;
  title: string;
  description: string;
  selected: boolean;
  onSelect: () => void;
}

export function ChoiceCard({ glyph, title, description, selected, onSelect }: ChoiceCardProps) {
  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      className="choice"
      data-selected={selected}
      onClick={onSelect}
      variants={itemVariants}
      whileTap={{ scale: 0.97 }}
      transition={spring.snappy}
    >
      <span className="choice__top">
        {glyph}
        <Indicator type="radio" checked={selected} />
      </span>
      <span className="choice__text">
        <span className="choice__title text-heading-2">{title}</span>
        <span className="choice__description text-body-sm">{description}</span>
      </span>
    </motion.button>
  );
}

/* ── InfoCard — summary row with an edit shortcut ─────────────────────────── */

export interface InfoCardProps {
  label: string;
  value: string;
  onEdit: () => void;
}

export function InfoCard({ label, value, onEdit }: InfoCardProps) {
  return (
    <motion.div className="info-card" variants={itemVariants}>
      <span className="info-card__label text-label-md">{label}</span>
      <span className="info-card__value text-heading-3">{value}</span>
      <motion.button
        type="button"
        className="info-card__edit"
        onClick={onEdit}
        aria-label={`Edit ${label.toLowerCase()}`}
        whileTap={{ scale: 0.95 }}
        transition={spring.snappy}
      >
        <PencilIcon />
      </motion.button>
    </motion.div>
  );
}
