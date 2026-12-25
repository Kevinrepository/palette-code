import { GradientState, PaletteSwatch } from '../types/color';
import { getReadableTextColor, hexToRgbaString, sortStops } from './colorMath';

export type PaletteExportFormat = 'css' | 'tailwind' | 'scss' | 'json' | 'svg';

export function exportPaletteCode(
  swatches: PaletteSwatch[],
  format: PaletteExportFormat,
): string {
  const colors = swatches.map((s) => s.hex.toUpperCase());

  switch (format) {
    case 'css':
      return `:root {\n${colors.map((hex, i) => `  --color-${i + 1}: ${hex};`).join('\n')}\n}`;
    case 'tailwind':
      return `@theme {\n${colors.map((hex, i) => `  --color-brand-${i + 1}: ${hex};`).join('\n')}\n}`;
    case 'scss':
      return colors.map((hex, i) => `$color-${i + 1}: ${hex};`).join('\n');
    case 'json':
      return JSON.stringify(
        colors.reduce<Record<string, string>>((acc, hex, i) => {
          acc[`color-${i + 1}`] = hex;
          return acc;
        }, {}),
        null,
        2,
      );
    case 'svg': {
      const width = colors.length * 160;
      const rects = colors
        .map(
          (hex, i) =>
            `  <rect x="${i * 160}" y="0" width="160" height="240" fill="${hex}" />\n  <text x="${i * 160 + 80}" y="218" fill="${getReadableTextColor(hex)}" font-family="monospace" font-size="14" text-anchor="middle">${hex}</text>`,
        )
        .join('\n');
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="240" viewBox="0 0 ${width} 240">\n${rects}\n</svg>`;
    }
  }
}

export function downloadPalettePng(swatches: PaletteSwatch[], filename = 'tintgrid-palette.png'): void {
  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bandWidth = width / swatches.length;
  swatches.forEach((swatch, idx) => {
    const x = idx * bandWidth;
    ctx.fillStyle = swatch.hex;
    ctx.fillRect(x, 0, Math.ceil(bandWidth), height);

    const ink = getReadableTextColor(swatch.hex);
    ctx.fillStyle = ink;
    ctx.font = '600 28px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(swatch.hex.toUpperCase(), x + bandWidth / 2, height - 56);
  });

  // Clean watermark bar
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, height - 30, width, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '500 13px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('TintGrid', width - 20, height - 11);

  triggerCanvasDownload(canvas, filename);
}

export function downloadGradientPng(
  state: GradientState,
  width = 1920,
  height = 1080,
  filename = 'tintgrid-gradient.png',
): void {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sorted = sortStops(state.stops);

  if (state.type === 'radial') {
    const cx = width * 0.5;
    const cy = height * 0.5;
    const radius = Math.max(width, height) * 0.6;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    sorted.forEach((stop) => {
      grad.addColorStop(stop.position / 100, hexToRgbaString(stop.hex, stop.opacity));
    });
    ctx.fillStyle = grad;
  } else if (state.type === 'conic' && typeof ctx.createConicGradient === 'function') {
    const startRad = ((state.angle - 90) * Math.PI) / 180;
    const grad = ctx.createConicGradient(startRad, width * 0.5, height * 0.5);
    sorted.forEach((stop) => {
      grad.addColorStop(stop.position / 100, hexToRgbaString(stop.hex, stop.opacity));
    });
    ctx.fillStyle = grad;
  } else {
    const rad = ((state.angle - 90) * Math.PI) / 180;
    const halfLen = Math.abs(width * Math.cos(rad)) / 2 + Math.abs(height * Math.sin(rad)) / 2;
    const cx = width / 2;
    const cy = height / 2;
    const grad = ctx.createLinearGradient(
      cx - Math.cos(rad) * halfLen,
      cy - Math.sin(rad) * halfLen,
      cx + Math.cos(rad) * halfLen,
      cy + Math.sin(rad) * halfLen,
    );
    sorted.forEach((stop) => {
      grad.addColorStop(stop.position / 100, hexToRgbaString(stop.hex, stop.opacity));
    });
    ctx.fillStyle = grad;
  }

  ctx.fillRect(0, 0, width, height);
  triggerCanvasDownload(canvas, filename);
}

function triggerCanvasDownload(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
