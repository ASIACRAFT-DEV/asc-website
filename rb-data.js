// =====================================================================
//  RuneBlock site content. Same structure as data.js: the RuneBlock pages
//  load this file instead and share the Cobble Asia page scripts.
//  To open voting on a list, paste its RuneBlock vote link into VOTE_SITES.
//  Do not reuse Cobble Asia's links: those votes count for Cobble Asia.
//  Game facts checked against the live release server on 2027-01-01.
// =====================================================================
const SERVER = {
  "name": "RuneBlock",
  "home": "runeblock.html",
  "patchnotes": "rb-patchnotes.html",
  "ip": "play.cobbleasia.net",
  "discord": "https://discord.gg/qB3ExYsUAH",
  "mc": "1.21.11",
  "commandHint": "try &quot;party&quot;, &quot;dungeon&quot; or &quot;travel&quot;",
  "patchHint": "try &quot;casket&quot;, &quot;Act&quot; or &quot;potion&quot;"
};

const FEATURES = {
  "rb-classes": {
    "name": "Classes & Subclasses",
    "short": "Classes",
    "accent": "violet",
    "tag": "/class",
    "category": "Character",
    "featured": true,
    "blurb": "Choose one of five classes and grow it through its subclass branches.",
    "intro": "Every adventurer follows one of five classes: Warrior, Archer, Mage, Priest or Rogue. Your class sets your weapons, your skills and your role in a party. Its subclasses (two or three per class) are branches of your skill tree, so your build grows from the branches you invest in.",
    "how": [
      {
        "title": "Pick your class when you create your character",
        "body": "The class screen opens when you first join. If you skip it, you start as a Warrior and can change once for free before level 5 with /tutorial class &lt;class&gt;."
      },
      {
        "title": "Know your role",
        "body": "Warriors hold the front line, Archers deal ranged damage, Mages deal spell damage, Priests heal, and Rogues deal melee damage."
      },
      {
        "title": "Use your class weapons",
        "body": "Warrior: axes, greatswords, hammers and katanas. Archer: bows and crossbows. Mage: wands, staffs and grimoires. Priest: staffs, sceptres, halberds and sickles. Rogue: daggers, krises, rapiers and sabres. A weapon made for another class hits like an empty hand, and only Archers can shoot bows."
      },
      {
        "title": "Grow a subclass branch",
        "body": "Warrior: Guardian, Samurai, Berserker. Archer: Marksman, Ranger, Falconer. Mage: Arcanist, Summoner. Priest: Hierophant, Soulbinder. Rogue: Assassin, Reaver, Swashbuckler. Branches open at level 20 in /skilltree, and you can invest in more than one."
      },
      {
        "title": "Choose with care",
        "body": "Class changes are off for now, so your class stays with your character. A Tome of Rebirth resets your skill tree and stat points, but not your class."
      }
    ],
    "commands": [
      {
        "cmd": "/class",
        "desc": "Open the class screen."
      },
      {
        "cmd": "/class list",
        "desc": "List the classes."
      },
      {
        "cmd": "/class info &lt;class&gt;",
        "desc": "Read about a class."
      },
      {
        "cmd": "/class choose &lt;class&gt;",
        "desc": "Choose your class if you skipped the tutorial."
      }
    ],
    "notes": [
      "There is no separate subclass pick. The skill tree branches you invest in are your build.",
      "The Tome of Rebirth costs 5,000 Gold at Old Fenn's General Store in Cyrandel."
    ]
  },
  "rb-skill-trees": {
    "name": "Skill Trees, Levels & Stats",
    "short": "Skill Trees",
    "accent": "azure",
    "tag": "/skilltree",
    "category": "Character",
    "featured": true,
    "blurb": "Level up to 80, spend stat points, and buy skills with Skill Points and Souls.",
    "intro": "Every level gives you stat points and Skill Points. Stat points make you stronger in one direction; Skill Points and Souls buy the skills, upgrades, ultimates and passives in your class skill tree.",
    "how": [
      {
        "title": "Level up",
        "body": "Kill monsters and finish quests for XP. The level cap is 80, and it opens step by step in your first days. Monsters more than 8 levels below you give only a quarter of their XP and Souls."
      },
      {
        "title": "Spend stat points",
        "body": "Each level gives 2 stat points for Strength, Defence, Dexterity, Agility, Intelligence or Spirit, up to 100 in one stat. Open /stats to spend them."
      },
      {
        "title": "Earn Skill Points",
        "body": "You get 1 Skill Point per level up to 50, then 1 every 2 levels: 65 at level 80. A whole tree costs more than that, so pick your path."
      },
      {
        "title": "Buy nodes",
        "body": "Open /skilltree. A node costs Skill Points and Souls, and needs your level and the nodes before it. Subclass branches open at level 20, ultimates at 30 and 60, and keystones at 50. Keystones come in pairs: taking one locks the other."
      },
      {
        "title": "Change your mind",
        "body": "Inside a town, out of combat, you can refund the last node of a path for its Skill Points and half its Souls. A Tome of Rebirth resets the whole tree anywhere and returns everything."
      }
    ],
    "commands": [
      {
        "cmd": "/skilltree",
        "desc": "Open your skill tree."
      },
      {
        "cmd": "/skilltree list",
        "desc": "Show the nodes you own and the ones you can take next."
      },
      {
        "cmd": "/skilltree info &lt;node&gt;",
        "desc": "Read a node's effect, cost and requirements."
      },
      {
        "cmd": "/skilltree unlock &lt;node&gt;",
        "desc": "Unlock a node."
      },
      {
        "cmd": "/skilltree refund &lt;node&gt;",
        "desc": "Refund the last node of a path while in a town."
      },
      {
        "cmd": "/stats",
        "desc": "Open your stats."
      },
      {
        "cmd": "/stats add &lt;stat&gt; [amount]",
        "desc": "Spend stat points."
      },
      {
        "cmd": "/souls",
        "desc": "See your Souls and your Soul Vessel cap."
      }
    ],
    "notes": [
      "Your first ability is free when you awaken your class.",
      "Your Soul Vessel holds 1,000 + 50 × level² Souls. Souls above that are lost."
    ]
  },
  "rb-combat": {
    "name": "Combat & Skill Casting",
    "short": "Combat",
    "accent": "crimson",
    "tag": "/skills",
    "category": "Combat",
    "featured": true,
    "blurb": "Cast with skill keys, let auto-attack swing for you, and learn the rules that keep you alive.",
    "intro": "Combat runs on a skill bar of three active skills and one ultimate. Cast with the RuneBlock client's skill keys (or mouse combos if you turn them on). Mages and Priests also fire beams with a left-click, and /autoattack can swing for you.",
    "how": [
      {
        "title": "Set your skill bar",
        "body": "Use /skills to see your skills and /skills bind &lt;1-4&gt; &lt;skill&gt; to change a slot. Slots 1 to 3 hold actives; slot 4 holds your ultimate."
      },
      {
        "title": "Cast with skill keys",
        "body": "R, Z and V cast slots 1 to 3, and Left Alt casts your ultimate. Rebind them under Options, Controls, RuneBlock."
      },
      {
        "title": "Or cast with combos",
        "body": "Combos are off by default: turn them on with /skillkeys mouse on. Then hold your weapon and click R-L-R, R-R-R or R-L-L for slots 1 to 3 and R-R-L for your ultimate. Archers with a bow use L-R-L, L-L-L, L-R-R and L-L-R, because right-click shoots."
      },
      {
        "title": "Beams for Mages and Priests",
        "body": "Left-click with a wand, staff or grimoire fires a beam. A Priest's staff or sceptre fires three beams that also heal a party member they pass through."
      },
      {
        "title": "Auto-attack",
        "body": "Type /autoattack: while it's on, the monster in your crosshair is hit whenever your weapon is ready (melee, wands, staffs and grimoires, not bows). /autoattack off stops it."
      },
      {
        "title": "Mind your Souls",
        "body": "When you die you lose 25% of the Souls you carry and keep your gear. If you die carrying no Souls, your whole inventory drops."
      }
    ],
    "commands": [
      {
        "cmd": "/skills",
        "desc": "View your skills and skill bar."
      },
      {
        "cmd": "/skills bind &lt;1-4&gt; &lt;skill&gt;",
        "desc": "Put a skill in a slot."
      },
      {
        "cmd": "/skillkeys",
        "desc": "See how you cast."
      },
      {
        "cmd": "/skillkeys mouse on|off",
        "desc": "Turn mouse combos on or off."
      },
      {
        "cmd": "/damagenumbers [on|off]",
        "desc": "Show or hide floating damage numbers."
      },
      {
        "cmd": "/combatlog [all|party|enemies|off]",
        "desc": "Choose what the battle log shows in chat."
      },
      {
        "cmd": "/power",
        "desc": "See your Combat Power."
      },
      {
        "cmd": "/power top [class|all] [page]",
        "desc": "See the Combat Power leaderboard."
      }
    ],
    "notes": [
      "Monster drops and caskets go to the player who dealt the most damage. Kill Gold, Souls and XP go to the player who lands the killing blow.",
      "You can't be hurt right after logging in until you move, attack or use something (up to 2 minutes).",
      "Totems of Undying don't work on RuneBlock."
    ]
  },
  "rb-gear": {
    "name": "Gear, Rune Caskets & the Item Revealer",
    "short": "Gear",
    "accent": "amber",
    "tag": "Item Revealer",
    "category": "Gear",
    "featured": true,
    "blurb": "Monsters drop sealed caskets. The Item Revealer opens them; the Blacksmith melts what you don't need.",
    "intro": "Gear comes from Rune Caskets that monsters drop in the open world. Each casket is sealed until an Item Revealer opens it. Every piece has a level, rolled bonus stats and, for weapons, a class.",
    "how": [
      {
        "title": "Find a casket",
        "body": "Hostile monsters in the open world can drop caskets, from Common up to Mythic. The casket goes straight into the bag of the player who dealt the most damage. Monsters 8 or more levels below you drop none."
      },
      {
        "title": "Open it at the Item Revealer",
        "body": "Bring sealed caskets to the Item Revealer near the Cyrandel plaza, or in any other town with services. Opening one costs Gold: more for higher levels and rarer caskets."
      },
      {
        "title": "Check the requirements",
        "body": "Gear shows the level, and for weapons the class, it needs. From level 20, items also need stat points. Gear you can't use gives nothing, and a weapon you can't use hits like an empty hand."
      },
      {
        "title": "Read the rolls",
        "body": "Each bonus stat rolls within a range. Great rolls get ✦ stars, and holding Shift shows each roll's place in its range. Rarer gear rolls more stats and has more gem slots."
      },
      {
        "title": "Melt, repair, wear",
        "body": "Hob Marrin the Blacksmith melts unwanted gear and sealed caskets for Gold and repairs worn armour. Use /accessories for your two rings, bracelet and necklace."
      }
    ],
    "commands": [
      {
        "cmd": "/accessories",
        "desc": "Open your accessory slots."
      },
      {
        "cmd": "/itemlock",
        "desc": "Lock the item in your hand so it can't be dropped, melted or traded."
      },
      {
        "cmd": "/unlock",
        "desc": "Unlock the item in your hand."
      }
    ],
    "notes": [
      "Rarities: Common (white), Uncommon (green), Rare (blue), Epic (purple), Legendary (gold), Mythic (red).",
      "Pressing Q once doesn't drop an item: press it again within 2 seconds.",
      "Older gear from before the November gear update can no longer be crafted, bought or dropped.",
      "Armour wears down a little with every hit and 10% when you die, and protects less as it wears."
    ]
  },
  "rb-gems": {
    "name": "Gems & the Gemsmith",
    "short": "Gems",
    "accent": "emerald",
    "tag": "Ione Vess",
    "category": "Gear",
    "featured": false,
    "blurb": "Socket elemental gems into your gear for extra damage, defence and special effects.",
    "intro": "Gems come in five elements: fire, water, thunder, earth and air. Socket them into weapons for elemental damage or into armour for elemental defence.",
    "how": [
      {
        "title": "Find gems",
        "body": "Elite monsters (5%) and bosses (50%) drop Cracked gems of a random element."
      },
      {
        "title": "Combine them",
        "body": "At Ione Vess the Gemsmith in Cyrandel, combine 4 gems into 1 of the next tier: Cracked, Chipped, Polished, Flawless, Perfect, Radiant. It's free."
      },
      {
        "title": "Socket them",
        "body": "The Gemsmith sockets gems for free. A weapon gem adds damage of its element; an armour gem adds defence against it. Socketing is permanent."
      },
      {
        "title": "Unlock specials",
        "body": "Two or more Tier IV or higher gems of one element in one item unlock a special effect, such as Inferno or Chain Lightning on weapons."
      }
    ],
    "commands": [],
    "notes": [
      "Rarer gear has more gem slots: 1 on Common and Uncommon, up to 3 on Legendary and Mythic. Accessories have none."
    ]
  },
  "rb-alchemy": {
    "name": "Potions & the Alchemist",
    "short": "Potions",
    "accent": "ember",
    "tag": "Alchemist",
    "category": "Gear",
    "featured": false,
    "blurb": "Buy healing, mana and elixir potions from the Alchemist in Cyrandel.",
    "intro": "The Alchemist sells potions for Gold. They heal a share of your maximum health, refill mana or give you a short boost.",
    "how": [
      {
        "title": "Buy",
        "body": "Talk to the Alchemist near the Cyrandel plaza, or in any other town with services. Left-click buys one potion, right-click buys five."
      },
      {
        "title": "Drink",
        "body": "All potions share one 3-second cooldown. Some need level 15."
      },
      {
        "title": "Carry limits",
        "body": "You can carry 30 healing, 30 mana and 20 elixir potions in your bag and offhand."
      }
    ],
    "commands": [],
    "notes": [
      "Healing: Minor Healing Draught (25 Gold, 25% health), Healing Draught (60, 45%, level 15), Mending Tonic (50, 50% over 10 s).",
      "Mana: Minor Mana Draught (25, 30%), Mana Draught (60, 60%, level 15).",
      "Elixirs (3 minutes): Might (+8% damage), Stoneskin (+8% defence), Precision (+5% crit) for 100 each; Ember Ward (+20% fire defence) for 80. Swiftness Draught (Speed I, 2 minutes) for 40.",
      "Prices are still being balanced."
    ]
  },
  "rb-story": {
    "name": "The Story & Quest Journal",
    "short": "Story",
    "accent": "solar",
    "tag": "J · Journal",
    "category": "Adventure",
    "featured": true,
    "blurb": "Eight Acts and 94 main quests lead you from Cyrandel across Shinkara.",
    "intro": "The main story is told in Acts, each set in its own region. It starts by itself when you leave the tutorial island, and each Act leads into the next. Acts 1 to 4 are open from your first day, then one more Act opens every day.",
    "how": [
      {
        "title": "Act 1 · Cyrandel (levels 1–10)",
        "body": "Pell waits on the road outside Cyrandel's west gate. 14 quests."
      },
      {
        "title": "Act 2 · Briar Glen (10–16)",
        "body": "Elder Wren in the village of Briar Glen. 15 quests."
      },
      {
        "title": "Act 3 · Elderwood (16–25)",
        "body": "Tamsin Rook at the edge of the old forest. 11 quests."
      },
      {
        "title": "Act 4 · Dusthaven (25–30)",
        "body": "Captain Rusk at the Dusthaven camp. 10 quests."
      },
      {
        "title": "Act 5 · Frostfall (30–40)",
        "body": "Lodgekeeper Marta Sleet in Frostfall village. 10 quests."
      },
      {
        "title": "Act 6 · Havenport (40–50)",
        "body": "Harbourmaster Orla Brine on the Havenport piers. 10 quests."
      },
      {
        "title": "Act 7 · Cinderreach (50–65)",
        "body": "Kilnmaster Dorrik Vael in Stonehelm. 12 quests."
      },
      {
        "title": "Act 8 · Stonereach (65–80)",
        "body": "Cairnmaster Hesk Tolland in the jungle of Verdant Oasis. 12 quests, from level 62."
      }
    ],
    "commands": [
      {
        "cmd": "/arcane journal",
        "desc": "Open your Quest Journal (or press J)."
      },
      {
        "cmd": "/track next",
        "desc": "Switch the quest your arrow follows."
      },
      {
        "cmd": "/track list",
        "desc": "List your active quests."
      },
      {
        "cmd": "/track on|off",
        "desc": "Show or hide the quest tracker and arrow."
      },
      {
        "cmd": "/codex",
        "desc": "Open the Adventurer's Codex (or press O)."
      }
    ],
    "notes": [
      "Acts 1 to 4 are open from your first day. After that, one more Act opens every day at 8:00 AM (UTC+8). Your level cap follows: level 30 on day 1, 40 on day 2, 70 on days 3 and 4, and 80 from day 5.",
      "The first players reach Act 8 on January 3.",
      "You can start a quest from 3 levels below its level.",
      "There are 20 side quests: 8 in Cyrandel, 2 in Briar Glen, 1 in Elderwood, 1 in Dusthaven and 8 in Havenport."
    ]
  },
  "rb-dailies": {
    "name": "Task Boards & Daily Quests",
    "short": "Daily Quests",
    "accent": "amber",
    "tag": "/tasks",
    "category": "Adventure",
    "featured": false,
    "blurb": "Pick up quick tasks on the roads, and earn Wish Tokens with daily and weekly quests.",
    "intro": "Two Task Boards stand on the roads of every area, with new tasks every day. Daily and weekly quests open during Act 2.",
    "how": [
      {
        "title": "Find a Task Board",
        "body": "Type /find task board and follow the golden line. The boards are for players from level 5."
      },
      {
        "title": "Pick a task",
        "body": "Right-click the board and choose from three tasks. Each asks for monsters of that area and pays XP, Gold and Souls as soon as you're done. You can have three tasks at once, and party members nearby share the kills."
      },
      {
        "title": "Open your daily quests",
        "body": "The quest Wren's List in Act 2 opens daily and weekly quests: hunt monsters, clear dungeons, play with a friend or fight with your pet out. Party quests are optional."
      },
      {
        "title": "Earn Wish Tokens",
        "body": "Finish all 3 daily quests for a Wish Token, and all 3 weekly quests for 3 more. Spend them at the Wishing Well in Dusthaven, which opens in Act 4. Every wish is a weapon or armour look you don't own yet."
      }
    ],
    "commands": [
      {
        "cmd": "/tasks",
        "desc": "See your tasks."
      },
      {
        "cmd": "/dailies",
        "desc": "See your daily and weekly quests."
      },
      {
        "cmd": "/find task board",
        "desc": "Follow a golden line to the nearest board."
      }
    ],
    "notes": [
      "Wish Tokens can't be bought."
    ]
  },
  "rb-neptar": {
    "name": "The World of Shinkara",
    "short": "The World",
    "accent": "emerald",
    "tag": "/travel",
    "category": "Adventure",
    "featured": false,
    "blurb": "Eight regions, each with its own town, level range and music.",
    "intro": "Shinkara is a hand-built world: you are always in adventure mode, with no building or claiming. Its eight regions sit close together, and each one opens at its own level.",
    "how": [
      {
        "title": "Know the regions",
        "body": "Monster levels by region: Cyrandel 1–10, Briar Glen 8–18, Elderwood 12–25, Dusthaven 18–30, Frostfall 25–40, Havenport 35–50, Verdant Oasis 45–60, Stonehelm 50–65."
      },
      {
        "title": "Reach the level",
        "body": "You can't walk or travel into a region below its opening level: Briar Glen 7, Elderwood 12, Dusthaven 18, Frostfall 25, Havenport 35, Verdant Oasis 45, Stonehelm 47."
      },
      {
        "title": "No PvP in the wild",
        "body": "Players can't hurt each other. Want a fight? Stand near a player and type /duel and their name. If they accept, only you two can fight. Nobody loses anything."
      },
      {
        "title": "Travel fast",
        "body": "Walk near Sanctuaries and Teleport Gates to discover them. Travel is free from a Sanctuary or Gate; from anywhere else it costs a Teleport Crystal (100 Gold at the General Store)."
      },
      {
        "title": "Rest at inns",
        "body": "Every town except Elderwood has an Innkeeper. Resting costs 20 Souls, heals you and makes the inn your respawn point."
      },
      {
        "title": "Ride",
        "body": "Buy a horse from /stable and summon it with /mount. Mounts can't enter dungeons."
      }
    ],
    "commands": [
      {
        "cmd": "/travel",
        "desc": "Open fast travel (or press N)."
      },
      {
        "cmd": "/travel &lt;place&gt;",
        "desc": "Travel to a place you have discovered."
      },
      {
        "cmd": "/map",
        "desc": "Open the world map (or press M)."
      },
      {
        "cmd": "/zone",
        "desc": "See the nearest town and the monster camps around you."
      },
      {
        "cmd": "/arcane rest",
        "desc": "Restore health and mana at a Sanctuary."
      }
    ],
    "notes": [
      "When you die you return at the inn you last rested at, or else the nearest Sanctuary you have discovered."
    ]
  },
  "rb-wild-hunts": {
    "name": "Camps, Elites & Rares",
    "short": "Hunting",
    "accent": "crimson",
    "tag": "/zone",
    "category": "Combat",
    "featured": false,
    "blurb": "Monster packs, camp elites and rare monsters that drop better caskets.",
    "intro": "Monsters roam in packs around players and gather in 28 camps with fixed level ranges. Elites guard the camps, and the longer you hunt, the likelier a rare monster appears.",
    "how": [
      {
        "title": "Find a camp",
        "body": "Use /zone to see camps within 1,500 blocks with their levels, distance and direction."
      },
      {
        "title": "Beat the elite",
        "body": "Each camp has one elite, marked ♛, with more health, a telegraphed Slam and better drops. It returns 90 seconds after it falls."
      },
      {
        "title": "Catch a rare",
        "body": "Awakened monsters drop a Rare armour casket. Vault-Runners flee and pay Gold as you hit them. Hollowed monsters hide as barrels, lanterns or chests and drop a Rare armour casket and 60 Souls. The killer gets the reward."
      }
    ],
    "commands": [
      {
        "cmd": "/zone",
        "desc": "See nearby camps and their levels."
      }
    ],
    "notes": [
      "A monster that strays more than 40 blocks from where it spawned walks home."
    ]
  },
  "rb-world-bosses": {
    "name": "World Bosses",
    "short": "World Bosses",
    "accent": "ember",
    "tag": "/bosses",
    "category": "Endgame",
    "featured": true,
    "blurb": "Five bosses wake in the open world without a timer. Rain and a distant horn warn you first.",
    "intro": "Five world bosses guard lairs across Shinkara. Anyone can join the fight, and everyone who helps is rewarded.",
    "how": [
      {
        "title": "Find them",
        "body": "Hollow Stalker (Elderwood), Ashen Colossus (Dusthaven), Frost Wyrm (Frostfall), Silent Commander (Stonehelm) and the Echo of Azkharoth (Stonehelm). They are level 20, 28, 38, 60 and 70. /bosses shows each lair and whether the boss is awake."
      },
      {
        "title": "Watch for the signs",
        "body": "A boss wakes 45 to 75 minutes after its last fight. In the minute before, players near the lair get rain, rumbles and a distant horn."
      },
      {
        "title": "Bring friends",
        "body": "A boss gains 35% health for each extra player nearby."
      },
      {
        "title": "Earn your share",
        "body": "Deal at least 5% of the damage and be online when it falls for Souls, Gold and a boss part. The top damage dealer gets extra."
      }
    ],
    "commands": [
      {
        "cmd": "/bosses",
        "desc": "See the world bosses and whether they are awake."
      }
    ],
    "notes": [
      "A boss nobody fights for 30 minutes withdraws into the wilds."
    ]
  },
  "rb-dungeons": {
    "name": "Mossgrave Cellars",
    "short": "Dungeon",
    "accent": "violet",
    "tag": "/dungeon",
    "category": "Endgame",
    "featured": true,
    "blurb": "Hunt the Grave-Warden Herald for a key, then clear its rooms and boss with up to four players.",
    "intro": "Mossgrave Cellars is RuneBlock's first dungeon: a chain of rooms and a boss, monsters level 3 to 8, for 1 to 4 players at level 3 or higher. Eight more dungeons wait in the later regions: /dungeon list shows them all.",
    "how": [
      {
        "title": "Hunt the Herald",
        "body": "The Grave-Warden Herald, a level 6 Key Guardian, appears among wild monsters in the Cyrandel region and patrols south-west of the city. Deal at least 10% of its damage (or stay in a party with someone who did) for a Mossgrave Cellars Key."
      },
      {
        "title": "Enter",
        "body": "With the key in your bag, right-click the Mossgrave Warden in Cyrandel, or use /dungeon start mossgrave_cellars. Your party must be within 16 blocks."
      },
      {
        "title": "Bring help",
        "body": "No party? Type /dungeon hire before you enter. Bram holds the monsters and Ilse heals, at half a player's strength and without taking loot. Your first hire each day is free, then each hero costs 60 Gold per run. Hired heroes only join in Mossgrave Cellars."
      },
      {
        "title": "Survive",
        "body": "There are no resurrections. Alone, dying ends the run. In a party you become a ghost until someone reaches the next checkpoint. You have 20 minutes."
      },
      {
        "title": "Collect",
        "body": "The rewards wait in the vault behind the boss. Everyone gets 120 Souls, 600 XP and grave sinew. Your first clear adds 200 Souls and an armour casket, and every clear has a chance at a weapon casket and a small chance at a Dragon Egg."
      }
    ],
    "commands": [
      {
        "cmd": "/dungeon list",
        "desc": "List the dungeons."
      },
      {
        "cmd": "/dungeon start &lt;dungeon&gt;",
        "desc": "Start a run with a key from your bag."
      },
      {
        "cmd": "/dungeon hire",
        "desc": "Hire Bram and Ilse for Mossgrave Cellars."
      },
      {
        "cmd": "/dungeon ready",
        "desc": "Accept the ready check."
      },
      {
        "cmd": "/dungeon decline",
        "desc": "Decline the ready check."
      },
      {
        "cmd": "/dungeon leave",
        "desc": "Leave your run."
      },
      {
        "cmd": "/dungeon info",
        "desc": "See your current run."
      }
    ],
    "notes": [
      "Mounts, ender pearls, chorus fruit and totems are blocked inside."
    ]
  },
  "rb-mounts": {
    "name": "Mounts & Pets",
    "short": "Mounts",
    "accent": "amber",
    "tag": "/stable",
    "category": "Adventure",
    "featured": false,
    "blurb": "Buy a horse for Gold, call it with a whistle and ascend it to faster rarities.",
    "intro": "Your stable holds your mounts and pets. Horses are sold for Gold, and rarer horses run faster.",
    "how": [
      {
        "title": "Your free Shadow Horse",
        "body": "Every account gets a Shadow Horse at the start of the tutorial, once."
      },
      {
        "title": "Buy a horse",
        "body": "Open /stable: Dusk 500, Ashen 1,500, Sable 4,000, Dreadsteed 15,000 and Nethersteed 40,000 Gold. Your first mount comes with a Mount Whistle."
      },
      {
        "title": "Ride",
        "body": "Use /mount or the whistle to call your active mount."
      },
      {
        "title": "Ascend",
        "body": "A mount or pet at its level cap can ascend one rarity for Souls and Gold."
      }
    ],
    "commands": [
      {
        "cmd": "/stable",
        "desc": "Open your stable (also /mounts)."
      },
      {
        "cmd": "/mount",
        "desc": "Call and ride your mount (also /ride)."
      },
      {
        "cmd": "/pets",
        "desc": "Open your pets."
      },
      {
        "cmd": "/pet",
        "desc": "Call or dismiss your active pet."
      },
      {
        "cmd": "/wardrobe",
        "desc": "Change the look of your gear, pets and mounts."
      }
    ],
    "notes": [
      "Mounts are blocked in dungeons and raids.",
      "Play with the RuneBlock client mod to get a Rune Golemling pet, once per account."
    ]
  },
  "rb-bank-and-trade": {
    "name": "Parties, Trading & the Bank",
    "short": "Social",
    "accent": "azure",
    "tag": "/trade",
    "category": "Social",
    "featured": false,
    "blurb": "Group up with the Party Finder, trade safely in towns and store items at the bank.",
    "intro": "Parties of up to four share XP and fight without friendly fire. Trades are face to face in towns, and a Banker keeps a vault for your items.",
    "how": [
      {
        "title": "Form a party",
        "body": "Invite with /arcane party invite &lt;player&gt;. Members within 32 blocks of a kill get 50% bonus XP."
      },
      {
        "title": "Find a group",
        "body": "Post with /lfp &lt;what&gt; [note], where what is dungeon, worldboss, quest or any. Others join with /lfp join &lt;player&gt;."
      },
      {
        "title": "Trade",
        "body": "Stand within 8 blocks of the other player in a town and use /trade &lt;player&gt;, or sneak and right-click them. Add items and Gold, then both confirm. There is no fee."
      },
      {
        "title": "Bank",
        "body": "Right-click a Banker (every town except Elderwood has one) for your vault: 9 slots free, upgradable to 54 for Gold. It replaces the Ender Chest."
      }
    ],
    "commands": [
      {
        "cmd": "/arcane party invite &lt;player&gt;",
        "desc": "Invite a player."
      },
      {
        "cmd": "/arcane party accept",
        "desc": "Accept an invite."
      },
      {
        "cmd": "/arcane party leave",
        "desc": "Leave your party."
      },
      {
        "cmd": "/pc &lt;message&gt;",
        "desc": "Party chat."
      },
      {
        "cmd": "/lfp &lt;what&gt; [note]",
        "desc": "Post in the Party Finder."
      },
      {
        "cmd": "/lfp list",
        "desc": "See open listings."
      },
      {
        "cmd": "/trade &lt;player&gt;",
        "desc": "Ask a player to trade."
      },
      {
        "cmd": "/trade claim",
        "desc": "Collect items returned to you."
      }
    ],
    "notes": [
      "Locked items (/itemlock) can't be traded."
    ]
  },
  "rb-guardian-raids": {
    "name": "Guardian Raids",
    "short": "Raids",
    "accent": "crimson",
    "tag": "/guardian",
    "category": "Endgame",
    "featured": false,
    "soon": true,
    "blurb": "Maelgor and Azkharoth wait for parties of the highest levels.",
    "intro": "Guardian Raids pit a party of 1 to 4 against a colossal Guardian. Two remain: The Drowned Deep (Maelgor, level 79) and Worldbreaker (Azkharoth, level 95). You can reach level 79 once Act 8 is open to you. Worldbreaker is above today's level cap of 80.",
    "how": [
      {
        "title": "Reach the level",
        "body": "The Drowned Deep opens at level 79 and is also part of the Act 8 story. Worldbreaker opens when the level cap reaches 95."
      }
    ],
    "commands": [],
    "notes": []
  },
  "rb-nightmare-temple": {
    "name": "Nightmare Temple",
    "short": "Temple",
    "accent": "violet",
    "tag": "/temple",
    "category": "Endgame",
    "featured": false,
    "blurb": "Five boss arenas on three difficulties, for parties of 1 to 4.",
    "intro": "The Nightmare Temple is a boss challenge from level 15: four elemental Courts (Stone, Tides, Cinders and Gales) and the Elemental Throne, each with its own boss, on Normal, Hard or Nightmare, for 1 to 4 players.",
    "how": [
      {
        "title": "Pick a fight",
        "body": "/temple opens the Temple menu. Choose a dungeon and a difficulty there, or with /temple select &lt;dungeon&gt; &lt;difficulty&gt;, then /temple start. Everyone in your party confirms with /temple ready within 30 seconds."
      },
      {
        "title": "Party rules",
        "body": "1 to 4 players, at most 2 of the same class, and nobody can enter while in combat. With 3 or more players, Hard and Nightmare need a tank, a healer and a damage dealer."
      },
      {
        "title": "Resurrections",
        "body": "A run has 10 resurrections on Normal, 5 on Hard and 3 on Nightmare."
      },
      {
        "title": "Rewards",
        "body": "Clears pay Sparks, Souls, XP and Divine Armaments, the Temple's own gear. You get up to 5 rewarded clears a day, each dungeon once; the day resets at 00:00 UTC. Spend Sparks with /temple stats upgrade."
      }
    ],
    "commands": [
      {
        "cmd": "/temple",
        "desc": "Open the Temple menu (also /nt)."
      },
      {
        "cmd": "/temple select <dungeon> <difficulty>",
        "desc": "Choose a dungeon and difficulty."
      },
      {
        "cmd": "/temple start",
        "desc": "Start the run; your party confirms with /temple ready."
      },
      {
        "cmd": "/temple leave",
        "desc": "Leave the run."
      },
      {
        "cmd": "/temple stats",
        "desc": "Your Temple stats; /temple stats upgrade spends Sparks."
      },
      {
        "cmd": "/temple armaments",
        "desc": "Your Divine Armaments."
      },
      {
        "cmd": "/temple rewards",
        "desc": "What each difficulty pays."
      },
      {
        "cmd": "/temple records",
        "desc": "The best clears."
      },
      {
        "cmd": "/temple claim",
        "desc": "Collect rewards that didn't fit in your bag."
      }
    ],
    "notes": [
      "Hell difficulty is still locked.",
      "Boss numbers may change while we balance them."
    ]
  },
  "rb-trial-of-reflection": {
    "name": "Trial of Reflection",
    "short": "Trial",
    "accent": "azure",
    "tag": "Later update",
    "category": "Endgame",
    "featured": false,
    "soon": true,
    "blurb": "A solo duel against your own reflection, locked until a later update.",
    "intro": "The Trial of Reflection pits you against a mirror image of your own character. It is still locked and will be revealed in a later update.",
    "how": [],
    "commands": [],
    "notes": []
  }
};

