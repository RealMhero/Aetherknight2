import * as THREE from 'three';
import {
  clearAssetFailure,
  NAMEPLATE_BANNER_ICON_URL,
  reportAssetFailure,
} from '../config/assetManifest';

export interface BannerNameplateOptions {
  text: string;
  subtitle?: string;
  variant: 'player' | 'remote_player' | 'npc' | 'monster' | 'boss' | 'portal';
  isMaxLevel?: boolean;
  accentHex?: string;
  hpRatio?: number;
}

interface RedrawEntry {
  texture: THREE.CanvasTexture;
  options: BannerNameplateOptions;
}

interface BannerSpriteRegion {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  capFrac: number;
  textCenterOffsetRatio: number;
}

// Measured pixel regions inside the 2688x1512 3805.png banner sheet
const BANNER_SHEET_REGIONS: Record<'standard' | 'royal', BannerSpriteRegion> = {
  // Top-left dark ornate bronze-steel frame (1146x271)
  standard: {
    sx: 124,
    sy: 330,
    sw: 1146,
    sh: 271,
    capFrac: 0.22,
    textCenterOffsetRatio: 0.50,
  },
  // Top-right golden winged royal crest frame (1184x350)
  royal: {
    sx: 1396,
    sy: 259,
    sw: 1184,
    sh: 350,
    capFrac: 0.24,
    textCenterOffsetRatio: 0.56,
  },
};

let cachedBannerImg: HTMLImageElement | null = null;
let cachedBannerObjectUrl: string | null = null;
let bannerLoadStarted = false;
let bannerLoadSucceeded = false;
const activeTextures = new Set<RedrawEntry>();

function notifyAllBannerTextures(): void {
  for (const entry of activeTextures) {
    try {
      const canvas = entry.texture.image as HTMLCanvasElement | undefined;
      if (canvas && canvas instanceof HTMLCanvasElement) {
        paintBannerNameplateCanvas(canvas, entry.options);
        entry.texture.needsUpdate = true;
      }
    } catch {
      // Ignore disposed textures
    }
  }
}

async function fetchBannerViaBlobFallback(): Promise<boolean> {
  if (typeof fetch === 'undefined' || typeof URL === 'undefined') return false;
  try {
    const res = await fetch(NAMEPLATE_BANNER_ICON_URL, {
      mode: 'cors',
      cache: 'reload',
    });
    if (!res.ok) return false;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    return await new Promise<boolean>((resolve) => {
      const blobImg = new Image();
      blobImg.onload = () => {
        if (cachedBannerObjectUrl) {
          URL.revokeObjectURL(cachedBannerObjectUrl);
        }
        cachedBannerObjectUrl = objUrl;
        cachedBannerImg = blobImg;
        bannerLoadSucceeded = true;
        clearAssetFailure(NAMEPLATE_BANNER_ICON_URL);
        notifyAllBannerTextures();
        resolve(true);
      };
      blobImg.onerror = () => {
        URL.revokeObjectURL(objUrl);
        resolve(false);
      };
      blobImg.src = objUrl;
    });
  } catch {
    return false;
  }
}

