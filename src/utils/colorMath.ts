import {
  ColorFormat,
  GradientState,
  GradientStop,
  HarmonyMode,
  HSL,
  PaletteSwatch,
  RGB,
  VisionMode,
} from '../types/color';

export function createId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '').toUpperCase();
  if (/^[0-9A-F]{3}$/.test(cleaned)) {
    return `#${cleaned[0]}${cleaned[0]}${cleaned[1]}${cleaned[1]}${cleaned[2]}${cleaned[2]}`;
  }
  if (/^[0-9A-F]{6}$/.test(cleaned)) {
    return `#${cleaned}`;
  }
  return null;
}

export function hexToRgb(hex: string): RGB {
  const norm = normalizeHex(hex) ?? '#000000';
  const num = parseInt(norm.slice(1), 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / delta + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / delta + 2;
        break;
      default:
        h = (rn - gn) / delta + 4;
        break;
    }
    h *= 60;
  }

  return {
    h: Math.round((h + 360) % 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb({ h, s, l }: HSL): RGB {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const val = Math.round(ln * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

export function hexToHsl(hex: string): HSL {
  return rgbToHsl(hexToRgb(hex));
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function hexToRgbaString(hex: string, opacity = 1): string {
  const { r, g, b } = hexToRgb(hex);
  const alpha = Math.round(clamp(opacity, 0, 1) * 100) / 100;
  if (alpha >= 1) return normalizeHex(hex) ?? hex;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Convert sRGB to approximate CSS OKLCH for modern CSS workflows
export function hexToOklchString(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bVal = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const C = Math.sqrt(a * a + bVal * bVal);
  let H = (Math.atan2(bVal, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${Math.round(H)})`;
}

export function formatColor(hex: string, format: ColorFormat): string {
  const norm = normalizeHex(hex) ?? '#000000';
  switch (format) {
    case 'hex':
      return norm;
    case 'rgb': {
      const { r, g, b } = hexToRgb(norm);
      return `rgb(${r}, ${g}, ${b})`;
    }
    case 'hsl': {
      const { h, s, l } = hexToHsl(norm);
      return `hsl(${h}, ${s}%, ${l}%)`;
    }
    case 'oklch':
      return hexToOklchString(norm);
  }
}

export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = getRelativeLuminance(hexA);
  const l2 = getRelativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function getWcagLabel(ratio: number): {
  level: 'AAA' | 'AA' | 'AA Large' | 'Fail';
  koreanLabel: string;
} {
  if (ratio >= 7) return { level: 'AAA', koreanLabel: 'AAA 통과' };
  if (ratio >= 4.5) return { level: 'AA', koreanLabel: 'AA 통과' };
  if (ratio >= 3) return { level: 'AA Large', koreanLabel: '큰 글씨 AA' };
  return { level: 'Fail', koreanLabel: '미달' };
}

export function getReadableTextColor(bgHex: string): '#141518' | '#FFFFFF' {
  const darkInk = '#141518';
  const whiteInk = '#FFFFFF';
  return getContrastRatio(bgHex, darkInk) >= getContrastRatio(bgHex, whiteInk)
    ? darkInk
    : whiteInk;
}

// Color blindness simulation matrices (Brettel/Viénot approximation)
export function simulateColorVision(hex: string, mode: VisionMode): string {
  if (mode === 'normal') return normalizeHex(hex) ?? hex;
  const { r, g, b } = hexToRgb(hex);

  let matrix: number[];
  switch (mode) {
    case 'protanopia':
      matrix = [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758];
      break;
    case 'deuteranopia':
      matrix = [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7];
      break;
    case 'tritanopia':
      matrix = [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525];
      break;
  }

  return rgbToHex({
    r: r * matrix[0] + g * matrix[1] + b * matrix[2],
    g: r * matrix[3] + g * matrix[4] + b * matrix[5],
    b: r * matrix[6] + g * matrix[7] + b * matrix[8],
  });
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function generateHarmonyHexList(
  count: number,
  mode: HarmonyMode,
  seedHex?: string,
): string[] {
  const baseHsl: HSL = seedHex
    ? hexToHsl(seedHex)
    : {
        h: Math.floor(Math.random() * 360),
        s: Math.floor(randomBetween(45, 78)),
        l: Math.floor(randomBetween(38, 62)),
      };

  const results: string[] = [];

  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    let h = baseHsl.h;
    let s = baseHsl.s;
    let l = baseHsl.l;

    switch (mode) {
      case 'analogous': {
        const offset = (i - Math.floor(count / 2)) * randomBetween(20, 32);
        h = (baseHsl.h + offset + 360) % 360;
        s = clamp(baseHsl.s + (i % 2 === 0 ? 6 : -8), 28, 86);
        l = clamp(24 + t * 56 + randomBetween(-4, 4), 18, 88);
        break;
      }
      case 'complementary': {
        const useComp = i >= Math.ceil(count / 2);
        h = (baseHsl.h + (useComp ? 180 : 0) + randomBetween(-8, 8) + 360) % 360;
        s = clamp(baseHsl.s + (i === 0 ? 4 : randomBetween(-14, 10)), 22, 85);
        l = useComp
          ? clamp(32 + ((i - Math.ceil(count / 2)) / Math.max(1, count - 2)) * 42, 22, 86)
          : clamp(22 + i * 24, 18, 82);
        break;
      }
      case 'triadic': {
        const triadIndex = i % 3;
        h = (baseHsl.h + triadIndex * 120 + randomBetween(-6, 6) + 360) % 360;
        s = clamp(baseHsl.s + randomBetween(-12, 12), 28, 82);
        l = clamp(26 + t * 50 + randomBetween(-6, 6), 20, 84);
        break;
      }
      case 'split': {
        const angles = [0, 150, 210, 12, 195, 345];
        h = (baseHsl.h + angles[i % angles.length] + randomBetween(-5, 5) + 360) % 360;
        s = clamp(baseHsl.s + randomBetween(-10, 8), 25, 84);
        l = clamp(25 + t * 52, 20, 86);
        break;
      }
      case 'monochromatic': {
        h = baseHsl.h;
        s = clamp(baseHsl.s - 10 + (1 - Math.abs(t - 0.5) * 2) * 18, 12, 88);
        l = clamp(16 + t * 72, 14, 92);
        break;
      }
      case 'pastel': {
        h = (baseHsl.h + i * randomBetween(28, 52) + 360) % 360;
        s = clamp(randomBetween(40, 68), 35, 72);
        l = clamp(randomBetween(74, 88), 72, 91);
        break;
      }
      case 'deep': {
        h = (baseHsl.h + i * randomBetween(24, 48) + 360) % 360;
        s = clamp(randomBetween(26, 58), 22, 65);
        l = clamp(14 + t * 34, 12, 54);
        break;
      }
      case 'balanced':
      default: {
        // Editorial curated balance: deep anchor + vivid primary + supporting midtones + soft light
        const stepHue = randomBetween(25, 58);
        if (i === 0) {
          h = baseHsl.h;
          s = clamp(randomBetween(22, 42), 18, 48);
          l = clamp(randomBetween(15, 26), 14, 28);
        } else if (i === count - 1) {
          h = (baseHsl.h + stepHue * 0.5) % 360;
          s = clamp(randomBetween(12, 34), 10, 38);
          l = clamp(randomBetween(85, 94), 82, 95);
        } else {
          h = (baseHsl.h + i * stepHue * (i % 2 === 0 ? 1 : -0.6) + 360) % 360;
          s = clamp(baseHsl.s + randomBetween(-14, 12), 28, 82);
          l = clamp(32 + t * 44 + randomBetween(-6, 6), 28, 76);
        }
        break;
      }
    }

    results.push(hslToHex({ h, s, l }));
  }

  return results;
}

export function regenerateSwatches(
  current: PaletteSwatch[],
  mode: HarmonyMode,
  seedHex?: string,
): PaletteSwatch[] {
  const locked = current.find((s) => s.locked);
  const anchorHex = seedHex ? normalizeHex(seedHex) ?? undefined : locked?.hex;
  const generated = generateHarmonyHexList(current.length, mode, anchorHex);

  return current.map((swatch, idx) =>
    swatch.locked
      ? swatch
      : {
          ...swatch,
          hex: generated[idx],
        },
  );
}

export function sortStops(stops: GradientStop[]): GradientStop[] {
  return [...stops].sort((a, b) => a.position - b.position);
}

export function buildGradientValue(state: GradientState): string {
  const sorted = sortStops(state.stops);
  const stopsStr = sorted
    .map((stop) => `${hexToRgbaString(stop.hex, stop.opacity)} ${Math.round(stop.position)}%`)
    .join(', ');

  if (state.type === 'radial') {
    const fn = state.repeating ? 'repeating-radial-gradient' : 'radial-gradient';
    return `${fn}(${state.radialShape} at ${state.radialPosition}, ${stopsStr})`;
  }

  if (state.type === 'conic') {
    const fn = state.repeating ? 'repeating-conic-gradient' : 'conic-gradient';
    return `${fn}(from ${Math.round(state.angle)}deg at ${state.radialPosition}, ${stopsStr})`;
  }

  const fn = state.repeating ? 'repeating-linear-gradient' : 'linear-gradient';
  return `${fn}(${Math.round(state.angle)}deg, ${stopsStr})`;
}

export function buildGradientCssBlock(
  state: GradientState,
  options: { includeFallback: boolean; multiline: boolean; tailwind: boolean },
): string {
  const value = buildGradientValue(state);
  const firstColor = sortStops(state.stops)[0]?.hex ?? '#000000';

  if (options.tailwind) {
    const compactValue = value.replace(/\s+/g, '_').replace(/,/g, ',');
    return `className="bg-[${compactValue}]"`;
  }

  if (!options.multiline) {
    if (options.includeFallback) {
      return `background-color: ${firstColor}; background-image: ${value};`;
    }
    return `background: ${value};`;
  }

  const sorted = sortStops(state.stops);
  const stopLines = sorted
    .map((s) => `  ${hexToRgbaString(s.hex, s.opacity)} ${Math.round(s.position)}%`)
    .join(',\n');

  let header = `linear-gradient(\n  ${Math.round(state.angle)}deg,`;
  if (state.repeating && state.type === 'linear') {
    header = `repeating-linear-gradient(\n  ${Math.round(state.angle)}deg,`;
  } else if (state.type === 'radial') {
    const fn = state.repeating ? 'repeating-radial-gradient' : 'radial-gradient';
    header = `${fn}(\n  ${state.radialShape} at ${state.radialPosition},`;
  } else if (state.type === 'conic') {
    const fn = state.repeating ? 'repeating-conic-gradient' : 'conic-gradient';
    header = `${fn}(\n  from ${Math.round(state.angle)}deg at ${state.radialPosition},`;
  }

  const fallback = options.includeFallback ? `background-color: ${firstColor};\n` : '';
  return `${fallback}background-image: ${header}\n${stopLines}\n);`;
}

export function getSuggestedColorName(hex: string): string {
  const { h, s, l } = hexToHsl(hex);
  if (l >= 92) return '오프화이트';
  if (l <= 14) return '딥 블랙';
  if (s <= 10) {
    if (l >= 70) return '라이트 그레이';
    if (l >= 40) return '슬레이트 그레이';
    return '차콜 그레이';
  }
  const tone = l >= 72 ? '소프트 ' : l <= 30 ? '딥 ' : '';
  if (h < 18 || h >= 342) return `${tone}레드`;
  if (h < 42) return `${tone}오렌지`;
  if (h < 64) return `${tone}옐로`;
  if (h < 155) return `${tone}그린`;
  if (h < 192) return `${tone}민트`;
  if (h < 228) return `${tone}스카이`;
  if (h < 262) return `${tone}블루`;
  if (h < 305) return `${tone}바이올렛`;
  return `${tone}로즈`;
}
