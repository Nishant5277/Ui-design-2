import React from 'react';
import {
  Atom,
  FlaskConical,
  BookOpen,
  Pencil,
  Zap,
  Home,
  Layers,
  Globe,
  BarChart2,
  User,
  CloudRain,
  Wind,
  VolumeX,
  Bell,
  BellOff,
  Shield,
  Award,
  Star,
  Link2,
  Settings,
  ArrowLeft,
  ChevronRight,
  Info,
  Play,
  Pause,
  X,
  CheckCircle2,
  XCircle,
  Palette,
  Type,
  Shuffle,
  RotateCcw,
} from 'lucide-react';

export function BinaryMathIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <text
        x="6.2"
        y="10.5"
        fill="currentColor"
        fontSize="7.2"
        fontWeight="800"
        fontFamily="var(--app-font)"
        letterSpacing="0.5"
      >
        01
      </text>
      <text
        x="6.2"
        y="19"
        fill="currentColor"
        fontSize="7.2"
        fontWeight="800"
        fontFamily="var(--app-font)"
        letterSpacing="0.5"
      >
        10
      </text>
    </svg>
  );
}

export function SubjectIcon({ icon, size = 20 }) {
  switch (icon) {
    case 'atom':
      return <Atom size={size} strokeWidth={1.9} />;
    case 'flask':
      return <FlaskConical size={size} strokeWidth={1.9} />;
    case 'binary':
      return <BinaryMathIcon size={size} />;
    case 'book':
      return <BookOpen size={size} strokeWidth={1.9} />;
    default:
      return <BookOpen size={size} strokeWidth={1.9} />;
  }
}

export function SessionIcon({ icon, size = 17 }) {
  switch (icon) {
    case 'zap':
      return <Zap size={size} strokeWidth={1.9} />;
    case 'book':
      return <BookOpen size={size} strokeWidth={1.9} />;
    case 'pencil':
      return <Pencil size={size} strokeWidth={1.9} />;
    default:
      return <Zap size={size} strokeWidth={1.9} />;
  }
}

export function ThemeTriggerButton({ bgHex, onClick }) {
  return (
    <button
      type="button"
      className="theme-trigger-btn"
      onClick={onClick}
      aria-label="Change background color and font style"
      title="Change background color & font style"
    >
      <span className="theme-dot-swatch" style={{ backgroundColor: bgHex }} aria-hidden="true" />
      <span>Aa</span>
    </button>
  );
}

export {
  Zap,
  Atom,
  FlaskConical,
  BookOpen,
  Pencil,
  Home,
  Layers,
  Globe,
  BarChart2,
  User,
  CloudRain,
  Wind,
  VolumeX,
  Bell,
  BellOff,
  Shield,
  Award,
  Star,
  Link2,
  Settings,
  ArrowLeft,
  ChevronRight,
  Info,
  Play,
  Pause,
  X,
  CheckCircle2,
  XCircle,
  Palette,
  Type,
  Shuffle,
  RotateCcw,
};