const FEATURE_ORDER = [
  "rb-classes",
  "rb-skill-trees",
  "rb-combat",
  "rb-story",
  "rb-gear",
  "rb-gems",
  "rb-alchemy",
  "rb-dailies",
  "rb-neptar",
  "rb-wild-hunts",
  "rb-world-bosses",
  "rb-dungeons",
  "rb-mounts",
  "rb-bank-and-trade",
  "rb-guardian-raids",
  "rb-nightmare-temple",
  "rb-trial-of-reflection"
];

const COMMANDS = [
  {
    "group": "Getting Started",
    "items": [
      {
        "cmd": "/register <password> <password>",
        "desc": "Create your account on your first visit (5 to 30 characters, typed twice)."
      },
      {
        "cmd": "/login <password>",
        "desc": "Log in when you come back."
      },
      {
        "cmd": "/changepassword <oldPassword> <newPassword>",
        "desc": "Change your password."
      },
      {
        "cmd": "/client",
        "desc": "What the free RuneBlock client adds, and where to get it."
      },
      {
        "cmd": "/guide",
        "desc": "Open the Adventurer's Handbook (also /handbook)."
      },
      {
        "cmd": "/tutorial",
        "desc": "Show your current tutorial step."
      },
      {
        "cmd": "/tutorial hint",
        "desc": "Repeat the instructions for your current tutorial step."
      },
      {
        "cmd": "/tutorial skip [confirm]",
        "desc": "Skip the tutorial (no finishing reward)."
      },
      {
        "cmd": "/tutorial replay",
        "desc": "Walk through the tutorial again, with no rewards."
      }
    ]
  },
  {
    "group": "Character",
    "items": [
      {
        "cmd": "/class",
        "desc": "Open the class screen."
      },
      {
        "cmd": "/class list",
        "desc": "List the classes."
      },
      {
        "cmd": "/class info <class>",
        "desc": "Read about a class."
      },
      {
        "cmd": "/characters",
        "desc": "Your characters: create a new one (up to 3 per account), switch, rename or delete. Short: /chars."
      },
      {
        "cmd": "/class choose <class>",
        "desc": "Choose your class if you skipped the tutorial."
      },
      {
        "cmd": "/stats",
        "desc": "Open your stats."
      },
      {
        "cmd": "/stats add <stat> [amount]",
        "desc": "Spend stat points on strength, defence, dexterity, agility, intelligence or spirit."
      },
      {
        "cmd": "/souls",
        "desc": "See your Souls and Soul Vessel cap."
      },
      {
        "cmd": "/power",
        "desc": "See your Combat Power."
      },
      {
        "cmd": "/power <player>",
        "desc": "See an online player's Combat Power."
      },
      {
        "cmd": "/power party",
        "desc": "See your party's Combat Power."
      },
      {
        "cmd": "/power top [class|all] [page]",
        "desc": "Combat Power leaderboards."
      }
    ]
  },
  {
    "group": "Skills",
    "items": [
      {
        "cmd": "/skilltree",
        "desc": "Open your skill tree."
      },
      {
        "cmd": "/skilltree list",
        "desc": "Show owned and available nodes."
      },
      {
        "cmd": "/skilltree info <node>",
        "desc": "Read a node."
      },
      {
        "cmd": "/skilltree unlock <node>",
        "desc": "Unlock a node."
      },
      {
        "cmd": "/skilltree refund <node>",
        "desc": "Refund the last node of a path (in a town)."
      },
      {
        "cmd": "/skills",
        "desc": "View your skills and skill bar."
      },
      {
        "cmd": "/skills bind <1-4> <skill>",
        "desc": "Put a skill in a slot. Slot 4 is for your ultimate."
      },
      {
        "cmd": "/skillkeys",
        "desc": "See how you cast."
      },
      {
        "cmd": "/skillkeys mouse on|off",
        "desc": "Turn mouse combos on or off."
      },
      {
        "cmd": "/autoattack hold",
        "desc": "Attack while you hold the attack button. Needs the RuneBlock client 0.3.3 or newer."
      },
      {
        "cmd": "/autoattack [on|off]",
        "desc": "Hit the monster in your crosshair whenever your weapon is ready (melee, wands, staffs, grimoires; not bows)."
      }
    ]
  },
  {
    "group": "Quests & World",
    "items": [
      {
        "cmd": "/arcane journal",
        "desc": "Open the Quest Journal (or press J)."
      },
      {
        "cmd": "/track next",
        "desc": "Switch the quest the arrow follows."
      },
      {
        "cmd": "/track list",
        "desc": "List your active quests."
      },
      {
        "cmd": "/track on|off",
        "desc": "Show or hide the quest tracker."
      },
      {
        "cmd": "/codex",
        "desc": "Open the Adventurer's Codex (or press O)."
      },
      {
        "cmd": "/bestiary",
        "desc": "The monsters you have beaten and what they drop."
      },
      {
        "cmd": "/news",
        "desc": "The latest patch notes."
      },
      {
        "cmd": "/tasks",
        "desc": "Your Task Board tasks and how far you are."
      },
      {
        "cmd": "/dailies",
        "desc": "Your daily and weekly quests (from the quest Wren's List in Act 2)."
      },
      {
        "cmd": "/find <what>",
        "desc": "Follow a golden line to the nearest shop, dungeon, Task Board or monster material, e.g. /find blacksmith. /find shows the list."
      },
      {
        "cmd": "/spawn",
        "desc": "Go back to Cyrandel for free, every 30 minutes. Not in a fight or a dungeon."
      },
      {
        "cmd": "/travel",
        "desc": "Open fast travel (or press N)."
      },
      {
        "cmd": "/travel <place>",
        "desc": "Travel to a discovered place."
      },
      {
        "cmd": "/pin here",
        "desc": "Point your compass at where you stand."
      },
      {
        "cmd": "/pin <x> <z>",
        "desc": "Point your compass at a spot."
      },
      {
        "cmd": "/pin party <member>",
        "desc": "Let your compass follow a party member."
      },
      {
        "cmd": "/pin clear",
        "desc": "Point your compass back at your quest."
      },
      {
        "cmd": "/map",
        "desc": "Open the world map (or press M)."
      },
      {
        "cmd": "/zone",
        "desc": "See the nearest town and nearby camps."
      },
      {
        "cmd": "/rankings",
        "desc": "Today's top 10 by Power and your place. /rankings yesterday shows the winners."
      },
      {
        "cmd": "/activity",
        "desc": "How many players are online through the day."
      },
      {
        "cmd": "/bosses",
        "desc": "See the world bosses and whether they are awake."
      },
      {
        "cmd": "/arcane rest",
        "desc": "Restore health and mana at a Sanctuary."
      }
    ]
  },
  {
    "group": "Gear",
    "items": [
      {
        "cmd": "/accessories",
        "desc": "Open your ring, bracelet and necklace slots."
      },
      {
        "cmd": "/itemlock",
        "desc": "Lock the item in your hand."
      },
      {
        "cmd": "/unlock",
        "desc": "Unlock the item in your hand."
      }
    ]
  },
  {
    "group": "Dungeons",
    "items": [
      {
        "cmd": "/dungeon list",
        "desc": "List the dungeons."
      },
      {
        "cmd": "/dungeon start <dungeon>",
        "desc": "Start a run with a key from your bag."
      },
      {
        "cmd": "/dungeon hire",
        "desc": "Hire Bram and Ilse for Mossgrave Cellars."
      },
      {
        "cmd": "/dungeon ready",
        "desc": "Accept the ready check."
      },
      {
        "cmd": "/dungeon decline",
        "desc": "Decline the ready check."
      },
      {
        "cmd": "/dungeon leave",
        "desc": "Leave your run."
      },
      {
        "cmd": "/dungeon info",
        "desc": "See your current run."
      },
      {
        "cmd": "/dungeon damage",
        "desc": "Your party's damage in the current run."
      },
      {
        "cmd": "/dungeon top <dungeon>",
        "desc": "The best clears of a dungeon."
      }
    ]
  },
  {
    "group": "Party & Social",
    "items": [
      {
        "cmd": "/arcane party",
        "desc": "Open the party screen (or press Y)."
      },
      {
        "cmd": "/party",
        "desc": "Short for /arcane party (works with every party command below)."
      },
      {
        "cmd": "/arcane party invite <player>",
        "desc": "Invite a player (leader only)."
      },
      {
        "cmd": "/arcane party accept",
        "desc": "Accept an invite."
      },
      {
        "cmd": "/arcane party leave",
        "desc": "Leave your party."
      },
      {
        "cmd": "/arcane party kick <member>",
        "desc": "Remove a member (leader only)."
      },
      {
        "cmd": "/arcane party promote <member>",
        "desc": "Make a member the leader."
      },
      {
        "cmd": "/arcane party disband",
        "desc": "Disband your party."
      },
      {
        "cmd": "/pc [message]",
        "desc": "Send a party message, or toggle party chat."
      },
      {
        "cmd": "/lfp <what> [note]",
        "desc": "Post in the Party Finder: dungeon, worldboss, quest or any."
      },
      {
        "cmd": "/lfp list [what]",
        "desc": "See Party Finder listings."
      },
      {
        "cmd": "/lfp join <player>",
        "desc": "Join a listing."
      },
      {
        "cmd": "/lfp cancel",
        "desc": "Remove your listing."
      },
      {
        "cmd": "/duel <player>",
        "desc": "Ask a player near you for a friendly duel. /duel accept, /duel decline and /duel toggle answer requests."
      },
      {
        "cmd": "/viewplayer <player>",
        "desc": "See a player's class, level, power, gear, pet and mount. In a town you can also right-click them."
      },
      {
        "cmd": "/mail",
        "desc": "Your mailbox: gifts, and items that didn't fit in your bag."
      },
      {
        "cmd": "/trade <player>",
        "desc": "Ask a nearby player to trade (in a town)."
      },
      {
        "cmd": "/trade accept [player]",
        "desc": "Accept a trade request."
      },
      {
        "cmd": "/trade decline [player]",
        "desc": "Decline a trade request."
      },
      {
        "cmd": "/trade toggle",
        "desc": "Turn trade requests on or off."
      },
      {
        "cmd": "/trade claim",
        "desc": "Collect items returned to you."
      },
      {
        "cmd": "/market history",
        "desc": "Hold a Mythic item to see everyone who owned it before. Buy and sell at a Market Broker."
      }
    ]
  },
  {
    "group": "Mounts & Pets",
    "items": [
      {
        "cmd": "/stable",
        "desc": "Open your stable and buy horses (also /mounts)."
      },
      {
        "cmd": "/mount",
        "desc": "Call and ride your mount (also /ride)."
      },
      {
        "cmd": "/mounts",
        "desc": "Your mount stable (same as /stable)."
      },
      {
        "cmd": "/ride",
        "desc": "Ride your active mount (same as /mount)."
      },
      {
        "cmd": "/pets",
        "desc": "Open your pets."
      },
      {
        "cmd": "/pet",
        "desc": "Call or dismiss your active pet."
      },
      {
        "cmd": "/companions help",
        "desc": "Mount and pet help."
      }
    ]
  },
  {
    "group": "Settings",
    "items": [
      {
        "cmd": "/settings",
        "desc": "All settings in one place."
      },
      {
        "cmd": "/damagenumbers [on|off]",
        "desc": "Show or hide damage numbers."
      },
      {
        "cmd": "/combatlog [all|party|enemies|off]",
        "desc": "Choose what the battle log shows."
      },
      {
        "cmd": "/music [on|off]",
        "desc": "See what is playing, or turn music on or off."
      },
      {
        "cmd": "/wardrobe",
        "desc": "Change the look of your gear, pets and mounts."
      }
    ]
  }
];

