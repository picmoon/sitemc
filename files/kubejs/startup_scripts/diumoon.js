// === DIUMOON - items, minerai, outils et armure ===
// Ce dossier doit etre present sur le SERVEUR et chez les JOUEURS (via le launcher).

// Palier des outils
ItemEvents.toolTierRegistry(event => {
  event.add('diumoon', tier => {
    tier.uses = 2500              // durabilite
    tier.speed = 9                // vitesse de minage
    tier.attackDamageBonus = 5    // degats (diamant = 3, netherite = 4)
    tier.level = 4                // niveau de minage (4 = comme la netherite)
    tier.enchantmentValue = 18
    tier.repairIngredient = 'kubejs:diumoon_ingot'
  })
})

// Palier de l'armure : [bottes, pantalon, plastron, casque]
ItemEvents.armorTierRegistry(event => {
  event.add('diumoon', tier => {
    tier.durabilityMultiplier = 40
    tier.slotProtections = [4, 7, 9, 4]
    tier.enchantmentValue = 18
    tier.equipSound = 'minecraft:item.armor.equip_netherite'
    tier.repairIngredient = 'kubejs:diumoon_ingot'
    tier.toughness = 3
    tier.knockbackResistance = 0.1
  })
})

StartupEvents.registry('item', event => {
  // Ressources
  event.create('raw_diumoon').displayName('Diumoon brut')
  event.create('diumoon_ingot').displayName('Lingot de Diumoon')

  // Outils et arme
  event.create('diumoon_sword', 'sword').tier('diumoon').displayName('Epee de Diumoon')
  event.create('diumoon_pickaxe', 'pickaxe').tier('diumoon').displayName('Pioche de Diumoon')
  event.create('diumoon_axe', 'axe').tier('diumoon').displayName('Hache de Diumoon')
  event.create('diumoon_shovel', 'shovel').tier('diumoon').displayName('Pelle de Diumoon')
  event.create('diumoon_hoe', 'hoe').tier('diumoon').displayName('Houe de Diumoon')

  // Armure
  event.create('diumoon_helmet', 'helmet').tier('diumoon').displayName('Casque de Diumoon')
  event.create('diumoon_chestplate', 'chestplate').tier('diumoon').displayName('Plastron de Diumoon')
  event.create('diumoon_leggings', 'leggings').tier('diumoon').displayName('Jambieres de Diumoon')
  event.create('diumoon_boots', 'boots').tier('diumoon').displayName('Bottes de Diumoon')
})

StartupEvents.registry('block', event => {
  event.create('diumoon_ore')
    .displayName('Minerai de Diumoon')
    .hardness(4.0)
    .resistance(6.0)
    .requiresTool(true)
    .tagBlock('minecraft:mineable/pickaxe')
    .tagBlock('minecraft:needs_iron_tool')
})
