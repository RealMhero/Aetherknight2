export const GITHUB_OWNER = 'RealMhero';
export const GITHUB_REPO = 'atk-th-s1';
export const GITHUB_BRANCH = 'main';

export const GITHUB_RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/${GITHUB_BRANCH}`;
export const JSDELIVR_CDN_BASE = `https://cdn.jsdelivr.net/gh/${GITHUB_OWNER}/${GITHUB_REPO}@${GITHUB_BRANCH}`;

export const TRANSFORM_SCROLL_ICON_URL =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3yJdDTk5ZzPogEnEIddBiGH_hiCNZ37UyoMx6cX7lXddMfPi3erp_-AQB1E8vhv4s41Cs553QJ-QTXd5WnN0T_cqFsLy656-0jrpGq0HCr4xg3W_y8JH1T9HOVEwKyhxrCUyZckmgOI6VsLt_ApCybRuo57rJf0PQwgcIgC9kdejxBwlZyHSs8Y-wh73T/s2304/3806.png';

export const DIVINE_ELIXIR_ICON_URL =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWg2D2L832MK6CXFuiVRdiuQeyX8CO84BqB_lEmA56biqGQgK-l7p5k4Ju7kUHLSqa5E_2uuUp_Ju9cEnekmrT056jpQNUZO59yb38yULCLbMJWJl5VmbPNTTrItU4zENPIoB90KRH6-WERTjH22GQVGps5JsFupTCuNYTMvr7LK9FfuaWMmtg_lMFeLb_/s2048/3804.png';

export const NAMEPLATE_BANNER_ICON_URL =
  'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj5ENgyfILzcC2Hz6nNiWPCvZFwtYjuCfbNUuCe2TAct0wwSzRQx66Yqz6ov0LRQkLBs22To3Kwd06V82PJvj5RDAKSHZsopPIxBfrEfrzTbEtRg1QAN9RvPS6GMP4zrzreUel9vnpAK8R5Z_xBbD_odQczaQSPKNs12VNCoM7qC4pwPUjkwaP1k4zU64dF/s2688/3805.png';

export type AssetCategory = 'model' | 'image' | 'audio';
export type GitHubCdnSource = 'raw' | 'jsdelivr';

export interface AssetManifestEntry {
  logicalPath: string;
  repoPath: string;
  category: AssetCategory;
  label: string;
  approxBytes?: number;
}

