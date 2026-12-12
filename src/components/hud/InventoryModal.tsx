import React, { useEffect, useMemo, useState } from 'react';
import { Lock, Sparkles, Shield, Swords } from 'lucide-react';
import {
  BAG_ITEM_DEFS,
  type BagGridEntry,
  type BagItemId,
  buildBagGridEntries,
  type InventoryState,
  makeGearPieceItemId,
  MAX_BAG_SLOTS,
  parseGearPieceItemId,
  PIECE_SLOT_LABEL_TH,
  SET_PIECE_NAMES_TH,
} from '../../game/inventory';
import {
  ARMOR_SET_DEFS,
  ARMOR_SET_ORDER,
  type ArmorSetTier,
  type EquippedGearMap,
  type GearPieceSlot,
  type GearSlotTier,
} from '../../game/progression';
import type { WeaponMode } from '../../game/character';
import { resolveAssetUrl } from '../../config/assetManifest';
import { BagItemIcon } from './BagItemIcon';
import { OrnateModalFrame } from './OrnateModalFrame';

interface EquipSlotLayout {
  slotId: GearPieceSlot;
  leftPct: string;
  topPct: string;
  widthPct: string;
  heightPct: string;
  shortTag?: string;
}

// 8 Independent Equipment Slots aligned inside the artwork's inner frames
const EQUIP_SLOTS: readonly EquipSlotLayout[] = [
  { slotId: 'helm', leftPct: '25.99%', topPct: '26.30%', widthPct: '5.47%', heightPct: '9.44%', shortTag: 'หัว' },
  { slotId: 'arms', leftPct: '14.95%', topPct: '31.30%', widthPct: '4.95%', heightPct: '8.70%', shortTag: 'แขน' },
  { slotId: 'neck', leftPct: '37.40%', topPct: '31.30%', widthPct: '4.90%', heightPct: '8.70%', shortTag: 'สร้อย' },
  { slotId: 'sword', leftPct: '11.15%', topPct: '47.69%', widthPct: '5.00%', heightPct: '8.80%', shortTag: 'ดาบ' },
  { slotId: 'bow', leftPct: '17.76%', topPct: '47.69%', widthPct: '5.05%', heightPct: '8.80%', shortTag: 'ธนู' },
  { slotId: 'armor', leftPct: '26.04%', topPct: '46.67%', widthPct: '5.36%', heightPct: '9.54%', shortTag: 'เกราะ' },
  { slotId: 'boots', leftPct: '26.04%', topPct: '67.87%', widthPct: '5.42%', heightPct: '9.72%', shortTag: 'ขา' },
  { slotId: 'ring', leftPct: '37.34%', topPct: '64.17%', widthPct: '4.95%', heightPct: '8.80%', shortTag: 'แหวน' },
];

const TIER_PILL_LABEL: Record<GearSlotTier, string> = {
  none: 'ปกติ',
  lv1: 'Lv.1',
  lv10: 'Lv.10',
  lv20: 'Lv.20',
  lv30: 'Lv.30',
  lv40: 'Lv.40',
  lv50: 'Lv.50',
};

export interface InventoryModalProps {
  inventory: InventoryState;
  weaponMode: WeaponMode;
  armorEquipped: boolean;
  equippedSet: ArmorSetTier;
  equippedGear: EquippedGearMap;
  isDivine: boolean;
  playerLevel: number;
  playerHp: number;
  playerMaxHp: number;
  playerAtk: number;
  playerDef: number;
  onClose: () => void;
  onUseItem: (itemId: BagItemId) => boolean;
  onEquipArmorSet: (tier: ArmorSetTier) => { ok: boolean; message: string };
  onEquipGearPiece: (piece: GearPieceSlot, tier: GearSlotTier) => { ok: boolean; message: string };
  onToggleArmor: () => void;
  onWeaponModeChange: (mode: WeaponMode) => void;
  onOpenShop: () => void;
}

