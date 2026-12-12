import React, { useState } from 'react';
import {
  BAG_ITEM_DEFS,
  type BagItemId,
  getSetPieceIconPath,
  parseGearPieceItemId,
  type SetPieceKey,
} from '../../game/inventory';
import type { ArmorSetTier } from '../../game/progression';
import {
  DIVINE_ELIXIR_ICON_URL,
  getAssetFileName,
  reportAssetFailure,
  resolveAssetUrl,
  TRANSFORM_SCROLL_ICON_URL,
} from '../../config/assetManifest';

interface BagItemIconProps {
  itemId: BagItemId;
  equippedSet?: ArmorSetTier;
  className?: string;
}

const EQUIP_ICON_PIECE: Partial<Record<BagItemId, SetPieceKey>> = {
  knight_helm: 'helm',
  silver_plate_armor: 'armor',
  knight_gauntlets: 'arms',
  knight_greaves: 'boots',
  lion_ring: 'ring',
  aether_pendant: 'neck',
  knight_sword_set: 'sword',
  celestial_bow: 'bow',
};

const RemoteBagIcon: React.FC<{
  logicalPath: string;
  alt?: string;
  className: string;
  fallback?: React.ReactNode;
}> = ({ logicalPath, alt = '', className, fallback }) => {
  const [failed, setFailed] = useState(false);
  const resolved = resolveAssetUrl(logicalPath);

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={resolved}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={false}
      onError={() => {
        reportAssetFailure({
          logicalPath,
          fileName: getAssetFileName(logicalPath),
          url: resolved,
          category: 'image',
          reason: `โหลดไอคอนไอเทม ${getAssetFileName(logicalPath)} ไม่สำเร็จ`,
        });
        setFailed(true);
      }}
      className={`${className} select-none object-contain`}
    />
  );
};

export const BagItemIcon: React.FC<BagItemIconProps> = React.memo(
  ({ itemId, equippedSet = 'lv1', className = 'h-full w-full' }) => {
    const parsedPiece = parseGearPieceItemId(itemId);
    if (parsedPiece) {
      return (
        <RemoteBagIcon
          logicalPath={getSetPieceIconPath(parsedPiece.tier, parsedPiece.piece)}
          className={className}
        />
      );
    }

    const fullSetTier = itemId.startsWith('set_') ? BAG_ITEM_DEFS[itemId]?.setTier : undefined;
    if (fullSetTier) {
      return (
        <RemoteBagIcon
          logicalPath={getSetPieceIconPath(fullSetTier, 'armor')}
          className={className}
        />
      );
    }

    const piece = EQUIP_ICON_PIECE[itemId];
    if (piece) {
      return (
        <RemoteBagIcon
          logicalPath={getSetPieceIconPath(equippedSet, piece)}
          className={className}
        />
      );
    }

    switch (itemId) {
      case 'hp_potion':
        return <RemoteBagIcon logicalPath="/ui/drops/hp-potion.webp" className={className} />;

      case 'exp_potion':
        return <RemoteBagIcon logicalPath="/ui/drops/exp-potion.webp" className={className} />;

      case 'ancient_key':
        return <RemoteBagIcon logicalPath="/ui/drops/ancient-key.webp" className={className} />;

      case 'mana_shard':
        return <RemoteBagIcon logicalPath="/ui/drops/magic-gem.webp" className={className} />;

      case 'magic_scroll':
        return <RemoteBagIcon logicalPath="/ui/drops/magic-scroll.webp" className={className} />;

      case 'warp_scroll':
        return <RemoteBagIcon logicalPath="/ui/drops/warp-scroll.webp" className={className} />;

      case 'transform_scroll':
        return (
          <RemoteBagIcon
            logicalPath={TRANSFORM_SCROLL_ICON_URL}
            alt="ใบคัมภีร์แปลงร่าง"
            className={className}
            fallback={
              <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
                <rect x="10" y="6" width="28" height="36" rx="4" fill="#312e81" stroke="#38bdf8" strokeWidth="2" />
                <path d="M24 12L28 21L36 24L28 27L24 36L20 27L12 24L20 21L24 12Z" fill="#fde047" />
              </svg>
            }
          />
        );

      case 'divine_elixir':
        return (
          <RemoteBagIcon
            logicalPath={DIVINE_ELIXIR_ICON_URL}
            alt="ยาเซราฟิมสวรรค์"
            className={className}
            fallback={
              <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
                <defs>
                  <radialGradient id="elixirGlow" cx="50%" cy="60%" r="50%">
                    <stop offset="0%" stopColor="#e0f2fe" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </radialGradient>
                </defs>
                <path d="M24 4L27 9H21L24 4Z" fill="#fde047" />
                <rect x="19" y="9" width="10" height="4.5" rx="1.2" fill="#d97706" stroke="#fef08a" strokeWidth="1.2" />
                <path
                  d="M20 13.5H28L30 18L37 26.5C38.5 31 35.5 39 24 42C12.5 39 9.5 31 11 26.5L18 18L20 13.5Z"
                  fill="url(#elixirGlow)"
                  stroke="#fef08a"
                  strokeWidth="1.7"
                />
                <path d="M24 22L26 27L31 29L26 31L24 36L22 31L17 29L22 27L24 22Z" fill="#fef9c3" />
              </svg>
            }
          />
        );

      case 'beast_trophy':
        return (
          <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
            <path
              d="M13 13C19 10 27 11 35 17C30 22 29 31 33 40C24 38 17 31 13 13Z"
              fill="#fef3c7"
              stroke="#92400e"
              strokeWidth="1.8"
            />
            <path d="M11 11L19 10L16 18L10 15L11 11Z" fill="#b45309" stroke="#fde68a" strokeWidth="1.2" />
            <path d="M22 19C23 25 25 30 28 35" stroke="#d97706" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          </svg>
        );

      case 'crystal_seal':
        return <RemoteBagIcon logicalPath="/ui/drops/crystal-seal-ore.webp" className={className} />;

      case 'upgrade_stone_normal':
        return <RemoteBagIcon logicalPath="/ui/drops/upgrade-stone-normal.webp" className={className} />;

      case 'upgrade_stone_high':
        return <RemoteBagIcon logicalPath="/ui/drops/upgrade-stone-high.webp" className={className} />;

      case 'upgrade_stone_super':
        return <RemoteBagIcon logicalPath="/ui/drops/upgrade-stone-super.webp" className={className} />;

      case 'mining_gloves':
        return <RemoteBagIcon logicalPath="/ui/drops/mining-gloves.webp" alt="ถุงมือขุดแร่" className={className} />;

      case 'boss_core':
      default:
        return (
          <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="coreGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#7c2d12" />
              </radialGradient>
            </defs>
            <polygon
              points="24,4 32,12 43,16 37,27 40,39 28,37 24,45 20,37 8,39 11,27 5,16 16,12"
              fill="#451a03"
              stroke="#fbbf24"
              strokeWidth="1.5"
            />
            <circle cx="24" cy="24" r="11" fill="url(#coreGrad)" stroke="#fde047" strokeWidth="1.6" />
            <path d="M24 16L27 24L24 32L21 24L24 16Z" fill="#fffbeb" />
          </svg>
        );
    }
  },
);