export const MODEL_MANIFEST: Record<string, AssetManifestEntry> = {
  '/models/hero-v2.glb': {
    logicalPath: '/models/hero-v2.glb',
    repoPath: 'public/models/hero-v2.glb',
    category: 'model',
    label: 'ตัวละครหลัก (hero-v2.glb)',
    approxBytes: 13427472,
  },
  '/models/setlv1-v1.glb': {
    logicalPath: '/models/setlv1-v1.glb',
    repoPath: 'public/models/setlv1-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.1 (setlv1-v1.glb)',
    approxBytes: 13016756,
  },
  '/models/setlv10-v1.glb': {
    logicalPath: '/models/setlv10-v1.glb',
    repoPath: 'public/models/setlv10-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.10 (setlv10-v1.glb)',
    approxBytes: 16506852,
  },
  '/models/setlv20-v1.glb': {
    logicalPath: '/models/setlv20-v1.glb',
    repoPath: 'public/models/setlv20-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.20 (setlv20-v1.glb)',
    approxBytes: 16679692,
  },
  '/models/setlv30-v1.glb': {
    logicalPath: '/models/setlv30-v1.glb',
    repoPath: 'public/models/setlv30-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.30 (setlv30-v1.glb)',
    approxBytes: 15785916,
  },
  '/models/setlv40-v1.glb': {
    logicalPath: '/models/setlv40-v1.glb',
    repoPath: 'public/models/setlv40-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.40 (setlv40-v1.glb)',
    approxBytes: 20668852,
  },
  '/models/setlv50-v1.glb': {
    logicalPath: '/models/setlv50-v1.glb',
    repoPath: 'public/models/setlv50-v1.glb',
    category: 'model',
    label: 'ชุดเกราะ Lv.50 (setlv50-v1.glb)',
    approxBytes: 18924984,
  },
  '/models/sword1.glb': {
    logicalPath: '/models/sword1.glb',
    repoPath: 'public/models/sword1.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.1 (sword1.glb)',
    approxBytes: 3800000,
  },
  '/models/sword10.glb': {
    logicalPath: '/models/sword10.glb',
    repoPath: 'public/models/sword10.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.10 (sword10.glb)',
    approxBytes: 3800000,
  },
  '/models/sword20.glb': {
    logicalPath: '/models/sword20.glb',
    repoPath: 'public/models/sword20.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.20 (sword20.glb)',
    approxBytes: 3800000,
  },
  '/models/sword30.glb': {
    logicalPath: '/models/sword30.glb',
    repoPath: 'public/models/sword30.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.30 (sword30.glb)',
    approxBytes: 3800000,
  },
  '/models/sword40.glb': {
    logicalPath: '/models/sword40.glb',
    repoPath: 'public/models/sword40.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.40 (sword40.glb)',
    approxBytes: 3800000,
  },
  '/models/sword50.glb': {
    logicalPath: '/models/sword50.glb',
    repoPath: 'public/models/sword50.glb',
    category: 'model',
    label: 'ดาบคู่ Lv.50 (sword50.glb)',
    approxBytes: 3800000,
  },
  '/models/aura-v1.glb': {
    logicalPath: '/models/aura-v1.glb',
    repoPath: 'public/models/aura-v1.glb',
    category: 'model',
    label: 'ร่างแปลงเทพเซราฟิม (aura-v1.glb)',
    approxBytes: 3672184,
  },
  '/models/flyaura-v1.glb': {
    logicalPath: '/models/flyaura-v1.glb',
    repoPath: 'public/models/flyaura-v1.glb',
    category: 'model',
    label: 'ปีกเทพเซราฟิม (flyaura-v1.glb)',
    approxBytes: 3134428,
  },
  '/models/swordaura.glb': {
    logicalPath: '/models/swordaura.glb',
    repoPath: 'public/models/swordaura.glb',
    category: 'model',
    label: 'ดาบออร่าแปลงร่าง (swordaura.glb)',
    approxBytes: 15322404,
  },
  '/models/bowaura.glb': {
    logicalPath: '/models/bowaura.glb',
    repoPath: 'public/models/bowaura.glb',
    category: 'model',
    label: 'ธนูออร่าแปลงร่าง (bowaura.glb)',
    approxBytes: 21838412,
  },
  '/models/npc1-v1.glb': {
    logicalPath: '/models/npc1-v1.glb',
    repoPath: 'public/models/npc1-v1.glb',
    category: 'model',
    label: 'NPC ช่างตีเหล็ก (npc1-v1.glb)',
    approxBytes: 15165852,
  },
  '/models/npc2-v1.glb': {
    logicalPath: '/models/npc2-v1.glb',
    repoPath: 'public/models/npc2-v1.glb',
    category: 'model',
    label: 'NPC ร้านขายของ (npc2-v1.glb)',
    approxBytes: 20545812,
  },
  '/models/npc3-v1.glb': {
    logicalPath: '/models/npc3-v1.glb',
    repoPath: 'public/models/npc3-v1.glb',
    category: 'model',
    label: 'NPC มาสเตอร์สกิล (npc3-v1.glb)',
    approxBytes: 18438940,
  },
  '/models/npc4-v1.glb': {
    logicalPath: '/models/npc4-v1.glb',
    repoPath: 'public/models/npc4-v1.glb',
    category: 'model',
    label: 'NPC หัวหน้าหมู่บ้าน (npc4-v1.glb)',
    approxBytes: 17455508,
  },
  '/models/npcyam-v1.glb': {
    logicalPath: '/models/npcyam-v1.glb',
    repoPath: 'public/models/npcyam-v1.glb',
    category: 'model',
    label: 'ทหารยามประจำหมู่บ้าน (npcyam-v1.glb)',
    approxBytes: 13892124,
  },
  '/models/tonmai1-v1.glb': {
    logicalPath: '/models/tonmai1-v1.glb',
    repoPath: 'public/models/tonmai1-v1.glb',
    category: 'model',
    label: 'ต้นไม้ 3 มิติ (tonmai1-v1.glb)',
    approxBytes: 1975948,
  },
  '/models/mon3.glb': {
    logicalPath: '/models/mon3.glb',
    repoPath: 'public/models/mon3.glb',
    category: 'model',
    label: 'กวางป่า Lv.3 (mon3.glb)',
    approxBytes: 23672476,
  },
  '/models/mon6-v1.glb': {
    logicalPath: '/models/mon6-v1.glb',
    repoPath: 'public/models/mon6-v1.glb',
    category: 'model',
    label: 'หมาป่าทมิฬ Lv.6 (mon6-v1.glb)',
    approxBytes: 7291416,
  },
  '/models/mon11-v1.glb': {
    logicalPath: '/models/mon11-v1.glb',
    repoPath: 'public/models/mon11-v1.glb',
    category: 'model',
    label: 'หมีเกราะเหล็ก Lv.11 (mon11-v1.glb)',
    approxBytes: 7883880,
  },
  '/models/boss15.glb': {
    logicalPath: '/models/boss15.glb',
    repoPath: 'public/models/boss15.glb',
    category: 'model',
    label: 'บอสเสือดำปีศาจ Lv.18 (boss15.glb)',
    approxBytes: 22156860,
  },
  '/models/mon20-v1.glb': {
    logicalPath: '/models/mon20-v1.glb',
    repoPath: 'public/models/mon20-v1.glb',
    category: 'model',
    label: 'ค้างคาวปีศาจ Lv.20 (mon20-v1.glb)',
    approxBytes: 18389588,
  },
  '/models/mon24-v1.glb': {
    logicalPath: '/models/mon24-v1.glb',
    repoPath: 'public/models/mon24-v1.glb',
    category: 'model',
    label: 'แมงมุมยักษ์ Lv.24 (mon24-v1.glb)',
    approxBytes: 12628756,
  },
  '/models/mon27-v1.glb': {
    logicalPath: '/models/mon27-v1.glb',
    repoPath: 'public/models/mon27-v1.glb',
    category: 'model',
    label: 'อสรพิษปีศาจ Lv.27 (mon27-v1.glb)',
    approxBytes: 14362116,
  },
  '/models/boss31-v1.glb': {
    logicalPath: '/models/boss31-v1.glb',
    repoPath: 'public/models/boss31-v1.glb',
    category: 'model',
    label: 'บอสหนอนยักษ์ปีศาจ Lv.31 (boss31-v1.glb)',
    approxBytes: 18518188,
  },
  '/models/mon33-v1.glb': {
    logicalPath: '/models/mon33-v1.glb',
    repoPath: 'public/models/mon33-v1.glb',
    category: 'model',
    label: 'นักรบโครงกระดูก Lv.33 (mon33-v1.glb)',
    approxBytes: 18002972,
  },
  '/models/mon37-v1.glb': {
    logicalPath: '/models/mon37-v1.glb',
    repoPath: 'public/models/mon37-v1.glb',
    category: 'model',
    label: 'หมอผีวิญญาณอเวจี Lv.37 (mon37-v1.glb)',
    approxBytes: 20468836,
  },
  '/models/mon44-v1.glb': {
    logicalPath: '/models/mon44-v1.glb',
    repoPath: 'public/models/mon44-v1.glb',
    category: 'model',
    label: 'ภูตวิญญาณแค้น Lv.44 (mon44-v1.glb)',
    approxBytes: 19823940,
  },
  '/models/boss50-v1.glb': {
    logicalPath: '/models/boss50-v1.glb',
    repoPath: 'public/models/boss50-v1.glb',
    category: 'model',
    label: 'บอสปีศาจยักษ์แดง Lv.50 (boss50-v1.glb)',
    approxBytes: 20817364,
  },
};