const GUIDE = [
  {
    "title": "Install the RuneBlock client (optional)",
    "body": "Plain Minecraft 1.21.11 works. For the best experience play with the free RuneBlock client mod: it adds the HUD, the menus, the full map, the skill keys and a pet gift (versions older than 0.3.2 are refused). Download the <code>.mrpack</code> file from <a href=\"https://github.com/ASIACRAFT-DEV/runeblock-client/releases/latest\" target=\"_blank\" rel=\"noopener\">the releases page</a> and import it into the <b>Modrinth App</b> (Create instance → Import from file) or <b>Prism Launcher</b> (Add Instance → Import). It sets up Minecraft 1.21.11, Fabric and Fabric API for you.",
    "cmds": []
  },
  {
    "title": "Connect and pick RuneBlock",
    "body": "Add the server <code>play.cobbleasia.net</code>. It is the Cobble Asia network: pick <b>RuneBlock</b> in the lobby. RuneBlock has been open since December 27.",
    "cmds": []
  },
  {
    "title": "Set a password",
    "body": "On your first visit, register with a password of 5 to 30 characters, typed twice. When you return, log in with it.",
    "cmds": [
      "/register <password> <password>",
      "/login <password>"
    ]
  },
  {
    "title": "Accept the resource pack",
    "body": "The server sends the RuneBlock resource pack. <b>Accept it</b>: it carries the menus, models and music, and declining disconnects you.",
    "cmds": []
  },
  {
    "title": "Finish the tutorial island",
    "body": "Four short stops. You land right in your <b>first fight</b> with your class weapon in hand, then try your <b>first skill</b>, take a set of <b>Ironbound armour</b> (put it on), and step through the <b>portal</b>, where the Adventurer's Handbook opens. You get a free <b>Shadow Horse</b> at the start, and finishing gives <b>100 Gold</b>. You choose your class when you create your character. Skipped it? You start as a <b>Warrior</b> and can change once for free before level 5.",
    "cmds": [
      "/tutorial class <class>",
      "/tutorial hint",
      "/guide"
    ]
  },
  {
    "title": "Start Act 1",
    "body": "In Cyrandel the story starts by itself: <b>Pell</b> waits on the road outside the west gate. Acts 1 to 4 are open on your first day, and a new Act opens every day after that. Follow the arrow and the quest panel. Press <b>J</b> for your Quest Journal.",
    "cmds": [
      "/track next",
      "/arcane journal"
    ]
  },
  {
    "title": "Grow stronger",
    "body": "Every level gives <b>2 stat points</b> and a <b>Skill Point</b>; skill nodes also cost Souls. Cast with <b>R</b>, <b>Z</b>, <b>V</b> and <b>Left Alt</b>. <b>Keep some Souls on you</b>: dying costs 25% of them, but dying with none drops your whole inventory.",
    "cmds": [
      "/stats",
      "/skilltree",
      "/skills",
      "/souls"
    ]
  },
  {
    "title": "Open your first caskets",
    "body": "Monsters drop sealed <b>Rune Caskets</b>. Take them to the <b>Item Revealer</b> near the Cyrandel plaza. Melt what you don't need at <b>Hob Marrin</b> the Blacksmith for Gold, and buy potions from the <b>Alchemist</b>.",
    "cmds": [
      "/accessories",
      "/itemlock"
    ]
  },
  {
    "title": "Earn a dungeon key",
    "body": "From level 3, hunt the <b>Grave-Warden Herald</b> in the Cyrandel region for a <b>Mossgrave Cellars Key</b>, then bring up to three friends to the <b>Mossgrave Warden</b> in Cyrandel. Read the <a href=\"rb-wiki.html\">beginner's wiki</a> for everything else.",
    "cmds": [
      "/lfp dungeon",
      "/dungeon start mossgrave_cellars"
    ]
  }
];

