export const BG_PRESETS = [
  { id: 'cloud', name: 'Cloud', hex: '#F8F9FB' },
  { id: 'sand', name: 'Warm Sand', hex: '#F5EFE6' },
  { id: 'mint', name: 'Mint Mist', hex: '#ECF6F1' },
  { id: 'sky', name: 'Sky Frost', hex: '#ECF2FA' },
  { id: 'lavender', name: 'Lavender', hex: '#F2EEFA' },
  { id: 'blush', name: 'Rose Blush', hex: '#FAEDF1' },
  { id: 'midnight', name: 'Midnight', hex: '#161A20' },
];

export const FONT_PRESETS = [
  {
    id: 'jakarta',
    name: 'Modern Sans',
    sample: 'Plus Jakarta',
    family: "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  {
    id: 'lora',
    name: 'Classic Serif',
    sample: 'Lora Serif',
    family: "'Lora', Georgia, 'Times New Roman', serif",
  },
  {
    id: 'space',
    name: 'Geometric',
    sample: 'Space Grotesk',
    family: "'Space Grotesk', 'Inter', sans-serif",
  },
  {
    id: 'nunito',
    name: 'Soft Rounded',
    sample: 'Nunito',
    family: "'Nunito', 'Plus Jakarta Sans', sans-serif",
  },
  {
    id: 'mono',
    name: 'Tech Mono',
    sample: 'JetBrains Mono',
    family: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
];

export const CUSTOM_FONT_SUGGESTIONS = [
  'Poppins',
  'Playfair Display',
  'Roboto Slab',
  'Fira Code',
  'Georgia',
  'Courier New',
];

const SYSTEM_FONTS = new Set([
  'arial',
  'helvetica',
  'georgia',
  'times new roman',
  'times',
  'courier new',
  'courier',
  'verdana',
  'tahoma',
  'trebuchet ms',
  'segoe ui',
  'system-ui',
  'sans-serif',
  'serif',
  'monospace',
  'cursive',
  'fantasy',
]);

export function loadGoogleFontIfNeeded(fontName) {
  const clean = (fontName || '').trim().replace(/^['"]|['"]$/g, '');
  if (!clean) return;
  if (SYSTEM_FONTS.has(clean.toLowerCase())) return;

  const existing = document.getElementById('custom-google-font');
  const encoded = encodeURIComponent(clean).replace(/%20/g, '+');
  const href = `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600;1,700&display=swap`;

  if (existing) {
    if (existing.getAttribute('href') !== href) {
      existing.setAttribute('href', href);
    }
    return;
  }

  const link = document.createElement('link');
  link.id = 'custom-google-font';
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
  );
}

function mixHex(hexA, hexB, weightB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r * (1 - weightB) + b.r * weightB,
    a.g * (1 - weightB) + b.g * weightB,
    a.b * (1 - weightB) + b.b * weightB
  );
}

function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function buildThemeVars(bgHex, fontConfig) {
  const safeHex = /^#[0-9a-fA-F]{6}$/.test(bgHex) ? bgHex : '#F8F9FB';
  const {
    fontId = 'jakarta',
    customFontFamily = '',
    fontStyle = 'normal',
    letterSpacing = 'normal',
  } = typeof fontConfig === 'string' ? { fontId: fontConfig } : fontConfig || {};

  let resolvedFamily;
  if (fontId === 'custom' && customFontFamily.trim()) {
    const cleaned = customFontFamily.trim().replace(/^['"]|['"]$/g, '');
    resolvedFamily = `'${cleaned}', 'Plus Jakarta Sans', sans-serif`;
  } else {
    const fontObj = FONT_PRESETS.find((f) => f.id === fontId) || FONT_PRESETS[0];
    resolvedFamily = fontObj.family;
  }

  const spacingValue =
    letterSpacing === 'tight' ? '-0.02em' : letterSpacing === 'wide' ? '0.03em' : '0em';

  const isDefaultCloud = safeHex.toUpperCase() === '#F8F9FB';
  const lum = getLuminance(safeHex);
  const isDark = lum < 0.35;

  const baseFontVars = {
    '--app-font': resolvedFamily,
    '--app-font-style': fontStyle === 'italic' ? 'italic' : 'normal',
    '--app-letter-spacing': spacingValue,
  };

  if (isDark) {
    return {
      isDark: true,
      ...baseFontVars,
      '--bg-outer': mixHex(safeHex, '#000000', 0.32),
      '--bg-app': safeHex,
      '--bg-card': mixHex(safeHex, '#ffffff', 0.075),
      '--bg-inset': mixHex(safeHex, '#ffffff', 0.045),
      '--bg-tile': mixHex(safeHex, '#ffffff', 0.11),
      '--bg-nav': mixHex(safeHex, '#000000', 0.12),
      '--bg-subtle-hover': mixHex(safeHex, '#ffffff', 0.13),
      '--border-subtle': 'rgba(255, 255, 255, 0.10)',
      '--border-strong': 'rgba(255, 255, 255, 0.18)',
      '--ink-primary': '#F3F5F8',
      '--ink-charcoal': '#F3F5F8',
      '--ink-on-charcoal': '#161A20',
      '--ink-secondary': '#A7B1BD',
      '--ink-muted': '#7F8A97',
      '--track-ring': 'rgba(255, 255, 255, 0.12)',
      '--track-emerald': 'rgba(0, 181, 120, 0.18)',
      '--bar-light': '#5B6470',
      '--bar-medium': '#8B95A3',
      '--bar-dark': '#F3F5F8',
      '--blue-soft': 'rgba(59, 130, 246, 0.18)',
      '--blue-accent': '#60A5FA',
      '--emerald-soft-bg': 'rgba(0, 181, 120, 0.16)',
      '--emerald-soft-ink': '#34D399',
    };
  }

  return {
    isDark: false,
    ...baseFontVars,
    '--bg-outer': isDefaultCloud ? '#e9edf2' : mixHex(safeHex, '#000000', 0.065),
    '--bg-app': safeHex,
    '--bg-card': isDefaultCloud ? '#ffffff' : mixHex(safeHex, '#ffffff', 0.78),
    '--bg-inset': isDefaultCloud ? '#fafbfc' : mixHex(safeHex, '#ffffff', 0.55),
    '--bg-tile': isDefaultCloud ? '#edf0f4' : mixHex(safeHex, '#000000', 0.055),
    '--bg-nav': isDefaultCloud ? 'rgba(255, 255, 255, 0.96)' : mixHex(safeHex, '#ffffff', 0.72),
    '--bg-subtle-hover': mixHex(safeHex, '#000000', 0.08),
    '--border-subtle': isDefaultCloud ? '#ebedf2' : 'rgba(17, 24, 39, 0.08)',
    '--border-strong': isDefaultCloud ? '#dfe3ea' : 'rgba(17, 24, 39, 0.15)',
    '--ink-primary': '#1d2227',
    '--ink-charcoal': '#282e33',
    '--ink-on-charcoal': '#ffffff',
    '--ink-secondary': '#68707a',
    '--ink-muted': '#8a929c',
    '--track-ring': '#f2f4f7',
    '--track-emerald': '#e6f5ef',
    '--bar-light': '#9aa1aa',
    '--bar-medium': '#6b727b',
    '--bar-dark': '#282e33',
    '--blue-soft': '#eef4ff',
    '--blue-accent': '#146ef5',
    '--emerald-soft-bg': '#e6f7f0',
    '--emerald-soft-ink': '#008c5c',
  };
}