export const MODEL_PATH_ALIASES: Record<string, string> = {
  '/models/monlv37-v1.glb': 'public/models/mon37-v1.glb',
};

const UI_IMAGE_LOGICAL_PATHS: readonly string[] = [
  '/src/assets/images/aetherknight_hero_bg_1796748597484.jpg',
  '/src/assets/images/aetherknight_logo_1796748595418.jpg',
  '/src/assets/images/map_scene_village_1796758157907.jpg',
  '/src/assets/images/map_scene_heaven_forest_1796758157903.jpg',
  '/src/assets/images/map_scene_demon_cave_1796758158653.jpg',
  '/src/assets/images/map_scene_ghost_wasteland_1796758157629.jpg',
  '/favicon.ico',
  '/ui/home-logo.webp',
  '/ui/player-frame.webp',
  '/ui/boss-frame.webp',
  '/ui/btn-attack.webp',
  '/ui/btn-bow-attack.webp',
  '/ui/btn-jump.webp',
  '/ui/btn-slide.webp',
  '/ui/btn-transform.webp',
  '/ui/btn-dual-sword.webp',
  '/ui/btn-bow.webp',
  '/ui/btn-sword-shield.webp',
  '/ui/btn-potion.webp',
  '/ui/drops/chest-open.webp',
  '/ui/drops/chest-closed.webp',
  '/ui/drops/gold-pile-large.webp',
  '/ui/drops/gold-stack.webp',
  '/ui/drops/gold-pile-small.webp',
  '/ui/drops/gold-coin.webp',
  '/ui/drops/hp-potion.webp',
  '/ui/drops/exp-potion.webp',
  '/ui/drops/warp-scroll.webp',
  '/ui/drops/ancient-key.webp',
  '/ui/drops/magic-gem.webp',
  '/ui/drops/magic-scroll.webp',
  '/ui/drops/crystal-seal-ore.webp',
  '/ui/drops/upgrade-stone-normal.webp',
  '/ui/drops/upgrade-stone-high.webp',
  '/ui/drops/upgrade-stone-super.webp',
  '/ui/drops/mining-gloves.webp',
  '/ui/gear-btn.webp',
  '/ui/menu-bag.webp',
  '/ui/menu-knight.webp',
  '/ui/menu-skills.webp',
  '/ui/menu-quests.webp',
  '/ui/menu-shop.webp',
  '/ui/menu-rank.webp',
  '/ui/bag-window.webp',
  '/ui/joystick-base.webp',
  '/ui/joystick-knob.webp',
  '/ui/skills-rack.webp',
  '/ui/scroll-tab.webp',
  '/ui/modal-top.webp',
  '/ui/modal-mid.webp',
  '/ui/modal-bot.webp',
  '/ui/skills/normal_sword_1.webp',
  '/ui/skills/normal_sword_2.webp',
  '/ui/skills/normal_sword_3.webp',
  '/ui/skills/normal_sword_4.webp',
  '/ui/skills/normal_bow_1.webp',
  '/ui/skills/normal_bow_2.webp',
  '/ui/skills/normal_bow_3.webp',
  '/ui/skills/normal_bow_4.webp',
  '/ui/skills/seraph_sword_1.webp',
  '/ui/skills/seraph_sword_2.webp',
  '/ui/skills/seraph_sword_3.webp',
  '/ui/skills/seraph_sword_4.webp',
  '/ui/skills/seraph_bow_1.webp',
  '/ui/skills/seraph_bow_2.webp',
  '/ui/skills/seraph_bow_3.webp',
  '/ui/skills/seraph_bow_4.webp',
  '/ui/sets/lv1_helm.webp',
  '/ui/sets/lv1_armor.webp',
  '/ui/sets/lv1_arms.webp',
  '/ui/sets/lv1_boots.webp',
  '/ui/sets/lv10_helm.webp',
  '/ui/sets/lv10_armor.webp',
  '/ui/sets/lv10_arms.webp',
  '/ui/sets/lv10_boots.webp',
  '/ui/sets/lv20_helm.webp',
  '/ui/sets/lv20_armor.webp',
  '/ui/sets/lv20_arms.webp',
  '/ui/sets/lv20_boots.webp',
  '/ui/sets/lv30_helm.webp',
  '/ui/sets/lv30_armor.webp',
  '/ui/sets/lv30_arms.webp',
  '/ui/sets/lv30_boots.webp',
  '/ui/sets/lv40_helm.webp',
  '/ui/sets/lv40_armor.webp',
  '/ui/sets/lv40_arms.webp',
  '/ui/sets/lv40_boots.webp',
  '/ui/sets/lv50_helm.webp',
  '/ui/sets/lv50_armor.webp',
  '/ui/sets/lv50_arms.webp',
  '/ui/sets/lv50_boots.webp',
  '/ui/sets/starter_ring.webp',
  '/ui/sets/starter_neck.webp',
  '/ui/sets/starter_sword.webp',
  '/ui/sets/starter_bow.webp',
  '/ui/sets/kings1_ring.webp',
  '/ui/sets/kings1_neck.webp',
  '/ui/sets/kings1_sword.webp',
  '/ui/sets/kings1_bow.webp',
  '/ui/sets/kings2_ring.webp',
  '/ui/sets/kings2_neck.webp',
  '/ui/sets/kings2_sword.webp',
  '/ui/sets/kings2_bow.webp',
];

