export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';

export type HarmonyMode =
  | 'balanced'
  | 'analogous'
  | 'complementary'
  | 'triadic'
  | 'split'
  | 'monochromatic'
  | 'pastel'
  | 'deep';

export type VisionMode = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia';

export interface PaletteSwatch {
  id: string;
  hex: string;
  locked: boolean;
}

export type GradientType = 'linear' | 'radial' | 'conic';

export interface GradientStop {
  id: string;
  hex: string;
  position: number; // 0 - 100
  opacity: number; // 0 - 1
}

export interface GradientState {
  type: GradientType;
  angle: number; // 0 - 360
  radialShape: 'circle' | 'ellipse';
  radialPosition: string; // e.g. 'center', 'top left'
  repeating: boolean;
  grain: boolean;
  stops: GradientStop[];
}

export interface SavedPalette {
  id: string;
  name: string;
  colors: string[];
  mode?: HarmonyMode;
  createdAt: string;
}

export interface SavedGradient {
  id: string;
  name: string;
  gradient: GradientState;
  createdAt: string;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export type AppRoute = 'palette' | 'gradient' | 'contrast' | 'guide' | 'saved' | 'notfound';

export type MainTab = Exclude<AppRoute, 'notfound'>;

export type LegalModalType = 'privacy' | 'terms' | 'about' | null;