const NEWS = [
  {
    "tag": "Patch notes",
    "title": "January 1: Act 8, Task Boards and welcome gifts",
    "body": "A new Act in the jungle, quick tasks on every road, seven gifts for new players, and a golden line to whatever you're looking for.",
    "link": "rb-patchnotes.html"
  },
  {
    "tag": "World",
    "title": "A brand-new map with eight regions",
    "body": "A walled castle city, a jungle, a snowbound village, a temple town in the mountains: every region has its own town, levels and music.",
    "link": "runeblock.html#world"
  },
  {
    "tag": "Release",
    "title": "RuneBlock is open",
    "body": "Released on December 27 with a new world, a fresh start for everyone and a free Shadow Horse for every account.",
    "link": "runeblock.html#release"
  },
  {
    "tag": "Guide",
    "title": "New here? Start with the wiki",
    "body": "How to join, what to do in your first hour, classes, gear, dungeons and bosses, all in one place.",
    "link": "rb-wiki.html"
  }
];

const PATCHNOTES = [
  {
    "date": "2027-01-01",
    "tag": "Update",
    "title": "The tutorial starts with a fight",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>Fight first.</strong> New characters land right in their first fight, weapon in hand, and then try their first skill. The walk before it is gone."
      },
      {
        "type": "new",
        "text": "<strong>One free class change.</strong> Skipped the class screen? You start as a Warrior and can change your class once for free before level 5."
      },
      {
        "type": "fixed",
        "text": "<strong>Mages and Priests.</strong> Your attacks no longer stop at other players standing in the way."
      }
    ]
  },
  {
    "date": "2027-01-01",
    "tag": "Major Update",
    "title": "Act 8, Task Boards and welcome gifts",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Act 8: Stonereach.</strong> Twelve new quests in the jungle of Verdant Oasis, from level 62, with a new dungeon (the Hall of Entries, from level 73) and four new monster camps for levels 60 to 79. Act 8 opens the day after your Act 7. The first players get in on January 3 at 8:00 AM (UTC+8). Your level cap goes up to 80 on the same day."
      },
      {
        "type": "new",
        "text": "<strong>Task Boards.</strong> Two boards stand on the roads of every area, for players from level 5. Right-click one and pick from three tasks. Each pays XP, Gold and Souls as soon as you're done, and new tasks come every day. /tasks shows yours."
      },
      {
        "type": "new",
        "text": "<strong>Seven welcome gifts.</strong> New to RuneBlock? Finish your first quest and a gift waits in /mail. Log in on another day for the next one. The second one is a Pet Egg, and a missed day costs you nothing."
      },
      {
        "type": "new",
        "text": "<strong>Bram helps with your first dungeon.</strong> He waits beside the Mossgrave Warden. Talk to him and he fights at your side for free until you clear Mossgrave Cellars for the first time."
      },
      {
        "type": "new",
        "text": "<strong>Find anything.</strong> Type /find blacksmith, /find raider sigil or /find task board and a golden line leads you to the nearest one. It works for every shop, dungeon, monster material and Task Board."
      },
      {
        "type": "new",
        "text": "<strong>Meet other players.</strong> Right-click a player in town to see their class, level, power, gear, pet and mount, and to invite, trade, duel or whisper. Elsewhere, use /viewplayer and their name."
      },
      {
        "type": "new",
        "text": "<strong>Three side quests by the sea and in the desert.</strong> Pip Dunmore (from level 24), Harbourmaster Orla Brine (from level 40) and Ferryman Pomfret Vane (from level 41) have work for you. The rewards are looks for /wardrobe."
      },
      {
        "type": "new",
        "text": "<strong>Daily and weekly quests for parties and pets.</strong> Clear dungeons with a friend, or fight with your pet out. Party quests are optional."
      },
      {
        "type": "improved",
        "text": "<strong>Act 4 for everyone.</strong> New players start with Acts 1 to 4 open and can reach level 30 on their first day."
      },
      {
        "type": "improved",
        "text": "<strong>An easier Act 1.</strong> Your first fight starts right where the tutorial ends. Every Burrow Risen, Gutter Rat, Shambler and Thicket Weaver counts for the quests that ask for them. If you get stuck in one of the first quests, a reminder and the golden line help you on."
      },
      {
        "type": "improved",
        "text": "<strong>Living towns.</strong> Townsfolk walk around in all seven towns. Click one for a chat."
      },
      {
        "type": "improved",
        "text": "<strong>See your XP.</strong> Every kill shows its XP over the monster. You can turn it off in /settings. /activity shows when most players are online."
      },
      {
        "type": "improved",
        "text": "<strong>Shops, dungeons and boards on your map.</strong> Version 0.3.6 of our GUI mod shows them on the map and the minimap. Click one on the map to pin it. The update is optional: search for RuneBlock GUI on CurseForge."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Turning pages at the Blacksmith no longer disconnects you. Into the Old Granary in Act 2 opens at level 10. Quests with several spots lead you from one to the next. Story bosses no longer show as level 1. The name of the monster that killed you no longer stays in the air. Townsfolk near you no longer lower your chance to meet a rare monster."
      }
    ]
  },
  {
    "date": "2026-12-30",
    "tag": "Update",
    "title": "Act 7, side quests and /spawn",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Act 7: Cinderreach.</strong> 12 new quests and three new bosses at Stonehelm, for levels 50 to 65. Act 7 opens the day after your Act 6. You can enter Stonehelm from level 47."
      },
      {
        "type": "new",
        "text": "<strong>The Scarecrow's Wardrobe.</strong> Tobias Oake in Briar Glen says his scarecrows dress too well. Collect all four pieces and wear the look with /wardrobe (from level 9)."
      },
      {
        "type": "new",
        "text": "<strong>Facing the Harvest and Letters for the Roots.</strong> Elder Wren knows an old rhyme about the scarecrows (from level 10), and a baker in the Mangrove village has four letters to deliver (from level 15)."
      },
      {
        "type": "new",
        "text": "<strong>Lost? Type /spawn.</strong> It takes you to Cyrandel for free, every 30 minutes. Not in a fight or in a dungeon."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Pressing Cancel on the register screen no longer leaves you stuck without an account. You have 2 minutes to log in instead of 1. The map no longer shows when a world boss wakes up. Riding into a region that's too high for you puts you down just before the border."
      }
    ]
  },
  {
    "date": "2026-12-30",
    "tag": "Update",
    "title": "Pinned minimap and daily power ranking",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Pinned minimap.</strong> Version 0.3.4 of our GUI mod shows a minimap under your quest list, with towns, gates, camps, world bosses, your party and your quest target. Press I to pin or unpin it, and [ and ] to zoom. The update is optional: get it on CurseForge under RuneBlock GUI, or from <a href=\"https://github.com/ASIACRAFT-DEV/runeblock-client/releases/tag/v0.3.4\">our GitHub</a>."
      },
      {
        "type": "improved",
        "text": "<strong>Map arrow.</strong> The arrow that shows you on the map is easier to read."
      },
      {
        "type": "new",
        "text": "<strong>Daily Power Ranking.</strong> When you log in, you see yesterday's top 3 players by Power. First place wins 1,000 Gold and 5 Ember Cores, second 600 and 3, third 400 and 2."
      },
      {
        "type": "improved",
        "text": "<strong>Ember Cores from dungeons.</strong> Every clear gives Ember Cores: Redrock Bandit Canyon 1, Rimehold Crypt 2, Drowned Grotto 3."
      }
    ]
  },
  {
    "date": "2026-12-29",
    "tag": "Update",
    "title": "Duels, the Wishing Well and monster weaknesses",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Dungeon rooms.</strong> Every run draws its own rooms: caves, round halls, chapels, collapsed ruins and winding tunnels. Your first clear of a dungeon is never a corrupted run."
      },
      {
        "type": "improved",
        "text": "<strong>No more PvP in the wild.</strong> Players can't hurt each other, so you can fight bosses side by side."
      },
      {
        "type": "new",
        "text": "<strong>Duels anywhere.</strong> Stand near a player and type /duel and their name. If they accept, only you two can fight, right there. You lose nothing."
      },
      {
        "type": "new",
        "text": "<strong>The Wishing Well.</strong> A short quest in Act 4 opens the well in Dusthaven and gives you a free wish: a weapon or armour look you don't own yet. Daily and weekly quests give more Wish Tokens."
      },
      {
        "type": "new",
        "text": "<strong>Monster weaknesses.</strong> Monsters from level 15 up have an element. The plate over their head shows what they resist and what they're weak to."
      },
      {
        "type": "new",
        "text": "<strong>News with pictures.</strong> /news is now a screen with pictures, no mods needed."
      },
      {
        "type": "improved",
        "text": "<strong>Combat.</strong> A Mage's wand attack hits up to 2 monsters in a line, a staff attack up to 3. Monsters from level 20 up are harder to knock back."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> The Ashen Colossus: its circles stop moving one second before they hit. Skeleton bosses no longer run away from pets. Key Guardians only appear under open sky. Dungeon keys that don't fit in your bag wait in /mail."
      }
    ]
  },
  {
    "date": "2026-12-29",
    "tag": "Update",
    "title": "A faster start and hired heroes",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>Three Acts on your first day.</strong> New players start with Acts 1, 2 and 3 open and can reach level 25 on day 1. After that, one more Act opens every day: level 30 on day 2, 40 on day 3 and 70 from day 4."
      },
      {
        "type": "improved",
        "text": "<strong>Already playing?</strong> If you joined on December 28, you move up too, and XP saved at your old level cap is paid out when you log in. If you started on December 27, your days stay the same."
      },
      {
        "type": "new",
        "text": "<strong>A boss in your first quest.</strong> Beat the Briar-Back Matriarch on the road outside Cyrandel and take a weapon made for your class."
      },
      {
        "type": "new",
        "text": "<strong>Hired heroes.</strong> Type /dungeon hire before you enter the Mossgrave Cellars. Bram holds the monsters and Ilse heals. They fight at half a player's strength and take no loot. Your first hire each day is free, then each hero costs 60 Gold per run."
      },
      {
        "type": "new",
        "text": "<strong>Party bonus.</strong> Every other real player in your dungeon party gives you +10% Souls and XP for the clear."
      },
      {
        "type": "improved",
        "text": "<strong>Shorter Act 1 quests.</strong> Fewer steps that only open a menu, less walking back to Pell, and new fights on the way."
      },
      {
        "type": "improved",
        "text": "<strong>First Mossgrave run.</strong> If you lose your very first run, you're back at the entrance with full health and a free key."
      },
      {
        "type": "improved",
        "text": "<strong>Steel armour from level 3.</strong> The Steel Visor, Steelguard, Steel Legguards and Steelwalkers can be worn two levels earlier, with the same stats."
      },
      {
        "type": "new",
        "text": "<strong>Timers and your next goal.</strong> Timed effects show in the top left with the time they have left. A line under your quest tracker names your next big goal."
      },
      {
        "type": "improved",
        "text": "<strong>Tutorial.</strong> Every stop moves on by itself after a short while, so you can't get stuck."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Archers see their skill combos the way they click them with a bow. Right-clicking an NPC no longer puts on the armour you are holding. NPC talks name the right keys."
      }
    ]
  },
  {
    "date": "2026-12-28",
    "tag": "Update",
    "title": "Opening weekend",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Waypoint Crystals.</strong> Every town's travel gate has a big crystal. Step under it to travel. It stays grey until you walk up to it for the first time."
      },
      {
        "type": "new",
        "text": "<strong>NPC talk window.</strong> Talks open in their own window with the NPC's portrait. Right-click to go on or pick the marked answer, use the mouse wheel to move the mark, or press a number key."
      },
      {
        "type": "new",
        "text": "<strong>Create your character.</strong> New characters pick a name, one of five races, a look and a class, and arrive next to Pell."
      },
      {
        "type": "new",
        "text": "<strong>Daily and weekly quests.</strong> Elder Wren opens them early in Act 2. /dailies shows 3 a day and 3 a week."
      },
      {
        "type": "new",
        "text": "<strong>Your first pet.</strong> Edda Pike gives you a Pet Egg in Act 2. Finishing all three weekly quests gives you another."
      },
      {
        "type": "new",
        "text": "<strong>Town Collection and titles.</strong> Every town has a tool and a hat to earn, looks only. /collection shows all 16, and /titles shows the titles you earned."
      },
      {
        "type": "improved",
        "text": "<strong>Dungeons.</strong> All 8 dungeons have a new layout and new kinds of rooms, and a Rest Shrine before every boss. Keys work from anywhere in your bag."
      },
      {
        "type": "new",
        "text": "<strong>Find a party.</strong> Walk up to a dungeon Warden and click [Find a party] in the chat, or type /lfp dungeon."
      },
      {
        "type": "improved",
        "text": "<strong>No more lost items.</strong> When your bag is full, quest rewards, forged gear and rare monster drops wait in /mail."
      },
      {
        "type": "new",
        "text": "<strong>/settings and /uses.</strong> /settings puts music, damage numbers, auto-attack, skill keys and more on one page. /uses shows what a Blacksmith makes from the material you hold."
      },
      {
        "type": "improved",
        "text": "<strong>New menus.</strong> The Blacksmith, Mount Stable, Market, Gemsmith, Item Revealer, Alchemist, Mail, Trade, Daily Quests and Pets have a new look. Every button is where it was. The Codex has a Dungeons page."
      },
      {
        "type": "improved",
        "text": "<strong>Tougher monsters.</strong> Monsters from Elderwood onwards have more health. World bosses have levels from 20 to 70 and more health. Azkharoth has a new model in both of her forms."
      },
      {
        "type": "new",
        "text": "<strong>Gear.</strong> Monsters drop Accessory Caskets, the Blacksmith can forge Legendary gear with materials from world bosses, and four dungeons drop their own named gear. Rune Dice, which reroll a piece of gear, come from the harder dungeons and the two strongest world bosses."
      },
      {
        "type": "improved",
        "text": "<strong>Balance.</strong> Health Regen now counts per 4 seconds: a little faster on gear, slower in the skill tree."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Textures that fail to download are tried again, also from a second address. Slow connections get 90 seconds instead of 30. The runaway foals in Act 1 are really there now. Crops can't be trampled any more."
      }
    ]
  },
  {
    "date": "2026-12-27",
    "tag": "Official Release",
    "title": "The official RuneBlock release",
    "changes": [
      {
        "type": "new",
        "text": "<strong>A new world.</strong> Neptar is gone. The new map has eight regions, each with its own town: Cyrandel, Briar Glen, Elderwood, Dusthaven, Frostfall, Havenport, Verdant Oasis (now a jungle) and Stonehelm. It is smaller than Neptar, so towns, camps and dungeons are closer together."
      },
      {
        "type": "new",
        "text": "<strong>A fresh start.</strong> Everyone begins with a new character. Your login from the beta still works."
      },
      {
        "type": "new",
        "text": "<strong>One Act a day.</strong> The story opens one Act per day, counted from the day your account first joins. Your level cap follows: 10 on day 1, 16 on day 2, 25 on day 3, 30 on day 4, 40 on day 5 and 70 from day 6. A new day starts at 8:00 AM (UTC+8)."
      },
      {
        "type": "new",
        "text": "<strong>5 new story quests</strong> in Acts 1 to 3 show you the skill tree, the bank and market, parties, character slots, dungeons and the Nightmare Temple."
      },
      {
        "type": "new",
        "text": "<strong>Regions open by level.</strong> You can't enter a region that is too strong for you: Briar Glen 7, Elderwood 12, Dusthaven 18, Frostfall 25, Havenport 35, Verdant Oasis 45, Stonehelm 55."
      },
      {
        "type": "new",
        "text": "<strong>No mods needed.</strong> Plain Minecraft 1.21.11 works from the tutorial on. The free RuneBlock client adds the HUD, the full map, hotkeys and a Rune Golemling pet as a gift: /client."
      },
      {
        "type": "new",
        "text": "<strong>Gifts.</strong> Every account gets a free Shadow Horse at the start of the tutorial. Open Beta players who reached Act 5 and level 50 get their dragon mount when they log in."
      },
      {
        "type": "new",
        "text": "<strong>New music.</strong> An orchestral theme for each of the eight regions, a main theme when you log in and a new track for the tutorial island."
      },
      {
        "type": "improved",
        "text": "<strong>All gear in 3D.</strong> 323 weapons, armour pieces and accessories have a new 3D model, and every armour set has a new look when you wear it."
      },
      {
        "type": "improved",
        "text": "<strong>Monsters, bosses and mounts rebuilt.</strong> New models for 71 monsters, the five dragons, the Dune Strider, the Frostmane Ram and most bosses, including the Nightmare Temple's."
      },
      {
        "type": "improved",
        "text": "<strong>Themed dungeons.</strong> Each of the eight dungeons has its own look: cobwebbed cellars, mine rails, roots, bandit banners, ice, glowing coral, sarcophagi and lava hearths."
      },
      {
        "type": "improved",
        "text": "<strong>Tutorial.</strong> The instructions match how you play, with or without the client. A knockout on the tutorial island costs you nothing."
      },
      {
        "type": "improved",
        "text": "<strong>Combat.</strong> Weapons hit only the target you strike: cleave and sword sweeps are gone. The Thicket Weaver no longer webs you; its hits slow you for 2 seconds."
      },
      {
        "type": "improved",
        "text": "<strong>World bosses have new lairs.</strong> /bosses shows where each one sleeps."
      },
      {
        "type": "fixed",
        "text": "<strong>Mounts.</strong> The Mount Whistle no longer plays a horn sound, mounts keep their head straight, and you can move items in your bag while riding."
      },
      {
        "type": "improved",
        "text": "<strong>Not in at release.</strong> Duels (/duel) are off until the new map has an arena, and Elderwood village has no shops or bank yet."
      }
    ]
  },
  {
    "date": "2026-12-09",
    "tag": "Update",
    "title": "Town services, Royal Bank, duels",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Services in every town.</strong> Banker, Shopkeeper, Blacksmith, Armourer, Gemsmith, Item Revealer, Alchemist and Stable Master, not only in Cyrandel."
      },
      {
        "type": "improved",
        "text": "<strong>The Royal Bank replaces the Ender Chest.</strong> Your Ender Chest items move into your bank vault, and /ec points you to a Banker."
      },
      {
        "type": "new",
        "text": "<strong>Duels.</strong> /duel &lt;name&gt; challenges another player to a friendly 1v1. Nobody dies and nothing is lost."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Story bosses in Acts 3 to 6 fight at their full health."
      }
    ]
  },
  {
    "date": "2026-12-08",
    "tag": "Update",
    "title": "Deaths, shared pets, beam cooldown",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>Dying.</strong> You respawn right away, and only you see that you died and how many Souls you lost. Falling in a dungeon, the Nightmare Temple or a raid costs no Souls."
      },
      {
        "type": "improved",
        "text": "<strong>Pets are shared</strong> by all characters on your account. Mounts stay with their character."
      },
      {
        "type": "improved",
        "text": "<strong>Beams have their own cooldown.</strong> An early click fires as soon as the beam is ready, and fast clicking doesn't slow it down."
      },
      {
        "type": "new",
        "text": "<strong>/autoattack hold.</strong> Hold your attack button and your weapon attacks whenever it's ready. Needs the RuneBlock client 0.3.3 or newer."
      },
      {
        "type": "improved",
        "text": "<strong>Changes.</strong> Key Guardians near a dungeon return every 30 minutes. The one-time Act chests and Act 4's Dragon Egg reward are gone for now."
      }
    ]
  },
  {
    "date": "2026-12-07",
    "tag": "Update",
    "title": "Auto-attack, compass pins, Corrupted runs",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Nightmare Temple is back.</strong> Type /temple from level 15: four elemental Courts and the Elemental Throne on Normal, Hard or Nightmare, for 1 to 4 players."
      },
      {
        "type": "new",
        "text": "<strong>/autoattack.</strong> While it's on, the monster in your crosshair is hit whenever your weapon is ready (melee, wands, staffs, grimoires; not bows). /autoattack off stops it."
      },
      {
        "type": "new",
        "text": "<strong>/pin.</strong> Point your compass at a spot (/pin here, /pin &lt;x&gt; &lt;z&gt;) or at a party member (/pin party &lt;name&gt;). /pin clear goes back to your quest."
      },
      {
        "type": "improved",
        "text": "<strong>Gems.</strong> A gem in a weapon also turns part of its neutral damage into the gem's element, more for higher gem tiers. The tooltips show how much."
      },
      {
        "type": "improved",
        "text": "<strong>Potions.</strong> Every potion holds 3 sips, and up to 30 fit in one slot."
      },
      {
        "type": "new",
        "text": "<strong>Corrupted runs.</strong> Sometimes a dungeon run is Corrupted: monsters are 10 levels higher and the rewards are 1.5× bigger."
      },
      {
        "type": "improved",
        "text": "<strong>Boss health.</strong> A dungeon boss's health bar shows its real HP numbers."
      },
      {
        "type": "new",
        "text": "<strong>Quest level lock.</strong> A quest can't be started more than 3 levels below its level. The NPC tells you when to come back."
      },
      {
        "type": "new",
        "text": "<strong>Hidden chests.</strong> Each Act hides a one-time chest somewhere its story takes you. It opens for you once you've finished that quest."
      },
      {
        "type": "new",
        "text": "<strong>Market history.</strong> Hold a Mythic item and type /market history to see everyone who owned it before."
      },
      {
        "type": "improved",
        "text": "<strong>Tips in chat.</strong> A tip about a useful command shows in chat every few minutes."
      },
      {
        "type": "fixed",
        "text": "<strong>Next server restart:</strong> auto-attack fires as soon as a normal click would · offline party members show their name · old Druid gear gives Priests its stats again · Act 2's first step no longer mentions a cart that isn't there."
      }
    ]
  },
  {
    "date": "2026-12-06",
    "tag": "Major Update",
    "title": "Priest rework, dragons and drops fixed",
    "changes": [
      {
        "type": "fixed",
        "text": "<strong>Drops fixed.</strong> Caskets, elemental gems and crafting parts (Raider Sigils and the rest) drop properly. A sealed casket shows the real level of the item inside, and plain vanilla zombies no longer drop caskets."
      },
      {
        "type": "new",
        "text": "<strong>Priest rework: Hierophant and Soulbinder.</strong> Hierophant heals gather Grace, and Seraph's Wrath spends it on a holy strike. Soulbinder binds its soul to an ally with Soulbond, and skill damage heals them. Inquisitor, Oracle and Druid are gone: every Priest's tree was reset once with all Souls back, plus Priest gear for their level."
      },
      {
        "type": "new",
        "text": "<strong>Dragons fly.</strong> Every dragon can fly, whatever its rarity (not over towns or in combat). Dragon Eggs: buy one at the Stable Master (25,000 Gold + 5,000 Souls, from level 40), find one from world and dungeon bosses (rare), get one for finishing Act 4, or trade one on the Player Market."
      },
      {
        "type": "improved",
        "text": "<strong>Combat and dungeons.</strong> Double Strike shows its second hit as its own number. Arrows hurt Enderman-type monsters. A dungeon boss's health bar no longer jumps back to full. When a run ends you're sent back to that dungeon's entrance."
      },
      {
        "type": "improved",
        "text": "<strong>NPCs and world.</strong> NPC conversations have a new chat-style look. No more farm animals in the wild."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Decorated pots can't be filled or broken any more. A weapon's stat requirement turns green as soon as you have the points. Act 5 · The Chart: the observatory hatch is back."
      }
    ]
  },
  {
    "date": "2026-12-06",
    "tag": "Update",
    "title": "Craft your own gear",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Forge at the Blacksmith.</strong> New Weapons, Armour and Accessories tabs: forge Common to Epic gear from monster parts, metal (smelted in the Smelt tab) and Souls. Forged gear rolls its stats like a casket item. Legendary and Mythic gear still only come from caskets, dungeons and raids."
      },
      {
        "type": "new",
        "text": "<strong>Recipe book.</strong> /codex → Recipes shows everything you can forge and which materials you already have."
      },
      {
        "type": "improved",
        "text": "<strong>Weapons in hand.</strong> No floating sparkle bits; big weapons look big, daggers smaller, and grimoires are held like a book."
      }
    ]
  },
  {
    "date": "2026-12-06",
    "tag": "Major Update",
    "title": "Mage rework, character slots and a new Cyrandel",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Mage rework: Arcanist and Summoner.</strong> Arcanist deals damage over time: lay your curses, then Rupture them. Summoner fights with Glimmer, swaps Ember, Stone and Gale with Call Spirit, and has the ultimate Wyrm Ascension. Every Mage's tree was reset once with all Souls back, plus a one-time gear kit."
      },
      {
        "type": "new",
        "text": "<strong>Character slots.</strong> /characters: up to 3 characters per account. Create, switch, rename or delete; a new character starts fresh with the tutorial."
      },
      {
        "type": "new",
        "text": "<strong>Cyrandel.</strong> The service NPCs have their own houses around the plaza, quest marks show where your next quest starts (gold !) and where your step sends you (green ?), a Stable Master has his own barn, and Training Dummies in the Guild hall show your damage and DPS."
      },
      {
        "type": "improved",
        "text": "<strong>Dungeons.</strong> Every dungeon has an entrance Warden: hold your key and click it. Each run ends with a damage summary (/dungeon damage, /dungeon top &lt;dungeon&gt;). Keys only come from Key Guardians, and dungeon monsters give XP and Gold: the rewards are in the vault."
      },
      {
        "type": "improved",
        "text": "<strong>Items and loot.</strong> v5 gear has its own item looks and shows Condition %, caskets drop at most 3 levels above you, the General Store has a Sell button, and the Bestiary has a Drops page for every monster."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> Smoother server with many players online, quest bosses no longer pile up, quest monsters come back by themselves in every Act, and you can talk to NPCs 3 seconds after a fight."
      }
    ]
  },
  {
    "date": "2026-12-05",
    "tag": "Major Update",
    "title": "Seven new dungeons",
    "changes": [
      {
        "type": "new",
        "text": "<strong>One dungeon for every region after Cyrandel,</strong> for parties of 1 to 4: Old Granary Mine (Briar Glen), Rootdeep Hollow (Elderwood), Redrock Bandit Canyon (Dusthaven), Rimehold Crypt (Frostfall), Drowned Grotto (Havenport), Sunken Tomb (Verdant Oasis) and Deep Forge (Stonehelm). /dungeon list shows their levels."
      },
      {
        "type": "new",
        "text": "<strong>Bosses fight back.</strong> Each new dungeon has a mini-boss and a final boss with phases and marked attacks. Hit a charging boss hard to stagger it, hit it from the front when you see COUNTER!, and break its weak part for extra damage."
      },
      {
        "type": "new",
        "text": "<strong>Key Guardians.</strong> Each dungeon has a Key Guardian roaming its region. Everyone who does a real share of its damage gets a key, and so does their party nearby."
      }
    ]
  },
  {
    "date": "2026-12-05",
    "tag": "Open Beta",
    "title": "RuneBlock is open",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>Play without the mod.</strong> You can join without the RuneBlock client mod (plain menus) and get a download link in chat. The mod adds the HUD, menus and skill keys."
      },
      {
        "type": "improved",
        "text": "<strong>Skill keys by default.</strong> Skills go on R, Z, V and Left Alt (rebindable). Mouse combos: /skillkeys mouse on."
      },
      {
        "type": "improved",
        "text": "<strong>Towns are safe.</strong> Wild monsters no longer spawn inside towns, and Fernhollow camp is neutral ground like Westfield."
      },
      {
        "type": "improved",
        "text": "<strong>Changes.</strong> Well Rested is gone, monsters no longer cast Hex, Mossgrave Cellars has a reward vault behind the boss, and Act 1's armour rewards are Sealed Armour Caskets."
      },
      {
        "type": "new",
        "text": "<strong>Social.</strong> Type [item] in chat to show the item you're holding. New shortcuts: /party and /character."
      },
      {
        "type": "fixed",
        "text": "<strong>Fixes.</strong> The \"Network Protocol Error\" disconnects, early staff and wand clicks, skills hitting pets, Blink on paths and slabs, Act 1 quest monsters coming back by themselves, and pets flickering in dungeons."
      }
    ]
  },
  {
    "date": "2026-12-01",
    "tag": "Update",
    "title": "Ready for launch",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>Level cap 70.</strong> The cap rises as new Acts and regions arrive."
      },
      {
        "type": "new",
        "text": "<strong>New starter gear.</strong> New characters get their class weapon in the training yard and a set of Ironbound armour from the tutorial supplies."
      },
      {
        "type": "improved",
        "text": "<strong>Older gear retired.</strong> Gear from before the November gear update can no longer be crafted, bought or dropped. Pieces you own keep working."
      },
      {
        "type": "new",
        "text": "<strong>Login protection.</strong> You can't be hurt right after logging in until you move, attack or use something."
      },
      {
        "type": "improved",
        "text": "<strong>Titles wait for conversations.</strong> Level-up and unlock titles now show after an NPC conversation closes."
      },
      {
        "type": "improved",
        "text": "<strong>Mossgrave keys.</strong> World bosses no longer give keys: hunt the Grave-Warden Herald instead. Dungeon \"Lucky find\" messages now name the reward."
      },
      {
        "type": "improved",
        "text": "<strong>Anti-heal.</strong> Hexed targets now receive half of their healing instead of none."
      }
    ]
  },
  {
    "date": "2026-11-30",
    "tag": "Major Update",
    "title": "A living world",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Acts 5 and 6.</strong> The story continues through Frostfall and Havenport: 6 Acts and 61 main quests in all."
      },
      {
        "type": "new",
        "text": "<strong>Quest Journal.</strong> Press J to see every Act and quest."
      },
      {
        "type": "new",
        "text": "<strong>Eight regions.</strong> Monster levels now rise region by region, from Cyrandel (1–10) to Stonehelm (55–70), and monsters roam in packs."
      },
      {
        "type": "new",
        "text": "<strong>Camp elites and rares.</strong> Every camp has an elite, and rare Awakened, Vault-Runner and Hollowed monsters can appear while you hunt."
      },
      {
        "type": "improved",
        "text": "<strong>World bosses wake without a timer.</strong> Rain, rumbles and a distant horn warn nearby players, and bosses grow stronger with more players around."
      },
      {
        "type": "new",
        "text": "<strong>Grave-Warden Herald.</strong> A Key Guardian in the Cyrandel region that drops the Mossgrave Cellars Key."
      },
      {
        "type": "new",
        "text": "<strong>Adventurer's Handbook.</strong> Type /guide for a book of every command a new player needs."
      },
      {
        "type": "new",
        "text": "<strong>Townsfolk, music and more.</strong> Townsfolk walk Cyrandel's streets, the tutorial and combat have their own music, and /wardrobe changes the look of your gear and companions."
      },
      {
        "type": "improved",
        "text": "<strong>Client 0.3.2 required.</strong> Update the RuneBlock client before you join."
      }
    ]
  },
  {
    "date": "2026-11-29",
    "tag": "Major Update",
    "title": "A new story and new gear",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Acts 1 to 4.</strong> A new main story from Cyrandel through Briar Glen, Elderwood and Dusthaven replaces the old chapters."
      },
      {
        "type": "new",
        "text": "<strong>New gear.</strong> 323 weapons, armour pieces and accessories from level 1 to 70, with a new tooltip, stat requirements and elemental defence."
      },
      {
        "type": "improved",
        "text": "<strong>Cyrandel's shopkeepers have names.</strong> Old Fenn runs the General Store, Brenna Kettle the Armourer, Hob Marrin the Blacksmith and Ione Vess the Gemsmith."
      }
    ]
  },
  {
    "date": "2026-11-28",
    "tag": "Update",
    "title": "The Alchemist",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Alchemist shop.</strong> Buy healing, mana and elixir potions for Gold. All potions share one 3-second cooldown, with carry limits per kind."
      },
      {
        "type": "improved",
        "text": "<strong>Clearer travel limits.</strong> A locked destination now says the level it needs."
      }
    ]
  },
  {
    "date": "2026-11-26",
    "tag": "Update",
    "title": "Damage numbers",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Floating damage numbers.</strong> Coloured by element, bold for critical hits. Turn them off with /damagenumbers off."
      }
    ]
  },
  {
    "date": "2026-11-25",
    "tag": "Update",
    "title": "Melt and beams",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Melt.</strong> Hob Marrin the Blacksmith melts unwanted gear and sealed caskets for Gold, with a buy-back for your last 9 items."
      },
      {
        "type": "new",
        "text": "<strong>Beam attacks.</strong> Mages and Priests attack with a left-click beam; a Priest's beams also heal party members."
      },
      {
        "type": "improved",
        "text": "<strong>Caskets fit you.</strong> Caskets give gear for your level, and weapon caskets for your class."
      },
      {
        "type": "improved",
        "text": "<strong>Class weapons.</strong> Only Archers can shoot bows, and a weapon you don't meet the requirements for hits like an empty hand."
      },
      {
        "type": "improved",
        "text": "<strong>Item Revealer prices.</strong> Opening a casket costs more for higher levels and rarer caskets."
      },
      {
        "type": "improved",
        "text": "<strong>Content locked for the Open Beta.</strong> The Nightmare Temple and Trial of Reflection are locked until a later update, the Adventurers' Guild has closed, and only the Maelgor and Azkharoth Guardian Raids remain."
      }
    ]
  },
  {
    "date": "2026-11-21",
    "tag": "Update",
    "title": "Item Revealer and Mount Stable",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Item Revealer.</strong> Caskets are now sealed and opened by the Item Revealer in Cyrandel."
      },
      {
        "type": "new",
        "text": "<strong>Mount Stable.</strong> /stable sells horses for Gold, and your mount comes with a Mount Whistle."
      },
      {
        "type": "improved",
        "text": "<strong>Stat cap.</strong> A single stat can hold up to 100 points."
      }
    ]
  },
  {
    "date": "2026-11-18",
    "tag": "Open Beta",
    "title": "The Open Beta server",
    "changes": [
      {
        "type": "new",
        "text": "<strong>New home for RuneBlock.</strong> The Open Beta server is now the home of RuneBlock."
      },
      {
        "type": "new",
        "text": "<strong>Fresh start for everyone.</strong> Character progress from the closed beta has been wiped."
      },
      {
        "type": "improved",
        "text": "<strong>More Archer passives work.</strong> Nodes such as Run and Gun, Steady Hands, Long Shot, Camouflage and Open Season now apply their effects."
      }
    ]
  },
  {
    "date": "2026-11-17",
    "tag": "Update",
    "title": "Wilds of Shinkara",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Wilds of Shinkara.</strong> New town-themed monsters roam NEPTAR, including Dire Wolves, Bog Oozes, Dune Scorpions, Crag Harpies and Drowned Corsairs."
      },
      {
        "type": "improved",
        "text": "<strong>A new look for the Silent Commander.</strong> The world boss now has its own model and animations."
      },
      {
        "type": "improved",
        "text": "<strong>New skill icons.</strong> Skills that shared a borrowed icon now have their own art on the skill bar and in the skill tree."
      },
      {
        "type": "improved",
        "text": "<strong>Archer tree upgrades.</strong> Nodes such as Long Draw, Piercing Shot, Wide Volley, One Shot and Barbed Trap now apply their effects."
      },
      {
        "type": "fixed",
        "text": "<strong>Deadeye.</strong> It now boosts Power Shot as well as Snipe."
      }
    ]
  },
  {
    "date": "2026-11-16",
    "tag": "Major Update",
    "title": "Skill Trees",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Skill Trees.</strong> Each class now earns its skills, ultimates and passives from a tree. Open it with <code>/skilltree</code>."
      },
      {
        "type": "improved",
        "text": "<strong>Subclasses are now branches.</strong> Your build comes from the tree branches you invest in, so there is no longer a separate subclass pick."
      },
      {
        "type": "improved",
        "text": "<strong>Tome of Rebirth reset.</strong> The Tome now resets your skill tree and stat points and returns the Souls you spent on nodes."
      }
    ]
  },
  {
    "date": "2026-11-15",
    "tag": "Update",
    "title": "Tutorial Island and Mossgrave Cellars",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Tutorial island.</strong> New characters learn the basics on a small island before entering NEPTAR. Use <code>/tutorial skip</code> to skip it."
      },
      {
        "type": "new",
        "text": "<strong>Mossgrave Cellars.</strong> A room-by-room dungeon for up to four players. World bosses drop the key, and the Mossgrave Warden in Cyrandel lets you in."
      },
      {
        "type": "improved",
        "text": "<strong>Daylight in NEPTAR.</strong> The sky now stays bright for every player in the open world."
      },
      {
        "type": "improved",
        "text": "<strong>Boss damage limit removed.</strong> Nightmare Temple and Guardian Raid bosses no longer limit how much a single hit can deal."
      }
    ]
  },
  {
    "date": "2026-11-13",
    "tag": "Update",
    "title": "Music of NEPTAR",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Background music.</strong> Towns, regions, instances and world bosses now have their own music. Use <code>/music off</code> to turn it off."
      },
      {
        "type": "fixed",
        "text": "<strong>Dropping items from your inventory.</strong> It no longer types a skill combo by accident."
      }
    ]
  },
  {
    "date": "2026-11-12",
    "tag": "Update",
    "title": "Identification Rework",
    "changes": [
      {
        "type": "improved",
        "text": "<strong>New identification rolls.</strong> Gear rolls now show quality colours and stars, and holding Shift with the RuneBlock client shows the exact roll."
      },
      {
        "type": "fixed",
        "text": "<strong>Dropping items with a bow.</strong> Pressing the drop key no longer counts as a click in your skill combo."
      },
      {
        "type": "fixed",
        "text": "<strong>Horses at Teleport Gates.</strong> You no longer snap back to the Gate after travelling on horseback."
      }
    ]
  },
  {
    "date": "2026-11-11",
    "tag": "Update",
    "title": "Skill Keys",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Skill keys.</strong> Cast with R, Z, V and Left Alt alongside mouse combos. Rebind them under Options, Controls, RuneBlock."
      },
      {
        "type": "improved",
        "text": "<strong>More stat points.</strong> You now earn 2 stat points per level."
      },
      {
        "type": "improved",
        "text": "<strong>Enhancing and Enchant Scrolls removed.</strong> Gear is now improved through rarity, identification and gems."
      }
    ]
  },
  {
    "date": "2026-11-09",
    "tag": "Major Update",
    "title": "Caskets, Gems and Horses",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Rune Caskets.</strong> Hostile monsters in the open world can drop sealed gear. Right-click a casket or use <code>/identify</code> to open it."
      },
      {
        "type": "new",
        "text": "<strong>Elemental gems.</strong> Combine and socket gems of five elements at the new Gemsmith in Cyrandel."
      },
      {
        "type": "new",
        "text": "<strong>Horses.</strong> Buy a horse at <code>/stable</code> and call it with your Horse Whistle or <code>/mount</code>."
      },
      {
        "type": "new",
        "text": "<strong>Armour condition.</strong> Armour wears down as you take hits. The Blacksmith repairs it for Gold."
      },
      {
        "type": "new",
        "text": "<strong>Starter wands.</strong> Mages can now buy their first wand from the Armourer."
      },
      {
        "type": "improved",
        "text": "<strong>Elemental monsters.</strong> Many monsters now hit with an element, so elemental defence matters."
      },
      {
        "type": "fixed",
        "text": "<strong>Horses in instances.</strong> Horses can no longer be called inside the Nightmare Temple, Guardian Raids or the Trial of Reflection."
      }
    ]
  },
  {
    "date": "2026-11-08",
    "tag": "Major Update",
    "title": "Classes, Trading and Accessories",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Five classes.</strong> Warrior, Archer, Mage, Priest and Rogue have been rebuilt, and you can now choose your class from level 1."
      },
      {
        "type": "new",
        "text": "<strong>Player trading.</strong> Trade items and Gold in any town with <code>/trade</code>."
      },
      {
        "type": "new",
        "text": "<strong>Accessories.</strong> Wear a necklace, a bracelet and two rings. Open the slots with <code>/accessories</code>."
      },
      {
        "type": "improved",
        "text": "<strong>Fairer loot.</strong> Drops now belong to the player who dealt the most damage, and rare drops go straight to the bag."
      },
      {
        "type": "improved",
        "text": "<strong>Bows.</strong> Right-click now fires your bow, and Archer combos start with left-click."
      },
      {
        "type": "improved",
        "text": "<strong>Guild contracts in the quest tracker.</strong> Accepted contracts now show in your tracker, with an arrow to the target when it has a location."
      },
      {
        "type": "improved",
        "text": "<strong>Safer item handling.</strong> Press the drop key twice to drop an item, or lock it with <code>/itemlock</code>."
      }
    ]
  },
  {
    "date": "2026-11-06",
    "tag": "Update",
    "title": "Azkharoth Awakens",
    "changes": [
      {
        "type": "new",
        "text": "<strong>Azkharoth, the God-Eater.</strong> The Worldbreaker raid adds a third Guardian Raid level."
      },
      {
        "type": "new",
        "text": "<strong>Echo of Azkharoth.</strong> A fifth world boss now appears in the Endlands."
      },
      {
        "type": "fixed",
        "text": "<strong>Camp contracts.</strong> Guild hunts tied to a camp now only count monsters from that camp."
      },
      {
        "type": "fixed",
        "text": "<strong>Temple wards.</strong> Arrows and projectile skills can now hit wards in the Nightmare Temple."
      }
    ]
  }
];