function mapLogicalPathToRepoPath(logicalPath: string): string {
  const clean = logicalPath.startsWith('/') ? logicalPath : `/${logicalPath}`;
  if (MODEL_PATH_ALIASES[clean]) {
    return MODEL_PATH_ALIASES[clean];
  }
  const modelEntry = MODEL_MANIFEST[clean];
  if (modelEntry) return modelEntry.repoPath;
  if (clean.startsWith('/src/')) {
    return clean.slice(1);
  }
  if (clean.startsWith('/public/')) {
    return clean.slice(1);
  }
  if (clean === '/favicon.ico') {
    return 'public/favicon.ico';
  }
  if (clean.startsWith('/ui/') || clean.startsWith('/models/') || clean.startsWith('/audio/') || clean.startsWith('/assets/')) {
    return `public${clean}`;
  }
  return clean.slice(1);
}

export const IMAGE_MANIFEST: Record<string, AssetManifestEntry> = UI_IMAGE_LOGICAL_PATHS.reduce(
  (acc, logicalPath) => {
    acc[logicalPath] = {
      logicalPath,
      repoPath: mapLogicalPathToRepoPath(logicalPath),
      category: 'image',
      label: getAssetFileName(logicalPath),
    };
    return acc;
  },
  {} as Record<string, AssetManifestEntry>,
);