export function ensureNameplateBannerLoaded(): void {
  if (bannerLoadStarted || typeof Image === 'undefined') return;
  bannerLoadStarted = true;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    cachedBannerImg = img;
    bannerLoadSucceeded = true;
    clearAssetFailure(NAMEPLATE_BANNER_ICON_URL);
    notifyAllBannerTextures();
  };
  img.onerror = () => {
    void fetchBannerViaBlobFallback().then((recovered) => {
      if (recovered) return;
      bannerLoadSucceeded = false;
      reportAssetFailure({
        logicalPath: NAMEPLATE_BANNER_ICON_URL,
        fileName: '3805.png',
        url: NAMEPLATE_BANNER_ICON_URL,
        category: 'image',
        reason: 'โหลดป้ายชื่อ (3805.png) ไม่สำเร็จ — ใช้กรอบลายทองสำรอง',
      });
    });
  };
  img.src = NAMEPLATE_BANNER_ICON_URL;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawCrownIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  const grad = ctx.createLinearGradient(0, -14, 0, 10);
  grad.addColorStop(0, '#fff7cc');
  grad.addColorStop(0.5, '#fbbf24');
  grad.addColorStop(1, '#b45309');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-16, 8);
  ctx.lineTo(-19, -8);
  ctx.lineTo(-8, -1);
  ctx.lineTo(0, -14);
  ctx.lineTo(8, -1);
  ctx.lineTo(19, -8);
  ctx.lineTo(16, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  for (const px of [-18, 0, 18]) {
    const py = px === 0 ? -15 : -9;
    ctx.beginPath();
    ctx.arc(px, py, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawBannerBackdrop3Slice(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  region: BannerSpriteRegion,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
): boolean {
  try {
    const natW = img.naturalWidth || img.width;
    const natH = img.naturalHeight || img.height;
    if (natW <= 16 || natH <= 16) return false;

    const sx = Math.min(natW - 1, Math.max(0, region.sx));
    const sy = Math.min(natH - 1, Math.max(0, region.sy));
    const sw = Math.min(natW - sx, region.sw);
    const sh = Math.min(natH - sy, region.sh);
    if (sw <= 32 || sh <= 32) return false;

    const capSrcW = Math.floor(sw * region.capFrac);
    const midSrcW = sw - capSrcW * 2;
    const idealCapDstW = dh * (capSrcW / sh);
    const capDstW = Math.min(dw * 0.36, Math.max(24, Math.round(idealCapDstW)));
    const midDstW = Math.max(4, dw - capDstW * 2);

    ctx.drawImage(img, sx, sy, capSrcW, sh, dx, dy, capDstW, dh);
    ctx.drawImage(img, sx + capSrcW, sy, midSrcW, sh, dx + capDstW, dy, midDstW, dh);
    ctx.drawImage(img, sx + sw - capSrcW, sy, capSrcW, sh, dx + capDstW + midDstW, dy, capDstW, dh);
    return true;
  } catch {
    return false;
  }
}

export function measureBannerDimensions(options: BannerNameplateOptions): {
  width: number;
  height: number;
} {
  const dummyCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
  const ctx = dummyCanvas?.getContext('2d');
  const mainText = options.text.trim() || 'Knight';
  const hasSubtitle = Boolean(options.subtitle?.trim());
  const hasHp = typeof options.hpRatio === 'number';
  const isMax = Boolean(options.isMaxLevel);

  let measuredMain = mainText.length * 16;
  let measuredSub = (options.subtitle?.trim().length ?? 0) * 12;
  if (ctx) {
    ctx.font = `800 ${isMax ? 30 : 27}px "Noto Sans Thai", "Cinzel", sans-serif`;
    measuredMain = ctx.measureText(mainText).width;
    if (hasSubtitle && options.subtitle) {
      ctx.font = '700 20px "Noto Sans Thai", "Cinzel", sans-serif';
      measuredSub = ctx.measureText(options.subtitle.trim()).width;
    }
  }

  const contentW = Math.max(measuredMain, measuredSub);
  const padX = isMax ? 148 : 118;
  const width = Math.min(760, Math.max(300, Math.ceil(contentW + padX)));
  let height = hasSubtitle ? 124 : 94;
  if (hasHp) height += 22;
  if (isMax) height += 20;
  return { width, height };
}

export function paintBannerNameplateCanvas(
  canvas: HTMLCanvasElement,
  options: BannerNameplateOptions,
): void {
  ensureNameplateBannerLoaded();
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isMax = Boolean(options.isMaxLevel);
  const hasSubtitle = Boolean(options.subtitle?.trim());
  const hasHp = typeof options.hpRatio === 'number';
  const useRoyalFrame = isMax || options.variant === 'boss';
  const region = useRoyalFrame ? BANNER_SHEET_REGIONS.royal : BANNER_SHEET_REGIONS.standard;

  const topOffset = isMax ? 16 : 2;
  const hpReserve = hasHp ? 20 : 0;
  const bannerH = Math.max(60, h - topOffset - hpReserve - 4);
  const bannerX = 6;
  const bannerY = topOffset;
  const bannerW = w - 12;

  let paintedBannerImg = false;
  if (bannerLoadSucceeded && cachedBannerImg) {
    ctx.save();
    if (options.variant === 'boss') {
      ctx.filter = 'hue-rotate(-18deg) saturate(1.28) brightness(1.04)';
    } else if (options.variant === 'portal') {
      ctx.filter = 'hue-rotate(155deg) saturate(1.18) brightness(1.06)';
    } else if (isMax) {
      ctx.filter = 'saturate(1.25) brightness(1.08)';
    }
    paintedBannerImg = drawBannerBackdrop3Slice(
      ctx,
      cachedBannerImg,
      region,
      bannerX,
      bannerY,
      bannerW,
      bannerH,
    );
    ctx.restore();
  }

  if (!paintedBannerImg) {
    // Fallback vector banner only if 3805.png failed or is still downloading
    const bgGrad = ctx.createLinearGradient(0, bannerY, 0, bannerY + bannerH);
    if (isMax) {
      bgGrad.addColorStop(0, 'rgba(69, 26, 3, 0.94)');
      bgGrad.addColorStop(0.5, 'rgba(30, 16, 8, 0.96)');
      bgGrad.addColorStop(1, 'rgba(92, 45, 10, 0.94)');
    } else if (options.variant === 'boss') {
      bgGrad.addColorStop(0, 'rgba(69, 10, 10, 0.92)');
      bgGrad.addColorStop(1, 'rgba(24, 6, 10, 0.95)');
    } else {
      bgGrad.addColorStop(0, 'rgba(15, 23, 42, 0.92)');
      bgGrad.addColorStop(1, 'rgba(9, 13, 24, 0.95)');
    }
    drawRoundedRectPath(ctx, bannerX, bannerY, bannerW, bannerH, 14);
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.lineWidth = isMax ? 3 : 2;
    ctx.strokeStyle =
      isMax
        ? '#fde047'
        : options.accentHex ??
          (options.variant === 'boss'
            ? '#f87171'
            : options.variant === 'npc'
              ? '#fbbf24'
              : options.variant === 'portal'
                ? '#38bdf8'
                : '#cbd5e1');
    ctx.stroke();
    if (isMax) {
      drawCrownIcon(ctx, w / 2, bannerY + 2, 0.72);
    }
  } else if (isMax) {
    drawCrownIcon(ctx, w / 2, bannerY + 4, 0.74);
  }

  const innerPadX = Math.max(36, Math.round(bannerH * 0.44));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const bandMid = bannerY + bannerH * (paintedBannerImg ? region.textCenterOffsetRatio : 0.5);
  const mainCenterY = hasSubtitle ? bandMid - bannerH * 0.14 : bandMid;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.88)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;

  ctx.font = `800 ${isMax ? 28 : 26}px "Noto Sans Thai", "Cinzel", sans-serif`;
  ctx.lineJoin = 'round';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.94)';
  ctx.strokeText(options.text, w / 2, mainCenterY, bannerW - innerPadX * 1.35);

  if (isMax) {
    const textGrad = ctx.createLinearGradient(0, mainCenterY - 14, 0, mainCenterY + 14);
    textGrad.addColorStop(0, '#fffbeb');
    textGrad.addColorStop(0.45, '#fde047');
    textGrad.addColorStop(1, '#f59e0b');
    ctx.fillStyle = textGrad;
  } else if (options.variant === 'boss') {
    ctx.fillStyle = '#fecaca';
  } else if (options.variant === 'npc') {
    ctx.fillStyle = '#fef08a';
  } else if (options.variant === 'portal') {
    ctx.fillStyle = '#bae6fd';
  } else if (options.variant === 'remote_player') {
    ctx.fillStyle = '#e0f2fe';
  } else {
    ctx.fillStyle = '#f8fafc';
  }
  ctx.fillText(options.text, w / 2, mainCenterY, bannerW - innerPadX * 1.35);

  if (hasSubtitle && options.subtitle) {
    const subY = bandMid + bannerH * 0.17;
    ctx.font = '700 18px "Noto Sans Thai", "Cinzel", sans-serif';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.92)';
    ctx.strokeText(options.subtitle, w / 2, subY, bannerW - innerPadX * 1.45);
    ctx.fillStyle = isMax ? '#fde68a' : options.accentHex ?? '#e2e8f0';
    ctx.fillText(options.subtitle, w / 2, subY, bannerW - innerPadX * 1.45);
  }
  ctx.restore();

  if (hasHp) {
    const ratio = Math.max(0, Math.min(1, options.hpRatio ?? 1));
    const barW = Math.max(120, bannerW - 56);
    const barH = 12;
    const barX = (w - barW) / 2;
    const barY = bannerY + bannerH + 4;
    drawRoundedRectPath(ctx, barX, barY, barW, barH, 6);
    ctx.fillStyle = 'rgba(10, 12, 18, 0.88)';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = isMax ? 'rgba(251, 191, 36, 0.7)' : 'rgba(255, 255, 255, 0.35)';
    ctx.stroke();

    if (ratio > 0) {
      drawRoundedRectPath(ctx, barX + 2, barY + 2, Math.max(4, (barW - 4) * ratio), barH - 4, 4);
      const hpGrad = ctx.createLinearGradient(barX, barY, barX + barW, barY);
      if (options.variant === 'boss') {
        hpGrad.addColorStop(0, '#b91c1c');
        hpGrad.addColorStop(1, '#f97316');
      } else if (options.variant === 'monster') {
        hpGrad.addColorStop(0, '#dc2626');
        hpGrad.addColorStop(1, '#fb7185');
      } else {
        hpGrad.addColorStop(0, '#16a34a');
        hpGrad.addColorStop(1, '#4ade80');
      }
      ctx.fillStyle = hpGrad;
      ctx.fill();
    }
  }
}

export function createBannerNameplateTexture(
  options: BannerNameplateOptions,
): {
  canvas: HTMLCanvasElement;
  texture: THREE.CanvasTexture;
  worldWidth: number;
  worldHeight: number;
  update: (next: Partial<BannerNameplateOptions>) => void;
  dispose: () => void;
} {
  const dims = measureBannerDimensions(options);
  const canvas = document.createElement('canvas');
  canvas.width = dims.width;
  canvas.height = dims.height;

  const currentOptions: BannerNameplateOptions = { ...options };
  paintBannerNameplateCanvas(canvas, currentOptions);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const entry: RedrawEntry = { texture, options: currentOptions };
  activeTextures.add(entry);

  const pixelsPerMeter = 128;
  return {
    canvas,
    texture,
    worldWidth: dims.width / pixelsPerMeter,
    worldHeight: dims.height / pixelsPerMeter,
    update: (next: Partial<BannerNameplateOptions>) => {
      Object.assign(currentOptions, next);
      paintBannerNameplateCanvas(canvas, currentOptions);
      texture.needsUpdate = true;
    },
    dispose: () => {
      activeTextures.delete(entry);
      texture.dispose();
    },
  };
}