const TEAM = [
  {
    "group": "Core Team",
    "members": [
      {
        "name": "Kuro",
        "handle": "kuwusaki",
        "role": "Owner & Lead Developer",
        "avatar": "assets/team/kuro.gif"
      },
      {
        "name": "Indi",
        "handle": "IndigoPulse13_",
        "role": "Owner & Content Design",
        "avatar": "assets/team/indigopulse.jpg"
      },
      {
        "name": "Velpecula",
        "handle": "VelpeculaTheFox",
        "role": "Owner",
        "avatar": "assets/team/velpecula.gif"
      },
      {
        "name": "Ett",
        "role": "Game Master",
        "mc": "EttLel"
      }
    ]
  },
  {
    "group": "CBT Testers",
    "members": [
      {
        "name": "BnanakinSkyWalkr",
        "role": "CBT",
        "mc": "BnanakinSkyWalkr"
      },
      {
        "name": "CallMeAtom",
        "role": "CBT",
        "mc": "CallMeAtom"
      },
      {
        "name": "claooo",
        "role": "CBT",
        "mc": "claooo"
      },
      {
        "name": "DarkSeverin",
        "role": "CBT",
        "mc": "DarkSeverin"
      },
      {
        "name": "DennnPham",
        "role": "CBT",
        "mc": "DennnPham"
      },
      {
        "name": "GKRV_Tamilan",
        "role": "CBT",
        "mc": "GKRV_Tamilan"
      },
      {
        "name": "IllusionOp",
        "role": "CBT",
        "mc": "IllusionOp"
      },
      {
        "name": "Karanx",
        "role": "CBT",
        "mc": "Karanx"
      },
      {
        "name": "kujos1mc",
        "role": "CBT",
        "mc": "kujos1mc"
      },
      {
        "name": "Rebas27",
        "role": "CBT",
        "mc": "Rebas27"
      },
      {
        "name": "Rugas",
        "role": "CBT",
        "mc": "Rugas"
      },
      {
        "name": "StillOrbit_09",
        "role": "CBT",
        "mc": "StillOrbit_09"
      },
      {
        "name": "thanoskight",
        "role": "CBT",
        "mc": "thanoskight"
      },
      {
        "name": "TheGreatJenish",
        "role": "CBT",
        "mc": "TheGreatJenish"
      },
      {
        "name": "thunderwarlord",
        "role": "CBT",
        "mc": "thunderwarlord"
      },
      {
        "name": "TomboyLoverz",
        "role": "CBT",
        "mc": "TomboyLoverz"
      },
      {
        "name": "VJ1010",
        "role": "CBT",
        "mc": "VJ1010"
      }
    ]
  }
];

const VOTE_SITES = [
  {
    "name": "Minecraft-MP",
    "url": ""
  },
  {
    "name": "MinecraftServers.org",
    "url": ""
  },
  {
    "name": "TopG",
    "url": ""
  },
  {
    "name": "TopMinecraftServers",
    "url": ""
  },
  {
    "name": "Minecraft-ServerList",
    "url": ""
  },
  {
    "name": "MineList.net",
    "url": ""
  },
  {
    "name": "Minecraft-Server-List.com",
    "url": ""
  },
  {
    "name": "MinecraftBestServers",
    "url": ""
  }
];