/**
 * Sound effects currently use Web Audio API procedural synthesis in audio.ts,
 * with this centralized manifest ready for any external .mp3/.ogg/.wav tracks hosted on GitHub.
 */
export const AUDIO_MANIFEST: Record<string, AssetManifestEntry> = {};

export const ALL_PRELOAD_IMAGE_PATHS: readonly string[] = [
  ...UI_IMAGE_LOGICAL_PATHS.filter((p) => p !== '/favicon.ico' && p !== '/src/assets/images/aetherknight_logo_1796748595418.jpg'),
  TRANSFORM_SCROLL_ICON_URL,
  DIVINE_ELIXIR_ICON_URL,
  NAMEPLATE_BANNER_ICON_URL,
];

export const LEGACY_LOCAL_HEAVY_PATHS: readonly string[] = [
  'public/models/',
  'public/ui/',
  'src/assets/images/',
  'public/assets/',
  'public/favicon.ico',
];

export function toGitHubRawUrl(repoPath: string): string {
  const clean = repoPath.replace(/^\/+/, '');
  return `${GITHUB_RAW_BASE}/${clean}`;
}

export function toJsDelivrUrl(repoPath: string): string {
  const clean = repoPath.replace(/^\/+/, '');
  return `${JSDELIVR_CDN_BASE}/${clean}`;
}

export function getAssetFileName(pathOrUrl: string): string {
  const clean = pathOrUrl.split('?')[0].split('#')[0];
  const parts = clean.split('/').filter(Boolean);
  return parts[parts.length - 1] ?? pathOrUrl;
}

export function resolveAssetUrl(
  logicalPath: string,
  source: GitHubCdnSource = 'raw',
): string {
  if (!logicalPath) return '';
  if (
    logicalPath.startsWith('https://') ||
    logicalPath.startsWith('http://') ||
    logicalPath.startsWith('data:') ||
    logicalPath.startsWith('blob:')
  ) {
    return logicalPath;
  }
  const repoPath =
    AUDIO_MANIFEST[logicalPath]?.repoPath ??
    IMAGE_MANIFEST[logicalPath]?.repoPath ??
    MODEL_MANIFEST[logicalPath]?.repoPath ??
    mapLogicalPathToRepoPath(logicalPath);
  return source === 'jsdelivr' ? toJsDelivrUrl(repoPath) : toGitHubRawUrl(repoPath);
}