export const InventoryModal: React.FC<InventoryModalProps> = React.memo(
  ({
    inventory,
    weaponMode,
    armorEquipped,
    equippedSet,
    equippedGear,
    isDivine,
    playerLevel,
    playerHp,
    playerMaxHp,
    playerAtk,
    playerDef,
    onClose,
    onUseItem,
    onEquipArmorSet,
    onEquipGearPiece,
    onToggleArmor,
    onWeaponModeChange,
    onOpenShop,
  }) => {
    const [selectedItemId, setSelectedItemId] = useState<BagItemId>(
      makeGearPieceItemId(
        equippedGear.armor === 'none' ? 'lv1' : equippedGear.armor,
        'armor',
      ),
    );
    const [focusedSlot, setFocusedSlot] = useState<GearPieceSlot | null>('armor');
    const [detailModalItemId, setDetailModalItemId] = useState<BagItemId | null>(null);
    const [actionHint, setActionHint] = useState<string | null>(null);

    useEffect(() => {
      const handleKey = (e: KeyboardEvent) => {
        if (e.code === 'Escape' && detailModalItemId) {
          e.preventDefault();
          e.stopPropagation();
          setDetailModalItemId(null);
          return;
        }
        if (e.code === 'Escape' || e.code === 'KeyB' || e.code === 'KeyI') {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }
      };
      window.addEventListener('keydown', handleKey, true);
      return () => window.removeEventListener('keydown', handleKey, true);
    }, [onClose, detailModalItemId]);

    const bagEntries = useMemo(
      () => buildBagGridEntries(inventory, weaponMode, armorEquipped, equippedSet, equippedGear),
      [inventory, weaponMode, armorEquipped, equippedSet, equippedGear],
    );

    const entryBySlot = useMemo(() => {
      const map = new Map<number, BagGridEntry>();
      for (const entry of bagEntries) {
        map.set(entry.slotIndex, entry);
      }
      return map;
    }, [bagEntries]);

    const selectedDef = BAG_ITEM_DEFS[selectedItemId] ?? BAG_ITEM_DEFS.hp_potion;
    const activeSetDef = ARMOR_SET_DEFS[equippedSet];

    const triggerActionFeedback = (msg: string) => {
      setActionHint(msg);
      window.setTimeout(() => {
        setActionHint((curr) => (curr === msg ? null : curr));
      }, 2400);
    };

    const getOwnedCount = (id: BagItemId): number => {
      const parsed = parseGearPieceItemId(id);
      if (parsed) {
        return inventory.pieceCounts?.[parsed.tier]?.[parsed.piece] ?? 0;
      }
      const setTier = id.startsWith('set_') ? BAG_ITEM_DEFS[id]?.setTier : undefined;
      if (setTier) {
        return inventory.setCounts?.[setTier] ?? 0;
      }
      switch (id) {
        case 'hp_potion':
          return inventory.hpPotions;
        case 'exp_potion':
          return inventory.expPotions;
        case 'divine_elixir':
          return inventory.divineElixirs;
        case 'warp_scroll':
          return inventory.warpScrolls;
        case 'transform_scroll':
          return inventory.transformScrolls;
        case 'ancient_key':
          return inventory.ancientKeys;
        case 'mana_shard':
          return inventory.manaShards;
        case 'magic_scroll':
          return inventory.magicScrolls;
        case 'beast_trophy':
          return inventory.beastTrophies;
        case 'boss_core':
          return inventory.bossCores;
        case 'crystal_seal':
          return inventory.crystalSeals;
        case 'upgrade_stone_normal':
          return inventory.upgradeStonesNormal;
        case 'upgrade_stone_high':
          return inventory.upgradeStonesHigh;
        case 'upgrade_stone_super':
          return inventory.upgradeStonesSuper;
        case 'mining_gloves':
          return inventory.miningGloves + (inventory.miningGloveDurability > 0 ? 1 : 0);
        default:
          return 1;
      }
    };

    const ownsPieceTier = (piece: GearPieceSlot, tier: ArmorSetTier): boolean => {
      const pieceCnt = inventory.pieceCounts?.[tier]?.[piece] ?? 0;
      const fullSetCnt = inventory.setCounts?.[tier] ?? 0;
      return pieceCnt > 0 || fullSetCnt > 0;
    };

    const handleEquipPieceTier = (piece: GearPieceSlot, tier: GearSlotTier) => {
      const res = onEquipGearPiece(piece, tier);
      if (res.ok && tier !== 'none') {
        setSelectedItemId(makeGearPieceItemId(tier, piece));
      }
      triggerActionFeedback(res.message);
    };

    const handlePrimaryAction = (itemId: BagItemId) => {
      const def = BAG_ITEM_DEFS[itemId];
      const parsedPiece = parseGearPieceItemId(itemId);
      if (parsedPiece) {
        const isCurrentlyEquipped = equippedGear[parsedPiece.piece] === parsedPiece.tier;
        if (isCurrentlyEquipped && parsedPiece.piece !== 'sword' && parsedPiece.piece !== 'bow') {
          handleEquipPieceTier(parsedPiece.piece, 'none');
        } else {
          handleEquipPieceTier(parsedPiece.piece, parsedPiece.tier);
          if (parsedPiece.piece === 'sword') onWeaponModeChange('sword');
          if (parsedPiece.piece === 'bow') onWeaponModeChange('bow');
        }
        return;
      }

      const fullSetTier = itemId.startsWith('set_') ? def?.setTier : undefined;
      if (fullSetTier) {
        const res = onEquipArmorSet(fullSetTier);
        triggerActionFeedback(res.message);
        return;
      }
      if (itemId === 'knight_sword_set') {
        onWeaponModeChange('sword');
        const swTier = equippedGear.sword === 'none' ? 'lv1' : equippedGear.sword;
        triggerActionFeedback(`สวมใส่ ${SET_PIECE_NAMES_TH[swTier].sword} แล้ว`);
        return;
      }
      if (itemId === 'celestial_bow') {
        onWeaponModeChange('bow');
        const bwTier = equippedGear.bow === 'none' ? 'lv1' : equippedGear.bow;
        triggerActionFeedback(`สวมใส่ ${SET_PIECE_NAMES_TH[bwTier].bow} แล้ว`);
        return;
      }
      if (
        itemId === 'silver_plate_armor' ||
        itemId === 'knight_helm' ||
        itemId === 'knight_gauntlets' ||
        itemId === 'knight_greaves'
      ) {
        onToggleArmor();
        triggerActionFeedback(
          armorEquipped ? `ถอดชุดเกราะแสดงร่างปกติ` : `สวมใส่เกราะจากอุปกรณ์ที่เลือกแล้ว`,
        );
        return;
      }
      if (itemId === 'hp_potion' || itemId === 'divine_elixir') {
        if (playerHp >= playerMaxHp) {
          triggerActionFeedback('พลังชีวิตเต็ม 100% อยู่แล้ว');
          return;
        }
        const ok = onUseItem(itemId);
        triggerActionFeedback(ok ? `ใช้ ${def.nameTh} ฟื้นฟูพลังชีวิตแล้ว!` : 'ไม่มีไอเทมในกระเป๋า');
        return;
      }
      if (itemId === 'exp_potion' || itemId === 'mana_shard' || itemId === 'magic_scroll' || itemId === 'boss_core') {
        const ok = onUseItem(itemId);
        triggerActionFeedback(ok ? `ใช้ ${def.nameTh} รับ +${def.expValue ?? 0} EXP!` : 'ไม่สามารถใช้ได้ในขณะนี้');
        return;
      }
      if (itemId === 'ancient_key') {
        const ok = onUseItem(itemId);
        triggerActionFeedback(ok ? `ไขขุมทรัพย์รับ +120 ทอง และ +${def.expValue ?? 80} EXP!` : 'ไม่สามารถใช้ได้ในขณะนี้');
        return;
      }
      if (itemId === 'warp_scroll') {
        const ok = onUseItem('warp_scroll');
        triggerActionFeedback(
          ok ? 'กำลังวาร์ปกลับหมู่บ้านสเตมิน่า!' : 'ไม่สามารถใช้ใบวาร์ปได้ในขณะนี้',
        );
        if (ok) onClose();
        return;
      }
      if (itemId === 'transform_scroll') {
        const ok = onUseItem('transform_scroll');
        triggerActionFeedback(
          ok ? 'ใช้ใบคัมภีร์แปลงร่างเทพเซราฟิม (10 นาที)!' : 'ไม่สามารถแปลงร่างได้ (ใบคัมภีร์หมดหรือกำลังแปลงร่าง)',
        );
        if (ok) onClose();
        return;
      }
      if (itemId === 'beast_trophy') {
        onOpenShop();
      }
    };

    const parsedSelectedPiece = parseGearPieceItemId(selectedItemId);
    const activeSlotForSwitch: GearPieceSlot | null =
      focusedSlot ?? parsedSelectedPiece?.piece ?? null;

    const rarityTextClass =
      selectedDef.rarity === 'legendary'
        ? 'text-sky-300'
        : selectedDef.rarity === 'epic'
          ? 'text-amber-300'
          : selectedDef.rarity === 'rare'
            ? 'text-emerald-300'
            : 'text-amber-100';

    const ownedCount = getOwnedCount(selectedItemId);
    const selectedSetTier = selectedDef.setTier;
    const isLevelLockedSet = Boolean(
      selectedSetTier && playerLevel < ARMOR_SET_DEFS[selectedSetTier].requiredLevel,
    );
    const isPieceEquipped = Boolean(
      parsedSelectedPiece && equippedGear[parsedSelectedPiece.piece] === parsedSelectedPiece.tier,
    );
    const isFullSetItem = selectedItemId.startsWith('set_') && selectedSetTier !== undefined;
    const isSelectedSetEquipped = Boolean(
      isFullSetItem && selectedSetTier && armorEquipped && equippedSet === selectedSetTier,
    );

    const canUseSelected = parsedSelectedPiece
      ? isPieceEquipped
        ? parsedSelectedPiece.piece !== 'sword' && parsedSelectedPiece.piece !== 'bow'
        : ownedCount > 0 && !isLevelLockedSet
      : selectedSetTier !== undefined
        ? ownedCount > 0 && !isLevelLockedSet && !isSelectedSetEquipped
        : selectedDef.category === 'equipment' ||
          ((selectedItemId === 'hp_potion' ||
            selectedItemId === 'exp_potion' ||
            selectedItemId === 'divine_elixir' ||
            selectedItemId === 'warp_scroll' ||
            selectedItemId === 'transform_scroll' ||
            selectedItemId === 'ancient_key' ||
            selectedItemId === 'mana_shard' ||
            selectedItemId === 'magic_scroll' ||
            selectedItemId === 'boss_core') &&
            ownedCount > 0) ||
          (selectedItemId === 'beast_trophy' && ownedCount > 0);

    const primaryButtonLabel = parsedSelectedPiece
      ? isPieceEquipped
        ? parsedSelectedPiece.piece === 'sword' || parsedSelectedPiece.piece === 'bow'
          ? 'สวมใส่อยู่'
          : 'ถอดออก'
        : isLevelLockedSet
          ? `ต้องการ Lv.${ARMOR_SET_DEFS[parsedSelectedPiece.tier].requiredLevel}`
          : `สวมใส่${PIECE_SLOT_LABEL_TH[parsedSelectedPiece.piece]}`
      : selectedSetTier
        ? isSelectedSetEquipped
          ? 'กำลังสวมใส่'
          : isLevelLockedSet
            ? `ต้องการ Lv.${ARMOR_SET_DEFS[selectedSetTier].requiredLevel}`
            : 'สวมใส่ทั้งชุด'
        : selectedItemId === 'knight_sword_set'
          ? weaponMode === 'sword'
            ? 'ถือดาบคู่อยู่'
            : 'ถือดาบคู่'
          : selectedItemId === 'celestial_bow'
            ? weaponMode === 'bow'
              ? 'ถือธนูอยู่'
              : 'ถือคันธนู'
            : selectedItemId === 'beast_trophy'
              ? 'ไปร้านค้าเพื่อขาย'
              : selectedItemId === 'warp_scroll'
                ? 'วาร์ปกลับหมู่บ้าน'
                : selectedItemId === 'transform_scroll'
                  ? 'ใช้แปลงร่าง (10 นาที)'
                  : selectedItemId === 'ancient_key'
                    ? 'ใช้เปิดขุมทรัพย์'
                    : selectedItemId === 'exp_potion' ||
                        selectedItemId === 'mana_shard' ||
                        selectedItemId === 'magic_scroll' ||
                        selectedItemId === 'boss_core'
                      ? 'กดใช้รับ EXP'
                      : 'ใช้ฟื้นพลังทันที';

    const slotInspectorName = useMemo(() => {
      if (focusedSlot && equippedGear[focusedSlot] === 'none') {
        return `${PIECE_SLOT_LABEL_TH[focusedSlot]} · ร่างฮีโร่เริ่มต้น`;
      }
      if (parsedSelectedPiece) {
        return SET_PIECE_NAMES_TH[parsedSelectedPiece.tier][parsedSelectedPiece.piece];
      }
      return selectedDef.nameTh;
    }, [focusedSlot, equippedGear, parsedSelectedPiece, selectedDef.nameTh]);

    const availableSlotTiers: GearSlotTier[] =
      activeSlotForSwitch === 'sword' || activeSlotForSwitch === 'bow'
        ? [...ARMOR_SET_ORDER]
        : ['none', ...ARMOR_SET_ORDER];

    return (
      <div
        className="pointer-events-auto fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-2 sm:p-4"
        onPointerDown={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="หน้าต่างกระเป๋าและอุปกรณ์อัศวิน 8 ชิ้น"
      >
        <div
          className="relative aspect-video w-[min(94vw,152dvh)] max-w-[1000px] select-none drop-shadow-[0_22px_48px_rgba(0,0,0,0.95)]"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <img
            src={resolveAssetUrl('/ui/bag-window.webp')}
            alt=""
            draggable={false}
            className="pointer-events-none block h-full w-full select-none object-contain"
          />

          {/* Top-Right Ornate Bronze Close Rosette (X) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างกระเป๋า"
            className="tactile-hud-btn absolute left-[89.5%] top-[11.2%] h-[10.8%] w-[6.2%] rounded-full transition-colors hover:bg-amber-300/20 hover:ring-2 hover:ring-amber-300/65 focus-visible:outline-2 focus-visible:outline-amber-300"
          />

          {/* Left Panel Top: Knight Combat Stats + Visual Armor Toggle (above Helm slot) */}
          <div className="absolute left-[7.8%] top-[18.2%] flex w-[39.4%] items-center justify-between gap-1 rounded border border-amber-500/25 bg-stone-950/85 px-2 py-0.5 text-[clamp(7px,0.92vw,10.5px)] font-bold text-amber-100">
            <span className="flex items-center gap-1 whitespace-nowrap text-amber-300">
              <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Lv.{playerLevel}</span>
              <span
                className="hidden min-[540px]:inline text-[clamp(6.5px,0.85vw,9.5px)]"
                style={{ color: activeSetDef.accentColor }}
              >
                · {activeSetDef.shortName}
              </span>
              {isDivine && <Sparkles className="h-3 w-3 text-sky-300" aria-hidden="true" />}
            </span>
            <span className="whitespace-nowrap tabular-nums text-emerald-200">
              HP {playerHp}/{playerMaxHp}
            </span>
            <span className="whitespace-nowrap tabular-nums text-amber-200">
              ATK {playerAtk} · DEF {playerDef}
            </span>
            <button
              type="button"
              onClick={() => {
                onToggleArmor();
                triggerActionFeedback(
                  armorEquipped ? 'แสดงร่างปกติ (ไม่สวมเกราะ)' : 'เปิดแสดงผลชิ้นเกราะ 3D',
                );
              }}
              className="pointer-events-auto rounded border border-amber-400/45 bg-stone-900 px-1.5 py-0.5 text-[clamp(6.5px,0.78vw,9px)] font-extrabold text-amber-200 hover:brightness-115"
            >
              {armorEquipped ? 'แสดงเกราะ' : 'ร่างปกติ'}
            </button>
          </div>

          {/* Left Panel: 8 Independent Equipment Slots */}
          {EQUIP_SLOTS.map((slot) => {
            const slotTier = equippedGear[slot.slotId];
            const isNone = slotTier === 'none';
            const displayTier: ArmorSetTier = isNone ? 'lv1' : slotTier;
            const pieceItemId = makeGearPieceItemId(displayTier, slot.slotId);
            const isWeaponSlot = slot.slotId === 'sword' || slot.slotId === 'bow';
            const isActiveWeapon =
              (slot.slotId === 'sword' && weaponMode === 'sword') ||
              (slot.slotId === 'bow' && weaponMode === 'bow');
            const selected =
              focusedSlot === slot.slotId ||
              (!focusedSlot && selectedItemId === pieceItemId);
            const pieceName = isNone
              ? `${PIECE_SLOT_LABEL_TH[slot.slotId]} (ยังไม่ได้ใส่)`
              : SET_PIECE_NAMES_TH[displayTier][slot.slotId];
            const slotUpgLv = isNone ? 0 : (inventory.gearUpgradeLevels?.[displayTier]?.[slot.slotId] ?? 0);

            const tierRingClass =
              slotTier === 'lv50'
                ? 'bg-rose-950/65 ring-1 ring-rose-400/80 hover:brightness-115'
                : slotTier === 'lv40'
                  ? 'bg-amber-950/65 ring-1 ring-amber-300/80 hover:brightness-115'
                  : slotTier === 'lv30'
                    ? 'bg-purple-950/60 ring-1 ring-purple-300/75 hover:brightness-115'
                    : slotTier === 'lv20'
                      ? 'bg-sky-950/60 ring-1 ring-sky-300/75 hover:brightness-115'
                      : slotTier === 'lv10'
                        ? 'bg-emerald-950/55 ring-1 ring-emerald-300/65 hover:brightness-115'
                        : 'bg-amber-950/55 hover:bg-amber-400/15';

            const tierTagTextClass =
              slotTier === 'lv50'
                ? 'text-rose-300'
                : slotTier === 'lv40'
                  ? 'text-amber-300'
                  : slotTier === 'lv30'
                    ? 'text-purple-300'
                    : slotTier === 'lv20'
                      ? 'text-sky-300'
                      : slotTier === 'lv10'
                        ? 'text-emerald-300'
                        : isNone
                          ? 'text-stone-400'
                          : 'text-slate-200';

            return (
              <button
                key={slot.slotId}
                type="button"
                onClick={() => {
                  setFocusedSlot(slot.slotId);
                  setSelectedItemId(pieceItemId);
                  if (slot.slotId === 'sword' && weaponMode !== 'sword') {
                    onWeaponModeChange('sword');
                    triggerActionFeedback(`ถือ ${SET_PIECE_NAMES_TH[displayTier].sword}`);
                  } else if (slot.slotId === 'bow' && weaponMode !== 'bow') {
                    onWeaponModeChange('bow');
                    triggerActionFeedback(`ถือ ${SET_PIECE_NAMES_TH[displayTier].bow}`);
                  }
                }}
                aria-label={`${pieceName}`}
                className={`tactile-hud-btn absolute flex items-center justify-center rounded-[2px] p-[0.35%] transition-all ${
                  selected
                    ? 'bg-amber-400/20 ring-2 ring-amber-300'
                    : isWeaponSlot && isActiveWeapon
                      ? 'bg-sky-950/55 ring-1 ring-sky-300/80'
                      : isNone
                        ? 'bg-transparent hover:bg-amber-300/12'
                        : !armorEquipped && !isWeaponSlot && slot.slotId !== 'ring' && slot.slotId !== 'neck'
                          ? 'bg-stone-950/65 opacity-60 grayscale hover:opacity-90'
                          : tierRingClass
                }`}
                style={{
                  left: slot.leftPct,
                  top: slot.topPct,
                  width: slot.widthPct,
                  height: slot.heightPct,
                }}
              >
                {!isNone && (
                  <BagItemIcon
                    itemId={pieceItemId}
                    equippedSet={displayTier}
                    className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
                  />
                )}
                {slotUpgLv > 0 && (
                  <span
                    className={`pointer-events-none absolute right-0 top-0 rounded-bl px-0.5 text-[clamp(5.5px,0.68vw,8px)] font-black leading-tight ${
                      slotUpgLv >= 15
                        ? 'bg-amber-400 text-stone-950'
                        : slotUpgLv >= 13
                          ? 'bg-orange-600 text-white'
                          : slotUpgLv >= 8
                            ? 'bg-sky-500 text-stone-950'
                            : 'bg-stone-900/95 text-amber-200'
                    }`}
                  >
                    +{slotUpgLv}
                  </span>
                )}
                {(!isNone || (isWeaponSlot && isActiveWeapon)) && (
                  <span
                    className={`pointer-events-none absolute bottom-0 right-0 rounded-tl bg-stone-950/92 px-1 text-[clamp(5.5px,0.66vw,8px)] font-extrabold leading-tight ${tierTagTextClass}`}
                  >
                    {isWeaponSlot && isActiveWeapon
                      ? slot.slotId === 'bow'
                        ? 'ใช้'
                        : 'ใช้'
                      : slotTier.replace('lv', '')}
                  </span>
                )}
              </button>
            );
          })}

          {/* Left Panel Lower-Left Open Zone: Selected Piece / Item Inspector (never overlaps slot frames or labels) */}
          <div className="absolute left-[7.6%] top-[63.5%] flex h-[20.2%] w-[17.6%] flex-col justify-between gap-1 rounded-md border border-amber-500/45 bg-stone-950/92 p-1.5 shadow-[inset_0_1px_0_rgba(255,220,140,0.18)]">
            <div className="flex min-w-0 items-center gap-1.5">
              <div className="h-[clamp(20px,2.4vw,28px)] w-[clamp(20px,2.4vw,28px)] shrink-0 rounded border border-amber-400/45 bg-stone-900 p-0.5">
                <BagItemIcon itemId={selectedItemId} equippedSet={equippedSet} />
              </div>
              <div className="min-w-0 flex-1">
                <div className={`truncate text-[clamp(7.5px,0.92vw,10.5px)] font-extrabold leading-tight ${rarityTextClass}`}>
                  {slotInspectorName}
                </div>
                {!focusedSlot && (selectedDef.category !== 'equipment' || selectedSetTier) && (
                  <div className="text-[clamp(6.5px,0.78vw,9px)] tabular-nums text-amber-200/85">
                    จำนวน x{ownedCount}
                  </div>
                )}
              </div>
            </div>

            {activeSlotForSwitch ? (
              <div className="flex flex-wrap items-center gap-0.5">
                {availableSlotTiers.map((tierOption) => {
                  const active = equippedGear[activeSlotForSwitch] === tierOption;
                  const owned =
                    tierOption === 'none' || ownsPieceTier(activeSlotForSwitch, tierOption);
                  const reqLv = tierOption === 'none' ? 1 : ARMOR_SET_DEFS[tierOption].requiredLevel;
                  const lvOk = playerLevel >= reqLv;
                  const enabled = owned && lvOk;

                  return (
                    <button
                      key={tierOption}
                      type="button"
                      disabled={!enabled}
                      onClick={() => handleEquipPieceTier(activeSlotForSwitch, tierOption)}
                      title={
                        !owned
                          ? 'ยังไม่มีชิ้นนี้ในกระเป๋า'
                          : !lvOk
                            ? `กำหนด Lv.${reqLv}+`
                            : TIER_PILL_LABEL[tierOption]
                      }
                      className={`rounded border px-1 py-[1px] text-[clamp(5.8px,0.68vw,8.5px)] font-extrabold leading-tight transition-colors ${
                        active
                          ? tierOption === 'lv50'
                            ? 'border-rose-300 bg-rose-700/85 text-white'
                            : tierOption === 'lv30' || tierOption === 'lv20'
                              ? 'border-sky-300 bg-sky-700/80 text-white'
                              : 'border-amber-300 bg-amber-600/85 text-stone-950'
                          : enabled
                            ? 'border-amber-500/40 bg-stone-900 text-amber-100 hover:border-amber-300'
                            : 'cursor-not-allowed border-stone-700/50 bg-stone-950 text-stone-600'
                      }`}
                    >
                      {TIER_PILL_LABEL[tierOption]}
                    </button>
                  );
                })}
                {actionHint && (
                  <span className="w-full truncate text-[clamp(6px,0.72vw,8.5px)] text-emerald-300">
                    {actionHint}
                  </span>
                )}
              </div>
            ) : (
              <>
                <div className="line-clamp-2 text-[clamp(6.5px,0.78vw,9px)] leading-snug text-amber-100/80">
                  {actionHint ??
                    (selectedItemId === 'mining_gloves' && inventory.miningGloveDurability > 0
                      ? `ทนทาน ${inventory.miningGloveDurability}/100 · ขุดแร่ 3 วิ`
                      : selectedDef.shortEffect)}
                </div>
                <button
                  type="button"
                  disabled={!canUseSelected}
                  onClick={() => handlePrimaryAction(selectedItemId)}
                  className="knight-btn inline-flex w-full shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded border border-amber-300/80 bg-gradient-to-b from-amber-700 to-amber-950 px-1.5 py-0.5 text-[clamp(6.8px,0.82vw,9.5px)] font-extrabold text-amber-100 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {isLevelLockedSet ? (
                    <Lock className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Swords className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{primaryButtonLabel}</span>
                </button>
              </>
            )}
          </div>

          {/* Right Panel Header: 200-Slot Capacity Indicator */}
          <div className="pointer-events-none absolute left-[53.45%] top-[30.6%] flex w-[36.3%] items-center justify-between rounded border border-amber-500/35 bg-stone-950/88 px-2 py-0.5 text-[clamp(6.5px,0.78vw,9.5px)] font-extrabold text-amber-200">
            <span className="tabular-nums">
              ช่องเก็บของ {bagEntries.length}/{MAX_BAG_SLOTS}
            </span>
            <span className="text-amber-200/70">เลื่อนขึ้น-ลงได้</span>
          </div>

          {/* Right Panel: 200-Slot Scrollable (7 columns) Inventory Viewport */}
          <div
            className="bag-scroll pointer-events-auto absolute left-[53.45%] top-[35.5%] h-[45.6%] w-[36.3%] touch-pan-y overflow-y-auto overscroll-contain rounded border border-amber-500/40 bg-[#100d0b]/86 p-[0.65%] shadow-[inset_0_2px_10px_rgba(0,0,0,0.88)]"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={`ตารางช่องเก็บของ ${MAX_BAG_SLOTS} ช่อง แบบเลื่อนได้`}
          >
            <div className="grid grid-cols-7 gap-[clamp(3px,0.42vw,5px)]">
              {Array.from({ length: MAX_BAG_SLOTS }, (_, idx) => {
                const entry = entryBySlot.get(idx);
                const isSelected = entry ? !focusedSlot && selectedItemId === entry.itemId : false;
                const entryDef = entry ? BAG_ITEM_DEFS[entry.itemId] : null;
                const entrySetReq = entryDef?.setTier ? ARMOR_SET_DEFS[entryDef.setTier].requiredLevel : 0;
                const entryLocked = entrySetReq > 0 && playerLevel < entrySetReq;
                const entryParsed = entry ? parseGearPieceItemId(entry.itemId) : null;
                const entryUpgLv = entryParsed
                  ? (inventory.gearUpgradeLevels?.[entryParsed.tier]?.[entryParsed.piece] ?? 0)
                  : 0;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!entry}
                    onClick={() => {
                      if (!entry) return;
                      const parsed = parseGearPieceItemId(entry.itemId);
                      setFocusedSlot(null);
                      setSelectedItemId(entry.itemId);
                      setDetailModalItemId(entry.itemId);
                      if (parsed && entryLocked) {
                        triggerActionFeedback(
                          `${PIECE_SLOT_LABEL_TH[parsed.piece]} กำหนด Lv.${entrySetReq}+ (ปัจจุบัน Lv.${playerLevel})`,
                        );
                      } else if (entryLocked) {
                        triggerActionFeedback(`ชุดนี้กำหนดเลเวล ${entrySetReq}+ (ปัจจุบัน Lv.${playerLevel})`);
                      }
                    }}
                    aria-label={
                      entry
                        ? `${BAG_ITEM_DEFS[entry.itemId]?.nameTh ?? entry.itemId} จำนวน ${entry.count}`
                        : `ช่องเก็บของว่าง ${idx + 1}`
                    }
                    className={`tactile-hud-btn relative flex aspect-square w-full items-center justify-center rounded-[3px] border p-[6%] transition-all ${
                      entry
                        ? isSelected
                          ? 'border-amber-300 bg-amber-300/20 ring-1 ring-amber-300'
                          : entryLocked
                            ? 'border-rose-500/40 bg-stone-900/80 opacity-70 hover:bg-rose-400/15'
                            : 'border-amber-500/35 bg-stone-900/80 hover:border-amber-300/70 hover:bg-amber-300/12'
                        : 'cursor-default border-amber-700/20 bg-stone-950/55'
                    }`}
                  >
                    {entry && (
                      <>
                        <BagItemIcon
                          itemId={entry.itemId}
                          equippedSet={equippedSet}
                          className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                        />
                        {entry.count > 1 && (
                          <span className="font-display pointer-events-none absolute -bottom-0.5 right-0 rounded bg-stone-950/92 px-0.5 text-[clamp(6px,0.75vw,9px)] font-extrabold leading-tight tabular-nums text-amber-100">
                            {entry.count}
                          </span>
                        )}
                        {entryUpgLv > 0 && (
                          <span className="pointer-events-none absolute right-0 top-0 rounded-bl bg-amber-500/95 px-0.5 text-[clamp(5px,0.62vw,7.5px)] font-black text-stone-950">
                            +{entryUpgLv}
                          </span>
                        )}
                        {entry.equipped && (
                          <span className="pointer-events-none absolute left-0 top-0 rounded-br bg-emerald-950/95 px-1 text-[clamp(5px,0.64vw,8px)] font-extrabold text-emerald-300">
                            ใช้
                          </span>
                        )}
                        {entryLocked && (
                          <span className="pointer-events-none absolute bottom-0 left-0 rounded-tr bg-rose-950/95 px-0.5 text-[clamp(5px,0.62vw,7.5px)] font-extrabold text-rose-200">
                            Lv.{entrySetReq}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom-Right Gold Coin Bar Display (aligned inside Gold trough) */}
          <div className="pointer-events-none absolute left-[59.4%] top-[87.6%] flex h-[6.1%] w-[13.0%] items-center justify-end px-2.5">
            <span className="font-display truncate text-[clamp(9px,1.15vw,13.5px)] font-extrabold tabular-nums text-amber-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              {inventory.gold.toLocaleString()}
            </span>
          </div>

          {/* Bottom-Right Cash Currency Bar Display (aligned inside Cash trough) */}
          <div className="pointer-events-none absolute left-[75.5%] top-[87.6%] flex h-[6.1%] w-[12.5%] items-center justify-end px-2.5">
            <span className="font-display truncate text-[clamp(9px,1.15vw,13.5px)] font-extrabold tabular-nums text-emerald-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              0
            </span>
          </div>
        </div>

        {/* Ornate Item Detail Modal on Bag Slot Click */}
        {detailModalItemId && (() => {
          const modalDef = BAG_ITEM_DEFS[detailModalItemId] ?? BAG_ITEM_DEFS.hp_potion;
          const modalParsed = parseGearPieceItemId(detailModalItemId);
          const modalCount = getOwnedCount(detailModalItemId);
          const modalUpgLv = modalParsed
            ? (inventory.gearUpgradeLevels?.[modalParsed.tier]?.[modalParsed.piece] ?? 0)
            : 0;
          const modalSetDef = modalDef.setTier ? ARMOR_SET_DEFS[modalDef.setTier] : null;
          const modalReqLv = modalSetDef?.requiredLevel ?? 1;
          const modalLocked = Boolean(modalSetDef && playerLevel < modalReqLv);
          const modalPieceEquipped = Boolean(
            modalParsed && equippedGear[modalParsed.piece] === modalParsed.tier,
          );
          const modalFullSetEquipped = Boolean(
            detailModalItemId.startsWith('set_') &&
              modalDef.setTier &&
              armorEquipped &&
              equippedSet === modalDef.setTier,
          );
          const modalCanAct = modalParsed
            ? modalPieceEquipped
              ? modalParsed.piece !== 'sword' && modalParsed.piece !== 'bow'
              : modalCount > 0 && !modalLocked
            : modalDef.setTier !== undefined
              ? modalCount > 0 && !modalLocked && !modalFullSetEquipped
              : modalDef.category === 'equipment' ||
                ((detailModalItemId === 'hp_potion' ||
                  detailModalItemId === 'exp_potion' ||
                  detailModalItemId === 'divine_elixir' ||
                  detailModalItemId === 'warp_scroll' ||
                  detailModalItemId === 'transform_scroll' ||
                  detailModalItemId === 'ancient_key' ||
                  detailModalItemId === 'mana_shard' ||
                  detailModalItemId === 'magic_scroll' ||
                  detailModalItemId === 'boss_core') &&
                  modalCount > 0) ||
                (detailModalItemId === 'beast_trophy' && modalCount > 0);
          const modalBtnLabel = modalParsed
            ? modalPieceEquipped
              ? modalParsed.piece === 'sword' || modalParsed.piece === 'bow'
                ? 'สวมใส่อยู่'
                : 'ถอดออก'
              : modalLocked
                ? `ต้องการ Lv.${modalReqLv}`
                : `สวมใส่${PIECE_SLOT_LABEL_TH[modalParsed.piece]}`
            : modalDef.setTier
              ? modalFullSetEquipped
                ? 'กำลังสวมใส่'
                : modalLocked
                  ? `ต้องการ Lv.${modalReqLv}`
                  : 'สวมใส่ทั้งชุด'
              : detailModalItemId === 'transform_scroll'
                ? 'ใช้แปลงร่าง (10 นาที)'
                : detailModalItemId === 'warp_scroll'
                  ? 'วาร์ปกลับหมู่บ้าน'
                  : detailModalItemId === 'beast_trophy'
                    ? 'ไปร้านค้าเพื่อขาย'
                    : detailModalItemId === 'ancient_key'
                      ? 'ใช้เปิดขุมทรัพย์'
                      : detailModalItemId === 'exp_potion' ||
                          detailModalItemId === 'mana_shard' ||
                          detailModalItemId === 'magic_scroll' ||
                          detailModalItemId === 'boss_core'
                        ? 'กดใช้รับ EXP'
                        : 'ใช้งานไอเทม';
          const modalRarityText =
            modalDef.rarity === 'legendary'
              ? 'ตำนาน (Legendary)'
              : modalDef.rarity === 'epic'
                ? 'มหากาพย์ (Epic)'
                : modalDef.rarity === 'rare'
                  ? 'หายาก (Rare)'
                  : 'ทั่วไป (Common)';
          const modalRarityBadge =
            modalDef.rarity === 'legendary'
              ? 'border-sky-400/60 bg-sky-950/75 text-sky-200'
              : modalDef.rarity === 'epic'
                ? 'border-amber-400/60 bg-amber-950/75 text-amber-200'
                : modalDef.rarity === 'rare'
                  ? 'border-emerald-400/60 bg-emerald-950/75 text-emerald-200'
                  : 'border-stone-500/50 bg-stone-900/80 text-stone-200';

          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3"
              onPointerDown={(e) => {
                e.stopPropagation();
                if (e.target === e.currentTarget) setDetailModalItemId(null);
              }}
            >
              <div
                className="w-[min(92vw,420px)]"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <OrnateModalFrame
                  title="รายละเอียดไอเทม"
                  onClose={() => setDetailModalItemId(null)}
                  bodyClassName="px-4 py-3"
                >
                  <div className="space-y-3 text-xs text-amber-100">
                    <div className="flex items-start gap-3 rounded-lg border border-amber-500/35 bg-stone-950/85 p-3">
                      <div className="relative h-16 w-16 shrink-0 rounded-lg border border-amber-400/60 bg-stone-900 p-1.5 shadow-inner">
                        <BagItemIcon itemId={detailModalItemId} equippedSet={equippedSet} />
                        {modalUpgLv > 0 && (
                          <span className="absolute right-0.5 top-0.5 rounded bg-amber-400 px-1 text-[10px] font-black text-stone-950">
                            +{modalUpgLv}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="font-display text-sm font-black leading-snug text-amber-200">
                          {modalParsed
                            ? `${SET_PIECE_NAMES_TH[modalParsed.tier][modalParsed.piece]}${modalUpgLv > 0 ? ` +${modalUpgLv}` : ''}`
                            : modalDef.nameTh}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${modalRarityBadge}`}>
                            {modalRarityText}
                          </span>
                          <span className="rounded border border-amber-500/35 bg-stone-900 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-amber-200">
                            คงเหลือ x{modalCount.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 rounded-lg border border-amber-500/25 bg-stone-950/80 p-3 text-[11px] leading-relaxed text-amber-100/90">
                      <p>{modalDef.shortEffect}</p>
                      {modalSetDef && (
                        <div className="border-t border-amber-500/20 pt-1.5 text-[10.5px] text-sky-200">
                          โบนัสระดับชุด ({modalSetDef.shortName}): HP +{modalSetDef.hpBonus} · DEF +{modalSetDef.defBonus} · ATK ×{modalSetDef.atkMultiplier.toFixed(2)} · ต้องการ Lv.{modalSetDef.requiredLevel}+
                        </div>
                      )}
                      {detailModalItemId === 'mining_gloves' && inventory.miningGloveDurability > 0 && (
                        <div className="text-[10.5px] font-bold text-emerald-300">
                          ความทนทานถุงมือที่สวมอยู่: {inventory.miningGloveDurability}/100
                        </div>
                      )}
                      {typeof modalDef.sellGold === 'number' && (
                        <div className="text-[10.5px] text-amber-300/85">
                          ราคาขายร้านค้าจิปาถะ: {modalDef.sellGold.toLocaleString()} ทอง
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {modalCanAct && (
                        <button
                          type="button"
                          onClick={() => {
                            handlePrimaryAction(detailModalItemId);
                            setDetailModalItemId(null);
                          }}
                          className="knight-btn flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-amber-300/85 bg-gradient-to-b from-amber-600 to-amber-900 px-3 py-2 text-xs font-extrabold text-amber-50 hover:brightness-110"
                        >
                          <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{modalBtnLabel}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDetailModalItemId(null)}
                        className="knight-btn flex-1 rounded-lg border border-amber-500/45 bg-stone-900 px-3 py-2 text-xs font-bold text-amber-200 hover:bg-stone-800"
                      >
                        ปิดหน้าต่าง
                      </button>
                    </div>
                  </div>
                </OrnateModalFrame>
              </div>
            </div>
          );
        })()}
      </div>
    );
  },
);
