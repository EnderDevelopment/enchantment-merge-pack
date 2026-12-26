import { world, system, EquipmentSlot } from "@minecraft/server";

// Groups of enchantments that normally conflict with each other.
const CONFLICT_GROUPS = [
  ["protection", "fire_protection", "blast_protection", "projectile_protection"],
  ["sharpness", "smite", "bane_of_arthropods"],
  ["depth_strider", "frost_walker"],
  ["infinity", "mending"],
  ["fortune", "silk_touch"],
  ["loyalty", "riptide"],
  ["channeling", "riptide"],
  ["multishot", "piercing"]
];

const CATALYST_ID = "minecraft:amethyst_shard";

function mergeEnchantments(player, targetItem, equipment, slot) {
  const enchantable = targetItem.getComponent("minecraft:enchantable");
  if (!enchantable) {
    player.sendMessage("§7That item cannot hold enchantments.");
    return;
  }

  let enchantments = enchantable.getEnchantments();
  if (enchantments.length === 0) {
    player.sendMessage("§7That item has no enchantments to merge.");
    return;
  }

  const nameOf = (enchant) => enchant.type.id;
  let changed = false;

  for (const group of CONFLICT_GROUPS) {
    const present = enchantments.filter((e) => group.includes(nameOf(e)));
    if (present.length < 2) continue;

    // Keep the strongest one; each absorbed conflict adds +1 level (capped).
    const keep = present.reduce((a, b) => (b.level > a.level ? b : a));
    let newLevel = keep.level + (present.length - 1);
    const maxLevel = keep.type.maxLevel ?? newLevel;
    if (newLevel > maxLevel) newLevel = maxLevel;

    // Remove the conflicting enchantments, then raise the kept one.
    enchantments = enchantments.filter((e) => !present.includes(e));
    keep.level = newLevel;
    enchantments.push(keep);
    changed = true;

    const removed = present
      .filter((e) => e !== keep)
      .map((e) => nameOf(e))
      .join(", ");
    player.sendMessage(
      `§bMerged: §fremoved §e${removed}§f, kept §a${nameOf(keep)} ${newLevel}§f.`
    );
  }

  if (!changed) {
    player.sendMessage("§7No conflicting enchantments found on that item.");
    return;
  }

  enchantable.setEnchantments(enchantments);
  equipment.setEquipment(slot, targetItem);
  player.sendMessage("§aConflicting enchantments merged!");
}

world.beforeEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const usedItem = event.itemStack;

  if (!player.isSneaking || usedItem?.typeId !== CATALYST_ID) return;

  event.cancel = true;

  system.run(() => {
    const equipment = player.getComponent("minecraft:equippable");
    if (!equipment) return;

    // The catalyst is the used item; the merge target is the item in the other hand.
    const mainhand = equipment.getEquipment(EquipmentSlot.Mainhand);
    const offhand = equipment.getEquipment(EquipmentSlot.Offhand);

    let target = null;
    let slot = null;
    if (mainhand && mainhand.typeId !== CATALYST_ID) {
      target = mainhand;
      slot = EquipmentSlot.Mainhand;
    } else if (offhand && offhand.typeId !== CATALYST_ID) {
      target = offhand;
      slot = EquipmentSlot.Offhand;
    }

    if (!target) {
      player.sendMessage("§7Hold the item you want to merge in your other hand.");
      return;
    }

    mergeEnchantments(player, target, equipment, slot);
  });
});

world.afterEvents.worldInitialize?.subscribe?.(() => {});
console.warn("[Enchant Merge] loaded");