export function getAssetCandidateUrls(logicalPath: string): string[] {
  if (!logicalPath) return [];
  if (
    logicalPath.startsWith('https://') ||
    logicalPath.startsWith('http://') ||
    logicalPath.startsWith('data:') ||
    logicalPath.startsWith('blob:')
  ) {
    return [logicalPath];
  }
  const rawUrl = resolveAssetUrl(logicalPath, 'raw');
  const cdnUrl = resolveAssetUrl(logicalPath, 'jsdelivr');
  return rawUrl === cdnUrl ? [rawUrl] : [rawUrl, cdnUrl];
}

export interface AssetLoadFailure {
  logicalPath: string;
  fileName: string;
  url: string;
  category: AssetCategory;
  reason: string;
  timestamp: number;
}

const failureMap = new Map<string, AssetLoadFailure>();
const failureListeners = new Set<(failures: AssetLoadFailure[]) => void>();

function emitFailures(): void {
  const list = getAssetFailures();
  for (const listener of failureListeners) {
    try {
      listener(list);
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function reportAssetFailure(params: {
  logicalPath: string;
  url: string;
  category: AssetCategory;
  reason: string;
  fileName?: string;
}): void {
  const fileName = params.fileName || getAssetFileName(params.logicalPath || params.url);
  failureMap.set(params.logicalPath, {
    logicalPath: params.logicalPath,
    fileName,
    url: params.url,
    category: params.category,
    reason: params.reason || 'Unknown loading error',
    timestamp: Date.now(),
  });
  emitFailures();
}

export function clearAssetFailure(logicalPath: string): void {
  if (failureMap.delete(logicalPath)) {
    emitFailures();
  }
}

export function clearAllAssetFailures(): void {
  if (failureMap.size > 0) {
    failureMap.clear();
    emitFailures();
  }
}

export function getAssetFailures(): AssetLoadFailure[] {
  return Array.from(failureMap.values()).sort((a, b) => b.timestamp - a.timestamp);
}

export function subscribeAssetFailures(
  listener: (failures: AssetLoadFailure[]) => void,
): () => void {
  failureListeners.add(listener);
  listener(getAssetFailures());
  return () => {
    failureListeners.delete(listener);
  };
}

export async function preloadImageWithFallback(
  logicalPath: string,
  options?: { forceReload?: boolean; timeoutMs?: number; crossOrigin?: boolean },
): Promise<{ ok: boolean; url: string; reason?: string }> {
  const candidates = getAssetCandidateUrls(logicalPath);
  const timeoutMs = options?.timeoutMs ?? 8000;
  let lastReason = 'ไม่สามารถโหลดรูปภาพได้';

  for (const url of candidates) {
    if (options?.forceReload) {
      try {
        await fetch(url, { cache: 'reload' });
      } catch {
        // Ignore cache bust failure and continue with Image decode
      }
    }
    const result = await new Promise<{ ok: boolean; reason?: string }>((resolve) => {
      let settled = false;
      const finish = (ok: boolean, reason?: string) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve({ ok, reason });
      };
      const timer = setTimeout(() => {
        finish(false, `หมดเวลาโหลด (${Math.round(timeoutMs / 1000)}s)`);
      }, timeoutMs);

      const img = new Image();
      if (options?.crossOrigin) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {}).finally(() => finish(true));
        } else {
          finish(true);
        }
      };
      img.onerror = () => {
        finish(false, `โหลดรูปภาพจากเซิร์ฟเวอร์ไม่สำเร็จ (${url})`);
      };
      img.src = url;
    });

    if (result.ok) {
      clearAssetFailure(logicalPath);
      return { ok: true, url };
    }
    lastReason = result.reason ?? lastReason;
  }

  reportAssetFailure({
    logicalPath,
    url: candidates[0] ?? logicalPath,
    category: 'image',
    reason: lastReason,
  });
  return { ok: false, url: candidates[0] ?? logicalPath, reason: lastReason };
}
