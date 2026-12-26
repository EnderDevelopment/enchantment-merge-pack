# Enchant Merge (Minecraft Bedrock Add-on)

Enchant Merge is a Minecraft Bedrock Edition behavior pack that lets players combine mutually exclusive and conflicting enchantments onto a single item using the stable @minecraft/server Script API. Groups such as Protection with Fire, Blast and Projectile Protection, Sharpness with Smite and Bane of Arthropods, Fortune with Silk Touch, Mending with Infinity, Depth Strider with Frost Walker, Loyalty or Channeling with Riptide, and Multishot with Piercing can all be resolved on one item: the strongest enchantment in each conflict group is kept, and every absorbed conflicting enchantment raises its level by one (up to the vanilla maximum). No resource pack is required.

## Install
1. Import the packed `.mcaddon` (or the `EnchantMerge_BP` folder) into Minecraft Bedrock Edition, either by opening the file on your device or by copying it into your `com.mojang` behavior pack folder.
2. Create or edit a world and activate the **Enchant Merge** behavior pack.
3. Enable the Script API / experiments when prompted at world creation, since the pack uses the `@minecraft/server` module.

## Use
1. Hold the enchanted item you want to merge (tool, weapon, or armor) in **one hand**.
2. Hold an **amethyst shard** in your **other hand**.
3. **Sneak** and **use** the amethyst shard (right click on desktop, long press on mobile or controller equivalent).
4. The pack reads the enchantments on the held item and merges every conflicting group:
   - The strongest enchantment in each conflict group is kept.
   - Each absorbed conflicting enchantment adds **+1 level** to the kept one, capped at its vanilla maximum level.
   - You receive an in-game chat message describing which enchantments were removed and which was kept at which level.
   - The amethyst shard is not consumed or thrown, so it can be reused.

## Notes
- No resource pack is included; this add-on changes no textures, models, or sounds.
- Only conflicting enchantment groups listed in the pack are merged; non-conflicting enchantments are left untouched.
- Test in a copy of your world before using it on important saves.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/d654d508-6878-4fda-a339-d612ee81052b?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=d654d508-6878-4fda-a339-d612ee81052b
