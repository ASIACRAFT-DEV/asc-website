// =====================================================================
//  Cobble Asia — feature data
//  Edit this file to add/change features. index.html renders the cards,
//  scripts/build-static.mjs builds features/<id>.html from each entry.
// =====================================================================

const SERVER = {
  ip: 'play.cobbleasia.net',
  discord: 'https://discord.gg/qB3ExYsUAH',
  mc: '1.21.1',
  cobblemon: '1.8.1',
};

// accent keys map to CSS gradients defined in styles.css (--g-solar etc.)
const FEATURES = {
  arctis: {
    name: 'Arctis — Season 2',
    short: 'Arctis Season',
    accent: 'azure',
    tag: '/gear',
    category: 'Seasonal',
    featured: true,
    blurb:
      'The Season 2 seasonal set — frost-forged gear with icy passives, a Domain of Arctis set bonus, and eight signature frozen Pokémon. Live now with Season 2.',
    intro:
      'Arctis is Season 2: an Eternal Winter of frost-forged armor, weapons and tools, each with a passive you level from I to Overmax (VI). Complete the set for the server-wide Domain of Arctis bonus, and hunt the eight signature Arctis Pokémon led by Kyurem and Dialga. The full gear and roster breakdown lives on the Forge page.',
    how: [
      { title: 'Collect the frozen set', body: 'Thirteen pieces — Arctis Crown / Plate / Greaves / Sabatons armor, the Frostfang sword, Rimecleaver axe, Whitewind bow, Borealis crossbow and Aegis shield, plus the Icebreaker, Permafrost, Snowreaper and Glacial Line tools. Pull them from the Arctis Chest or forge them.' },
      { title: 'Earn Frozen Shards', body: 'Mining, chopping, hunting and the season’s tools drop Frozen Shards — the Arctis currency you spend to level your gear.' },
      { title: 'Level to Overmax', body: 'Raise each piece I → VI with /gear upgrade. Higher levels raise the passive’s proc chance (Standard 5–17%, Icebreaker premium 3–15%), capping at 25% Overmax.' },
      { title: 'Trigger the Domain of Arctis', body: 'Wear the full armor set and every passive chance rises, you take less damage from Dungeon & Area Zero enemies, nearby PvE enemies can be Frozen, and you leave a crystalline frost trail.' },
      { title: 'Hunt the signature Pokémon', body: 'Eight frozen ultimate forms headline the roster — Kingambit, Tyrantrum, Noivern, Claydol, Escavalier, Dusknoir, Kyurem (720 BST AG) and Dialga (680 BST AG) — each with one defining frost ability.' },
    ],
    commands: [
      { cmd: '/gear', desc: 'Open the Arctis catalog — pieces, passives and how to get them' },
      { cmd: '/ascforge upgrade', desc: 'Spend Frozen Shards to level the piece in your hand (I → VI)' },
    ],
    notes: [
      'Arctis is live with Season 2 — launched August 8, straight out of the Open Beta.',
      'SolForge stays as a Season 1 legacy set — you keep it and can still play it.',
      'Every Arctis piece has infinite durability.',
      'Full gear + roster breakdown on the Forge page.',
    ],
  },

  solforge: {
    name: 'SolForge — Season 1 (Legacy)',
    short: 'SolForge (Legacy)',
    accent: 'solar',
    tag: '/gear',
    category: 'Seasonal',
    featured: false,
    blurb:
      'The first seasonal gear set. Sun-powered tools and armor leveled with Solar Shards — now a Season 1 legacy set as Arctis takes over.',
    intro:
      'SolForge was our flagship Season 1 drop — a full set of solar-themed weapons, tools and armor, each with its own passive that scales as you upgrade it. With Season 2 it becomes a legacy set: you keep every piece and can still play it, but new SolForge Keys leave the store. Everything ties into one loop: earn Solar Shards, forge and level your gear, and chase the server-wide Radiant State.',
    how: [
      {
        title: 'Collect the set',
        body:
          'SolForge has 15 pieces — five weapons (sword, bow, crossbow, trident, shield), five tools (pickaxe, axe, hoe, shovel, fishing rod), a full armor set (helmet, chestplate, leggings, boots), and the Wings of Dawn cosmetic. Each piece is a custom-modelled item with infinite durability. Get them from the SolForge Chest gacha crate or by forging.',
      },
      {
        title: 'Earn Solar Shards',
        body:
          'Solar Shards are the season currency. The SolForge tools drop them as you play — mine ore with the Starforge Breaker, chop logs with Emberroot, farm with Bloom of Helios, or fight with the Sunflare Sword. The more of the set you wear, the faster they pile up.',
      },
      {
        title: 'Upgrade with /gear',
        body:
          'Spend Solar Shards to level each piece from I to IV. Every level makes that piece’s passive stronger — bigger proc chances, larger AoE, better drops. Level V is exclusive: it only comes from the SolForge Chest grand prize.',
      },
      {
        title: 'Wear the full set',
        body:
          'A complete set unlocks Speed, Haste, Fire Resistance and Night Vision, plus per-piece passives: Dawnseer (helmet) and Heart of Helios (chest) grant Solar Blessings on activities, Aegis of Dawn (shield) ignites attackers, Sunwalker (boots) biases nearby spawns toward your type and rolls perfect IVs, Radiant Flow (leggings) heals and cleanses your Pokémon mid-battle.',
      },
      {
        title: 'Chase the Radiant State',
        body:
          'Mining, farming, raids, hunts and battles fill your Solar Resonance meter. Hit the threshold and you enter the Radiant State for 15 minutes — boosted luck, a shiny-rate bonus, better drops, and a chance for wild Pokémon near you to spawn as Radiant variants with high IVs and a golden name.',
      },
    ],
    commands: [
      { cmd: '/gear', desc: 'Open the SolForge catalog — see every piece, its passive, and how to get it' },
      { cmd: '/gear upgrade', desc: 'Spend Solar Shards to level the piece in your hand (I → IV)' },
    ],
    notes: [
      'Season 1 legacy set — kept and still playable in Season 2, but no longer sold. Arctis is the current seasonal set.',
      'Every SolForge piece has infinite durability — forge it once, keep it forever.',
      'Level V is grand-prize only, pulled from the SolForge Chest.',
      'A Level V piece can be pushed to Level VI (Overmax) at the Archaeologist, using Seasonal Essence forged from fishing-caught Sunken Relics — never from crates.',
      'Designed by community admin Indigo as the server’s first full season.',
    ],
  },

  crates: {
    name: 'Gacha Crates & Banners',
    short: 'Crates & Banners',
    accent: 'solar',
    tag: '/crates · /summon',
    category: 'Collecting',
    featured: true,
    blurb:
      'Genshin-style pity, rotating legendary trio banners, and shiny pulls you can’t catch in the wild.',
    intro:
      'Our crate system is a full gacha: featured banners with pity counters, a shuffled daily rotation so no set is ever predictable, and previews of what’s coming next — all in a spinning chest GUI.',
    how: [
      {
        title: 'Rotating trio banners',
        body:
          'Instead of one legendary, each banner features a whole themed group — Creation Trio, Weather Trio, Treasures of Ruin, Ultra Beasts, and 30+ more. A 5-star win awards a random member of the active group. Banners rotate daily from a shuffled deck, and no group repeats until every group has had its turn.',
      },
      {
        title: 'Pity that carries',
        body:
          'Every banner shares one pity counter. Lose a 50/50 and the next 5-star is guaranteed to be featured — exactly like the gachas you know. Your pity is tracked per banner and never silently resets.',
      },
      {
        title: 'See what’s coming',
        body:
          'The banner-select GUI shows upcoming rotations as locked tiles with a live “Unlocks in Xd Yh” countdown, so you can plan your pulls — but you can’t pull ahead of schedule.',
      },
      {
        title: 'Single or ten-pull',
        body:
          'Pull one at a time or run a 10-pull with its own animation. Featured banners run at fixed pricing; the SolForge Chest is its own key-only crate with custom gear as the grand prize.',
      },
    ],
    commands: [
      { cmd: '/crates', desc: 'Open the crate hub' },
      { cmd: '/summon', desc: 'Open the banner-select GUI and pull' },
    ],
    notes: [
      'Lost 50/50s pay out from the full standard pool — a Genshin-style consolation, never nothing.',
      'Banner rotation is seeded with secure randomness — the upcoming order genuinely can’t be predicted.',
    ],
  },

  cosmetics: {
    name: 'Player Cosmetics',
    short: 'Cosmetics',
    accent: 'violet',
    tag: '/cosmetics',
    category: 'Collecting',
    soon: true,
    blurb:
      'Glowing particle effects that follow your trainer — halos, auras, trails and more, seen by everyone around you. No mod or download needed.',
    intro:
      'Show off your style. Cosmetics are server-side particle effects you wear on your trainer — pick one from a simple menu and you start glowing for everyone nearby. There’s nothing to install: it all runs on the server, so any player sees your flair the moment you equip it. Revealing soon!',
    how: [
      {
        title: 'Open the menu',
        body:
          'Run /cosmetics to open the picker — a clean, paginated GUI of every effect. Click one to equip it, click again to swap, or hit Off to clear. Your choice is saved, so it sticks between sessions.',
      },
      {
        title: 'Pick your vibe',
        body:
          'A growing collection across themes: Halos, Auras and Trails to start, plus Elemental (Inferno Spiral, Blizzard, Thunder Lord, Rainstorm, Tornado, Crystal Storm), Cosmic (Galaxy Orbit, Solar Ascension, Celestial Ring, Aurora, Meteor Shower), Nature, Spirit, and Prestige flair like the Champion crown.',
      },
      {
        title: 'Unlock more',
        body:
          'Cosmetics unlock through ranks and donator perks — the higher your tier, the flashier the flair you can wear. New effects get added over time, so there’s always something fresh to chase.',
      },
    ],
    commands: [
      { cmd: '/cosmetics', desc: 'Open the cosmetic picker' },
      { cmd: '/cosmetics off', desc: 'Remove your active cosmetic' },
    ],
    notes: [
      'Fully server-side — no client mod or resource pack to install.',
      'Effects are performance-tuned (distance-culled and budget-capped) so they stay smooth even when players gather.',
      'Revealing soon — which ranks unlock which effects is being finalized.',
    ],
  },

  transform: {
    name: 'Transform',
    short: 'Transform',
    accent: 'violet',
    tag: '/transform',
    category: 'Battling',
    soon: true,
    blurb:
      'Become your lead Pokémon and fight as it — cast a type-based skill in full PvP combat. Everyone sees you as your ace, no download needed.',
    intro:
      'Ever wanted to *be* your ace? /transform turns you into your lead Pokémon — everyone around sees you as your Charizard, Gengar, whatever leads your party — and lets you fight as it. It’s fully server-side, so there’s nothing to install. A fresh feature in testing.',
    how: [
      {
        title: 'Become your Pokémon',
        body:
          'Run /transform to turn into your lead Pokémon; run it again to turn back. Others see the Pokémon move as you move — a live disguise driven by the server.',
      },
      {
        title: 'Cast your skill',
        body:
          'Triple-tap Sneak to unleash a skill powered by your Pokémon’s type — Fire casts Flame Burst (burns), Water an Aqua Jet (slows), Ghost a Shadow Ball (withers), Electric a Thunderbolt, and 14 more. Each is an area burst around you.',
      },
      {
        title: 'Full combat',
        body:
          'Skills hit both players and wild Pokémon, so transform-battles are on. Damage falls off toward the edge of the burst, with a short cooldown between casts.',
      },
    ],
    commands: [
      { cmd: '/transform', desc: 'Become your lead Pokémon (toggle)' },
      { cmd: '/transform on · off', desc: 'Explicitly transform or revert' },
      { cmd: 'Triple-tap Sneak', desc: 'Cast your type’s skill (full combat)' },
    ],
    notes: [
      'Fully server-side — no client mod or resource pack to install.',
      'Skills are themed by your Pokémon’s primary type; balance (damage, radius, cooldown) is server-tuned.',
      'A new feature in playtest — expect tuning and more to come.',
    ],
  },

  battletower: {
    name: 'Battle Tower',
    short: 'Battle Tower',
    accent: 'ember',
    tag: '/bt',
    category: 'Battling',
    featured: true,
    blurb:
      'A roguelike Nuzlocke climb. Draft 3 Pokémon, ascend floor by floor with no healing and permanent deaths, and chase the Singles & Doubles Crowns.',
    intro:
      'Season 2 rebuilds the Battle Tower into a roguelike climb. Draft a small team, fight randomized OU-to-AG opponents floor by floor, and survive with no healing between fights and permanent knockouts. It rewards real teambuilding over one broken move.',
    how: [
      {
        title: 'Draft your run',
        body:
          'Draft 3 Pokémon from your party to start. The rest of your party is parked safely in your PC for the whole run and handed straight back when it ends.',
      },
      {
        title: 'Climb with real stakes',
        body:
          'No healing between floors — HP, status and PP all carry over. If a Pokémon faints, it’s out for the rest of the run. Opponents scale from 3 mons up to a full 6 by Floor 10.',
      },
      {
        title: 'Choose at checkpoints',
        body:
          'Every 10 floors, pick exactly one reward: Heal Party (restore HP/status/PP on survivors), Swap (retire a downed mon for a fresh one from your PC — the only way to recover a death), or Open Shop to spend BT Tokens.',
      },
      {
        title: 'Unlock more slots',
        body:
          'New team slots open at floors 10, 25 and 50, up to 6 — each lets you draft another Pokémon out of your PC from the /bt menu.',
      },
      {
        title: 'Push through floor decay',
        body:
          'After Floor 50 your team level drops 5 every 10 floors (Lv95 down to Lv75 by Floor 100), so the top demands sharper play. Clear Floor 100 to auto-prestige from Floor 1 with a bigger Token multiplier.',
      },
      {
        title: 'Claim the Crowns',
        body:
          'Leaderboard titles remain for the Singles Crown and Doubles Crown. Fusions are allowed and NPCs use them too; Cosmog Ray’s one-shot spam is nerfed so AG isn’t the only climb worth doing.',
      },
    ],
    commands: [
      { cmd: '/bt', desc: 'Open Battle Tower S2 — draft a team and start a roguelike climb' },
      { cmd: '/bt battle', desc: 'Fight the next floor of your run (alias /bt next)' },
      { cmd: '/bt forfeit', desc: 'Abandon your current run' },
      { cmd: '/ascbt unstuck', desc: 'Free a wedged floor battle and keep your run — 90s minimum battle age' },
    ],
    notes: [
      'Checkpoints save every floor — closing the menu or disconnecting won’t waste your choice or send you back floors.',
      'A downed Pokémon is out of the run unless you buy it back: <strong>Revive</strong> is in the Tower Shop at 2.5× the price of a Full Heal, and brings back the one that has been down longest. Heal Party never revives, and the checkpoint Swap is still the free recovery.',
      'Draft carefully: you climb with 3–6 Pokémon, not a full team of 6.',
    ],
  },

  areazero: {
    name: 'Area Zero',
    short: 'Area Zero',
    accent: 'violet',
    tag: '/az',
    category: 'Battling',
    featured: true,
    blurb:
      'A high-stakes endgame combat zone — opt-in PvP with 2x loot, Alpha/Paradox/Legendary spawns, Elemental DNA, and a per-player boss cycle.',
    intro:
      'Area Zero is a dedicated combat layer with its own rules. Drop into PvP-enabled zones for double loot, defeat Alphas and Paradox Pokémon for rare resources, and build toward a personal Legendary spawn — all tracked live on the Area Zero HUD.',
    how: [
      {
        title: 'Enter the zone',
        body:
          'Warp into Area Zero (a coin entry fee, like the other Orb-rewarding content). Inside, spawners keep Alpha and Paradox Pokémon flowing.',
      },
      {
        title: 'Work the spawn cycle',
        body:
          'An Alpha spawns every 10 minutes and a Paradox every 30 minutes. After you defeat 5 Alphas and 5 Paradox Pokémon, a Legendary spawns for you — your progress shows on the HUD.',
      },
      {
        title: 'Catch by Last Hit',
        body:
          'PvP-enabled zones drop 2x loot and can spawn Alpha, Paradox and Legendary Pokémon. Only Alphas are catchable, and the catch goes to whoever lands the Last Hit — so the fight is a DPS race.',
      },
      {
        title: 'Farm Elemental DNA',
        body:
          'Paradox Pokémon aren’t catchable here — defeat them for Elemental DNA, the material you feed into Paradox Crafting. Encounters also have a chance to drop Orbs and IV Modifiers.',
      },
      {
        title: 'Carry the heat you earn',
        body:
          'Farming the zone is no longer quiet. <strong>10% of every boss payout you bank lands on your own head as a bounty</strong> — a 100k Paradox defeat prices you at 10,000, a 300k Legendary at 30,000 — and it scales with your damage share, because it is read off the coins you were actually paid. Wild alphas and paradoxes pay no coins, so they use a flat tier instead: alpha 5,000, paradox 10,000, legendary 20,000, stacking. Cross 5,000 and you are WANTED server-wide; it caps at 250,000, and it survives a logout, a restart and dying.',
      },
      {
        title: 'Pack for a war of attrition',
        body:
          'Fights here are decided by whoever runs out of heals last, so what you carry in is capped: <strong>16 Golden Apples, 2 Enchanted Golden Apples, 2 Totems of Undying and 16 Ender Pearls</strong>. SolForge and Arctis armor stay legal — the set you paid for is not the thing being limited.',
      },
    ],
    commands: [
      { cmd: '/az', desc: 'Area Zero info, HUD progress and status' },
      { cmd: '/wanted', desc: 'The bounty board — who is carrying a pot and how big (alias /bounty)' },
      { cmd: '/ascaz stats', desc: 'Your own alpha / paradox / legendary kill counts and hunt bounty' },
    ],
    notes: [
      'Elemental DNA from Area Zero powers Paradox Crafting — Paradox can no longer be caught from wild spawns.',
      'The Alpha catch is decided by Last Hit, so bring your best DPS.',
      'Walk into the sphere carrying a bounty and the whole server is told, with your live board rank. Logging out does not clear it.',
      '<code>/speed</code> above 1× is refused inside Area Zero, however you got in — the zone is meant to be crossed on foot.',
      'Consumables are capped at the door: 16 Golden Apples, 2 Enchanted, 2 Totems, 16 Ender Pearls. Armor is not capped.',
      'Alpha and Paradox kills in the sphere credit your <code>/legend</code> bar — they did not before 27 August, and could not have.',
    ],
  },

  gyms: {
    name: 'Gyms & Elite Four',
    short: 'Gyms & Elite Four',
    accent: 'ember',
    tag: '/gym',
    category: 'Battling',
    featured: true,
    blurb:
      'Beat eight custom gym leaders for badges, then challenge a single NatDex OU Elite Four once you hold all eight.',
    intro:
      'Season 2 returns to a clean progression path: work through eight type-themed gyms for badges, then take on one Elite Four in NatDex OU. Gym Badges now carry real weight — they gate the Elite Four and feed your rank progression.',
    how: [
      {
        title: 'Earn your badges',
        body:
          'Eight gyms, each on a type theme, laid out in a staircase GUI from gym 1 to gym 8. Beating a leader pays coins and Rare Candies, with a one-time first-clear bonus for each new badge.',
      },
      {
        title: 'Collect all eight',
        body:
          'Gym Badges are the gate — you need all eight before the Elite Four will accept your challenge. They also weigh into your overall rank progression.',
      },
      {
        title: 'Bring the team you actually play',
        body:
          'A gym seat has a level tier, and an over-levelled party used to be <em>refused at the door</em> — which meant keeping a second team that existed only for gyms. It now <strong>scales you down for the fight and puts you back exactly as you were afterwards</strong>. EVs, IVs, nature, ability, held item and moves all carry in untouched, so a trained Pokémon still beats an untrained one at the same level. It only scales down, never up. Legendaries and mythicals are banned from gym teams.',
      },
      {
        title: 'Challenge the Elite Four',
        body:
          'One board, five seats: rank 1 is the <strong>Champion</strong>, ranks 2–5 are Elite 1 through 4, all in NatDex OU. Beat the holder and you take their seat — and while you hold it you are paid daily by mail, from 150,000 coins + 100 Tokens at Elite 4 up to 500,000 + 500 as Champion. Down from the old 24 members across six parallel ladders to a single, focused climb.',
      },
    ],
    commands: [
      { cmd: '/gym', desc: 'Open the gym staircase and challenge the eight leaders' },
      { cmd: '/ladder', desc: 'The Elite Four board — Champion on top of Elite 1–4' },
    ],
    notes: [
      'One Elite Four in NatDex OU — the multi-format seat ladder and player Gym Leaders are retired in Season 2.',
      'All 8 Gym Badges are required to take a ladder seat.',
      'Fusions are banned on the ladder, a loss costs the title plus a 12-hour cooldown, and a seat decays back to its NPC if the holder stops defending it.',
    ],
  },

  raids: {
    name: 'Raid Bosses',
    short: 'Raid Bosses',
    accent: 'ember',
    tag: '/raid',
    category: 'Battling',
    blurb:
      'Server-wide raid encounters with rarity-scaled stats, shared HP pools, shield phases and type-weakness mechanics.',
    intro:
      'Raid Bosses are big co-op fights. A boss spawns with a shared HP pool that every participant chips away at together, scaling in difficulty across six rarity tiers from Common to Mythic.',
    how: [
      {
        title: 'Boss spawns',
        body:
          'Raid bosses appear with rarity-scaled stats (Common → Uncommon → Rare → Epic → Legendary → Mythic). Higher rarity means tougher stats and better rewards.',
      },
      {
        title: 'Whittle the shared HP',
        body:
          'Everyone fighting the boss damages one shared HP pool. It’s a race and a team effort at once — more trainers means faster kills but more competition for top contributor.',
      },
      {
        title: 'Break the shields',
        body:
          'Bosses run shield phases with their own type-weakness mechanics, separate from normal type matchups. Hit the right types to break shields fast.',
      },
      {
        title: 'Claim rewards',
        body:
          'Qualifying participants are rewarded when the boss goes down. Raids also feed seasonal systems like SolForge resonance and blessings.',
      },
    ],
    commands: [
      { cmd: '/raid', desc: 'Raid boss info and status' },
    ],
    notes: [
      'STAB, multi-hit moves and regen all matter — the combat model is deeper than a normal wild fight.',
    ],
  },

  creation: {
    name: 'The Creation Chain',
    short: 'Creation Chain',
    accent: 'violet',
    tag: '/ascraid chain',
    category: 'Battling',
    featured: true,
    blurb:
      'Forge the Red Chain from the lake guardians to summon Dialga, Palkia and Giratina as catchable raid bosses — and Arceus as the capstone.',
    intro:
      'Box legendaries are locked out of the wild spawn pool and out of your Legend bar on purpose. The Creation Chain is the second road to them, built on the Pixelmon Red Chain: bring together the three lake guardians you caught yourself, forge a Chain, and summon a creation legend as a Mythic raid the whole server can fight. Beat it and it is genuinely catchable — no contract, no gamble on a roulette.',
    how: [
      {
        title: 'Imprint the lake trio',
        body:
          'Send out your own Uxie, Mesprit or Azelf and right-click it with a plain Nether Star. The star becomes a Charged Star of Knowledge, Emotion or Willpower. You need one of each, so the real gate is owning all three guardians.',
      },
      {
        title: 'Forge the Chain',
        body:
          'Right-click with all three Charged Stars to fuse them into the Creation Chain. You can forge one Chain every 7 days, and the cooldown is checked at the forge — never when you spend it, so you can never be left holding a Chain you can\'t use.',
      },
      {
        title: 'Summon and fight',
        body:
          'Right-click the Chain to pick Dialga, Palkia or Giratina. It spawns as a Mythic raid boss at the Spear Pillar arena and the server can join in. Only one raid runs at a time server-wide — if one is already live your shatter is refused and your Chain is not consumed.',
      },
      {
        title: 'Catch it',
        body:
          'On defeat the boss stays catchable for 60 seconds at level 85. Anyone who did at least 1% of the damage may throw a ball, and the first ball to land wins it. Nobody outside the raid can touch it.',
      },
      {
        title: 'Call Arceus',
        body:
          'Clear all three creation legends — taking part is enough, you don\'t have to have caught them — and a spare Chain can be shift + right-clicked into the Azure Flute. That summons Arceus at level 90 under the same rules.',
      },
    ],
    commands: [
      { cmd: '/ascraid chain', desc: 'Your Creation Chain progress, plus every guardian in your party and PC and whether it can still imprint' },
      { cmd: '/ascraid creation status', desc: 'Whether the arena is set and a summon is currently live' },
    ],
    notes: [
      'One imprint per individual guardian, forever — three Uxie stars are still worth exactly one. A spent guardian gets a ⛓ on its nickname; renaming that off does not give the imprint back.',
      'Guardians must be self-caught. A traded guardian — including anything bought off the GTS — is refused, because the trade restamps its Original Trainer. Run /ascraid chain to see which of yours will actually imprint before you go hunting for stars.',
      'A Legendary Core is also a Nether Star, and it is refused explicitly, so an imprint can never eat one by accident.',
      'The ordinary rotation Dialga, Palkia and Giratina raids are untouched and stay uncatchable — only a Chain summon is catchable.',
    ],
  },

  dungeons: {
    name: 'Seasonal Dungeons',
    short: 'Dungeons',
    accent: 'amber',
    tag: '/dungeon · /party',
    category: 'Battling',
    blurb:
      'Three runs a week, puzzles, parkour, skill-check trainer battles, party runs with shared lives — and a Boss Rush other parties can invade. Clear dungeons for relics, fragments and prestige.',
    intro:
      'Dungeons are instanced challenge runs with objectives, optional side-quests, and a layered reward economy. Entry is a weekly budget — three runs for everyone, buyable back with Gems — and you can take them on solo or as a party. Beyond combat, runs chain puzzles, parkour and trainer skill-checks, all tracked on a live dungeon sidebar. In a Boss Rush dungeon, other parties can come in after you.',
    how: [
      {
        title: 'Spend your three runs a week',
        body:
          'Entry is a flat <strong>3 runs a week for everyone</strong> — no rank scaling and no daily top-up. Out of runs, Gems buy one back with <code>/dungeon attempts buy</code> at <strong>100 → 200 → 400</strong> Gems, up to three buy-backs a week. A bought run is extra allowance rather than a rubbed-out one, so the meter reads honestly: <code>2/3 used · +1 bought</code>. Check where you stand with <code>/dungeon attempts</code>.',
      },
      {
        title: 'Know which dungeons are hostile',
        body:
          'Boss Rush dungeons can be <strong>PvP zones</strong>, and <strong>both open dungeons are</strong> — the Solforge Nexus and Magma Palace alike. Another party can walk in and sabotage your run — that is the point of it. Both fighters have to be inside the same dungeon, so an arrow from outside still bounces. A PvP kill <strong>spends a dungeon life</strong> like any other death and your corpse stays owner-locked, so nobody loots the player they just killed: what you lose is the life and the time, not your kit. The entry banner says <code>⚔ PvP IS ENABLED HERE</code> before you start. <strong>Magma Palace is peaceful.</strong>',
      },
      {
        title: 'Run solo or as a party',
        body:
          'Form a party (up to six) and start a run together with a shared pool of lives — die and you’re out, so the team has to play smart. Lives scale with rank, and a Heart Crystal can restore them mid-run.',
      },
      {
        title: 'Build a party for Set Bonuses',
        body:
          'Your six Cobblemon double as a gear set. Share an elemental type across 2, 4 or 6 of your party and you unlock tiered Set Bonuses that stay active for the whole run — stronger hits, damage resistance, thorns, knockback and more. Dual-types count for both of their types, so a clever squad can stack several bonuses at once. Preview what your current party grants with /dungeon setbonus, and watch the active bonuses on the dungeon sidebar.',
      },
      {
        title: 'Clear objectives',
        body:
          'Every dungeon has mandatory objectives to clear it, plus optional side-quests (reach, collect, defeat) that aren’t required but boost your rewards when completed.',
      },
      {
        title: 'Solve puzzles & run the gauntlet',
        body:
          'Dungeons mix in more than fighting: block-sequence puzzles you activate in the right order, parkour courses where a fall sends you back to your last checkpoint (not the start), and skill-check trainer battles against full authored teams — built for paradox squads. Lose a trainer fight and you’re healed and returned to your checkpoint to try again.',
      },
      {
        title: 'Track it on the sidebar',
        body:
          'A live dungeon sidebar — like Area Zero’s — shows your current objective, side-quest progress, every party member’s HP and remaining lives, and the boss HP bar during chamber fights, so the whole team always knows where the run stands.',
      },
      {
        title: 'Find your way',
        body:
          'Every tracked objective renders an <strong>arrow relative to the way you are facing</strong> — walk forward, turn around — with an up/down cue, and a <strong>particle trail</strong> leaves you toward it once a second. A bare "95m" told a lost player nothing, and in the Solforge Nexus, whose bottom hall sits at y-49 and hub at y124, it had people walking into the wall directly beneath the target. Both run panels carry the full picture now, keys included — the key list previously only existed for players running the client mod.',
      },
      {
        title: 'Earn relic rewards',
        body:
          'Clearing pays coins and tokens scaled by difficulty, Pokédex reward tokens scaled by how many side-quests you finished, and a chance at a random SolForge gear part. <strong>Crate Keys no longer drop from a clear</strong> — they come off the weekly quest board instead, so key income no longer scales with how many runs you can cram in.',
      },
      {
        title: 'Take the weekly board for your keys',
        body:
          'Two weekly objectives carry the whole SolForge Key supply: <strong>clear 1 dungeon → 1 Orb + 1 key</strong>, and <strong>clear all 3 → 3 Orbs + 2 keys</strong>. Three keys for a full week, the same whether you burn your runs in one night or spread them out. Keys earned while you are offline are banked rather than dropped.',
      },
      {
        title: 'Spend your Shards',
        body:
          'Clearing dungeons earns Shards — spend them in the Shard Shop (/dungeon shop) on premium goods like SolForge gear, cores, crate keys and Rare Candy.',
      },
      {
        title: 'Build toward the season',
        body:
          'Dungeons layer on top of a fragment economy — collect fragments and craft keys, working toward prestige titles through the seasonal system.',
      },
    ],
    commands: [
      { cmd: '/dungeon', desc: 'Open the dungeon hub and enter runs (also /ascdun)' },
      { cmd: '/dungeon attempts', desc: 'How many of your 3 weekly runs are left' },
      { cmd: '/dungeon attempts buy', desc: 'Buy a run back with Gems — 100 → 200 → 400, three a week' },
      { cmd: '/dungeon shop', desc: 'Spend Shards in the Shard Shop' },
      { cmd: '/dungeon setbonus', desc: 'Preview the type Set Bonuses your party grants' },
      { cmd: '/party', desc: 'Form a party for shared-lives dungeon runs' },
    ],
    notes: [
      '<strong>Solforge Nexus</strong> — INSANE, 8 badges and Ace rank to enter, <strong>4 keys</strong> to reach the final chamber, and <strong>PvP is on</strong>.',
      '<strong>Magma Palace</strong> — HARD, 6 badges, <strong>4 keys</strong>, and <strong>PvP is on here too</strong>. <strong>Ender Palace</strong> is still being built.',
      '<strong>3 runs a week for every rank.</strong> Gems buy up to three of them back, at 100 → 200 → 400.',
      '<strong>Friendly fire is off between party members.</strong> A rival party can still invade and sabotage your run — a teammate can no longer knock you into the fire mid-boss.',
      'Scripted bosses <strong>scale with your party size</strong> — roughly 0.67× solo up to 2× for a full four — and so do the adds they summon.',
      'A dungeon death keeps your <strong>equipped accessories</strong> in the body with everything else; they come back through Recovered Gear rather than dropping at the boss.',
      'Side-quests are optional but directly scale your reward quality.',
      'Set Bonuses reward type-themed teams: six mons of one type is the strongest single bonus, but mixed dual-type squads can stack several at once.',
      'A single dungeon can chain reach → puzzle → parkour → trainer battle → boss as objectives or side-quests.',
    ],
  },

  skills: {
    name: 'Skills — McMMO-style grinding',
    short: 'Skills',
    accent: 'emerald',
    tag: '/skills',
    category: 'Progression',
    featured: true,
    blurb:
      'Fifteen grinding skills across gathering, combat, utility and Pokémon. Every action levels a skill, stacks your Power Level, and unlocks perks, achievements and rank titles.',
    intro:
      'Skills brings classic McMMO-style progression to Cobble Asia. Just play the game — mine, chop, fish, fight, catch, battle, breed, take a fall — and the matching skill levels on its own. There is nothing to activate: your Power Level is the sum of all fifteen skills and quietly grows the more you play.',
    how: [
      {
        title: 'Level fifteen skills',
        body:
          'Five gathering skills (Mining, Woodcutting, Excavation, Herbalism, Fishing), four combat skills (Swords, Axes, Unarmed, Archery), three utility skills (Acrobatics from surviving falls, Repair from anvils, Alchemy from brewing) and a Pokémon category — Taming from catching, Battling from winning, Breeding from eggs. Each climbs from 0 all the way to 1000.',
      },
      {
        title: 'Watch your Power Level climb',
        body:
          'Your Power Level is the sum of every skill level. It shows up when players hover your name in chat, so a high Power Level is a visible flex — no command needed to prove you put in the hours.',
      },
      {
        title: 'Unlock perks as you level',
        body:
          'Perks scale with skill level: double drops while gathering, bonus melee damage in combat, dodging fall damage through Acrobatics, and bonus coins on fishing, catching, battling, breeding, repairing and brewing. Shiny and legendary catches pay multiplied XP.',
      },
      {
        title: 'Earn tier titles',
        body:
          'Every skill passes through Novice, Apprentice (25), Adept (50), Expert (75) and Master (100) — so hitting 100 in Mining makes you a Master Miner. Titles never spam chat; they surface on your name hover and in the /skills menu. The whole server is notified every 50 levels and when someone earns a new title.',
      },
      {
        title: 'Chase achievements',
        body:
          'Every skill has its own Lv 25/50/100/250/500/1000 achievement ladder, plus a Power Level ladder and two big ones: Renaissance for getting every skill to Lv 50, and Grandmaster for every skill at Lv 100.',
      },
      {
        title: 'Climb the leaderboard',
        body:
          'Power Level is a full leaderboard category — check where you rank in /lb, and admins can raise a floating Power Level hologram at spawn for everyone to chase.',
      },
    ],
    commands: [
      { cmd: '/skills', desc: 'Open the skills menu — see every skill, its level and your Power Level (also /mcmmo)' },
      { cmd: '/skills achievements', desc: 'Browse every skill achievement ladder and what you’ve unlocked' },
    ],
    notes: [
      'Placed blocks don’t grant gathering XP, so you can’t farm a skill by breaking what you just placed.',
      'PvP kills don’t grant combat XP — only fighting mobs does, and PvP is excluded from the bonus-damage perk.',
      'Milestone coins pay out every 10 levels in a skill.',
      'Netherite is the only gear tier gated behind attributes: <strong>armour needs Vitality 10</strong>, a sword or axe <strong>Strength 10</strong>, and a pickaxe, shovel or hoe <strong>Strength 8</strong>.',
    ],
  },

  safari: {
    name: 'Safari Zones',
    short: 'Safari',
    accent: 'emerald',
    tag: '/safari',
    category: 'Collecting',
    featured: true,
    blurb:
      'The Umera reserve: 26 themed regions, region-locked spawns, roaming Megas and Totems, Tera & Dynamax raids, swarms and expeditions.',
    intro:
      'The Safari is a whole second world — Umera, a 26-region reserve where each area has its own curated spawn pool. Walk in free, explore, and hunt encounters you can’t find anywhere else: roaming Mega evolutions, Totem Pokémon, Raid Bosses, Dynamax/Gigantamax raids, Raid Dens and rotating swarms.',
    how: [
      {
        title: 'Enter for free',
        body:
          'The Safari is completely free to enter — no coin gate, no timed passes. Open /safari for the hub: the raid board and a region guide, then head in and hunt.',
      },
      {
        title: 'Explore 26 regions',
        body:
          'Each region (Molten Caves, Volcanic Hellscape, Savannah and more) has its own rarity-tiered spawn pool that replaces most natural spawns. The region guide gives attraction hints — no exact coordinates, you have to explore.',
      },
      {
        title: 'Hunt Megas, Totems and Alphas',
        body:
          'Roaming Mega evolutions and Primals wander the map already mega-formed — battle and beat them for a guaranteed Mega Stone or orb. Alpha and Totem variants roll on natural spawns with bigger models; defeating a Totem can drop a random Z-Crystal.',
      },
      {
        title: 'Raids, swarms and expeditions',
        body:
          'Native Tera and Dynamax raids spawn with star tiers, slot limits and type-effectiveness shields — solo or team them. Swarms flood a region with a featured species on rotation, and timed expeditions reward you for completing catch objectives.',
      },
    ],
    commands: [
      { cmd: '/safari', desc: 'Open the Safari hub — raid board, region guide' },
      { cmd: '/safari expedition', desc: 'Track your active safari expedition objectives' },
    ],
    notes: [
      'Roaming Megas and Totems must be battled or caught — you can’t sword-kill them for the drop.',
      'Raid bosses are owner-locked and catchable at a reduced rate when you join the fight.',
    ],
  },

  pvp: {
    name: 'PvP Ranked',
    short: 'PvP Ranked',
    accent: 'crimson',
    tag: '/pvp',
    category: 'Battling',
    featured: true,
    blurb:
      'A ranked ladder through Poké, Great and Ultra Ball tiers into a 10-player Master Tier. In Season 2, PvP feeds rank progression.',
    intro:
      'Season 2 makes PvP part of progression with a redesigned Ranked ladder. Climb the Ball tiers by winning, then fight for one of just ten Master Tier spots. Outside ranked, the <strong>Warzone</strong> is a bounded free-for-all arena in its own world — walk in and everyone there is fair game.',
    how: [
      {
        title: 'Climb the Ball tiers',
        body:
          'Ranked runs through Poké Ball IV→I, Great Ball IV→I and Ultra Ball IV→I. Win ranked matches to climb toward the top.',
      },
      {
        title: 'Reach Ultra Ball I',
        body:
          'Ultra Ball I is the gate to Master Tier — once you’re there, your total wins put you in the running for promotion.',
      },
      {
        title: 'Fight for Master Tier',
        body:
          'Only 10 players hold Master Tier at once. Every 24 hours the top 10 eligible players by total wins are promoted in — prestigious, competitive and always changing.',
      },
    ],
    commands: [
      { cmd: '/pvp', desc: 'Open the PvP hub — queue ranked and check your tier' },
      { cmd: '/pvp rank', desc: 'Check your ranked tier and progress' },
      { cmd: '/pvp forfeit', desc: 'Concede the bout you are in — ranked, Elite Four and AI alike' },
      { cmd: '/warzone', desc: 'Open the Warzone hub — enter the arena, check your Warzone Points and the shop (also /wz)' },
    ],
    notes: [
      'Master Tier is capped at 10 players and re-evaluated every 24 hours by total wins.',
      'Outside ranked, PvP is opt-in: Area Zero, a Boss Rush dungeon, or your own claim with <code>/ascclaim pvp on</code>.',
      'The <strong>Warzone</strong> is a bounded arena, not the old open world — flight is blocked inside it, and a win pays <strong>25 Warzone Points</strong> (a loss still pays 3). Spend them in the Warzone shop, where an Orb costs 400 WP, up to 20 Orbs a week.',
      'Losing a Warzone battle does <strong>not</strong> take your Pokémon — and the 750,000-coin Steal Protection that insured against that has been removed rather than left on sale.',
    ],
  },

  clans: {
    name: 'Clans',
    short: 'Clans',
    accent: 'azure',
    tag: '/clans · /c',
    category: 'Social',
    featured: true,
    blurb:
      'Claim territory with permits, pay land tax as an official clan, run a clan Raid Boss, and wage Clan Wars for each other’s Pokémon.',
    intro:
      'Season 2 gives clans a full progression and territory system. Earn your base through permits, defend claimed land, field a dedicated clan Raid Boss, and settle rivalries in Clan Wars — the clan-vs-clan combat that replaces the old Warzone.',
    how: [
      {
        title: 'Earn your base with permits',
        body:
          'Setting up a clan base follows clear steps: obtain a Clan Permit, create your clan, then buy a Clan Base Build Permit to claim territory. Officers can expand the claimed area later.',
      },
      {
        title: 'Pick a territory size',
        body:
          'Build permits come in three sizes — 250×250, 500×500 and 1000×1000. Official clans are recognized on the server and pay a 5% land tax scaled to how large their territory is.',
      },
      {
        title: 'Grow the roster',
        body:
          'Clans cap at 5 members, and you can buy up to +5 extra slots. The cap keeps players from merging into one mega-clan. Set relations with /clan ally and /clan enemy, and talk in clan chat and ally chat.',
      },
      {
        title: 'Run a clan Raid Boss',
        body:
          'Each clan gets its own dedicated Raid Boss that spawns on a fixed timer — only that clan’s members can hit it. A Clan NPC auto-spawns at the center of the build (or the leader can place it).',
      },
      {
        title: 'Wage Clan Wars',
        body:
          'Clan Wars replaces Warzone: proper clan-vs-clan conflict with raid-boss spawns and Pokémon battles. Lose a battle and you forfeit 1 Pokémon to the enemy clan — the losing clan can buy them back after the match, or the winners keep them as War Tokens.',
      },
    ],
    commands: [
      { cmd: '/clans', desc: 'Open the clan hub — permits, territory and members' },
      { cmd: '/c', desc: 'Quick clan command + clan chat' },
      { cmd: '/clan ally', desc: 'Set another clan as an ally (ally chat)' },
      { cmd: '/clan enemy', desc: 'Declare a rival clan for Clan Wars' },
    ],
    notes: [
      'Official clans pay a 5% land tax scaled to territory size.',
      'Member cap is 5, expandable by +5 bought slots.',
      'Clan Wars replaces the old Warzone as clan-vs-clan combat.',
    ],
  },

  jobs: {
    name: 'Jobs & Economy',
    short: 'Jobs & Economy',
    accent: 'amber',
    tag: '/jobs · /chestshop',
    category: 'Economy',
    blurb:
      'Nine jobs, now an activity-driven questline — do the work, complete quests, and claim Paychecks from each job’s NPC. Trade on chest shops and the GTS.',
    intro:
      'Season 2 turns Jobs from passive income into a questline. Do a job’s activity to complete quests, earn Paychecks, Job EXP and Reputation, then claim your pay from that job’s NPC. Coins still tie the economy together — spend across chest shops, the GTS, banners and the forge.',
    how: [
      {
        title: 'Work the questline',
        body:
          'Nine jobs — Farmer, Fisher, Miner, Lumberjack, Slayer, Artisan, Explorer, Builder and Trainer. Do the activity to complete daily & weekly quests (Collection, Crafting, Combat, Exploration, Delivery) and earn a Paycheck + Job EXP + Reputation.',
      },
      {
        title: 'Claim at the Job NPC',
        body:
          'Paychecks can’t be claimed remotely — visit that job’s NPC to accept quests, track progress and collect your pay. Don’t want a quest you accepted? Drop it there with the Drop a quest button. No AFK salary, no automation.',
      },
      {
        title: 'Climb three tiers',
        body:
          'Each job climbs three tiers as you earn Job EXP & Reputation — unlocking harder quests, bigger paychecks, more quest slots and exclusive rewards.',
      },
      {
        title: 'Trade and spend',
        body:
          'Set up chest shops to sell to other trainers, or use the GTS to trade Pokémon globally. Coins fuel banners, the forge upgrade ladder, dungeon entry, and more.',
      },
    ],
    commands: [
      { cmd: '/jobs', desc: 'Browse jobs, track quests and see your tier' },
      { cmd: '/chestshop', desc: 'Open the chest shop system' },
      { cmd: '/gts', desc: 'Global Trade System' },
    ],
    notes: [
      'Paychecks must be claimed at a job’s NPC — no passive/AFK income.',
      'Coin payouts were rebalanced in Season 2 so every coin is worth more.',
      'Donator ranks get a deposit boost on earned coins.',
    ],
  },

  progression: {
    name: 'Battle Pass, Ranks & Passives',
    short: 'Progression',
    accent: 'violet',
    tag: '/bp · /ranks',
    category: 'Progression',
    blurb:
      'Seasonal Battle Pass tracks, the gem-only Solar Pass with 30 days of daily rewards, an 8-tier rank progression with badges, per-region Pokédex tracks, and permanent passive upgrades you keep forever.',
    intro:
      'Progression systems that reward the time you put in: a seasonal Battle Pass with reward tracks, the new Solar Pass that mails you rewards every day for a month, an eight-tier rank ladder with cosmetic glyph badges, and permanent passives that make your account stronger for good.',
    how: [
      {
        title: 'Climb the Battle Pass',
        body:
          'Complete quests to level a seasonal Battle Pass and unlock reward tracks. Each season resets with fresh rewards to chase.',
      },
      {
        title: 'Unlock the Solar Pass',
        body:
          'The Solar Pass is a gem-only premium pass, separate from the regular Battle Pass. Buy it once and you’re paid a reward bundle every day for 30 days — coins, Origin & Legacy crate keys and Master Balls — delivered straight to your in-game mail, even while you’re offline. Open /bp and pick Solar Pass to grab it or check your days remaining, and buy again any time to extend.',
      },
      {
        title: 'Rank up',
        body:
          'An 8-tier rank progression tracks your overall account, with cosmetic badge glyphs that show next to your name. Ranks also gate access to certain features and perks.',
      },
      {
        title: 'Complete Regional Dexes',
        body:
          'On top of the national Dex, every region from Kanto to Paldea has its own completion track. Register 25%, 50%, 75% and 100% of a region’s Pokémon and each milestone pays out — coins, tokens, and a Dex Crate key at 100%. It reuses the Pokémon you’ve already caught, so past progress counts the moment a track goes live. Open /regiondex to see all nine regions and how close you are on each.',
      },
      {
        title: 'Buy permanent passives',
        body:
          'Spend coins and Battle Tower tokens on permanent passive stats — shiny rate, hidden ability rate, catch rate, EXP, egg hatch speed, night vision. These never expire.',
      },
      {
        title: 'Raise your caps with gems',
        body:
          'Personal and clan passive tiers stack, capped at three by default. Spend gems to raise the cap up to five per stat for serious account power.',
      },
    ],
    commands: [
      { cmd: '/bp', desc: 'Open the Battle Pass' },
      { cmd: '/ranks', desc: 'View rank progression and perks' },
      { cmd: '/regiondex', desc: 'Track per-region Pokédex completion for milestone rewards' },
      { cmd: '/passive', desc: 'Buy and manage permanent passives' },
    ],
    notes: [
      'Regional Dex milestones stack with your national Dex — the same catches count toward both.',
      'Passives stack personal + clan tiers additively — being in an active clan compounds your account.',
    ],
  },

  hunts: {
    name: 'Poké Hunts',
    short: 'Poké Hunts',
    accent: 'emerald',
    tag: '/hunt · /ghunt',
    category: 'Collecting',
    featured: true,
    blurb:
      'Tiered catch-objective bounties. Personal hunts you accept and turn in, plus server-wide global hunts where the first catch wins.',
    intro:
      'Hunts turn catching into a reward loop. Personal hunts (/hunt) give you a private set of tiered bounties to accept and claim at your own pace; global hunts (/ghunt) are a server-wide race where the first trainer to catch the target takes the whole prize. Both are some of the best coin income on the server.',
    how: [
      {
        title: 'Open /hunt and pick a tier',
        body:
          'Personal hunts come in five tiers — Easy, Medium, Hard, Insane and Master. Each shows its target species and requirements before you accept: things like gender, size, the Poké Ball used, IV thresholds, or being fully evolved. Harder tiers stack more requirements and longer timers.',
      },
      {
        title: 'Catch the target, turn it in',
        body:
          'Catch a Pokémon that matches every requirement and the hunt flips to “ready to claim” — you even get an instant IV boost on the catch. Head back to the /hunt GUI and hit turn-in to collect coins, ASC EXP and a bonus roll (tokens, vote keys, bottle caps, master balls and more).',
      },
      {
        title: 'Reroll or cancel',
        body:
          'Don’t like a target? Spend tokens to reroll an available hunt for a new species, or cancel an active one. Available hunts also refresh on a daily reset, so there’s always something fresh to chase.',
      },
      {
        title: 'Race the global hunts',
        body:
          'Open /ghunt for the server-wide board — 11 shared slots from Easy up to Legendary. Everyone hunts the same targets, and the first trainer to catch one claims the entire reward (up to 1,000,000 coins on the Legendary slot). Slots show who won and rotate on a server timer.',
      },
    ],
    commands: [
      { cmd: '/hunt', desc: 'Open your personal hunt board (also /hunts, /pokehunt)' },
      { cmd: '/ghunt', desc: 'Open the server-wide global hunt board' },
    ],
    notes: [
      'Personal hunts pay 75k–750k coins by tier — one of the strongest steady income sources.',
      'Global hunts are first-come, first-served: if someone else catches it first, the slot is gone until rotation.',
      'A swarm badge on a hunt tile means the target is currently swarming in the Safari.',
    ],
  },

  fishing: {
    name: 'Fishing',
    short: 'Fishing',
    accent: 'emerald',
    tag: '/fish',
    category: 'Economy',
    featured: true,
    blurb:
      'Every cast reels in a Pokémon. Claim it to your party or release it for coins, chase 0.5% Alphas for Orbs, and compete in tournaments every two hours — plus the weekend Mystery Wormhole.',
    intro:
      'Season 2 fishing catches Pokémon, not fish. Cast anywhere there is water and every reel-in rolls a water or coastal species at a random level and size, filed into your Fish Bag. From there it’s your call: claim it for real, or release it for coins. It’s a genuine second way to build a collection that has nothing to do with walking around in the grass.',
    how: [
      {
        title: 'Cast & reel',
        body:
          'Use a fishing rod near water. Each catch rolls a rarity from Trash up through Common, Uncommon, Rare, Epic, Legendary and Mythic, along with a species, a level and a size — and the Pokémon you get is scaled to the size you rolled. Junk catches (Old Boot, Rusty Can, Cracked iPhone) are still the gag tier.',
      },
      {
        title: 'Claim it or release it',
        body:
          'Open /fish for the hub or /fish bag for your catches. Left-click a catch to CLAIM it — the Pokémon goes to your party or PC for real. Right-click to RELEASE it and take coins instead. Your Codex tracks first-catches and records, and /fish top ranks the server by earnings, biggest catch and total caught.',
      },
      {
        title: 'Hunt Alphas for Orbs',
        body:
          'Uncommon-and-above catches have a 0.5% chance to surface as an Alpha — announced to the whole server. Each one pays 1 Orb, capped at 5 per week; past the cap you still keep the Alpha, it just pays coins instead. Alphas and shinies ignore your bag limit, so a full bag will never throw one away.',
      },
      {
        title: 'Tournaments every two hours',
        body:
          'A rotating tournament runs every two clock hours — Most Caught, Biggest, Smallest, Longest, Shortest, Total Weight, Most Valuable, and Most iPhones. The top 3 split a coin prize pool, and you can check live standings any time from the hub.',
      },
      {
        title: 'The Mystery Wormhole',
        body:
          'On weekends the Mystery Wormhole opens for an hour at a random announced time. It names one biome and one featured legendary — fish there and the Legendary and Mythic tiers unlock at double rate, alongside the permanent guardian legends. Outside a tournament or a wormhole, those tiers don’t bite at all.',
      },
    ],
    commands: [
      { cmd: '/fish', desc: 'Open the fishing hub (bag, claims, codex, leaderboard, event status)' },
      { cmd: '/fish bag', desc: 'Open your Fish Bag — left-click to claim, right-click to release' },
      { cmd: '/fish claim <slot>', desc: 'Claim a specific catch to your party or PC' },
      { cmd: '/fish orbs', desc: 'Check your Alpha Orb payouts and weekly cap' },
      { cmd: '/fish wormhole', desc: 'See the current or next Mystery Wormhole — biome, featured legend, odds' },
      { cmd: '/fish top', desc: 'Fishing leaderboards (value, biggest, count)' },
    ],
    notes: [
      'Legendary and Mythic tiers only bite during a live tournament or Mystery Wormhole — you can’t farm them around the clock.',
      'The Alpha Orb payout is capped at 5 per week; Alphas past the cap still get caught and still pay coins.',
      'Auto-fishing is detected and throttled: macro-regular casts earn worthless junk until you fish like a human.',
      'The Cobblemon Poké Rod spawns its own encounters and doesn’t file catches here — use a normal rod for fishing.',
      'Alias: /ascfish.',
    ],
  },

  breeding: {
    name: 'Breeding & Ranches',
    short: 'Breeding',
    accent: 'frost',
    tag: '/ascbreed',
    category: 'Pokémon',
    featured: true,
    blurb:
      'Turn any Cobblemon pasture into a ranch, then build the environment around it to match your parents’ types. Walk your eggs to hatch, with full mainline inheritance — and Ditto × Ditto for a random species.',
    intro:
      'Season 2 breeding is an in-house ASC system built around one idea: where you breed matters. A ranch is only as good as the pen you build around it, so a serious breeder is someone who invested in the terrain — not someone who parked two Pokémon in a box and walked away.',
    how: [
      {
        title: 'Any pasture is a ranch',
        body:
          'Place a Cobblemon pasture and right-click it — that’s your ranch, no special block to craft. Assign two parents from your party and both appear beside it, roaming inside the pen. You can run up to 3 active ranches at once; check them with /ascbreed info.',
      },
      {
        title: 'Build the right environment',
        body:
          'The ranch scans the blocks around it and scores how well the terrain suits your parents’ types — campfires and magma for Fire, packed ice for Ice, iron blocks for Steel, emerald for Dragon/Ghost/Psychic, and so on. A block only counts if its type matches one of the parents (and Ditto counts as Normal), and only the highest block in each column counts. Environment strength directly sets your egg timer, so a bad pen produces nothing. The screen re-scans live as you build.',
      },
      {
        title: 'Walk your eggs to hatch',
        body:
          'Eggs are real items and they hatch the mainline way — carry one and walk. Better IVs mean more steps, so a great egg makes you earn it. Hover the egg and it tells you exactly what’s inside before it cracks: IVs, nature, ability, egg moves, size, shiny, and steps remaining. A parent with Flame Body, Magma Armor or Steam Engine halves the walk.',
      },
      {
        title: 'Full mainline inheritance',
        body:
          'Destiny Knot passes 5 IVs, power items pin a specific stat, <strong>regional forms pass from the species parent with no Everstone needed</strong> (an Everstone still wins when one is held, and still passes the nature), and the Masuda Method still boosts shiny odds. Egg moves come from the father or a benched parent, Poké Ball is inherited, and babies can inherit a parent’s size. Light Ball on a parent gives your bred Pichu Volt Tackle, and a Mirror Herb teaches an egg move between incompatible parents. Manaphy breeds Phione, Nidoran and Volbeat/Illumise roll correctly, and baby forms hatch as babies.',
      },
      {
        title: 'Ditto × Ditto',
        body:
          'The mainline forbids it — we don’t. Two Dittos in a ranch produce a completely random species, with IVs, nature, size and ball still inherited from the pair. Legendaries and other restricted tiers are excluded. It’s a deliberate gacha sink for your spare Dittos.',
      },
      {
        title: 'Hourglasses & the Shiny Charm',
        body:
          'Kuro’s Hourglasses skip the timer: Copper 10%, Silver 25%, Gold gives an instant egg and bypasses the environment entirely, Platinum an instant egg with 5 perfect IVs, and Diamond an instant flawless 6×31. The Shiny Charm is a held item that triples that ranch’s shiny odds and stacks with Masuda — but it takes the held slot, so it competes with Destiny Knot.',
      },
    ],
    commands: [
      { cmd: '/ascbreed', desc: 'Breeding help and your ranch overview' },
      { cmd: '/ascbreed info', desc: 'See your active ranches and how many you have left' },
      { cmd: '/unbreed', desc: 'Lock a Pokémon so it can never produce eggs (only the Original Trainer can undo it)' },
    ],
    notes: [
      'An egg can only hatch with a Hidden Ability if a parent actually has one — and Ditto never passes its own.',
      'Environment blocks only count if their type matches a parent, so a Fire × Ditto pair needs both Fire and Normal blocks.',
      'Range upgrades grow the pen from 9×9 up to 15×15, and are refunded if the ranch is broken.',
      'A ranch banks up to <strong>3 eggs</strong> at a time, and a bred Pokémon’s ability updates correctly when it evolves — Hidden Abilities included.',
    ],
  },

  bazaar: {
    name: 'Shop & the Bazaar',
    short: 'Bazaar',
    accent: 'amber',
    tag: '/shop · /bazaar',
    category: 'Economy',
    featured: true,
    blurb:
      'Two markets, on purpose. /shop is the server store with prices that move on demand; /bazaar is a full player-driven order book — and it’s where things are actually worth money.',
    intro:
      'Season 2 splits buying and selling. The server shop still stocks everything, but its buyback is deliberately terrible — 2% of buy price. If you want real money for your goods you sell them to other players on the Bazaar, a proper crossing order book with escrow, limit orders and a live price ladder.',
    how: [
      {
        title: '/shop — the Cobble Bazaar',
        body:
          'The server store’s prices move with demand. The more an item gets bought, the higher its buy price climbs; selling into the shop relieves that pressure and pushes it back down. Prices never fall below base value and buy always stays above sell, so there is no money printer. Tiles show the live price with a ▲ / ▼ / ◈ trend tag.',
      },
      {
        title: 'Shop buyback is only 2%',
        body:
          'Selling to the shop returns 2% of an item’s buy price. That is intentional — the shop is a dump bin for junk you don’t want to list. Anything with real value belongs on the Bazaar.',
      },
      {
        title: '/bazaar — instant buy & instant sell',
        body:
          'Take the best price sitting on the book right now. Every /shop item is tradeable, priced per single item, with a readable buy/sell ladder so you can see the depth before you commit.',
      },
      {
        title: 'Place your own orders',
        body:
          'Create a Buy Order or a Sell Offer at your own price. Anything that crosses fills immediately; the rest rests on the book waiting for someone to take it. Trades execute at the resting order’s price, so being early on the book pays.',
      },
      {
        title: 'Escrow & Claim All',
        body:
          'Orders are escrowed up front — your coins or items are held the moment you place them, so a fill is always honoured. If your order fills while you’re offline, the payout waits for you in Claim All. Cancelling refunds whatever is left.',
      },
      {
        title: 'A 1% tax that burns',
        body:
          'A 1% tax comes out of seller proceeds and is destroyed, not paid to anyone. It is one of the server’s permanent coin sinks and part of what keeps the Season 2 economy from inflating.',
      },
    ],
    commands: [
      { cmd: '/shop', desc: 'Open the server shop — live demand-based pricing' },
      { cmd: '/bazaar', desc: 'Open the player order book (alias /baz)' },
      { cmd: '/baz', desc: 'Same thing, fewer letters — Orders tab tracks, claims and cancels your own' },
    ],
    notes: [
      'Books start empty — players make the liquidity, so early Season 2 is a seller’s market.',
      'Some items are permanently unsellable (Dynamax consumables, for one) and stay blocked in both markets.',
      'Orbs are buy-only — you can’t sell them back, or that would be a money printer.',
    ],
  },

  archaeology: {
    name: 'Archaeology',
    short: 'Archaeology',
    accent: 'amber',
    tag: 'Brush suspicious sand',
    category: 'Collecting',
    blurb:
      'Brush suspicious sand and gravel at desert wells, pyramids, and ocean & trail ruins for a shot at Cobblemon loot — Rare Candy, EXP Candy, Poké Balls, relic coins, even a Master Ball — plus rare bottle caps for IV training.',
    intro:
      'The vanilla archaeology dig sites are worth visiting again. Every suspicious sand or gravel block you brush keeps all its normal pottery-sherd chances and adds a Cobblemon bonus roll on top — useful trainer items you’d otherwise grind or buy, with a rare jackpot and even rarer IV bottle caps.',
    how: [
      {
        title: 'Find a dig site',
        body:
          'Suspicious sand and gravel appear at the usual vanilla spots: desert wells, desert pyramids, warm and cold ocean ruins, and trail ruins. Anywhere you can brush, the bonus loot applies — in every world.',
      },
      {
        title: 'Brush for bonus loot',
        body:
          'Brush a block as normal. Alongside the vanilla sherds, there’s a chance for a Cobblemon reward — Rare Candy, EXP Candy, Poké Balls of various tiers, relic coins, and a rare Master Ball jackpot. The bonus is additive, so you never lose the pottery you came for.',
      },
      {
        title: 'Dig up bottle caps',
        body:
          'Rarely, a brush turns up a Bottle Cap for IV training — usually a random-stat cap, and very occasionally a Gold (perfect-IV) cap. A genuine slice of endgame IV gear from a low-stakes side activity.',
      },
    ],
    commands: [],
    notes: [
      'The bonus loot is additive — you never lose the normal archaeology sherds by having it enabled.',
      'Applies in every world, at all six vanilla archaeology loot sites.',
    ],
  },

  playtime: {
    name: 'Playtime Rewards',
    short: 'Playtime',
    accent: 'azure',
    tag: '/playtime',
    category: 'Progression',
    featured: true,
    blurb:
      'Get paid for the hours you put in. Every 10h of active play unlocks a reward, every 100h a bigger one — and it loops forever. Milestone titles along the way.',
    intro:
      'Playtime Rewards is an infinite claim ladder that turns your time on the server into loot. Open /playtime to see the ladder, and click a glowing tile to claim everything you have earned so far. There is no end — the rewards keep coming the longer you play. Only real, active playtime counts: AFK time is excluded, so you have to actually be playing.',
    how: [
      {
        title: 'Every 10 hours',
        body:
          'Each 10 hours of active play unlocks a tier worth coins and useful items (Great Balls and the like). Tiers stack — log in after a long grind and one click claims every tier you are owed at once.',
      },
      {
        title: 'Every 100 hours',
        body:
          'Tiers that land on a 100-hour mark pay a much bigger haul — a large coin sum, Tokens, and a crate key. Past 1000h it keeps going: you earn one of these milestone hauls for every additional 100 hours.',
      },
      {
        title: 'Milestone titles',
        body:
          'Cross 100h, 250h, 500h and 1000h to permanently earn the ⌚ Dedicated, Committed, Devoted and NoLife titles. The single #1 most-played player on the server also holds the exclusive rotating ⌚ The Timeless crown — out-play them to take it.',
      },
    ],
    commands: [
      { cmd: '/playtime', desc: 'Open the Playtime Rewards ladder (alias /pt)' },
    ],
    notes: [
      'AFK time does not count toward the ladder — only active playtime.',
      'Reward amounts are tunable by staff and may be adjusted over time.',
    ],
  },

  bingo: {
    name: 'Catch Bingo',
    short: 'Catch Bingo',
    accent: 'violet',
    tag: '/bingo',
    category: 'Collecting',
    blurb:
      'A relaxed weekly 4×4 catch card. Fill rows and the full card for coins and Origin Keys — rewards pay out automatically, no claiming, no rush.',
    intro:
      'Bingo is a laid-back weekly side-goal. Roll a card of sixteen species, then catch them at your own pace over the week to mark squares — complete lines for coins and finish the whole card for a big bonus. Everything pays out the instant you complete it, so there’s nothing to claim and no timer breathing down your neck.',
    how: [
      {
        title: 'Roll a weekly card',
        body:
          'Open /bingo to start a 4×4 card — sixteen random species pulled from the huntable pool. Cards run weekly, so there’s no rush to finish in one sitting; if you’ve none active, opening /bingo just rolls you a fresh one.',
      },
      {
        title: 'Catch to mark squares',
        body:
          'Catch any species shown on your card and that square fills automatically — and each square you mark pays <strong>8,000 Coins + 1 Token</strong> on the spot. No need to manually match; the card tracks your catches as they happen.',
      },
      {
        title: 'Rows pay out automatically',
        body:
          'Fill all four squares in a row to complete a line, and its coin + token reward is paid to you the moment it completes. No claim button, no cashing out — each row simply pays once, as you finish it.',
      },
      {
        title: 'Complete the full card',
        body:
          'Mark all sixteen squares to complete the card for a full-card bonus — a big coin haul, Origin Keys and tokens — plus a server-wide shout-out. Like the rows, it’s paid automatically the moment you finish.',
      },
    ],
    commands: [
      { cmd: '/bingo', desc: 'Start or open your weekly bingo card' },
    ],
    notes: [
      'Rewards are fully automatic — rows and the full-card bonus pay the instant you complete them. The 📦 button is just a card view now.',
      'A fresh card rolls every week; catch at your own pace as a relaxed side-goal alongside everything else.',
    ],
  },

  casino: {
    name: 'Casino',
    short: 'Casino',
    accent: 'crimson',
    tag: '/casino',
    category: 'Economy',
    blurb:
      'Gamble your coins across five games — Coinflip, Dice, Blackjack, the Lottery and Lucky Key Spin — from one /casino hub.',
    intro:
      'Feeling lucky? The Casino bundles five ways to wager into a single hub. Challenge other players to a Coinflip, bet high-or-low on Dice, beat the dealer at Blackjack, buy into the Lottery, or take a 100k spin at a crate key on Lucky Key Spin. The bet-driven games run on fair odds; Lucky Key Spin carries a small house edge as a deliberate coin sink.',
    how: [
      {
        title: 'Open the casino',
        body:
          'Use /casino for the hub — a chest GUI hosting all five games — or jump straight into one with its command. All games bet in coins. There may be a shared cooldown between plays, and gambling can be limited to a casino zone.',
      },
      {
        title: 'Coinflip — player vs player',
        body:
          'Challenge another trainer with /coinflip <amount> <player> (or /cf). They accept, the coin flips, winner takes the whole pot. Straight 50/50, no cut.',
      },
      {
        title: 'Dice — high or low',
        body:
          'Bet against the house with /dice <high|low> <amount>. A d100 rolls: low is 1–50, high is 51–100. Guess right and your stake pays out at 2×.',
      },
      {
        title: 'Blackjack — beat the dealer',
        body:
          'Play classic blackjack with /bj <bet>. Hit, stand or double down to get closer to 21 than the dealer without busting. Blackjack pays fair and the dealer follows standard rules.',
      },
      {
        title: 'Lucky Key Spin — gamble for a crate key',
        body:
          'Pay a flat 100,000 coins and /keyspin (alias /lucky) for an animated case-roll reel: 45% Vote Key, 22.5% Legacy Key, 22.5% Origin Key, with a 10% bust as the house edge. Win a Legacy or Origin key and it announces server-wide. Claim one free spin every 24h with /keyspin free.',
      },
      {
        title: 'Legendary Lottery — a draw every 2 hours',
        body:
          'Buy one ticket per draw with /lottery legend buy for 500,000 coins and stay online. One online ticket holder is drawn and has a 50% chance that a Tier 1 or 2 legendary (Lv 65–80) appears next to them; only they can battle or catch it for 10 minutes. With fewer than 4 tickets, or if no ticket holder is online, all tickets stay in for the next draw. If you can’t receive it where you are, use /lottery legend claim later.',
      },
    ],
    commands: [
      { cmd: '/casino', desc: 'Open the casino hub (all five games)' },
      { cmd: '/lottery legend', desc: 'Legendary Lottery — 500,000 coins a ticket, a draw every 2 hours (add buy, claim or history)' },
      { cmd: '/coinflip <amount> <player>', desc: 'Challenge a player to a coinflip (alias /cf)' },
      { cmd: '/dice <high|low> <amount>', desc: 'Bet high or low on a d100 roll' },
      { cmd: '/bj <bet>', desc: 'Play blackjack against the dealer (hit / stand / double)' },
      { cmd: '/keyspin', desc: 'Spend 100k for a Lucky Key Spin (alias /lucky)' },
      { cmd: '/keyspin free', desc: 'Claim your free daily Lucky Key Spin' },
    ],
    notes: [
      'The bet-driven games are tuned to fair odds; Lucky Key Spin keeps a small house-edge bust as an intentional coin sink — you can still lose, so gamble responsibly.',
      'A shared cooldown may apply across all casino games.',
    ],
  },

  fusions: {
    name: 'Pokémon Fusions',
    short: 'Fusions',
    accent: 'violet',
    tag: '/bt shop',
    category: 'Collecting',
    featured: true,
    blurb:
      'Fuse two Pokémon into brand-new designs with Fusion Splicers — earned in the Battle Tower.',
    intro:
      'Cobble Asia supports custom Pokémon fusions: combine two species into a single new design with its own look. Splicers are an endgame reward, so a fused Pokémon is a real flex on your team.',
    how: [
      {
        title: 'Earn a Fusion Splicer',
        body:
          'Splicers are redeemed in the Battle Tower shop with tower tokens. Climb the tower, bank tokens, and trade them in for the splicer you want.',
      },
      {
        title: 'Fuse your Pokémon',
        body:
          'Apply the splicer to fuse its two species into a new fused form — a distinct model and design, not just a recolor.',
      },
      {
        title: 'Show it off',
        body:
          'Fused designs are some of the rarest-looking Pokémon on the server. Note that some competitive ladders (like the Elite Four) restrict fusions, so they shine most as collection and showcase pieces.',
      },
    ],
    commands: [
      { cmd: '/bt', desc: 'Battle Tower — earn tokens, then redeem Fusion Splicers in the shop' },
    ],
    notes: [
      'Fusions are aspect-based forms on the base species — caught and stored like any other Pokémon.',
      'Some PvP formats ban fusions for balance; check each ladder’s rules.',
    ],
    gallery: [
      'assets/fusions/fusion-01.webp', 'assets/fusions/fusion-02.webp', 'assets/fusions/fusion-03.gif',
      'assets/fusions/fusion-04.gif', 'assets/fusions/fusion-05.gif', 'assets/fusions/fusion-06.gif',
      'assets/fusions/fusion-07.webp', 'assets/fusions/fusion-08.gif', 'assets/fusions/fusion-09.gif',
      'assets/fusions/fusion-10.webp', 'assets/fusions/fusion-11.gif', 'assets/fusions/fusion-12.gif',
      'assets/fusions/fusion-13.webp', 'assets/fusions/fusion-14.gif', 'assets/fusions/fusion-15.gif',
      'assets/fusions/fusion-16.gif', 'assets/fusions/fusion-17.webp', 'assets/fusions/fusion-18.webp',
    ],
    credit: {
      text: 'Fusion designs are from the Starlight Fusion datapack',
      url: 'https://modrinth.com/datapack/starlightfusion',
    },
  },
};

// Display order + grouping on the landing page
const FEATURE_ORDER = [
  // The Creation arena is armed on live (`spearpillar` @ multiworld:fspawn1, verified 2026-08-22),
  // so 'creation' is advertised on the landing grid. Drop it back out if the pad is ever cleared —
  // `world/asc-raidboss/spawnpoints.json` is the file to check.
  'arctis', 'creation', 'solforge', 'crates', 'cosmetics', 'transform', 'fusions', 'battletower', 'areazero', 'gyms', 'raids',
  'dungeons', 'safari', 'hunts', 'fishing', 'breeding', 'archaeology', 'bingo', 'pvp', 'clans',
  'jobs', 'bazaar', 'skills', 'casino', 'playtime', 'progression',
];

// Full mod toolbox (landing page mod grid)
const MODS = [
  { name: 'Area Zero', cmd: '/az' },
  { name: 'Battle Pass', cmd: '/bp' },
  { name: 'Battle Tower', cmd: '/bt' },
  { name: 'Breeding & Ranches', cmd: '/ascbreed' },
  { name: 'Catch Combos', cmd: '/combo' },
  { name: 'Chest Shop', cmd: '/chestshop' },
  { name: 'Claim Blocks', cmd: '/ascclaim' },
  { name: 'Clans', cmd: '/clans · /c' },
  { name: 'Client UI', cmd: '(required — in the modpack)' },
  { name: 'Cosmetics', cmd: '/cosmetics' },
  { name: 'Crates & Banners', cmd: '/ascc · /ascsummon' },
  { name: 'Dungeons', cmd: '/dungeon' },
  { name: 'Essentials', cmd: '/ess · /home · /tpa · /shop' },
  { name: 'Fishing', cmd: '/fish' },
  { name: 'Forge — Arctis & SolForge', cmd: '/gear' },
  { name: 'GTS', cmd: '/gts' },
  { name: 'Gyms', cmd: '/gym' },
  { name: 'Jobs', cmd: '/jobs' },
  { name: 'Leaderboard', cmd: '/lb' },
  { name: 'Legend Spawns', cmd: '/legend' },
  { name: 'Levels', cmd: '/lvl' },
  { name: 'Mail', cmd: '/mail' },
  { name: 'NPCs', cmd: '/npc' },
  { name: 'Pokédex Research', cmd: '/research' },
  { name: 'Pokeditor', cmd: '/pokeditor' },
  { name: 'PokeWiki', cmd: '/pwiki' },
  { name: 'PvP Ranked', cmd: '/pvp' },
  { name: 'Raid Boss', cmd: '/raid' },
  { name: 'Ranks', cmd: '/ranks' },
  { name: 'Safari', cmd: '/safari' },
  { name: 'Skills', cmd: '/skills' },
  { name: 'Starter Questline', cmd: '/quest' },
  { name: 'Surveys', cmd: '/survey' },
  { name: 'Training Grounds', cmd: '/tg' },
  { name: 'Transform', cmd: '/transform' },
  { name: 'Voting', cmd: '/vote · /voteparty' },
  { name: 'World Tweaks', cmd: '/worldtweaks' },
];

// =====================================================================
//  FULL COMMAND REFERENCE (commands.html). Grouped by category.
//  Every mod also has its own in-game `<command> help` subcommand.
// =====================================================================
const COMMANDS = [
  {
    group: 'Getting Started',
    items: [
      { cmd: '/register <password>', desc: 'Register your account on first join (offline-mode auth)' },
      { cmd: '/login <password>', desc: 'Log in when you join' },
      { cmd: '/quest', desc: 'Your Starter Questline — 15 short quests that walk you through the server (alias /starter)' },
      { cmd: '/spawn', desc: 'Teleport to Dragonforstborn, the Season 2 spawn city' },
      { cmd: '/hub', desc: 'Teleport to the old lobby hub' },
      { cmd: '/sethome <name>', desc: 'Set a home you can teleport back to' },
      { cmd: '/home [name]', desc: 'Teleport to one of your homes' },
      { cmd: '/rtp', desc: 'Open the biome picker — every biome on the map and how much of it it covers' },
      { cmd: '/rtp <biome>', desc: 'Random-teleport into a specific biome, e.g. /rtp cherry_grove' },
      { cmd: '/rtp random', desc: 'Random-teleport into any eligible biome' },
      { cmd: '/warp <name>', desc: 'Travel to a named server warp' },
      { cmd: '/tpa <player>', desc: 'Request to teleport to another player' },
      { cmd: '/back', desc: 'Return to your previous location' },
      { cmd: '/kits', desc: 'Claim your starter kit and any kits you have access to' },
      { cmd: '/daily', desc: 'Claim your daily reward' },
      { cmd: '/playtime', desc: 'Claim playtime rewards — loot every 10h, bigger every 100h (alias /pt)' },
      { cmd: '/survey', desc: 'Answer the running server survey — the Season 2 one pays a Ranch Upgrade, 2,000 Tokens and a Master Ball, once' },
    ],
  },
  {
    group: 'Pokémon & Catching',
    items: [
      { cmd: '/hunt', desc: 'Personal Poké Hunt board (also /hunts, /pokehunt)' },
      { cmd: '/hunt size', desc: 'Look at a Pokémon to see which hunt size it counts as — add 1-6 to check your party' },
      { cmd: '/ghunt', desc: 'Server-wide global hunt board' },
      { cmd: '/bingo', desc: 'Start or open your catch-bingo card' },
      { cmd: '/combo', desc: 'Catch-combo tracker for shiny chaining' },
      { cmd: '/safari', desc: 'Enter the Umera Safari reserve' },
      { cmd: '/pwiki <species>', desc: 'Look up a Pokémon’s spawn & info' },
      { cmd: '/pokeditor', desc: 'Edit/inspect your Pokémon (where permitted)' },
      { cmd: '/pe unpin', desc: 'Clear a forced-aspect pin so form items (Meteorite, Gracidea…) work on a traded Pokémon again' },
      { cmd: '/research', desc: 'Pokédex Research Quests — 931 quests across Gen 1–9 (also /ascdex)' },
      { cmd: '/legend', desc: 'Your personal Legend bar — how full it is and what fills it' },
      { cmd: '/legend roll', desc: 'Spend your bar on the Legendary roulette — costs 10 Orbs a spin; a full bar is guaranteed, from 20% up it\'s a gamble (alias /legend spin)' },
      { cmd: '/ascbreed', desc: 'Breeding help — right-click any Cobblemon pasture to make it a ranch' },
      { cmd: '/ascbreed info', desc: 'Your active ranches and how many you have left' },
      { cmd: '/unbreed', desc: 'Lock a Pokémon so it can never be bred (Original Trainer only to undo)' },
      { cmd: '/gts', desc: 'Global Trade System' },
      { cmd: '/safetrade <player>', desc: 'Direct trade with a countdown and a ready-reset — changing your offer un-readies both sides (alias /trade, or shift + right-click a player)' },
      { cmd: '/tradehelp', desc: 'The checklist for trading with someone you don\'t know' },
      { cmd: '/wondertrade', desc: 'Throw a Pokémon into the pool and get a random one back (alias /wt)' },
      { cmd: '/recycle', desc: 'Trade an unwanted Legendary or Mythical for banked recycle points or 3 Orbs' },
      { cmd: '/pc', desc: 'Open your Cobblemon PC' },
    ],
  },
  {
    group: 'Battling & Competition',
    items: [
      { cmd: '/bt', desc: 'Battle Tower — roguelike climb: draft a team, ascend, shop every few floors' },
      { cmd: '/bt battle', desc: 'Fight the next floor of your run (alias /bt next)' },
      { cmd: '/bt forfeit', desc: 'Abandon your Battle Tower run' },
      { cmd: '/ascbt unstuck', desc: 'Free a wedged floor battle and keep your run — 90s minimum battle age' },
      { cmd: '/scout', desc: 'Battle-Scout — see the opponent’s revealed team mid-fight (alias /ascscout)' },
      { cmd: '/gym', desc: 'Challenge the eight gym leaders — an over-tier party is scaled down for the fight, not turned away' },
      { cmd: '/ladder', desc: 'The Elite Four — one board, Champion on top of Elite 1–4. Needs 8 badges; seats pay daily by mail' },
      { cmd: '/pvp', desc: 'PvP hub — ranked Ball tiers & Master Tier' },
      { cmd: '/warzone', desc: 'Force-fight zone with a daily rotating format (alias /wz)' },
      { cmd: '/raid', desc: 'Raid boss info & encounters' },
      { cmd: '/ascraid chain', desc: 'Creation Chain progress — every lake guardian you own and whether it can still imprint' },
      { cmd: '/az', desc: 'Area Zero combat zone — bosses, the bounty board and the WANTED list' },
      { cmd: '/wanted', desc: 'Who is carrying a bounty in Area Zero, and how big (alias /bounty)' },
      { cmd: '/dungeon', desc: 'Enter seasonal dungeons' },
      { cmd: '/dungeon attempts', desc: 'How many of your 3 weekly runs are left' },
      { cmd: '/dungeon attempts buy', desc: 'Buy a run back with Gems — 100 → 200 → 400, three a week' },
      { cmd: '/dungeon setbonus', desc: 'Preview your party’s type Set Bonuses' },
      { cmd: '/party', desc: 'Party up for shared-lives dungeon runs' },
      { cmd: '/tg', desc: 'Training Grounds — EXP buffs' },
    ],
  },
  {
    group: 'Economy & Gambling',
    items: [
      { cmd: '/jobs', desc: 'Job hub — JOBS and MY QUESTS tabs' },
      { cmd: '/job quests', desc: 'Print your accepted quests, progress and this rotation’s board' },
      { cmd: '/job tier', desc: 'Your per-job tier — Apprentice → Journeyman → Master (alias /job rank)' },
      { cmd: '/shop', desc: 'Server shop — search all 1,700 items from the landing screen (buyback is only 2%, and some listings are buy-only)' },
      { cmd: '/bazaar', desc: 'Player order book — instant buy/sell or place your own orders (alias /baz)' },
      { cmd: '/chestshop', desc: 'Chest-shop system' },
      { cmd: '/gem shop', desc: 'Open the SolForge Black Market (alias /blackmarket, /bm)' },
      { cmd: '/effects', desc: 'Buy a temporary status-effect buff (alias /buff)' },
      { cmd: '/fish', desc: 'Fishing hub — every cast reels in a Pokémon (alias /ascfish)' },
      { cmd: '/fish bag', desc: 'Your catches — left-click to claim, right-click to release for coins' },
      { cmd: '/fish claim <slot>', desc: 'Claim a catch to your party or PC' },
      { cmd: '/fish orbs', desc: 'Your Alpha Orb payouts and weekly cap' },
      { cmd: '/fish wormhole', desc: 'Current or next Mystery Wormhole — biome, featured legend, odds' },
      { cmd: '/fish top', desc: 'Fishing leaderboards (value, biggest, count)' },
      { cmd: '/casino', desc: 'Casino hub' },
      { cmd: '/lottery legend', desc: 'Legendary Lottery — a draw every 2 hours for a Tier 1 or 2 legendary (add buy, claim or history)' },
      { cmd: '/coinflip <amount> <player>', desc: 'PvP coinflip wager (alias /cf)' },
      { cmd: '/dice <high|low> <amount>', desc: 'Bet high or low on a d100 roll' },
      { cmd: '/bj <bet>', desc: 'Blackjack against the dealer' },
      { cmd: '/keyspin', desc: 'Lucky Key Spin — spend 100k for a crate key (alias /lucky)' },
      { cmd: '/keyspin free', desc: 'Claim your free daily Lucky Key Spin' },
      { cmd: '/vote', desc: 'Vote links + streak rewards' },
      { cmd: '/voteparty', desc: 'Vote Party progress — fill it and the wheel picks someone for a free Legendary' },
    ],
  },
  {
    group: 'Gear, Crates & Forge',
    items: [
      { cmd: '/crates', desc: 'Warp to the crate area — right-click a crate with its key to open it' },
      { cmd: '/ascc list', desc: 'List every key crate and its odds (preview with /ascc preview <crate>)' },
      { cmd: '/ascsummon', desc: 'Open the gacha banner-select GUI (aliases /banner, /gamble — use these, not /summon, which vanilla Minecraft owns)' },
      { cmd: '/ascsummon history', desc: 'Wish History — every pull you’ve made and how far you are from pity' },
      { cmd: '/forge', desc: 'Open the Forge — craft & enchant gear and armor sets' },
      { cmd: '/gear', desc: 'Seasonal gear catalog — Arctis and legacy SolForge pieces, passives, how to get' },
      { cmd: '/gear upgrade', desc: 'Spend seasonal shards to level held gear' },
    ],
  },
  {
    group: 'Progression',
    items: [
      { cmd: '/bp', desc: 'Seasonal Battle Pass — Orbs, Seasonal Essence and the Lv 100 Shiny Legendary Spin' },
      { cmd: '/skills', desc: 'Fifteen grinding skills, perks and your Power Level (also /mcmmo)' },
      { cmd: '/skills achievements', desc: 'Every skill achievement ladder and what you’ve unlocked' },
      { cmd: '/passive', desc: 'Buy & manage permanent passives' },
      { cmd: '/ranks', desc: 'Rank progression & perks' },
      { cmd: '/regiondex', desc: 'Per-region Pokédex completion & milestone rewards' },
      { cmd: '/lvl', desc: 'ASC level & EXP' },
      { cmd: '/levels', desc: 'Prestige menu — reset at Lv.100 for a Star ✨ (/asclvl prestige)' },
      { cmd: '/lb', desc: 'Leaderboards' },
      { cmd: '/shinydex', desc: 'Shiny Dex ladder — /shinydex refresh to register stored shinies' },
      { cmd: '/title', desc: 'Equip cosmetic titles' },
    ],
  },
  {
    group: 'Social & Utility',
    items: [
      { cmd: '/clans', desc: 'Clan hub (alias /c, + clan chat)' },
      { cmd: '/mail', desc: 'In-game mailbox — claim rewards & messages' },
      { cmd: '/ec', desc: 'Open your ender chest' },
      { cmd: '/vault', desc: 'Personal item vault that persists across deaths (alias /pv)' },
      { cmd: '/msg <player>', desc: 'Private message a player (reply with /r)' },
      { cmd: '/bal <player>', desc: 'Check anyone\'s balances — works on offline players, so you can check before you trust' },
      { cmd: '/playtime check <player>', desc: 'Anyone\'s active playtime (AFK stripped out) and account age — also works offline' },
      { cmd: '/marry <player>', desc: 'Propose to another player — /marry accept|deny|status, and /divorce' },
      { cmd: '/bars', desc: 'Hide or show the bars at the top of your screen (Legend Hunt, mail, tutorial, Global Energy, raid, catch combo) — saved for next time' },
      { cmd: '/bars hide raidchat', desc: 'Hide the repeating raid lines in chat (next raid, time and HP) — /bars show raidchat brings them back' },
      { cmd: '/tiers', desc: 'Link to the Legendaries by Tier list' },
      { cmd: '/solstice', desc: 'Solstice Convergence (until Jan 1) — your daily tasks; also /solstice info (event guide), shop, seal, top, charters and abandon (set a task aside, once a day)' },
      { cmd: '/tempfly', desc: 'Free flight for everyone until February 1 — on/off; /tempfly time shows how long is left' },
      { cmd: '/restart', desc: 'When the next server restart is (daily at 8:10 AM and 8:10 PM GMT+8)' },
      { cmd: '/wheel', desc: '12 Days of Christmas prize wheel (finished December 25) — the prizes and winners' },
      { cmd: '/worldtweaks', desc: 'World tweaks & auth utilities' },
    ],
  },
  {
    group: 'Land Claims',
    items: [
      { cmd: '/flan claim', desc: 'Enter claim mode — right-click two corners with a golden shovel' },
      { cmd: '/flan menu', desc: 'Claim menu — choose who can build in your claim (also /trust)' },
      { cmd: '/unclaim', desc: 'Remove the claim you\'re standing in' },
      { cmd: '/unclaimall', desc: 'Remove all your claims (type it twice to confirm)' },
      { cmd: '/flan list', desc: 'View all your claims (/flan menu for the GUI)' },
      { cmd: '/ascclaim balance', desc: 'See your earned & free claim blocks' },
      { cmd: '/ascclaim transfer <player> <amt>', desc: 'Send claim blocks to another player' },
      { cmd: '/ascclaim voucher <amt>', desc: 'Turn blocks into a tradeable voucher (redeem with /ascclaim redeem)' },
      { cmd: '/ascclaim buy <amt>', desc: 'Buy extra claim blocks with coins' },
      { cmd: '/ascclaim pvp on|off', desc: 'Switch PvP on inside your own claim — whole-claim, owner included' },
    ],
  },
  {
    group: 'Help — every mod has its own',
    items: [
      { cmd: '/ess help', desc: 'Essentials command list (homes, warps, hunts, casino…)' },
      { cmd: '/bt help', desc: 'Battle Tower help' },
      { cmd: '/safari help', desc: 'Safari help' },
      { cmd: '/pvp help', desc: 'PvP Ranked help' },
      { cmd: '/dungeon help', desc: 'Dungeons help' },
      { cmd: '/clans help', desc: 'Clans help' },
      { cmd: '/bp help', desc: 'Battle Pass help' },
      { cmd: '<command> help', desc: 'Add “help” after any ASC command for its full list' },
    ],
  },
];

// =====================================================================
//  BEGINNER GUIDE (guide.html). Ordered steps to get started.
// =====================================================================
const GUIDE = [
  {
    title: 'Get the modpack & log in',
    body:
      'Grab the <b>CobbleAsia modpack</b> from our Discord — it is <b>required</b> to join, since Season 2 runs on a custom interface. Launch Minecraft 1.21.1 (Fabric) and add the server: <b>play.cobbleasia.net</b>. You’ll arrive in the <b>Cobble Asia Network lobby</b>: open the server selector with <code>/servers</code> (or the selector item in your hotbar) and pick <b>Cobblemon</b>. On your first time in Cobblemon you’ll register an account — type <code>/register &lt;password&gt;</code>, and use <code>/login &lt;password&gt;</code> each time after that. Keep your password safe; staff can reset it if needed.',
    cmds: ['/register <password>', '/login <password>'],
  },
  {
    title: 'Follow the Starter Questline',
    body:
      'Season 2 starts you on 15 short quests that teach the server by making you play it: pick a starter, catch your first Pokémon, take a job, claim some land (at least <b>10×10</b> blocks), set a home, collect your first paycheck and spend your first <b>Orb</b> on the Starter Banner. Open it any time with <code>/quest</code>. It never blocks you from doing anything else, so veterans can blitz it.',
    cmds: ['/quest'],
  },
  {
    title: 'Set a home & learn to travel',
    body:
      'Set a home base with <code>/sethome</code> so you can always get back. <code>/spawn</code> returns you to Dragonforstborn, the Season 2 spawn city, and <code>/hub</code> reaches the old lobby. <code>/rtp</code> is now <b>per-biome</b> — open it for the picker or type <code>/rtp desert</code> to land somewhere specific. <code>/back</code> returns you to where you just were.',
    cmds: ['/sethome home', '/home', '/rtp', '/hub'],
  },
  {
    title: 'Catch Pokémon & start a Hunt',
    body:
      'Go catch! Then open <code>/hunt</code> for tiered catch-bounties that pay coins, roll a <code>/bingo</code> card for bonus rewards, and start working <code>/research</code> — every species in Gen 1–9 has its own Pokédex quest. Every catch counts toward something.',
    cmds: ['/hunt', '/bingo', '/research'],
  },
  {
    title: 'Make money with Jobs & the Bazaar',
    body:
      'Open <code>/jobs</code> and take the roles that fit how you play. You complete job quests, then claim your <b>Paycheck</b> from that job’s NPC — check the <b>MY QUESTS</b> tab to see what you’re on. Sell your goods to other players on <code>/bazaar</code>, the player order book, since <code>/shop</code> only buys back at 2%. Don’t forget to <code>/vote</code> daily.',
    cmds: ['/jobs', '/bazaar', '/vote'],
  },
  {
    title: 'Battle & progress',
    body:
      'Test yourself: challenge the eight gyms with <code>/gym</code> — an over-levelled party is scaled down for the fight rather than refused — then take a seat on the <code>/ladder</code> Elite Four once you have all eight badges. Climb the <code>/bt</code> Battle Tower and join raids with <code>/raid</code>. Level your account, climb <code>/ranks</code>, level your fifteen <code>/skills</code>, and work the seasonal <code>/bp</code> Battle Pass for steady rewards.',
    cmds: ['/gym', '/bt', '/bp', '/skills'],
  },
  {
    title: 'Spend, gear up & breed',
    body:
      'Put your earnings to work. Spend <b>Orbs</b> on gacha banners with <code>/ascsummon</code> (<code>/summon</code> is vanilla Minecraft’s — it will not open the banners), forge the seasonal <b>Arctis</b> set and check it with <code>/gear</code>, and buy permanent account upgrades with <code>/passive</code>. Right-click a Cobblemon pasture to start a breeding ranch — see <code>/ascbreed</code>. The more you play, the stronger your account gets, for good.',
    cmds: ['/ascsummon', '/gear', '/passive', '/ascbreed'],
  },
  {
    title: 'Join the community',
    body:
      'You don’t have to go it alone. Join or start a clan with <code>/clans</code> for shared bonuses and a crew, check your <code>/mail</code> for rewards, and hop in our Discord to find friends, events and support. Welcome to Cobble Asia!',
    cmds: ['/clans', '/mail'],
  },
];

// =====================================================================
//  SERVER NEWS (landing hub). Newest first. Link points to a feature page.
// =====================================================================
const NEWS = [
  {
    tag: 'Update',
    title: 'The Collector’s Book is open',
    body: 'Collect all <strong>94 Legendary and Mythical Pokémon</strong> with <code>/collection</code>. Every page you finish pays coins, Orbs, Tokens and a title, and most pages add a key. Also new: <code>/pwiki</code> explains abilities, and <code>/shop log</code> searches the shop.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Poker, and battles at a set level',
    body: 'Live now: Texas Hold’em against the dealer with <code>/casino poker</code>, player battles at the level you pick, and <code>/pwiki</code> pages for Megas and regional forms. Solstice is over, but the Yule Shop stays open until <strong>January 4, 8:00 AM GMT+8</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'The Tutorial NPC keeps your progress',
    body: 'From the server restart on <strong>December 30, 8:11 AM GMT+8</strong>, clicking the TUTORIAL NPC shows the quest you’re on instead of sending you back to quest 1. Also new: Legendary Cores show the <strong>real chance</strong> of each Pokémon.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'An easier start for new players',
    body: 'From the server restart on <strong>December 29, 8:11 PM GMT+8</strong>: the tutorial helps you <strong>catch your first Pokémon</strong> right after your starter, shows the size of your land while you claim it, and every job has a short <strong>First Job</strong> quest that pays 50,000 coins.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'The Legendary Lottery opens, and job quests can be dropped',
    body: 'From the server restart on <strong>December 29, 8:11 AM GMT+8</strong>: buy a ticket with <code>/lottery legend</code> for a chance at a Tier 1 or 2 legendary every <strong>2 hours</strong>, drop a job quest you don’t want, and hide the repeating raid lines in chat. Size hunts now also go by the <strong>letter on your screen</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Event',
    title: 'The Solstice Seal is past 60%, and Blizzard Surge returns December 31',
    body: 'The <strong>Solstice</strong> runs until <strong>January 1, 8:00 AM GMT+8</strong>, so spend your Aurora Shards in <code>/solstice shop</code> before then. New to it? <code>/solstice info</code> explains the whole event. <strong>Blizzard Surge</strong> doubles Global Energy again from <strong>December 31</strong> until <strong>January 2, 12:00 AM GMT+8</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Swap out a Solstice task, lab Pokémon only you can catch, and clearer battle rules',
    body: 'Stuck on a Solstice task? <code>/solstice abandon</code> sets one aside once a day. Pokémon you make in the lab are now <strong>yours alone for 10 minutes</strong>, <code>/hunt size</code> tells you which hunt size a Pokémon counts as, and all 17 Memories are in <code>/shop</code>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Crashing every time you join? Pack 2.3.2 fixes it',
    body: 'If you have a <strong>Talonflame, Alolan Persian, Hisuian Typhlosion or Hisuian Zoroark</strong> in your party, the game could crash on every join. Client pack <strong>2.3.2</strong> fixes that. Already on 2.3.1? You only need to swap one file, and you can still join without it.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Event',
    title: 'The Solstice Convergence is on: corrupted Pokémon, Aurora Shards and the Solstice Seal',
    body: 'Until <strong>Jan 1, 8:00 AM GMT+8</strong>: head to <code>/warp solstice</code>, do your daily tasks in <code>/solstice</code>, and spend your <strong>Aurora Shards</strong> on <strong>corrupted Pokémon</strong> in the Yule Shop. Also new: a restart countdown with <code>/restart</code>, free flight extended to <strong>February 1</strong>, hunt sizes that match the labels you see, and dropped keys and tokens that no longer vanish.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Hide boss bars with /bars, the 12 Days of Christmas wheel, /tiers and raid heals for everyone',
    body: 'Live now. Hide the bars at the top of your screen with <code>/bars</code>, look up legendary tiers with <code>/tiers</code>, watch the <strong>12 Days of Christmas</strong> winners drawn live (<code>/wheel</code>), and heal at any active raid with <code>/pokeheal</code>. Also: clear-weather votes last an hour, no more lost catches with a full PC, and summoned legendaries spawn in the open.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Blizzard Surge weekends, SolForge Rayquaza Mega X and Y, and a cheaper Battle Tower shop',
    body: 'Live now. <strong>Blizzard Surge</strong> doubles Global Energy on December weekends from <strong>Dec 11</strong>, <strong>SolForge Rayquaza</strong> can Mega Evolve into <strong>Mega X</strong> and <strong>Mega Y</strong>, and the <strong>Battle Tower Token Shop</strong> is much cheaper. Also: lowering IVs in <code>/pe</code> costs 100 Tokens a point, Aurelion and Arctis score more in <code>/power</code>, Dungeon Keys are bound to their owner, and splicers get 3 fusions each from Dec 8.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'New network lobby, Christmas skins in the Nexus Crate, Area Zero goes festive',
    body: 'Live now. <strong>play.cobbleasia.net</strong> takes you to the new <strong>Cobble Asia Network lobby</strong> (pick Cobblemon with <code>/servers</code>), the <strong>Christmas skins</strong> are in the Nexus Crate, and from <strong>Dec 1</strong> Area Zero has <strong>Yule bosses</strong>, <strong>staff bounties</strong> and <strong>Nexus Key fragments</strong> (<code>/nexuskey</code>), plus free flight with <code>/tempfly</code>. Also: <code>/activity</code>, and fixes for Poké Balls lost mid-catch, Paradox Energy spawns and Mystery Wormhole Pokémon.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Event',
    title: 'The holiday season is here: 20% off, free /fly, Christmas skins and three December events',
    body: 'All of December (Dec 1–31) there’s <strong>20% off all items</strong> and <strong>free <code>/fly</code></strong> for every player. A rare Christmas row arrives in the <strong>Nexus Crate</strong> after the Nov 30 maintenance, and December brings the <strong>Advent Calendar</strong> (Dec 1–25), the <strong>Advent Catch Challenge</strong> (Dec 1–24) and <strong>The Solstice Convergence</strong> (Dec 18–31).',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Christmas advent calendar, /dex counts the 1,025 standard Pokémon, no flying in the Breakout arena',
    body: 'Live now. From <strong>Dec 1 to 25</strong> there’s a gift every day with <code>/advent</code>, your <code>/dex</code> % counts the <strong>1,025 standard Pokémon</strong> (seasonal ones get their own line), Trainer wins stop paying RP at <strong>Ultra Ball</strong>, flying is off over the Breakout arena during a run, and Area Zero bosses no longer vanish right after they spawn.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Nature Modifier fixed, fusions count in Global Power, Breakout invaders burn and slow',
    body: 'Live now. Nature Modifiers and <code>/pe</code> nature changes work on Pokémon that had a Mint, fusions score as their own <strong>Fusion</strong> category on <code>/power</code> (best copy only), SolForge invaders burn and Arctis invaders slow in the Nexus Breakout, ranked battles get 45 minutes, and Roulette and Baccarat have their own <code>/lb</code> boards and a weekly limit.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Battle Tower freeze fixed, fairer raid HP, /pwiki weaknesses corrected',
    body: 'Live after the 12:11 UTC restart on Nov 9 (8:11 PM GMT+8). Tower floor battles stop freezing on a heal glitch, raid bosses only gain HP from players who actually deal damage, the <code>/pwiki</code> weakness chart is fixed, <code>/pe</code> keeps the move it replaces, and opening <code>/lb</code> no longer freezes the server.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Update',
    title: 'Hunts count toward ranks, raids need 5% damage, ladder disconnects count as forfeits',
    body: 'Live after the 12:11 UTC restart on Nov 7. <code>/hunt</code> and <code>/ghunt</code> wins are now rank requirements (the rank you hold stays yours), raid rewards and raid rank credit need 5% of the damage, an Elite who disconnects mid-bout loses the seat, Area Zero skills skip spawn-immune players, and forge gear goes to <code>/mail</code> when your inventory is full.',
    link: 'patchnotes.html',
  },
  {
    tag: 'New',
    title: 'Roulette and Baccarat open at the Casino',
    body: 'Two new tables at <code>/warp casino</code>: single-zero <strong>Roulette</strong> and <strong>Baccarat</strong>, chips from 1,000 to 1,000,000. Also: Warzone pair wins now pay twice per 24 hours, bred Pokémon no longer count for Global Power, and <code>/dex</code> counts crate and gift Pokémon the moment they arrive.',
    link: 'patchnotes.html',
  },
  {
    tag: 'New',
    title: 'Maintenance done: fresh Nether, End and Resource World, Halloween Slots and Global Power Levels',
    body: 'The <strong>Nether, End and Resource World</strong> are reset (new Resource seed, the Ender Dragon is back) and your homes land you somewhere safe. Try the new <strong>Halloween Slots</strong> in the <code>/casino</code>, check your <strong>Global Power Level</strong> with <code>/power</code>, and pull for <strong>14 new Nexus skins</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Improved',
    title: 'Raid bonus rolls pay out, beaten dungeon bosses stay down, and no more lost Pokémon on a full PC',
    body: 'Raid clear bonus rolls now pay <strong>coins, Rare Candy or a Vote Key</strong>. A dungeon boss you beat <strong>stays beaten for the rest of the run</strong>. Pulls and Battle Pass Pokémon <strong>wait for a free slot</strong> instead of vanishing when your party and PC are full.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Improved',
    title: 'Fair hits in Nexus Breakout, bigger playtime rewards, and Wishing Stars pick a tier',
    body: 'Breakout hits now land <strong>once every 0.6 seconds</strong> per player, so timing beats spam-clicking, and donors get a <strong>discount on caches</strong>. Playtime pays up to <strong>105,000 coins every 10 hours</strong> plus Master Balls and tokens every 100 hours, and a Wishing Star lets you pick <strong>Tier 1 or Tier 2</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Improved',
    title: 'Dungeon run limits hold all week, Slayer hunts wild Pokémon, and a bigger Legend Hunt runner-up prize',
    body: 'Each dungeon now gives <strong>2 free runs per week</strong> that no longer come back after a restart. Slayer quests count <strong>wild Pokémon you knock out</strong>, Legend Hunt runners-up get <strong>25,000 coins</strong>, and there’s a new <strong>Best Tower Run</strong> leaderboard.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Improved',
    title: 'Legend Hunts every 6 hours, and Global Energy surges wait for 150%',
    body: 'Legend Hunts now run at <strong>10:00, 16:00, 22:00 and 04:00 GMT+8</strong> for 45 minutes. Global Energy surges only start at <strong>150%</strong>, so Tier 2 and Tier 3 Cores are reachable, and a full <strong>/legend bar</strong> now counts most in the free draw. Bottle Caps also work on stats you used <strong>IV candies</strong> on.',
    link: 'patchnotes.html',
  },
  {
    tag: 'New',
    title: 'Maintenance done: Legend Hunt, Frost Build-Up, Arctis Battle Pass and Cobblemon 1.8.1',
    body: 'A <strong>Legend Seeker</strong> now hides at spawn every 3 hours: the first to finish its quest and turn it in wins a <strong>Wishing Star</strong>. Frost builds up in <strong>Area Zero and Dungeons</strong>, the <strong>Arctis</strong> Battle Pass season has started, PvP was soft-reset, and <strong>every banner is open at once</strong>. You need <strong>pack 2.2.0</strong> to join.',
    link: 'patchnotes.html',
  },
  {
    tag: 'New',
    title: 'Sell a whole box at once with /sell',
    body: 'Put your items in the <code>/sell</code> box and close it. Everything the shop buys is sold at the <strong>normal /shop price</strong>, and everything else comes back to you. Also this week: you can <code>/spawn</code> out of the Warzone when you’re not in a battle, and trades keep your <strong>PP Ups</strong>.',
    link: 'patchnotes.html',
  },
  {
    tag: 'New',
    title: 'Crythian Garchomp reworked — Undying Predator and Wyrm’s Malice',
    body: 'indigo’s rework is live: <strong>Dragon/Ghost, 97/130/74/105/74/120</strong>, a new Hidden Ability that can’t flinch and can’t have its stats lowered, and a new signature move that can paralyze or confuse. Swords Dance, Dragon Dance, Outrage and Shadow Sneak are gone. Existing Garchomps were moved onto the new ability automatically.',
    link: 'patchnotes.html',
  },
  {
    tag: 'Improved',
    title: 'The Warzone closes its escape routes',
    body: 'Entry protection is <strong>30 seconds</strong>, no elytra near a player who can be tagged, no ranged player damage, no pearling out, and an illegal team now counts as a <strong>forfeit loss</strong> instead of a free exit. Den spawns are announced to the whole server.',
    link: 'patchnotes.html',
  },
];

// =====================================================================
//  PATCH NOTES (patchnotes.html + landing preview). Player-facing only —
//  newest first. `type` per change is one of: new | improved | fixed.
// =====================================================================
const PATCHNOTES = [
  {
    date: '2027-01-02',
    tag: 'Update',
    title: 'The Collector’s Book, ability texts in /pwiki, and a faster way to search the shop',
    changes: [
      { type: 'new', text: '⏰ <strong>Everything here is live now.</strong>' },
      { type: 'new', text: '📖 <strong>The Collector’s Book.</strong> Open it with <code>/collection</code>. It has one page per generation for all <strong>94 Legendary and Mythical Pokémon</strong>. Have one in your party or PC and its spot unlocks, and it stays unlocked even if you trade the Pokémon away later (idea by LilCamo and darkseverin).' },
      { type: 'new', text: '🎁 <strong>Rewards for every page.</strong> Each finished page pays <strong>2 to 5 million coins</strong>, Orbs, Tokens and its own title. Depending on the page, there’s also a Mythical or Legendary Spin, a SolForge or Arctis Key, or a Legendary Core. Fill the whole book for a <strong>Nexus Key</strong>, 250 Orbs and the title <strong>The One Above All</strong>. Keys and Cores from the book can’t be traded.' },
      { type: 'new', text: '🔎 <strong>Good to know.</strong> Each Pokémon unlocks a spot for <strong>one player only</strong>, so before you trade for one, ask the owner to put it in their party and type <code>/collection show</code> with your name. Pokémon you’ve already traded away don’t count, and a Pokémon inside a fusion counts once you unfuse it.' },
      { type: 'improved', text: '📚 <strong><code>/pwiki</code> explains abilities.</strong> Every ability now has a sentence about what it does, Hidden Abilities too (shimmy_sam).' },
      { type: 'improved', text: '🛒 <strong>Search the shop right away.</strong> Type <code>/shop</code> and what you’re looking for, like <code>/shop log</code> (shimmy_sam).' },
      { type: 'improved', text: '🎟️ <strong>Battle Pass: a Shiny Legendary Spin every 10 prestiges.</strong> You still get one at level 100. After that, it’s one every <strong>10 prestiges</strong> instead of every prestige. <strong>Spins you’ve already earned stay.</strong> The count starts from the prestige you had at the restart on January 1, 8:11 PM GMT+8, and <code>/bp</code> shows when your next one comes.' },
      { type: 'fixed', text: '🧹 <strong>Sorting mods can’t buy by accident.</strong> In the chest version of the shop, the sort button of an inventory mod could buy a lot of items at once. Now the shop cancels the trade and tells you why.' },
    ],
  },
  {
    date: '2027-01-01',
    tag: 'Update',
    title: 'Poker, battles at a set level, /pwiki pages for every form, and a Wishing Star screen',
    changes: [
      { type: 'new', text: '⏰ <strong>Everything here is live now.</strong> Happy New Year!' },
      { type: 'new', text: '♠️ <strong>Poker at the casino.</strong> Play Texas Hold’em against the dealer with <code>/casino poker</code> or from the <code>/casino</code> menu. Place an ante of up to <strong>1,500,000 coins</strong> and look at your 2 cards and the first 3 on the board. Then fold and lose the ante, or call for twice the ante. Strong hands pay extra on the ante, up to <strong>100:1</strong> for a royal flush. If you leave in the middle of a hand, it waits for you. Bets count toward the same weekly limit as Roulette and Baccarat.' },
      { type: 'new', text: '⚔️ <strong>Battles at a set level.</strong> When you challenge a player with <strong>R</strong>, the level you pick now works, in singles and doubles. Both teams fight as healed copies at that level, and your real Pokémon stay as they are. Fused Pokémon can’t join these battles (unavalible_.).' },
      { type: 'new', text: '📖 <strong><code>/pwiki</code> has pages for forms.</strong> Regional forms, Megas and other forms with their own types, stats or abilities each have a page: <code>/pwiki swampert mega</code>, <code>/pwiki slowking galar</code>. Spawns are still listed per species (thunderwarlord, shimmy_sam).' },
      { type: 'improved', text: '🌠 <strong>The Wishing Star opens a screen.</strong> It shows every Legendary that can appear where you’re standing, and its chance within its tier. What a wish costs and gives hasn’t changed.' },
      { type: 'improved', text: '🏆 <strong>Ranked season rewards wait for you.</strong> If you’re offline when a ranked season ends, you get your reward the next time you join. Before, only players who were online got one.' },
      { type: 'fixed', text: '🎰 <strong>Casino crash on pack 2.3.3.</strong> Clicking the X on a casino table could crash your game. On 2.3.3 you now get the chest menus instead, which are safe. For the animated tables, update to <a href="https://github.com/ASIACRAFT-DEV/cobbleasia-modpack/releases/tag/2.3.4" rel="noopener"><strong>pack 2.3.4 on GitHub</strong></a>. Already on 2.3.3? You only need to swap one file; the steps are on that page.' },
      { type: 'fixed', text: '🏅 <strong>Gym battles wait for your first move.</strong> A gym battle could be cancelled after 15 seconds while you were still choosing.' },
      { type: 'fixed', text: '🔔 <strong>Mega Chimecho’s stone.</strong> Beating Mega Chimecho in the Safari should now give you its mega stone. It was announced but never arrived (haxcer).' },
      { type: 'fixed', text: '🧹 <strong>Small things.</strong> NPC names no longer show up when you press Tab in chat, and the old signs that had piled up at some warps are gone.' },
      { type: 'improved', text: '❄️ <strong>Solstice has ended. Thank you for playing!</strong> The Yule Shop stays open until <strong>January 4, 8:00 AM GMT+8</strong>, so spend your Aurora Shards with <code>/solstice shop</code> before then.' },
    ],
  },
  {
    date: '2026-12-30',
    tag: 'Update',
    title: 'Pack 2.3.3: Slots, Roulette and Baccarat get animated tables',
    changes: [
      { type: 'new', text: '⏰ <strong>When:</strong> the tables start with the server restart on <strong>December 30, 8:11 AM GMT+8</strong>. You can update to 2.3.3 before that; until the restart you still see the chest menus.' },
      { type: 'new', text: '🎰 <strong>Slots.</strong> The reels roll, winning lines light up, free spins get their own show, and the pay table is right next to the reels. The space bar spins.' },
      { type: 'new', text: '🎡 <strong>Roulette.</strong> A spinning wheel with a ball, and you put your chips on the table. Left-click adds a chip, right-click takes one off, shift-click clears the spot.' },
      { type: 'new', text: '🃏 <strong>Baccarat.</strong> Cards are dealt and flipped one by one.' },
      { type: 'improved', text: '⚖️ <strong>The odds, payouts and limits are the same as before.</strong> If you close the table in the middle of a round, you still get what you won.' },
      { type: 'improved', text: '📦 <strong>How to update to 2.3.3:</strong> close your launcher and run the <strong>CobbleAsia Installer</strong> again, or get the new pack from <strong>Modrinth</strong>, <strong>CurseForge</strong> or the manual download on <strong>GitHub</strong>. You can still join on 2.3.2, with the chest menus.' },
      { type: 'fixed', text: '✨ <strong>No more false “slipped away” messages.</strong> A summoned Legendary with a hyphen or a space in its name, like Chien-Pao, could be announced as gone after someone had already caught it. Fixed after the same restart (n.gatare).' },
    ],
  },
  {
    date: '2026-12-29',
    tag: 'Update',
    title: 'The Tutorial NPC keeps your progress, and Legendary Cores show their real chances',
    changes: [
      { type: 'fixed', text: '📜 <strong>The TUTORIAL NPC no longer restarts your tutorial.</strong> Clicking it at spawn in the middle of the tutorial put you back on quest 1. From the server restart on <strong>December 30, 8:11 AM GMT+8</strong>, it shows the quest you’re on and you keep your progress. <strong>Until then, please don’t click it while you’re doing the tutorial.</strong> <code>/quest</code> shows your quests at any time.' },
      { type: 'new', text: '🎲 <strong>Legendary Cores show their real chances.</strong> The Core screen now shows how likely each Pokémon is if you pick its tier where you’re standing. The odds themselves haven’t changed. Already live.' },
      { type: 'improved', text: '🎟️ <strong>Legendary Lottery tickets stay in.</strong> If a draw has fewer than 4 tickets, or no ticket holder is online, your ticket counts for the next draw instead of being refunded. You still need to be online to win. Already live (vj).' },
    ],
  },
  {
    date: '2026-12-29',
    tag: 'Update',
    title: 'An easier start for new players: a first catch, clearer claiming and a short First Job',
    changes: [
      { type: 'new', text: '⏰ <strong>When:</strong> all of this starts with the server restart on <strong>December 29, 8:11 PM GMT+8</strong>.' },
      { type: 'new', text: '🔴 <strong>Catch your first Pokémon.</strong> Right after you pick your starter, the guide gives you <strong>5 Poké Balls</strong> and a wild Pokémon appears near you. Any catch counts. If you haven’t caught one after 5 minutes, the tutorial moves on.' },
      { type: 'new', text: '💼 <strong>First Job quests.</strong> Every job has one short quest at the top of its board, such as breaking 12 logs or catching 2 Pokémon. It pays <strong>50,000 coins</strong>. You get one per account, and only if you’ve never been paid for a job quest.' },
      { type: 'improved', text: '🏡 <strong>Claiming land is easier to follow.</strong> The claim quest now lists each step. While you pick the second corner, the line above your hotbar shows the size and whether it’s too small, too big or fits. A claim needs at least <strong>10×10</strong> blocks, and your first 500 claim blocks cover about <strong>22×22</strong>.' },
      { type: 'improved', text: '📜 <strong>Already in the tutorial?</strong> You stay on the quest you were on. The tutorial now has 15 quests.' },
    ],
  },
  {
    date: '2026-12-29',
    tag: 'Update',
    title: 'The Legendary Lottery, job quests you can drop, event prizes that stay yours, and size hunts by letter',
    changes: [
      { type: 'new', text: '⏰ <strong>When:</strong> items marked <strong>(after restart)</strong> start with the server restart on <strong>December 29, 8:11 AM GMT+8</strong>. Everything else already works.' },
      { type: 'new', text: '🎟️ <strong>Legendary Lottery (after restart).</strong> There’s a draw every <strong>2 hours</strong>. Buy a ticket with <code>/lottery legend buy</code> for <strong>500,000 coins</strong>, one per player per draw. One ticket holder who is <strong>online</strong> is drawn, and has a <strong>50% chance</strong> that a Tier 1 or 2 legendary (Lv 65–80) appears next to them. For 10 minutes, only the winner can battle or catch it. With <strong>fewer than 4 tickets</strong>, everyone gets their coins back; otherwise the coins are gone, win or lose (vj).' },
      { type: 'new', text: '🎁 <strong>Won the lottery at a bad moment?</strong> If you’re at spawn, in Area Zero, the Warzone, a dungeon or a battle, your prize waits until you use <code>/lottery legend claim</code>. <code>/lottery legend history</code> shows past draws. The daily <code>/lottery</code> hasn’t changed.' },
      { type: 'new', text: '🗑️ <strong>Drop a job quest you don’t want (after restart).</strong> The quest board at a job’s NPC has a <strong>Drop a quest</strong> button: click it, then click the quest twice. You lose its progress and anything you already handed in, and your daily quest limit stays the same. Finished quests can’t be dropped, only claimed (fgp55).' },
      { type: 'new', text: '🔕 <strong>Hide raid chat (after restart).</strong> <code>/bars hide raidchat</code> hides the “next raid in” and time/HP lines for you. You still see when a raid boss appears and when it’s beaten. <code>/bars show raidchat</code> brings the lines back (shimmy_sam).' },
      { type: 'new', text: '❄️ <strong><code>/solstice info</code></strong> explains the whole Solstice event: tasks, Charters, Santa, the Whispering Woods, the Seal and the shop (._callmeatom_.).' },
      { type: 'improved', text: '🔒 <strong>Event prizes belong to whoever got them (after restart).</strong> Legendary Cores and SolForge, Arctis and Nexus keys from giveaways, the advent calendar and events now say “Bound to” and your name, and only you can use them. <strong>Don’t buy a bound one from another player: it won’t work for you.</strong> Copies you earn or buy yourself are still tradeable, and so is everything you already have. Keys and Cores from the Yule Shop count as event prizes (shimmy_sam).' },
      { type: 'improved', text: '📖 <strong>Clearer spawns in <code>/pwiki</code> (after restart).</strong> Biomes are now listed under their rarity, each in its own colour, so you can see where a Pokémon is common and where it’s rare (shimmy_sam).' },
      { type: 'improved', text: '🌌 <strong>Arceus no longer spawns in the wild in the End (after restart).</strong> You can still get it from Legendary Cores and Global Energy.' },
      { type: 'improved', text: '🧹 <strong>Less clutter on the ground.</strong> Dropped Elemental Essences and Pokémon eggs disappear after a while again, and dropped Poké Balls are removed by the regular item clear, except Master Balls and Ancient Origin Balls. Pick up what you want to keep.' },
      { type: 'fixed', text: '📏 <strong>Size hunts now go by the letter on your screen.</strong> <strong>XS and S</strong> count as Small or Tiny, and <strong>L and XL</strong> count as Big or bigger. Everything that counted before still counts, and <code>/hunt size</code> shows the letter too (samhopkins, ana0.o).' },
      { type: 'fixed', text: '🧪 <strong>The Restoration Tank no longer eats special items.</strong> It now refuses Legendary Cores, crate keys and other custom items instead of using them up (shimmy_sam, thegamerocker).' },
      { type: 'fixed', text: '👋 <strong>New players:</strong> the tutorial now waits until you’ve used <code>/register</code> or <code>/login</code>, and tells you which one you need.' },
    ],
  },
  {
    date: '2026-12-25',
    tag: 'Update',
    title: 'Swap out Solstice tasks, protected lab Pokémon, fusion rules in PvP, Memories in the shop, and battle fixes',
    changes: [
      { type: 'new', text: '❄️ <strong>Stuck on a Solstice task? Set it aside.</strong> <code>/solstice abandon</code> lists your open tasks and Charters. Setting a task aside keeps its progress, moves it to the end of your list and opens the next one. Tearing up a Charter deletes it. You can do this <strong>once a day</strong> (resets 8:00 AM GMT+8), and it pays no shards (._callmeatom_.).' },
      { type: 'new', text: '🔍 <strong><code>/hunt size</code></strong>: look at a Pokémon and the server tells you whether it counts as Small or Tiny, Average, or Big or bigger. <code>/hunt size 1</code> to <code>/hunt size 6</code> checks your party. If the label on your screen says something different, hunts go by this one.' },
      { type: 'new', text: '🛒 <strong>New in <code>/shop</code>:</strong> all 17 type <strong>Memories</strong> for 500,000 coins each (Form Change Items) and the <strong>Shell Helmet</strong> for 50,000 (Evolution Items).' },
      { type: 'improved', text: '🧪 <strong>Pokémon you make in the lab are yours.</strong> For 10 minutes, only the maker can battle or catch a Paradox Pokémon, cloned Mewtwo or Aurelion Pokémon they made at <code>/warp laboratory</code>. Before, anyone nearby could take it (shimmy_sam).' },
      { type: 'improved', text: '⚔️ <strong>No fusion Pokémon in OU and Ubers.</strong> <code>/pvp</code> challenges and ranked queue matches in those formats now refuse fusions such as Queen Gardevoir and Necgross, the same rule the Elite Four ladder has. AG still allows them (shimmy_sam).' },
      { type: 'improved', text: '👑 <strong>Fairer rules for Elite Four and Champion seats.</strong> Turning down a challenge still starts a 24-hour clock on your seat, but now <strong>playing any defense stops it, win or lose</strong>. If you already played a defense in the last 24 hours, turning one down doesn’t start the clock at all. You also get a reminder when you join while your clock is running (shimmy_sam).' },
      { type: 'improved', text: '🎟️ <strong>The Solstice Charter <em>A Perfect Legacy</em></strong> now asks you to complete an <strong>Insane or Master</strong> <code>/hunt</code>, instead of catching a Pokémon with 5 perfect IVs (._callmeatom_.).' },
      { type: 'fixed', text: '🛡️ <strong><em>The Guardian’s Trial</em> is back</strong> on the Solstice task list, and players have finished it. If a Trainer battle freezes while a Pokémon is coming in, it should now carry on after about 8 seconds, so wait a moment before you use <code>/endbattle</code>.' },
      { type: 'fixed', text: '💥 <strong>Battles no longer stop when a Pokémon Mega Evolves, Terastallizes or uses a Z-Move</strong> without its model showing. This hit some Guardian and raid battles.' },
      { type: 'fixed', text: '🏅 <strong>Gyms tell you when a recent trade is the problem.</strong> Pokémon you got in a trade can’t be used in gym battles for 2 hours. The gym now names the Pokémon and the time left, instead of saying the trainer engine is busy (mangos0_0).' },
      { type: 'fixed', text: '🫐 <strong><em>Berry Good Farmer</em></strong> no longer gets stuck on a berry you only handed in a few of. Only a full 30 of one kind counts toward the 7 (tuff1k).' },
      { type: 'fixed', text: '🐸 <strong>Bond Greninja</strong> (from the Ash Cap) now gets Battle Bond if it had its Hidden Ability, instead of being stuck with Protean.' },
    ],
  },
  {
    date: '2026-12-25',
    tag: 'Client pack',
    title: 'Client pack 2.3.2: fixes a crash when you join',
    changes: [
      { type: 'fixed', text: '🔧 <strong>The game should no longer crash when you join with certain Pokémon in your party.</strong> A Talonflame, Alolan Persian, Hisuian Typhlosion or Hisuian Zoroark could crash your game every time you joined, because one of our mods had an outdated model for them. Client pack 2.3.2 has the corrected models.' },
      { type: 'fixed', text: '🦎 <strong>Mega Sceptile</strong> now uses its corrected model too.' },
      { type: 'improved', text: '📦 <strong>Already on 2.3.1? Swap one file.</strong> Close the game, download <a href="https://github.com/ASIACRAFT-DEV/cobbleasia-modpack/releases/download/2.3.2/asc-clientui-1.27.0.jar" rel="noopener">asc-clientui-1.27.0.jar</a>, put it in your <code>mods</code> folder and delete <code>asc-clientui-1.26.0.jar</code>. On the CobbleAsia Installer, run it again instead. Nothing else changed, and you can still join on 2.3.1.' },
      { type: 'improved', text: '⬇️ <strong>New install?</strong> Get 2.3.2 from <a href="https://modrinth.com/modpack/cobbleasia/version/2.3.2" rel="noopener">Modrinth</a>, the CurseForge app, the CobbleAsia Installer, or the Prism and manual zips on <a href="https://github.com/ASIACRAFT-DEV/cobbleasia-modpack/releases/tag/2.3.2" rel="noopener">GitHub</a>.' },
    ],
  },
  {
    date: '2026-12-21',
    tag: 'Event',
    title: 'Solstice Convergence, corrupted Pokémon in the Yule Shop, a restart countdown, free flight until February, and fixes',
    changes: [
      { type: 'new', text: '❄️ <strong>The Solstice Convergence is on (until Jan 1, 8:00 AM GMT+8).</strong> Go to the frozen event world with <code>/warp solstice</code> and open <code>/solstice</code> for your tasks: up to <strong>3 a day</strong>, paying <strong>18, 30 or 52 Aurora Shards</strong> by difficulty. Every shard you earn also fills the server’s <strong>Solstice Seal</strong> on its own, and spending shards doesn’t lower it. Each 20% of the Seal brings a raid boss, ending with Malachar at 100%. Look out for <strong>Santa’s Descent</strong> (8 gift chests, 60 minutes to find them) and for wild corrupted Pokémon, which you can battle but not catch. <code>/solstice seal</code>, <code>/solstice top</code> and <code>/solstice charters</code> show the Seal, the leaderboard and your bonus challenges (._callmeatom_.).' },
      { type: 'new', text: '🛍️ <strong>Corrupted Pokémon in the Yule Shop.</strong> <code>/solstice shop</code> now sells <strong>Corrupted Xerneas</strong> and <strong>Corrupted Articuno</strong> for 1,300 Aurora Shards, and <strong>Corrupted Froslass, Mamoswine, Walrein, Weavile and Glalie</strong> for 800. Each is Lv. 70, once per player, and yours to keep. You need a free spot in your party or PC. Accept the server resource pack when you join to see their looks (._callmeatom_.).' },
      { type: 'new', text: '⏰ <strong>Restart countdown.</strong> The server restarts every day at <strong>8:10 AM and 8:10 PM GMT+8</strong>. Chat now warns you 60, 30, 15, 10, 5 and 1 minutes before, with a countdown bar for the last 5 minutes. <code>/restart</code> tells you when the next one is.' },
      { type: 'improved', text: '⚔️ <strong>Seal raids reward the top damage dealers.</strong> In the raids the Solstice Seal unlocks, the top 3 by damage get <strong>75 Aurora Shards and an Expedition Charter</strong>. Everyone else who earns a reward gets 15 shards and a 10% chance at a Charter. Other raids still give 15 shards and a 15% chance.' },
      { type: 'improved', text: '🥊 <strong>Trainer battles in the <code>/pvp</code> queue count for Solstice PvP tasks.</strong> If nobody else is queued and you’re matched with a Trainer, a win now counts, once per Trainer per day. A loss ends your win streak (._callmeatom_.).' },
      { type: 'improved', text: '🪽 <strong>Free flight runs until February 1, 12:00 AM GMT+8.</strong> It was due to end with December. <code>/tempfly</code> turns it on and off, and <code>/tempfly time</code> shows how long is left (_lilcamo).' },
      { type: 'improved', text: '🎯 <strong>Hunt sizes match the size labels.</strong> <code>/hunt</code> and <code>/ghunt</code> now ask for <strong>Small or Tiny</strong>, <strong>Average</strong> or <strong>Big or bigger</strong>, the same words the modpack shows on a Pokémon. Before, the hunt used its own size cut-offs, which could disagree with the label. If you switched your labels to XS/S/M/L, S still counts as Small or Tiny (shimmy_sam).' },
      { type: 'improved', text: '🏪 <strong>You can now own up to 20 chest shops</strong> (_lilcamo).' },
      { type: 'fixed', text: '🎒 <strong>Dropped keys, tokens and splicers no longer vanish.</strong> Crate keys, IV boosts, Bottle Caps, Legendary Cores, splicers, Ranch Upgrades and other custom items stay on the ground until someone picks them up, so the entity clear and the 5-minute despawn no longer delete them. Normal items still disappear (shimmy_sam).' },
      { type: 'fixed', text: '🤖 <strong>Trainer battles that freeze mid-fight should carry on by themselves.</strong> If a battle stops while your next Pokémon is coming in, give it about 20 seconds before you use <code>/endbattle</code>. From today’s restart (8:10 PM GMT+8, Dec 21) that should take about 8 seconds, and chat will tell you it’s being fixed. <strong>The Guardian’s Trial</strong> stays off the Solstice task list until his battles finish properly.' },
    ],
  },
  {
    date: '2026-12-16',
    tag: 'Update',
    title: 'Hide boss bars with /bars, 12 Days of Christmas wheel, /tiers, raid heals for everyone, longer clear weather, and fixes',
    changes: [
      { type: 'new', text: '🙈 <strong>Hide the bars at the top of your screen with <code>/bars</code>.</strong> <code>/bars</code> lists them with a click to hide or show, or type <code>/bars hide &lt;bar&gt;</code> / <code>/bars show &lt;bar&gt;</code> with <code>hunt</code> (Legend Hunt timer), <code>mail</code>, <code>tutorial</code>, <code>energy</code> (Global Energy), <code>raid</code>, <code>combo</code> (catch combo) or <code>all</code>. Your choice is saved for next time. Dungeon, Area Zero and event bars always show. Thanks spygame08 and vj._.!' },
      { type: 'new', text: '🎡 <strong>12 Days of Christmas prize wheel.</strong> Each day’s giveaway winner is drawn live in game: everyone online sees the wheel spin through the names and land on the winner. The prize is delivered automatically when the spin ends, or a few seconds after the winner next joins if they’re offline. <code>/wheel</code> shows the 12 days, each day’s prize once that day arrives, how many players are on today’s wheel and past winners.' },
      { type: 'new', text: '📜 <strong><code>/tiers</code>: which tier is that legendary?</strong> <code>/tiers</code> gives you a clickable link to the Legendaries by Tier list. Thanks vj._.!' },
      { type: 'improved', text: '💊 <strong>Everyone can <code>/pokeheal</code> at an active raid.</strong> Standing within an active raid’s join area (120 blocks for Safari rotation raids), any player can heal their party with <code>/pokeheal</code>, once every 20 seconds and not during a battle. Away from raids it stays the Seeker+ perk with its usual cooldowns, which now apply properly again. Non-donors may not see it in tab-complete, but typing it works. Thanks _lilcamo!' },
      { type: 'improved', text: '⛅ <strong>Paid clear weather stays clear for an hour.</strong> A won clear-weather vote now lasts <strong>60 minutes</strong> (was 10), and when it ends the weather goes back to its normal cycle instead of jumping straight into a thunderstorm. Voted rain and thunderstorms end the same way. Thanks _lilcamo!' },
      { type: 'improved', text: '🔗 <strong><code>/mail link</code> needs a Discord account at least 30 days old.</strong> Newer accounts are refused and the code stays valid to use later. Links you already have are not affected.' },
      { type: 'fixed', text: '⚾ <strong>No more lost catches with a full party and full PC.</strong> A catch with nowhere to go used to be announced and then lost. Now the throw doesn’t catch it and you’re told to free a slot first.' },
      { type: 'fixed', text: '🐉 <strong>Summoned legendaries spawn on open ground.</strong> Legendaries from vote parties, Global Energy, Paradox Energy, Legendary Cores and Wishing Stars could spawn inside a wall and suffocate once their protection ran out. They now spawn in the nearest open spot with ground under it.' },
      { type: 'fixed', text: '⚔️ <strong>Raid battles no longer time out mid-fight.</strong> Some raid battles were ended with “Your battle timed out” while still running, and <code>/pokeheal</code> then refused you as still in battle. A battle that’s still running now gets 10 minutes before it’s treated as stuck.' },
      { type: 'fixed', text: '🗼 <strong>Battle Tower: a downed Pokémon stays down.</strong> A Pokémon the run marked as downed could be healed outside the tower and fight again on the next floor. It now stays at 0 HP for the rest of the run unless you revive it in the shop.' },
      { type: 'fixed', text: '🏡 <strong><code>/unclaim</code>, <code>/unclaimall</code>, <code>/trust</code> and <code>/untrust</code> work again.</strong> They showed “Unknown command”. <code>/unclaim</code> removes the claim you’re standing in, <code>/unclaimall</code> removes all of yours (type it twice to confirm), and <code>/trust</code> / <code>/untrust</code> open the claim menu, where you set who can build.' },
      { type: 'fixed', text: '🪽 <strong>Wings of Dawn is listed as Lv.5 in the <code>/dungeon</code> shop</strong>, matching the item you get. It was labelled Lv.1.' },
    ],
  },
  {
    date: '2026-12-07',
    tag: 'Update',
    title: 'Blizzard Surge weekends, SolForge Rayquaza Mega X and Y, cheaper Battle Tower shop, dungeon keys bound to you, and more',
    changes: [
      { type: 'new', text: '❄️ <strong>Blizzard Surge: double Global Energy on December weekends.</strong> Every Global Energy gain counts <strong>twice</strong> during these windows (GMT+8): <strong>Fri Dec 11 → Mon Dec 14</strong>, <strong>Fri Dec 18 → Mon Dec 21</strong>, <strong>Fri Dec 25 → Mon Dec 28</strong> and <strong>Thu Dec 31 → Sat Jan 2</strong>, each from 12:00 AM to 12:00 AM. Chat tells everyone when a surge starts and ends. During a surge each player can use up to <strong>2 Legendary Cores a day</strong> (the day resets at 12:00 AM GMT+8); a 3rd Core is refused and isn’t used up. Outside the surge there’s no limit (_lilcamo).' },
      { type: 'new', text: '🐉 <strong>SolForge Rayquaza can Mega Evolve three ways.</strong> Which Mega you get depends on the move it knows: <strong>Dragon Ascent</strong> → <strong>SolForge Mega Rayquaza</strong> (Dragon/Flying, Delta Stream), <strong>Steel-Scale Slash</strong> → <strong>Mega X</strong> (Dragon/Steel, Sworded), <strong>Rings of Flame</strong> → <strong>Mega Y</strong> (Dragon/Fire, Solar Halo). It must know only one of the three, and you need a Mega Bracelet as for any Mega. Steel-Scale Slash (Steel, 150 power) and Rings of Flame (Fire, 50 power, hits 2–4 times) should be learnable from the summary’s moves screen. Accept the server resource pack when you join to see the new models (darkseverin, .arthurwayne).' },
      { type: 'improved', text: '🗼 <strong>Battle Tower Token Shop prices cut.</strong> IV Boost <strong>600</strong> (was 2,000) · Bottle Cap (Random) <strong>1,000</strong> (was 2,000) · Bottle Caps for a chosen stat <strong>1,200</strong> (was 2,500) · Higher-tier IV Boost <strong>2,400</strong> (was 4,000) · Perfect IV Modifier <strong>6,000</strong> (was 10,000) · Perfect IV Modifier (Master) <strong>6,000</strong> (was 15,000) · Shiny Modifier <strong>5,000</strong> (was 25,000) · Shiny Mythical and Shiny Legendary Modifiers <strong>10,000</strong> (were 40,000 and 60,000) · Legendary Core <strong>30,000</strong> (was 60,000). Weekly limits are unchanged (_lilcamo).' },
      { type: 'improved', text: '✏️ <strong>Lowering an IV with <code>/pe</code> costs 100 Tokens a point.</strong> Raising one still costs 600. Taking a stat from 31 to 0 (0 Speed for Trick Room, 0 Attack against Foul Play) now costs 3,100 Tokens instead of 18,600 (elektrozax).' },
      { type: 'improved', text: '⚡ <strong>Aurelion and Arctis score more in Global Power.</strong> In <code>/power</code>, Aurelion Pokémon are now worth <strong>550</strong> base and Arctis Pokémon <strong>300</strong>. SolForge and Crythian stay at 250 (shimmy_sam).' },
      { type: 'improved', text: '🎡 <strong>Casino weekly limit raised to 1,000,000,000 coins.</strong> You can now stake up to 1 billion coins a week on Roulette and Baccarat combined (was 500 million). The week still resets Monday 8:00 AM GMT+8, and Slots still don’t count.' },
      { type: 'improved', text: '🏰 <strong>Dungeon Keys are bound to their owner.</strong> Every new Dungeon Key (Shard Shop, rewards, mail) shows <strong>“Bound to &lt;name&gt;”</strong> and only that player can use it to enter. Keys you got before this change (Dec 1, 8:11 PM GMT+8) have no owner and keep working for anyone. Party runs are unchanged: everyone still pays their own entry.' },
      { type: 'improved', text: '🌌 <strong>No sending out Pokémon in the Breakout arena during a run.</strong> While a Breakout run is on, you can’t send out a Pokémon inside the arena, and any that are already out get called back. Pokémon battles still work.' },
      { type: 'improved', text: '🎁 <strong>Advent gift reminder.</strong> Once your gift for the day is ready, <code>/advent</code> reminds you shortly after you join and then every 30 minutes until you claim it with <code>/advent claim</code> (shimmy_sam).' },
      { type: 'improved', text: '🧬 <strong>Reminder: splicers get 3 fusions each from Dec 8, 12:00 AM GMT+8.</strong> Only fusing uses one up; putting a Pokémon in, taking it out and unfusing stay free. Splicers you already own start with the full 3, the tooltip shows <strong>Fusions left</strong>, and you hold one splicer at a time to use it.' },
      { type: 'fixed', text: '🔌 <strong>Fewer disconnects while the resource pack loads.</strong> Players who took a while to load the server pack were often dropped with “An internal error occurred in your connection”. The connection now waits longer, so this should happen far less.' },
    ],
  },
  {
    date: '2026-11-30',
    tag: 'Update',
    title: 'Christmas maintenance: network lobby, Christmas skins, December Area Zero event, free flight and fixes',
    changes: [
      { type: 'new', text: '🌐 <strong>Cobble Asia Network lobby.</strong> <strong>play.cobbleasia.net</strong> now takes you to our new network lobby. Open the server selector with <code>/servers</code> (or the selector item in your hotbar) and pick <strong>Cobblemon</strong>. Cobblemon still needs Minecraft 1.21.1 with the CobbleAsia modpack; <code>/install</code> in the lobby shows the one-click installer and the install guide.' },
      { type: 'new', text: '⚔️ <strong>RuneBlock Open Beta: December 5.</strong> Our fantasy MMORPG <strong>RuneBlock</strong> is in the same <code>/servers</code> selector and opens its Open Beta on <strong>December 5</strong>. It runs on Minecraft 1.21.11 with its own client, so it needs a different setup from Cobblemon.' },
      { type: 'new', text: '🎅 <strong>Christmas skins in the Nexus Crate (live now).</strong> The rare Christmas row is in: Santa Snorlax, Sleighbell Stantler, Candy Cane Sylveon, Gift-Wrap Mimikyu, Yule Queen Lopunny, and Yule Princess Gardevoir, who becomes the <strong>Yule Empress</strong> when she Mega Evolves. They can also come <strong>shiny</strong>.' },
      { type: 'new', text: '🎄 <strong>Yule bosses in Area Zero (Dec 1–31).</strong> From 12:00 AM GMT+8 on Dec 1, some Area Zero <strong>Alpha</strong> bosses arrive as a Christmas-skinned Snorlax, Stantler, Sylveon, Mimikyu, Lopunny or Gardevoir, with a server-wide announcement. The top damage dealer always gets a <strong>Nexus Key fragment</strong>, and every other player who dealt at least 5% of the damage has a 25% chance at one.' },
      { type: 'new', text: '🔑 <strong>Nexus Key fragments.</strong> Collect a <strong>Head</strong>, a <strong>Shaft</strong> and <strong>Teeth</strong>, then use <code>/nexuskey</code> (or right-click a fragment) to forge them into a full <strong>Nexus Key</strong>. <code>/nexuskey all</code> forges as many as you can. If a part is missing, it shows which ones you have and takes nothing. Fragments go to <code>/mail</code> if your inventory is full.' },
      { type: 'new', text: '🎯 <strong>Staff bounties in Area Zero (Dec 1–31).</strong> When a staff member walks into Area Zero, the whole server is told. Defeat them inside Area Zero for a chance at a <strong>Legendary Core</strong> or a <strong>Nexus Key fragment</strong>. Rewards have cooldowns per staff member and a daily limit per player.' },
      { type: 'new', text: '🪽 <strong>Free flight for everyone (from Dec 1, now extended to Feb 1).</strong> From 12:00 AM GMT+8 on Dec 1, <code>/tempfly</code> turns flight on and off for every player, and <code>/fly</code> works for everyone while the event is on. <code>/tempfly time</code> shows how long is left. It stays on through relogs and restarts, clan claims no longer take it away, and like any flight it’s off in the Warzone, dungeons, the Breakout arena and Area Zero’s no-fly zone. When the event ends you’re lowered gently with Slow Falling.' },
      { type: 'new', text: '📊 <strong><code>/activity</code>: when is everyone online?</strong> <code>/activity</code> (or <code>/peakhours</code>) shows the average number of players online over the last 14 days, in 2-hour blocks in GMT+8, with the busiest hours highlighted. If you log in at a quiet time (fewer than 5 online), you get a one-time note with the busiest hours.' },
      { type: 'fixed', text: '⚾ <strong>Poké Balls no longer vanish if you teleport mid-catch.</strong> Using <code>/spawn</code>, <code>/home</code> or flying away while a ball was still shaking deleted the ball and left the Pokémon free. A thrown ball now keeps its area loaded until the catch finishes, so the catch should complete even after you leave. Logging out or dying mid-catch still lets the Pokémon break free (diabloxn).' },
      { type: 'fixed', text: '🌋 <strong>Paradox Energy legendary spawns next to the right player.</strong> When the bar fills, the legendary now spawns next to the player whose kill or boss reward filled it, if they’re inside Area Zero. Before, it went to whoever joined the server earliest among recent contributors (shimmy_sam).' },
      { type: 'fixed', text: '🎣 <strong>Mystery Wormhole Pokémon prizes are delivered.</strong> Pokémon won from a Mystery Wormhole were announced but never given. They now go to your party or PC (vittoriooo_).' },
      { type: 'fixed', text: '🥚 <strong>Egg Hatch passive works on breeding eggs.</strong> The <code>/passive</code> Egg Hatch speed-up now also applies to eggs from the breeding system (shimmy_sam).' },
      { type: 'fixed', text: '🏰 <strong>Stuck damage numbers in dungeons.</strong> Floating damage numbers that stayed behind after fights are now cleaned up, which also cuts frame drops (shimmy_sam).' },
    ],
  },
  {
    date: '2026-11-28',
    tag: 'Event',
    title: 'The holiday season is here on Cobble Asia: December bonuses, Christmas skins and events',
    changes: [
      { type: 'new', text: '🎄 <strong>Happy holidays!</strong> As the year comes to an end, we’re celebrating December with Christmas surprises, exclusive rewards, special events and holiday bonuses for everyone.' },
      { type: 'new', text: '🛍️ <strong>20% off all items (Dec 1–31).</strong> Enjoy 20% off all items throughout December.' },
      { type: 'new', text: '🪽 <strong>Free <code>/fly</code> (Dec 1–31).</strong> All players get free access to <code>/fly</code> for the entire month.' },
      { type: 'new', text: '🎅 <strong>Christmas skins in the Nexus Crate (after the Nov 30 maintenance).</strong> A brand-new rare Christmas row: Santa Snorlax, Sleighbell Stantler, Candy Cane Sylveon, Gift-Wrap Mimikyu, Yule Queen Lopunny, and Yule Princess Gardevoir, who transforms into the <strong>Yule Empress</strong> when she Mega Evolves. Good luck getting your festive favorites!' },
      { type: 'new', text: '🎁 <strong>Advent Calendar (Dec 1–25).</strong> A new gift every day, just for playing. Log in, enjoy your time on Cobble Asia, and collect special daily Christmas rewards. Full details, claiming instructions and the complete reward list will be announced soon.' },
      { type: 'new', text: '🎯 <strong>Advent Catch Challenge (Dec 1–24).</strong> A daily catching challenge with special Pokémon, specific Poké Ball requirements and milestone rewards. The more challenges you complete, the bigger the rewards. Full details, daily requirements and rewards will be announced soon.' },
      { type: 'new', text: '❄️ <strong>The Solstice Convergence (Dec 18–31).</strong> Our big Christmas event. Travel to the frozen hub of <strong>Vinterheim</strong>, take on daily tasks to collect <strong>Aurora Shards</strong>, and spend them in the event shop on exclusive rewards. Every Aurora Shard the server earns fills the <strong>Solstice Seal</strong>, and as the community fills it, bigger things begin to happen. Keep an eye out for <strong>Santa’s Descent</strong>! More details closer to launch.' },
    ],
  },
  {
    date: '2026-11-24',
    tag: 'Update',
    title: 'Christmas advent calendar, /dex counts standard Pokémon, Trainer RP at Ultra Ball, Breakout and Area Zero fixes',
    changes: [
      { type: 'new', text: '🎄 <strong>Christmas advent calendar (Dec 1–25).</strong> There’s a gift every day from <strong>Dec 1 to Dec 25</strong>. Play <strong>30 minutes</strong> that day, then open it with <code>/advent claim</code>; <code>/advent</code> shows today’s gift and your progress. Each gift can only be opened on its own day, and a new day starts at <strong>8:00 AM GMT+8</strong> (00:00 UTC). Gifts include Rare Candies, coins, Tokens, Vote, Origin, Legacy and Mega keys, Master Balls, flight time, and a <strong>Legendary Core and a Nexus Key on Christmas Day</strong> (vj._.).' },
      { type: 'improved', text: '📖 <strong><code>/dex</code> % counts the 1,025 standard Pokémon.</strong> The dex tiers (Trainer 10% … Master 100%) now count the standard species #1–1025 you’ve registered, out of 1,025. Seasonal and custom Pokémon (Arctis, SolForge, Aurelion, Crythian) show on their own <strong>Seasonal</strong> line in <code>/dex</code> and no longer count toward the %, so Master no longer needs every seasonal legend. Tiers you already claimed stay claimed (carno4lyfe).' },
      { type: 'improved', text: '🏆 <strong>Trainer (NPC) wins stop paying RP at Ultra Ball.</strong> Below Ultra Ball, Trainer battle wins pay RP and help you climb as before, including the win that takes you into Ultra Ball. Once you’re at Ultra Ball, Trainer wins give no RP, so you climb further by beating players. RP you already earned stays (kasper6854).' },
      { type: 'improved', text: '🌌 <strong>No flying over the Breakout arena during a run.</strong> <code>/fly</code> and elytra stop working over the arena while a run is on, because flying players were pulling the boss into the air. You take no fall damage from being dropped, and flight comes back when you leave the arena or the run ends (diabloxn., kasper6854, shimmy_sam).' },
      { type: 'fixed', text: '🌌 <strong>Breakout boss stays in the fight.</strong> A boss that stepped just past the arena edge while chasing someone at the rim was sent back to the portal, which reset the fight. It’s now moved back inside and the fight carries on.' },
      { type: 'fixed', text: '🌋 <strong>Area Zero bosses stay put.</strong> A boss could disappear seconds after it spawned and turn up much later. Its area now stays loaded, and a boss that has already died or run out of time is no longer announced as a new spawn when it wakes up (shimmy_sam, .arthurwayne).' },
      { type: 'fixed', text: '🪓 <strong>Piston-moved blocks (from the Nov 24 8:11 PM GMT+8 restart).</strong> A log moved by a piston no longer gives Solar Shards from the SolForge axe, and the same check now applies to job quests, levels and skills XP (_lilcamo).' },
    ],
  },
  {
    date: '2026-11-18',
    tag: 'Update',
    title: 'Nature Modifier fix, fusions in Global Power, Breakout invaders burn and slow, casino caps',
    changes: [
      { type: 'fixed', text: '🌿 <strong>Nature Modifier and <code>/pe</code> natures work on Pokémon that had a Mint.</strong> A minted Pokémon uses the Mint’s nature, and changing its nature only changed the hidden one underneath, so nothing seemed to happen and the token or coins were spent. Changing the nature now removes the Mint too, so the nature you pick is the one the Pokémon uses. The Modifier won’t use your token if the Pokémon already has the nature you picked, and <code>/pe</code> now shows the nature the Pokémon actually uses (thegreatjenish, shimmy_sam).' },
      { type: 'new', text: '⚡ <strong>Fusions count in Global Power.</strong> Fusions such as Miraiceus, Necgross, Darkzor, Queen Gardevoir and the -evoir fusions used to score as their base Pokémon, and some scored 0 as breedable. They now have their own <strong>Fusion</strong> category worth <strong>250 base</strong> (same as ASC customs) and show by name on <code>/power</code>. Each fusion form counts <strong>once</strong>: only your best copy scores (kasper6854, darkseverin).' },
      { type: 'new', text: '🌌 <strong>Nexus Breakout invaders hit harder.</strong> A melee hit from a <strong>SolForge</strong> invader or boss sets you on fire for 3 seconds, and one from an <strong>Arctis</strong> invader or boss gives you Slowness I for 3 seconds (darkseverin).' },
      { type: 'new', text: '🎡 <strong>Roulette and Baccarat boards.</strong> New <code>/lb</code> boards <strong>Roulette &amp; Baccarat: Money Won</strong> and <strong>Money Lost</strong>, counted per round like the slots boards (counting started Nov 10). <code>/casino stats</code> shows your own net, won and lost for each game (rtd111).' },
      { type: 'improved', text: '🎰 <strong>Weekly table limit.</strong> You can stake up to <strong>500,000,000 coins a week</strong> on Roulette and Baccarat combined. The week resets every <strong>Monday at 8:00 AM GMT+8</strong> (00:00 UTC). Slots don’t count toward it.' },
      { type: 'fixed', text: '💰 <strong>Coin balances no longer go negative.</strong> A balance that went past 2,147,483,647 coins flipped to about −2 billion. Balances now stop at 2,147,483,647, and anything past that is lost, so spend or send coins before you get close. The casino won’t start a round whose top payout would take you past it (_lilcamo).' },
      { type: 'improved', text: '⚔️ <strong>Ranked battles get 45 minutes.</strong> The ranked ladder time limit is now <strong>45 minutes</strong> (was 20). If a battle reaches it, the player with more Pokémon and HP left wins (rtd111).' },
      { type: 'improved', text: '🏰 <strong>No shopping mid-dungeon.</strong> <code>/shop</code>, <code>/bazaar</code>, <code>/kit</code> and <code>/kits</code> are blocked during a dungeon run, like teleports and <code>/home</code> already were (_lilcamo).' },
      { type: 'new', text: '👥 <strong><code>/party info</code> shows classes.</strong> Each online party member’s class shows next to their name (shimmy_sam).' },
      { type: 'improved', text: '🌋 <strong>Area Zero: staff follow the same PvP rules.</strong> A staff member’s hit in Area Zero now combat-tags both players like anyone else’s, and can’t hit a player who still has spawn immunity (thegreatjenish).' },
      { type: 'fixed', text: '🎯 <strong>Hunt rewards show the candy’s name.</strong> The <code>/hunt</code> and <code>/ghunt</code> reward line said “+3× Air”. You always got the candies; the message now names them (shimmy_sam, .arthurwayne).' },
      { type: 'new', text: '📜 <strong>Server rules on the website.</strong> The full rulebook is at <a href="rules.html">www.cobbleasia.net/rules.html</a> and in #📜┃rules.' },
    ],
  },
  {
    date: '2026-11-09',
    tag: 'Update',
    title: 'Battle Tower freezes, raid HP, /pwiki weaknesses, /pe moves, Area Zero and snack fixes',
    changes: [
      { type: 'fixed', text: '🗼 <strong>Battle Tower floors stop freezing.</strong> A glitch in some heal messages stopped the battle from ending, so the floor froze, and <code>/bt unstuck</code> brought back the same trainer, who froze again (mostly Fusion Cartel and SolForge Vanguard floors). The broken message is now skipped and the battle carries on. The same glitch could freeze other battles too, and that is fixed as well (shimmy_sam, BnanakinSkyWalkr).' },
      { type: 'improved', text: '🗼 <strong>Battle Tower disconnects.</strong> You can survive one mid-battle disconnect <strong>per floor</strong> (it resets when you clear a floor), instead of one per run. You still get the same trainer back.' },
      { type: 'improved', text: '⚔️ <strong>Raid boss HP counts fighters, not joiners.</strong> A player now adds extra boss HP only once they have dealt at least 1% of the boss’s HP, and their share comes off again if they disconnect. Joining and leaving no longer makes the boss tougher for everyone else. Rewards, damage share and the leaderboard work as before (shimmy_sam, .arthurwayne).' },
      { type: 'fixed', text: '📖 <strong><code>/pwiki</code> weaknesses.</strong> 24 of the 324 type matchups were wrong, so some pages showed weaknesses or immunities that don’t exist. Garchomp, for example, showed immune to Fairy and Flying; it is now 2× weak to Fairy. Forms still show their base species’ types (.arthurwayne).' },
      { type: 'fixed', text: '✏️ <strong><code>/pe</code> keeps the move it replaces.</strong> A move you replace or clear with <code>/pe</code> now goes to the Pokémon’s benched moves, so you can swap it back from the summary screen. Moves lost before this update can’t be restored (shimmy_sam).' },
      { type: 'fixed', text: '🌋 <strong>Area Zero: one boss at a time.</strong> A boss still alive when the server restarted could come back afterwards next to the new one. Leftover bosses are now removed (shimmy_sam).' },
      { type: 'fixed', text: '🍪 <strong>Poké Snack limit.</strong> The 4-snacks-within-16-blocks limit now also counts snacks placed on top of another snack, and Poké Cakes (shimmy_sam).' },
      { type: 'fixed', text: '🏆 <strong><code>/lb</code> server freeze.</strong> Opening the leaderboard could freeze the whole server for about 30 seconds (it happened on Nov 8 and 3 players were disconnected). Fixed.' },
      { type: 'fixed', text: '🐉 <strong>Archaludon (live now).</strong> Archaludon should now show in one piece with the current server resource pack. Accept the pack when you join (het7623).' },
    ],
  },
  {
    date: '2026-11-07',
    tag: 'Update',
    title: 'Hunts in rank progression, 5% raid bar, ladder disconnects, Area Zero fixes',
    changes: [
      { type: 'new', text: '🎯 <strong>Hunts count toward your rank.</strong> Finished <code>/hunt</code> hunts and <code>/ghunt</code> wins (first to claim) are now rank requirements: <strong>Ace</strong> 5 hunts · <strong>Ranger</strong> 15 + 1 Global Hunt · <strong>Veteran</strong> 35 + 3 · <strong>Elite</strong> 60 + 6 · <strong>Professor</strong> 100 + 12 · <strong>Master</strong> 175 + 25. Counting starts from this update, and the rank you already hold stays yours. Both counters show on <code>/ranks</code>.' },
      { type: 'improved', text: '⚔️ <strong>Raids: deal at least 5% of the damage.</strong> Raid rewards now need 5% of the raid’s total damage (was 2%), and so do the raid counters on <code>/ranks</code> and clan Raid Wins, which used to count any damage (shimmy_sam, rtd111, _lilcamo).' },
      { type: 'improved', text: '🏆 <strong>Ladder.</strong> An Elite or Champion who disconnects after the battle has started now loses like a forfeit: the challenger takes the seat and gets their stake back. A disconnect before the first turn is still a void (thegreatjenish).' },
      { type: 'improved', text: '🌋 <strong>Area Zero.</strong> You can’t send out Pokémon while you’re in combat (30 seconds after a PvP hit); battles you’re already in work as normal (thegreatjenish).' },
      { type: 'improved', text: '📬 <strong>Forge gear to <code>/mail</code>.</strong> SolForge and Arctis gear, shards and relics from caches, crates and staff gifts go to your <code>/mail</code> when your inventory is full, instead of dropping on the ground (shimmy_sam).' },
      { type: 'fixed', text: '🌋 <strong>Area Zero spawn immunity.</strong> Area Zero skills, Thunderbolt included, no longer hit players who have spawn immunity, and being pushed or hit by a wind charge no longer cancels your <code>/hub</code> countdown while you’re immune (shimmy_sam, .arthurwayne).' },
      { type: 'fixed', text: '🔧 <strong>Server crash.</strong> Fixed the crash that restarted the server on Nov 6, which could happen when a player left.' },
    ],
  },
  {
    date: '2026-11-03',
    tag: 'Casino',
    title: 'Roulette and Baccarat open at the Casino',
    changes: [
      { type: 'new', text: '🎡 <strong>Roulette</strong> at <code>/warp casino</code>. Single zero (0–36). Bet on a <strong>number</strong> (pays 35 to 1), a <strong>dozen</strong> (2 to 1), or <strong>Red/Black · Odd/Even · 1–18/19–36</strong> (1 to 1), and spread chips over several bets in one spin. Chips from 1,000 to 1,000,000, up to 5,000,000 a spin.' },
      { type: 'new', text: '🃏 <strong>Baccarat</strong> at <code>/warp casino</code>. Bet on <strong>Player</strong> (pays 1 to 1), <strong>Banker</strong> (0.95 to 1) or <strong>Tie</strong> (8 to 1). On a tie, Player and Banker bets come back to you. Same chips and 5,000,000 limit as Roulette.' },
      { type: 'improved', text: '⚔️ <strong>Warzone.</strong> The same two players now get <strong>2 paid wins per 24 hours</strong> (was every 6 hours), counting wins both ways. Rematches still happen, they just don’t pay.' },
      { type: 'improved', text: '⚡ <strong>Global Power.</strong> Pokémon you can breed no longer score: the <strong>Crythian Gible line</strong>, <strong>pseudo-legendaries</strong> and <strong>Phione</strong>. Manaphy still counts.' },
      { type: 'improved', text: '📖 <strong><code>/dex</code></strong> counts Pokémon from crates, banners, gifts and eggs <strong>the moment they reach your party or PC</strong>, and evolving also registers the species it evolved from. A Pokémon with someone else’s OT still doesn’t count (carno4lyfe).' },
      { type: 'fixed', text: '✨ <strong>Nexus skins survive evolution.</strong> Goomy Variant → Sliggoo → Goodra keep their skin. Skinned Crysteon and Fossileon Eevees can’t evolve for now, since there’s no evolved skin for them (darkseverin, huniezard).' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> <strong>Shiny Mewtwo</strong> should no longer show up in pieces (the fix is in the server resource pack you get when you join). <strong>Battle Pass level 25</strong> now reads “2x IV Boost”, which is what it always gave (huniezard). If your game crashes when an <strong>Alolan Persian</strong> is nearby, accept the server resource pack when you join: it carries the fixed model.' },
    ],
  },
  {
    date: '2026-10-31',
    tag: 'Maintenance',
    title: 'Maintenance done: fresh Nether, End and Resource World, Halloween Slots and Global Power Levels',
    changes: [
      { type: 'new', text: '🌍 <strong>World reset.</strong> The <strong>Nether, End and Resource World</strong> are fresh, and the Resource World has a <strong>new seed</strong>. The <strong>Build World is untouched</strong>. <strong>The Ender Dragon is back</strong> for a new fight. Claims in the reset worlds are gone, but your <strong>homes are kept</strong>: <code>/home</code> lands you on the nearest safe spot, or asks you to set a new home if there’s no ground there.' },
      { type: 'new', text: '🎰 <strong>Halloween Slots in the <code>/casino</code>.</strong> Two machines: <strong>Slots 5×3</strong> (5 lines) and <strong>Slots 5×5</strong> (10 lines), bets from 1k to 1M. A <strong>Wild</strong> on reels 2–4 lands as ×2, ×3 or ×5 and multiplies its line. <strong>Soul Lantern</strong> free spins (5×3: 3+ for 8/12/20 spins · 5×5: 4+ for 15/20/30 spins), every free-spin win ×2. Four shared jackpots, <strong>Grand · Major · Minor · Mini</strong>: a bigger bet wins a bigger share of the pool, and Grand adds a Legendary Core and a Nexus key.' },
      { type: 'new', text: '🏆 <strong>Slots boards and titles.</strong> New <code>/lb</code> boards <strong>Slots: Money Won</strong> and <strong>Slots: Money Lost</strong>, and four titles: ✦ <strong>High Roller</strong> (won 10M) · ≋ <strong>Whale</strong> (won 100M) · ♦ <strong>House Favourite</strong> (lost 10M) · ☠ <strong>Broke Legend</strong> (lost 100M).' },
      { type: 'new', text: '⚡ <strong>Global Power Levels.</strong> Your score counts every Legendary, Mythical, Ultra Beast, Pseudo-legendary, Box Legend and ASC custom (SolForge, Arctis, Crythian, Aurelion) in your <strong>party and PC</strong>, with more points for IVs, EVs, a Hidden Ability and shiny. Use <code>/power</code>, <code>/power top</code> or <code>/power &lt;player&gt;</code>, see the <strong>Global Power Level</strong> board on <code>/lb</code>, or hover a name in chat. The Top 3 change daily at <strong>8:30 AM GMT+8</strong> (00:30 UTC): 👑 <strong>Sovereign of Legends</strong> · <strong>Mythic Ascendant</strong> · <strong>Celestial Warden</strong>. Make the Top 3 once and you keep <strong>[Former Elite]</strong> for good. Trading a Pokémon away lowers your score.' },
      { type: 'new', text: '✨ <strong>14 new Nexus Crate skins.</strong> Cosmetic only: same Pokémon, same stats. Every Nexus key has a <strong>20% Nexus Skin</strong> and <strong>4% Shiny Nexus Skin</strong> chance: Goomy, Sliggoo and Goodra Variants · Zoroark Variant · Rageon · Luxeon · Crysteon · Beelzeon · Venomeon · Fossileon, designed by kyuubi0330, plus the <strong>Hollow Night</strong> set: Jack-O’-Hound · Will-O’-Wisp Ninetales · Hex Witch Gardevoir · Vampire Umbreon. See them as statues at <strong>/spawn</strong>.' },
      { type: 'new', text: '💼 <strong>More job slots by rank.</strong> <strong>Veteran</strong> gives +1 job slot and <strong>Professor</strong> +2, on top of donor slots (up to 5).' },
      { type: 'new', text: '📖 <strong><code>/dex missing</code></strong> lists how many species you’re missing in each region; <code>/dex missing &lt;region&gt;</code> lists them by number (k.kairyy).' },
      { type: 'improved', text: '⚔️ <strong>Warzone: no more catch-and-run.</strong> Leaving the Warzone takes <strong>10 seconds</strong> for everyone (no rank shortcut) and stops if a battle starts, and you can’t catch Pokémon during your <strong>entry protection</strong> (kasper6854). Paid wins between the same two players now count <strong>both ways together</strong> (2 per 6 hours).' },
      { type: 'improved', text: '🎒 <strong>No bag items in Warzone and ladder battles.</strong> Potions, Revives and other bag items can’t be used in those battles (kasper6854).' },
      { type: 'improved', text: '🚫 <strong>Banlist.</strong> <strong>Terapagos</strong> and the ability <strong>Shadow Tag</strong> are banned in Doubles, matching National Dex Doubles. The ladder’s NPC elites no longer use banned Pokémon (kasper6854).' },
      { type: 'improved', text: '🍪 <strong>Poké Snacks.</strong> The <strong>4 snacks within 16 blocks</strong> rule now applies to placed snacks: a 5th won’t place, and a snack with 4 others nearby attracts nothing. Snack spawns also can’t be <strong>Radiant</strong> and don’t trigger SolForge or Arctis set effects (carno4lyfe). Radiant Pokémon you already have are untouched.' },
      { type: 'improved', text: '📜 <strong><code>/rules</code> is rewritten.</strong> Give it a read.' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> Spawn no longer gets stuck in endless rain. The class <strong>Grimoire</strong> no longer looks gone from your hand after a cast (shimmy_sam).' },
    ],
  },
  {
    date: '2026-10-28',
    tag: 'Patched',
    title: 'Raid bonus rolls pay out, beaten dungeon bosses stay down, and no more lost Pokémon on a full PC',
    changes: [
      { type: 'fixed', text: '🔥 <strong>Raid clear bonus rolls pay out.</strong> A Gold (4 min), Silver (7 min) or Bronze (10 min) clear gives everyone +3, +2 or +1 bonus rolls, and each roll is now one of <strong>10,000 coins, 5 Rare Candy or a Vote Crate Key</strong>. Before, the rolls paid nothing (vabhavji).' },
      { type: 'fixed', text: '🏰 <strong>Dungeons: a boss you beat stays beaten.</strong> Leaving a cleared room and coming back no longer brings its boss or chamber back for the same run (shimmy_sam). Dungeon mobs also spawn only at floor level now, so none appear in pockets under the floor: that’s what led players into the void in Magma Palace (.arthurwayne, aviral68).' },
      { type: 'fixed', text: '🎁 <strong>No more lost Pokémon on a full PC.</strong> A banner or summon pull that can give a Pokémon, and a Battle Pass Pokémon reward, now stop <strong>before anything is spent or claimed</strong> when your party and PC are full. Free a slot and try again (k.kairyy, huniezard).' },
      { type: 'improved', text: '💼 <strong>Jobs: daily quests.</strong> In one day (resets 8 AM GMT+8 / 00:00 UTC) you can do job quests from as many <strong>different jobs as you have job slots</strong>. Switching jobs still follows the pay cycle as before.' },
      { type: 'improved', text: '📖 <strong>/dex counts Pokémon you’re the original trainer of.</strong> Traded Pokémon (trades, Wonder Trade, GTS) no longer add new species, per the staff ruling on dex trading. Your own catches count as always. Opening <code>/dex</code> re-scans your party and PC.' },
      { type: 'new', text: '⚔️ <strong>Nexus Breakout.</strong> Class skills work in the arena during a run (darkseverin). Runs are at <strong>1 PM and 11:30 PM GMT+8</strong> (05:00 and 15:30 UTC) when 5+ players are online, moved off the Legend Hunt (atom). Each wave has 10 Pokémon plus 1 per player (ra1zuuu). Join at <code>/warp contracts</code>.' },
      { type: 'improved', text: '🏆 <strong>Ladder: the elite disconnecting isn’t your loss.</strong> If the elite drops mid-battle, the challenger gets no loss and no cooldown, and the fee is refunded (thunderwarlord).' },
      { type: 'new', text: '🔎 <strong>/research &lt;pokemon&gt;</strong> opens the research board with that Pokémon first, and the board has a <strong>Not Started</strong> filter (.arthurwayne, shimmy_sam, huniezard).' },
      { type: 'new', text: '🏷️ <strong>Titles show how to get them.</strong> <code>/titles</code> has a “How to get” line for each title we could fill in (.arthurwayne).' },
      { type: 'improved', text: '🌟 <strong>Legend Hunt:</strong> Pokémon spawned by a Poké Snack no longer count toward the hunt (calooloowa).' },
      { type: 'fixed', text: '🛒 <strong>Black Market:</strong> the Shady Dealer in the spawn hub opens the shop when the merchant is in town. It used to say you weren’t at the merchant (atom).' },
      { type: 'improved', text: '🌌 <strong>Legendaries can spawn in the End again,</strong> at a reduced rate. They were off there while Poké Snacks were being fixed.' },
      { type: 'improved', text: '🐉 <strong>Riding:</strong> fast mounts are snapped back for “moving too quickly” far less often.' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> Ending a gym battle with <code>/endbattle</code> gives your team its real levels back within seconds, and it doesn’t count as a loss. The tutorial points you to the <strong>Build World</strong> to settle (Resource World is for gathering) (athy_015). A server crash on Oct 26 caused by the tutorial is fixed.' },
    ],
  },
  {
    date: '2026-10-21',
    tag: 'Patched',
    title: 'Fair hits in Nexus Breakout, bigger playtime rewards, and Wishing Stars pick a tier',
    changes: [
      { type: 'improved', text: '⚔️ <strong>Nexus Breakout: timing beats spam-clicking.</strong> Suggested by elvernet and samsonmaniac. Each player can damage each Breakout Pokémon <strong>once every 0.6 seconds</strong>, so well-timed swings do as much as spam. Clicking more than <strong>16 times a second for 2 seconds</strong> makes your hits count for nothing for 15 seconds, and getting caught <strong>3 times in one run</strong> loses that run’s cache and rank prize. Every 30 seconds the chat shows everyone’s damage and clicks per second.' },
      { type: 'new', text: '💎 <strong>Donor discount on Breakout caches.</strong> You pay less by your rank’s reward boost: Pilgrim 3%, Explorer 10%, Seeker 15%, Guardian 30%, Protector 40%, Warden 45%, Sovereign 50% (a Sovereign pays 450,000 for a Nexus Reliquary). Open yours with <code>/breakout cache</code>.' },
      { type: 'improved', text: '⏱️ <strong>Bigger playtime rewards.</strong> Suggested by _lilcamo. <strong>Every 10 hours:</strong> 8 Great Balls and 15,000 coins for each day of playtime you have (day 1 = your first 24 hours), up to <strong>105,000</strong> from day 7 on. <strong>Every 100 hours:</strong> 150,000 coins and 100 Tokens for each 100 hours (up to 600,000 coins and 400 Tokens at 400 h) and a Vote Key, plus 1 Master Ball and an IV Singler at 100 h, 2 Master Balls and an IV Doubler at 200 h, 3 Master Balls and a Hidden Ability Token at 300 h, and 4 Master Balls and a Perfect IV Token at 400 h. See <code>/playtime</code>.' },
      { type: 'improved', text: '🌟 <strong>Wishing Star: pick a tier.</strong> Right-click your Wishing Star and choose <strong>Tier 1 · Common</strong> or <strong>Tier 2 · Rare</strong>. A random Legendary of that tier that can appear where you’re standing answers. Hover a button to see which ones can.' },
      { type: 'improved', text: '⚡ <strong>Global Energy surges wait for 170%</strong> (was 150%), still becoming a sure thing at 200%.' },
      { type: 'fixed', text: '🍪 <strong>Poké Snacks no longer attract Legendaries,</strong> Mythicals, Ultra Beasts or Paradox Pokémon. Reported by _lilcamo and samsonmaniac. Other snack spawns are unchanged.' },
      { type: 'improved', text: '🌀 <strong>Leaving Area Zero takes 10 seconds</strong> for everyone (<code>/spawn</code>, <code>/home</code>, <code>/warp</code>…). Rank warmup reductions don’t apply there.' },
      { type: 'improved', text: '🛡️ <strong>Singles banlist updated</strong> (ladder and Warzone Singles days), in line with NatDex OU: Gouging Fire, Roaring Moon, Baxcalibur, Sneasler, Dracovish, Genesect (all forms) and Ogerpon-Hearthflame, plus Blastoisinite and Alakazite. Doubles is unchanged. Reported by darkseverin and kasper6854.' },
      { type: 'fixed', text: '🗡️ <strong>Zacian and Zamazenta can learn Behemoth Blade / Behemoth Bash.</strong> Reported by kasper6854. Both are now in their move list.' },
      { type: 'improved', text: '🏝️ <strong>Safari Expedition shows its reward:</strong> 64 Ultra Balls and 8 Rare Candy, plus one of 4 Love Balls, 4 Dream Balls or 8 Fast Balls, once per day (shimmy_sam).' },
      { type: 'improved', text: '🏆 <strong>Leaderboards and entity clears.</strong> Boards hide players who haven’t logged in for 7 days, until they come back. Entity clears no longer remove wild shiny Pokémon or dropped shulker boxes (shimmy_sam).' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> Starting your own battle while spectating someone else’s stops the spectating, so the two battles no longer mix on your screen (thegreatjenish). <code>/raid</code> should autofill again, and <code>/sethome</code> no longer suggests names you already use (shimmy_sam). Trial Spawners in the Safari stay off: they were handing out rewards without a fight (ehud38).' },
    ],
  },
  {
    date: '2026-10-18',
    tag: 'Patched',
    title: 'Breakout bosses stay in the arena, Dungeon Keys work at the weekly limit, and Breach IV',
    changes: [
      { type: 'fixed', text: '⚔️ <strong>Nexus Breakout: the boss stays in the arena.</strong> Sent-out Pokémon pushed Arctis Lugia out of the arena and the run was called off. Now any invader that leaves the arena is put straight back at the portal with the HP it had (elvernet). Join at <code>/warp contracts</code>.' },
      { type: 'improved', text: '🗝️ <strong>Dungeon Keys work at the weekly limit.</strong> Already ran a dungeon 2/2 this week? A Dungeon Key in your inventory gets you in anyway. The key pays for the run and your free runs for the other dungeons stay. In a party, each member pays their own way (.arthurwayne).' },
      { type: 'improved', text: '🛡️ <strong>Flutter Mane banned in Singles</strong> (ladder and Warzone Singles days), in line with NatDex OU. Doubles is unchanged (darkseverin).' },
      { type: 'new', text: '🔨 <strong>Breach IV in /forge.</strong> Maces can get Breach IV for 55,000 coins: hits ignore 60% of the target’s armor. A mace takes Breach or Density, not both (thanoskight).' },
      { type: 'fixed', text: '🌸 <strong>Mega Floette</strong> (Eternal Flower) shows its Mega model. If yours doesn’t, rejoin and accept the server resource pack (elvernet).' },
    ],
  },
  {
    date: '2026-10-17',
    tag: 'Patched',
    title: 'Swords work in Nexus Breakout, /daily resets at 8 AM, and PvP wins need a real battle',
    changes: [
      { type: 'fixed', text: '⚔️ <strong>Nexus Breakout: swords work.</strong> Only arrows did damage in the arena before. Breakout runs at 1 PM and 10 PM GMT+8 when 5+ players are online: join at <code>/warp contracts</code>, and after a win open your reward with <code>/breakout cache</code>.' },
      { type: 'improved', text: '📅 <strong>/daily resets at 8:00 AM GMT+8</strong> (00:00 UTC) every day, and reminds you every 15 minutes until you claim it (shimmy_sam).' },
      { type: 'fixed', text: '🏰 <strong>Dungeons: a fresh run starts at the entrance.</strong> An old checkpoint from an unfinished run could drop you in alone past your party (.arthurwayne).' },
      { type: 'fixed', text: '🏆 <strong>PvP wins need a real battle.</strong> A win counts only from turn 3, and at most 3 wins per opponent per day (calooloowa).' },
      { type: 'new', text: '🛒 <strong>Ghast Tear</strong> is in <code>/shop</code> under Collectors for 4,500 (.arthurwayne).' },
    ],
  },
  {
    date: '2026-10-15',
    tag: 'Patched',
    title: 'Dungeon limits hold all week, Slayer hunts wild Pokémon, and a 25,000-coin Legend Hunt runner-up prize',
    changes: [
      { type: 'fixed', text: '🏰 <strong>Dungeons: the 2-runs-per-dungeon limit holds all week.</strong> Reported by thegreatjenish. Each dungeon gives you <strong>2 free runs per week</strong>, resetting on <strong>Monday at 8:00 AM GMT+8</strong> (00:00 UTC). Until now a server restart handed both runs back, so it looked like runs reset with every restart. Your <strong>weekly total never changed</strong>: a restart only let you spend all of it in one dungeon. Bought runs still work in any dungeon.' },
      { type: 'improved', text: '🌟 <strong>Legend Hunt: bigger runner-up prize.</strong> Suggested by _318k. Everyone who turns in after the winner now gets <strong>25,000 coins</strong> (was 2,500), and the message says what you got (shimmy_sam).' },
      { type: 'improved', text: '⚔️ <strong>Jobs: Slayer hunts wild Pokémon.</strong> Slayer quests needed vanilla monsters, which don’t spawn on the server. They now count <strong>wild Pokémon you knock out</strong>, in battle or in dungeons, often of a set type (for example “Defeat 24 wild Poison-type Pokémon”). Rewards are unchanged, and quests you already accepted switch over and keep their progress. Catches and trainer battles don’t count.' },
      { type: 'new', text: '🏆 <strong>New leaderboard: Best Tower Run.</strong> Suggested by rtd111. It ranks the most Battle Tower floors cleared in <strong>one run</strong>, the same number <code>/ranks</code> shows as “Best Single Run”. The Tower Floors board is still the lifetime total.' },
      { type: 'fixed', text: '🛡️ <strong>Warzone: a Bounty Shield always protects your Pokémon.</strong> Reported by zandurr. A Bounty Shield charge now stops a mon-steal even when you have under 50 WP. Before, it was only checked when a WP bounty was due.' },
      { type: 'improved', text: '🌀 <strong>Area Zero: small bosses are easier to hit.</strong> Reported by shimmy_sam and samsonmaniac. Most small legendaries and Paradox bosses (like Mew or Iron Bundle) now spawn about 2 blocks tall or bigger, so they don’t hide in tall grass. A caught one goes back to its normal size.' },
      { type: 'fixed', text: '⚡ <strong>Wild Mega shouts point from where you are.</strong> Reported by shimmy_sam. The “head north-west” hint was measured from the map centre. It’s now your own direction to the Mega, or “it’s right around you” when it’s close.' },
      { type: 'improved', text: '🛒 <strong>Shop and entity clears.</strong> <strong>Spider Eye</strong> (3,500), <strong>Ink Sac</strong> (3,500) and <strong>Fermented Spider Eye</strong> (4,500) are in <code>/shop</code> under Collectors (.arthurwayne). Entity clears no longer delete dropped <strong>SolForge and Arctis armour</strong>, netherite gear, tridents, bows, crossbows, shields, fishing rods, maces or elytra (shimmy_sam).' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> A Hidden Ability Token on a fusion (like Necrozma and Metagross) no longer resets to the normal ability (__ephermal). Breaking a Wishing Star Crystal no longer gives XP, and it still drops the item (meir8039). In gyms, beating a new leader in a seat you’ve already won now says which badge you already hold: badges belong to the gym seat, leaders rotate, and the coins are a one-time first-clear bonus per seat (seven1boy). New chunks no longer spawn vanilla animals, and animals from spawn eggs no longer vanish. PvP NPC trainers in a regional form, like Galarian Slowking, keep their intended ability.' },
      { type: 'improved', text: '🕗 <strong>After the 8:11 PM GMT+8 restart on Oct 15.</strong> <code>/home</code>, <code>/sethome</code> and <code>/delhome</code> suggest your home names as you type (shimmy_sam).' },
    ],
  },
  {
    date: '2026-10-10',
    tag: 'New',
    title: 'Cameras: take photos and hang them on your walls (pack 2.3.0)',
    changes: [
      { type: 'new', text: '📸 <strong>Exposure film cameras.</strong> You need <strong>client pack 2.3.0 or newer</strong> to join. Get it from <b>#how-to-install</b> on Discord. Craft a <strong>Camera</strong> (iron ingots, a glass pane, a lever and a button) and a film roll, load the roll (sneak and use the camera to open its slots), then look through the viewfinder and shoot. Develop a full roll in a crafting grid: black and white film with a water bottle, colour film with an Awkward, a Thick and a Mundane potion. Print photos at a <strong>Lightroom</strong> (planks, an iron trapdoor and a redstone torch), then hang them in a <strong>Photograph Frame</strong> or keep them in an <strong>Album</strong>. JEI shows every recipe.' },
    ],
  },
  {
    date: '2026-10-08',
    tag: 'Patched',
    title: 'Global Energy surges wait for 150%, Bottle Caps beat IV candies, and Legend Hunts every 6 hours',
    changes: [
      { type: 'improved', text: '🌟 <strong>Legend Hunt: new schedule.</strong> Hunts now run every <strong>6 hours</strong> and last <strong>45 minutes</strong>: 10:00, 16:00, 22:00 and 04:00 GMT+8, when at least 3 players are online. <code>/legend hunt</code> shows the next one. Wishing Stars can no longer pick <strong>Arceus</strong>.' },
      { type: 'improved', text: '⚡ <strong>Global Energy surges wait until 150%.</strong> From 150%, each surge roll (every 10 minutes) has a 10% chance, rising to a sure thing at 200%, so Tier 2 and Tier 3 Legendary Cores can actually be reached. In the free draw, <strong>your /legend bar now counts most</strong>: the energy you added still helps, but a full bar matters far more. <strong>Losing with a full /legend bar builds pity</strong>: each draw you lose with a full bar raises your odds in the next one, until you win.' },
      { type: 'fixed', text: '🧢 <strong>Bottle Caps now beat IV candies.</strong> Reported by tobi03981. Bottle Caps, IV Boosts and Perfect IV Modifiers now also work on stats you used IV candies (Mighty Candy and the rest) on. Before, the candy value stayed in charge and the stat kept battling low. <strong>If a capped stat still battles low, use one cap on it again.</strong> The <code>[p]</code> chat preview now shows Bottle Cap IVs correctly too (kasper6854).' },
      { type: 'improved', text: '🎟️ <strong>Battle Pass: unused weekly XP carries over</strong> into the next week, up to one extra week (at most 20,000 XP in a single week). Suggested by k.kairyy.' },
      { type: 'improved', text: '👑 <strong>Rank perks.</strong> <strong>Professor</strong> and <strong>Master</strong> now get <code>/echest</code> for their own ender chest, and <strong>Master</strong> pays 25% less for <code>/passive</code> flight: 750,000 coins for 24 hours. Suggested by k.kairyy and kasper6854.' },
      { type: 'fixed', text: '🔧 <strong>Fixes.</strong> Effects from a shoulder Pokémon (like Minior’s Slow Falling) now end when it leaves your shoulder, even after a relog. Mega Swampert, Aggron, Sceptile, Gengar, Kangaskhan, Slowbro, Manectric and Altaria got updated models: rejoin and accept the resource pack. Black Market: the Mega Crate key now delivers a MegaCrate I key, and the Uncommon Crate key, which took gems and gave nothing, has been removed.' },
      { type: 'fixed', text: '🕗 <strong>After the 8:11 PM GMT+8 restart on Oct 8.</strong> A <strong>Clodsire</strong> parent hatches <strong>Paldean Wooper</strong>, and the same goes for Obstagoon, Perrserker, Sirfetch’d, Cursola, Runerigus, Overqwil and Sneasler (samsonmaniac). The dungeon reward-box chooser ignores clicks for its first 1.5 seconds, so a stray click can’t buy the wrong box (shimmy_sam). On a leaderboard tie, whoever reached the value first ranks higher (k.kairyy).' },
    ],
  },
  {
    date: '2026-10-03',
    tag: 'Maintenance',
    title: 'Legend Hunt, Frost Build-Up, the Arctis Battle Pass, a PvP reset and Cobblemon 1.8.1',
    changes: [
      { type: 'new', text: '📦 <strong>Cobblemon 1.8.1 — you need pack 2.2.0.</strong> The server runs Cobblemon 1.8.1 with updated add-ons (Mega Showdown 1.2.0, Raid Dens 0.12.1, Complete Cobblemon Collection 2.21). A client on pack 2.1.0 can’t join. Get 2.2.0 from <b>#how-to-install</b> on Discord and empty your <code>mods</code> folder first. The pack adds <strong>Xaero’s Minimap and World Map</strong> (entity radar and cave mode are turned off on the server), <strong>JEI</strong>, ModernFix, FerriteCore, Mouse Tweaks and AppleSkin, and drops MoreCosmetics.' },
      { type: 'new', text: '🌟 <strong>Legend Hunt.</strong> Every 3 hours (10:00, 13:00, 16:00, 19:00, 22:00, 01:00, 04:00 and 07:00 GMT+8, when at least 3 players are online) one of the NPCs at <code>/spawn</code> becomes the <strong>Legend Seeker</strong> and starts glowing. Everyone online gets the same quest: catch or defeat a number of Pokémon, sometimes of a given type. Finish it, then right-click the Legend Seeker to turn it in. The <strong>first player to turn in wins a ✦ Wishing Star ✦</strong>, and everyone who turns in after that gets a runner-up prize. Right-click the Wishing Star to choose a Legendary that can spawn in your current biome. It only works for you and expires after 7 days. A hunt lasts 30 minutes, a boss bar tracks your progress, and <code>/legend hunt</code> shows the quest at any time. Sneak and right-click the Legend Seeker to use that NPC as normal.' },
      { type: 'new', text: '❄️ <strong>Frost Build-Up in Area Zero and Dungeons.</strong> Frost builds the longer you stay inside Area Zero or a dungeon, reaching full in about 10 minutes. At full frost you get Slowness and Mining Fatigue until you leave and thaw out. A full <strong>Arctis</strong> set makes you immune, and a full <strong>SolForge</strong> set makes it build half as fast. A boss bar shows your meter. Dying clears it, and logging out doesn’t.' },
      { type: 'new', text: '🎟️ <strong>Battle Pass: the Arctis season.</strong> A new season has started and everyone’s Battle Pass progress has been reset, <strong>including Premium passes</strong>. The <strong>free track got a big buff</strong>: more Orbs, Essence, Master Balls, Rare Candy and Ultra Balls, plus Nexus Keys, a Shiny Eevee, Rotom, Froakie, Charmander, IV Bottle Caps, a Hidden Ability Token, a Shiny Modifier and a Shiny Mythical Modifier.' },
      { type: 'improved', text: '⚔️ <strong>PvP reset.</strong> Ratings were soft-reset: they’re halved toward the default, wins and losses are cleared, and <strong>everyone starts back at Poké Ball tier</strong> for the new 90-day Arctis Season. The top 3 now stand in the Hall of Fame (<code>/warp halloffame</code>). Rewards for players who reached Masterball tier will be announced on Discord. The solo-queue <strong>NPC trainers were rotated</strong> too: 12 brand-new AI teams across OU, Ubers and AG.' },
      { type: 'improved', text: '🎰 <strong>Every banner is open at once.</strong> Hard pity starts at <strong>250</strong> and gets shorter the more 5★s you’ve won (230, 200, 170, then 140). <strong>Capturing Radiance:</strong> lose the 50/50 twice in a row and your next 50/50 is a guaranteed win.' },
      { type: 'improved', text: '🌍 <strong>Resource World reset</strong> with a brand-new seed. Old builds and claims there are gone.' },
      { type: 'improved', text: '💤 <strong>AFK kick raised from 10 to 30 minutes.</strong> Entity clears now also remove thrown <strong>ender pearls and wind charges</strong>.' },
    ],
  },
  {
    date: '2026-09-30',
    tag: 'Patched',
    title: 'A /sell box, a way out of the Warzone, and trades that keep your PP Ups',
    changes: [
      { type: 'new', text: '💰 <strong>New <code>/sell</code> box.</strong> Suggested by de4th6767. It opens a 27-slot box like <code>/trash</code>. When you close it, everything the shop buys is sold at the normal <code>/shop</code> price, and anything it doesn’t buy comes back to your inventory. If an item is listed in more than one shop category, you get the best price. Items sold in bundles only sell in whole bundles, and the leftovers come back. You get a receipt in chat.' },
      { type: 'improved', text: '⚔️ <strong>You can leave the Warzone again.</strong> Reported by _318k. Walking to the edge pushed you back and told you to teleport out, but every teleport inside the zone was blocked, so there was no way out. Now <code>/spawn</code>, <code>/warp</code>, <code>/rtp</code>, <code>/tpa</code> and <code>/safari</code> work inside the Warzone <strong>as long as you’re not in a battle</strong>. Finish the battle first, or <code>/pvp forfeit</code> a PvP one. <code>/home</code>, <code>/sethome</code>, <code>/back</code> and clan home stay blocked at all times, the same as in Area Zero.' },
      { type: 'improved', text: '🪢 <strong>Warzone battle leash.</strong> Suggested by slaine6729. While you’re in any battle inside the Warzone, you can’t move more than <strong>16 blocks</strong> away from where the battle started. If you step past that, you’re put back inside the line. You can still move around within the 16 blocks, so you aren’t a sitting target. Walking away in the middle of a fight was being used as an escape, and it could leave the battle stuck.' },
      { type: 'improved', text: '👑 <strong>Elite Four: an elite who forfeits now loses the seat.</strong> If the defending elite forfeits after the battle starts, the challenger wins: they take the seat and get their stake back, and the elite takes the loss and the cooldown. A disconnect still counts the way it did before, and a forfeit before turn 1 still cancels the bout with a refund (gkrv_tamilan).' },
      { type: 'improved', text: '💤 <strong>AFK kick applies to everyone, and <code>/afk</code> is gone.</strong> After 10 minutes idle you’re disconnected, whatever your rank, and you get a warning at 5 minutes. Players who are jailed or in a Cobblemon battle aren’t kicked.' },
      { type: 'fixed', text: '🔁 <strong>Trading no longer wipes PP Ups.</strong> Reported by de4th6767. Every hand-over (SafeTrade, GTS purchases, inbox claims, taking a Pokémon back out of your own offer) reset raised PP to normal. PP Ups and PP Max now carry over. PP that was already lost can’t be restored.' },
      { type: 'fixed', text: '✨ <strong>Event moves from <code>/pe</code> are no longer deleted.</strong> Reported by _318k. An event move, such as Eruption on Heatran, disappeared the first time the Pokémon Terastallized, Mega Evolved, used a Z-Move, Dynamaxed or changed form. Event moves are kept now. Moves that were cut from a species on purpose (for example Outrage on the Crythian line) are still removed, and moves already lost can’t be restored.' },
      { type: 'fixed', text: '🏰 <strong>Dungeons.</strong> Leaving a run and resuming it through <code>/dungeon</code> used to restart the run clock, so a resumed run could show a clear time that was far too fast (thegreatjenish). A resumed run now keeps its original start time, and the clock keeps counting while you’re logged out. Also, dungeon death bodies could get stuck in the world with no way to remove them. Right-clicking an empty one now removes it (ra1zuuu).' },
      { type: 'fixed', text: '🧊 <strong>Gyms:</strong> a gym battle that recovered from a freeze could be cancelled at its next normal pause (calooloowa). Fixed. <strong>Battle Tower:</strong> if your party comes back short after a run, the message now names the missing Pokémon. It also says that trading one away during the run is allowed, so a trade no longer looks like a loss. <strong>Titles:</strong> the fishing titles <strong>Alpha Angler</strong> and <strong>Alpha Hunter</strong> now appear in <code>/titles</code> and count toward your collection. You don’t need to earn them again (017lapis).' },
    ],
  },
  {
    date: '2026-09-23',
    tag: 'Patched',
    title: 'Crythian Garchomp is reworked, the Warzone stops being escapable, and a raid can no longer end your Battle Tower run',
    changes: [
      { type: 'new', text: '🐉 <strong>Crythian Garchomp has been reworked</strong> to indigo’s spec. It is <strong>Dragon/Ghost with 97 / 130 / 74 / 105 / 74 / 120</strong>. Its new Hidden Ability, <strong>Undying Predator</strong>, stops it flinching and stops its stats being lowered — by its own moves or anyone else’s — and says so when it blocks a drop. Its new signature move, <strong>Wyrm’s Malice</strong>, is a 90-power, 100% accurate physical Dragon contact move with a 30% chance to paralyze <em>or</em> confuse. Swords Dance, Dragon Dance, Outrage and Shadow Sneak are gone; Close Combat, Shadow Ball, Will-O-Wisp, Taunt, Stealth Rock, Destiny Bond and a spread of coverage were added. Crythian Gible and Gabite lost Outrage, Swords Dance and Shadow Sneak too, so they can’t be taught early and carried through evolution. <strong>Every Garchomp you already owned on Graveborne or Shadow Tag was switched to Undying Predator for you.</strong>' },
      { type: 'improved', text: '⚔️ <strong>The Warzone closes its escape routes.</strong> Asked for by slaine6729, darkseverin, thegreatjenish and ViganEmpanada. Entry protection is <strong>30 seconds</strong> (was 60) and you can’t glide while it runs; after that, gliding is stopped within <strong>30 blocks</strong> of any player who can be tagged, in both directions. Bows, tridents and thrown potions no longer hurt players — the zone is settled by battles only. A team that goes illegal mid-visit is no longer an exit: being tagged with one is a <strong>forfeit loss</strong>, and a catch that would break your team is sent to your PC instead. Ender pearls can’t carry you out of the zone, the usual teleport commands are blocked inside it, and UB and raid den spawns are announced to the whole server.' },
      { type: 'improved', text: '☠️ <strong>Area Zero: you can leave again if nobody is chasing you.</strong> <code>/home</code>, <code>/sethome</code>, <code>/back</code> and clan home stay blocked inside the zone at all times. Outside combat, <code>/spawn</code>, <code>/warp</code> and the rest work; while you’re combat-tagged, every command is still blocked. Ender pearls work inside Area Zero again — the only one that’s stopped is a pearl that would carry a <em>tagged</em> player out.' },
      { type: 'improved', text: '🏰 <strong>Dungeons.</strong> The <strong>SolForge Reliquary now needs a flawless run</strong> — under 15 minutes <em>and</em> no party deaths — and if you miss it, it tells you which half. The <strong>Twins</strong> now each hunt a different player and re-pick every 8 seconds instead of stacking on one person. A party queue is cancelled for everyone if the leader leaves or disconnects, so a run can no longer start with half the party (thegreatjenish, calooloowa). Magma Palace <strong>Warden cores</strong> could form under the floor, out of reach; they now always form at your level (ra1zuuu). And in a party, <strong>Class</strong> damage bonuses shrink when several of you share a class — 67% each for two, 50% for three, 40% for four. Mixed parties and non-damage bonuses are untouched.' },
      { type: 'improved', text: '🎰 <strong>Crates.</strong> Every Nexus Pokémon Crate reward — Aurelion and the five Arctis customs included — now has <strong>at least three perfect IVs</strong>. Server-wide pull announcements match the crate: Nexus is rainbow, Arctis is ice-blue. And the <strong>Nature Modifier</strong> turns up about half as often in SolForge and Arctis keys, which cuts one of the most common filler pulls (gkrv_tamilan).' },
      { type: 'improved', text: '💰 <strong>Manaphy and Phione</strong> can be recycled again, <strong>for points only</strong> (0.1 each, no Orbs), and they can no longer be bred at a ranch — eggs you already have still hatch. <strong>Mint serials</strong> now cover <strong>Aurelion, SolForge Rayquaza and SolForge Marshadow</strong>; your Pokémon picks up its serial the first time you flex it in chat (de4th6767). <code>/rename</code> and <code>/nick</code> can now colour every letter all the way to 32 — a hidden raw-length cap used to stop per-letter colour at about 16 (k.kairyy). Clan chat, ally chat and whispers each have their own colour now.' },
      { type: 'improved', text: '📋 <strong>Battle Pass:</strong> the daily <em>Turn In 5 Job Quests</em> is now <strong>3</strong>, and the weekly 20 is now <strong>15</strong>. A free player can only turn in three job quests a day, so on most days the old daily could not be finished — and missing it cost that day’s commission Orbs (k.kairyy).' },
      { type: 'fixed', text: '⚡ <strong>A raid ending could kill whatever other battle you were in.</strong> Reported by de4th6767, whose floor-52 Battle Tower run ended the moment a raid he had left closed. The raid cleanup now leaves non-raid battles alone. Also fixed: the <strong>forge</strong> refused to raise an enchant you already had (gkrv_tamilan); a <strong>Basculin</strong> bred from white-striped parents lost its stripes, so Basculegion was unreachable (samsonmaniac); a Pokémon traded through the <strong>GTS</strong> could get stuck in its current form; ranch display Pokémon could be battled; and a jailed player who reconnected could not <code>/login</code>.' },
      { type: 'fixed', text: '🧊 <strong>Stuck battles.</strong> Frozen gym battles get a stronger automatic recovery; a frozen Battle Tower fight now tells you so instead of leaving you staring at it (kasper6854); and an Elite Four forfeit is reported as a forfeit, not a disconnect (gkrv_tamilan).' },
      { type: 'fixed', text: '🔒 <strong>Account security.</strong> Five wrong passwords within ten minutes now disconnects you and locks the account for a while, new passwords need at least <strong>6 characters</strong>, and a gap that let someone act on an account before logging in has been closed. Please never share your password. 🧑‍🌾 Separately: <strong>villager breeding is off by staff decision</strong>, not a bug — villager farming still works.' },
    ],
  },
  {
    date: '2026-09-17',
    tag: 'Crates',
    title: 'The Nexus Pokémon Crate arrives, banner pity drops to 100, and Classes come to the dungeons',
    changes: [
      { type: 'new', text: '🌈 <strong>The Nexus Pokémon Crate</strong> is at <code>/warp crates</code>. Every pull is a custom Pokémon at <strong>Lv.100</strong>: 80% a SolForge or Arctis custom, 16% a shiny one, 3.5% a Nexus legendary (SolForge Rayquaza, SolForge Marshadow, Arctis Ho-Oh, Arctis Lugia) and 0.5% a shiny one — plus a separate <strong>0.1% Aurelion</strong> roll on top of every pull. One key is one pull, with flat odds and no pity. Keys are on the store.' },
      { type: 'improved', text: '🎯 <strong>Banner hard pity: 250 → 100</strong> on every banner-type crate, and lower still once you’ve won 5★s (100 / 92 / 80 / 68 / 56 after 0 / 1 / 3 / 5 / 8+ wins). Counters were <strong>not</strong> reset, so anyone already past 100 got the guaranteed 5★ on their next pull. The five Arctis customs joined the Arctis crate’s Grand Prize pool, and a crate key sent while you were offline now goes to <code>/mail</code> instead of vanishing.' },
      { type: 'new', text: '⚔️ <strong>Classes</strong> — <code>/class</code>. Pick one of 12 across four roles; each gives stat bonuses and three abilities cast from the Grimoire you get on picking. Classes only work inside dungeons. The dungeon reward boxes also got vj._.’s full loot table, and the Reliquary gate moved from 10 to 15 minutes.' },
      { type: 'fixed', text: '🛠️ Beating an <strong>NPC gym leader</strong> now counts for the Battle Pass “Beat Gym Leaders” quest (zenisdead_, kasper6854, darkseverin, slaine6729). A stuck gym battle no longer kills <strong>Mega Evolution</strong> for the rest of the day (ynot4210, calooloowa). Typed Hidden Powers are off <code>/pe</code> because they vanished after one battle (thegreatjenish). An Ability Patch on a Pokémon that already has its Hidden Ability now warns you first (kasper6854). Buying with Tokens in <code>/shop</code> asks you to confirm (_318k), and SolForge and Arctis Pokémon have a <strong>2-Gem minimum</strong> on the GTS.' },
    ],
  },
  {
    date: '2026-09-15',
    tag: 'Patched',
    title: 'The Synthesizer stops eating your fusions, Wonder Trade stops handing out Aurelions, and the ranked banlist catches up',
    changes: [
      { type: 'fixed', text: '🧬 <strong>The Paradox Synthesizer was consuming fusion and special-form Pokémon as if they were ordinary ones.</strong> Reported by slaine6729. It matched your sacrifice by <em>species</em> alone, so a <strong>Queen Gardevoir</strong> counted as “a Gardevoir” for Iron Valiant and was eaten — and the same was true of every recipe base, of the Aurelion sacrifices (Dusk-Mane, Dawn-Wings and Ultra Necrozma) and of a plate-form Arceus. Only a Pokémon in its <strong>standard form</strong> can be sacrificed now, and holding a special form says so <em>before</em> anything is consumed: <em>“Your Gardevoir is in its queen form — only a standard Gardevoir can be sacrificed.”</em> A plated Arceus adds <em>“Take its Plate off first.”</em> Both the client screen and the chest menu show the requirement up front instead of letting you find out afterwards.' },
      { type: 'fixed', text: '🎁 <strong>Wonder Trade could hand out an Aurelion — and you could throw one in.</strong> Both halves are closed. The pool filtered its rolls using Cobblemon’s own legendary and mythical flags, which our custom species simply do not carry, so <strong>all eleven customs on the server</strong> — Aurelion, the seven SolForge forms and the three Crythian — were eligible to be generated. One player received an <strong>Aurelion Lv.52</strong> from <code>/wt</code> on Sep 13; it was recovered and compensated. Separately, nothing stopped you <em>depositing</em> one, which would have handed a bought Aurelion to a random stranger and walked straight around the Gems-only lock those species carry on the GTS and in <code>/trade</code>. Custom species are now rerolled out of the pool <em>and</em> refused at the deposit screen, with nothing taken.' },
      { type: 'fixed', text: '✏️ <strong><code>/pe</code> could edit the wrong Pokémon when your party had a gap in it.</strong> The picker listed your party with empty slots skipped, then resolved your click against the raw slot number — so with a hole in the middle of your party, clicking the last Pokémon either did nothing at all or opened, and charged you for, a <em>different</em> one.' },
      { type: 'improved', text: '⚔️ <strong>The ranked banlist has caught up with the Mega Showdown update.</strong> Around forty <strong>Legends Z-A Mega Stones</strong> arrived on the server on no banlist at all, which quietly made Mega Metagross and the entire Z-A set legal in NatDex OU — they are banned now. <strong>Walking Wake</strong> is banned in Singles to match Showdown’s own Uber listing, and <strong>Medichamite</strong> is unbanned outside OU, where Showdown has it at UUBL. The list stands at <strong>78 banned species and 44 banned items</strong>, and the Warzone reads the same one.' },
      { type: 'improved', text: '🗝️ <strong>Dungeon boxes: the SolForge Key line pays, and the Reliquary is reachable.</strong> The top box’s “SolForge Key” was being granted through a route that could never find that crate, so for two days it silently paid nothing — if a Reliquary owes you one, ping staff and it will be handed over. Separately the Reliquary’s speed gate moved <strong>600 → 900 seconds</strong>: of six measured clears only one came in under ten minutes, so the best box was effectively Magma-Palace-only. Its rarest lines were trimmed in the same pass — shiny legendary and shiny mythical <strong>20% → 8%</strong>, shiny and perfect-IV <strong>20% → 10%</strong>.' },
    ],
  },
  {
    date: '2026-09-12',
    tag: 'Season 2',
    title: 'Cobblemon 1.8 is live — a new client pack, a Pokédex that survives it, and dungeon boxes that finally have loot',
    changes: [
      { type: 'new', text: '❄️ <strong>The server now runs Cobblemon 1.8.0.</strong> This is the biggest single update of the season and it is not optional: <strong>you need the CobbleAsia S2 pack 2.1.0</strong>, because a client still on the 1.7.3 pack is refused at the door. Grab it from Discord — the install guides in <b>#how-to-install</b> were rewritten for it. 1.8 brings alpha Pokémon (they lead herds, always know a TM move and adapt to your party), fossils that generate more naturally, a brewable Ability Capsule, and a great many new species and spawns.' },
      { type: 'fixed', text: '⚠️ <strong>Cobblemon advancements were reset by the update, and this one is not ours.</strong> Cobblemon 1.8 removed <strong>46 of its own advancements</strong>, and the game discards saved progress for anything whose id no longer exists — so every Cobblemon advancement except the root one is gone, including <em>first catch</em>, <em>first shiny catch</em>, <em>first battle victory</em>, <em>first evolution</em>, <em>full party</em>, <em>obtain all berries</em> and <em>craft all balls</em>. <strong>It cannot be restored</strong>, because the ids to re-grant no longer exist. Recipe unlocks are unaffected, and nothing else moved — your Pokémon, Pokédex, money, gear, homes and ranks are all untouched.' },
      { type: 'fixed', text: '📖 <strong>Your Pokédex kept counting through the update.</strong> 1.8 renamed the internal constants every dex write goes through, which would have silently zeroed <code>/shinydex</code>, <code>/regiondex</code> and every dex-backed rank requirement the moment the server restarted — a rank you had already earned would have stopped being met. Both the crate rewards and the rank sync now resolve those by name, so nothing was lost.' },
      { type: 'fixed', text: '🔁 <strong>Wonder Trade moved in-house — and then didn’t work at all for nine hours.</strong> Picking a Pokémon opened the “are you sure?” screen, and that screen crashed before it could be sent, so nothing appeared and the trade never started: <strong>13 crashes and 0 completed trades</strong>. Three people said so in public chat and nobody opened a ticket, which is the only reason it took as long as it did. <strong>You did not lose anything</strong> — the failure landed before the trade itself ran, so no Pokémon was taken and no cooldown was spent. <code>/wt</code> has been trading normally since.' },
      { type: 'new', text: '📦 <strong>The dungeon reward boxes have loot in them.</strong> The three paid boxes were shipped with empty tables, so a Reliquary was priced like it had a prize list and paid shards and pool rolls like the free one. vj’s three loot columns are now in, as <strong>13 independent lines per box</strong> — coins, Tokens, Bottle Caps, Nature Modifiers, HA Tokens, SolForge armour and a SolForge Key — with one guaranteed line on the Reinforced Cache, and percentages tunable in game rather than needing another update.' },
      { type: 'fixed', text: '🎣 <strong>The Solar Current poké-rod was auto-farming relics on reels that caught nothing.</strong> Reported by samsonmaniac: holding right-click harvested Sunken Relics and Ancient Sun Caches without ever catching anything. The check for “did this reel bring up an item” was answering <em>yes</em> on every cast, including empty ones — the field it read is set the instant the bobber is created, not when something is caught. The vanilla-rod half was never affected, and a real catch still pays exactly as before.' },
      { type: 'improved', text: '🧑‍🌾 <strong>Villagers can breed again, without turning terrain damage back on.</strong> Asked for in the suggestions forum by _318k and k.kairyy. Villagers only become willing to breed by <strong>picking food up off the ground</strong>, and vanilla gates <em>all</em> mob item pickup behind one global rule that we keep off on purpose — it is the rule that stops creepers and endermen wrecking builds. Villager pickup and villager farming are now answered separately, so the food loop works and nothing else changes.' },
      { type: 'improved', text: '⚔️ <strong>Tera is legal in AG Singles</strong>, which was the actual point of Anything Goes and the reason it was asked for. OU and Ubers Singles still ban it; every Doubles format still allows it. A related bug went with it: leaving an arena match used to re-queue you into <strong>OU</strong> no matter which tier you had queued for. 👁️ Separately, <strong>Area Zero bosses now wear 1.8’s glowing red alpha eyes</strong> — cosmetic only, no stat change, and if you catch one you keep the mark as a trophy.' },
    ],
  },
  {
    date: '2026-09-11',
    tag: 'Voting',
    title: 'Voting gets a pity ladder, dungeon runs are counted per dungeon, and brewing finally pays Alchemy',
    changes: [
      { type: 'new', text: '🗳️ <strong>The vote crate has a pity ladder.</strong> Voting paid a flat crate with no floor at all, so a long unlucky streak paid for itself in nothing. There are now three rungs: <strong>100 votes</strong> pays 5 Vote keys, 1 Origin key, 1 Legacy key, 100,000 coins and a <strong>10%</strong> shot at a Legendary Spin; <strong>200 votes</strong> pays 5 / 2 / 2, 250,000 coins and <strong>25%</strong>; <strong>300 votes</strong> pays 5 / 5 / 5, 500,000 coins and a <strong>guaranteed</strong> Legendary Spin, then resets the ladder. <strong>Your past votes count</strong> — every voter was seeded from their lifetime total the day it shipped, and seventeen players collected immediately.' },
      { type: 'improved', text: '🏰 <strong>Dungeon runs are now counted per dungeon: two each, instead of three a week across everything.</strong> Measured before it was built — <strong>133 of 154 clears this season were Magma Palace</strong>, which was the menu rather than a preference, because a flat weekly budget is always spent on the one dungeon you like most. Your free runs are now <strong>2 × the dungeons you can actually enter</strong>, so it rises by itself as you rank up and as dungeons open. Bought runs and key runs are unaffected and still go anywhere.' },
      { type: 'fixed', text: '⚗️ <strong>Brewing a Cobblemon recipe paid no Alchemy XP at all.</strong> Reported by de4th6767. Cobblemon brews its own recipes without going through the vanilla brewing step, which is exactly where our XP credit lived — so <strong>all 26 Cobblemon brews</strong> paid nothing: every Potion and Full Restore, <strong>all six vitamins</strong>, PP Up and PP Max, Ethers and Elixirs, Medicinal Brew and Throat Spray. Vanilla potions were always fine. Credit now happens at the brewing stand itself, so both kinds pay.' },
      { type: 'fixed', text: '👻 <strong>Invisible Pokémon.</strong> Reported by ra1zuuu for a Landorus-Therian that simply did not appear when sent out. The model was never the problem — the Pokémon had a <strong>saved size of 0.0</strong>, written by a Dynamax revert reading a size key that was not there. Any Pokémon in your party or PC carrying a broken size is repaired to normal when you join, and our own half of the cause is gone.' },
    ],
  },
  {
    date: '2026-09-10',
    tag: 'Dungeons',
    title: 'A dungeon clear pays a box you choose, the Battle Tower stops lying about your Pokémon, and two live crashes are closed',
    changes: [
      { type: 'new', text: '📦 <strong>Clearing a dungeon no longer pays a pile of coins — it pays a box you choose.</strong> Asked for in the Staff Dungeons Revamp thread. The flat coins, Tokens, free Orb, two free seasonal rolls and free 10% SolForge part roll have all moved <em>inside</em> four tiers you pick between at the end of a run: <strong>Scavenged Cache</strong> (free), <strong>Reinforced Cache</strong> (200,000), <strong>Gilded Vault</strong> (400,000) and the <strong>SolForge Reliquary</strong> (900,000, and only offered on a fast clear). The hub also shows your <strong>weekly run budget</strong> for the first time — it had been showing a different counter entirely — and the gem buy-back for extra attempts finally has a button instead of only being mentioned in the refusal you see after running out.' },
      { type: 'improved', text: '🏯 <strong>The Battle Tower pays properly, and the first floors stop opening against fusions.</strong> Measured off the real ladder: <strong>55 of the 111 players who have started Season 2 had never cleared floor 1</strong>, and the median best floor was 1 — the old payout ramp put its money at depths nobody reaches, so a typical run earned <strong>12 Tokens</strong>. Payouts are up roughly threefold and the in-run shop is reachable. Separately, <strong>floor 1 had a 48.8% chance of fielding an authored fusion</strong> — whole elite teams were correctly gated to floor 10 but the per-slot sprinkle never was. And client-mod users can finally <strong>buy a Revive</strong>: the chest menu had the button and the custom screen never did.' },
      { type: 'fixed', text: '🏯 <strong>The Tower stops lying to you about where your Pokémon went.</strong> Two reports from zenisdead_. Adding a Pokémon to your party mid-run <strong>silently sent it to your PC</strong> — a run only ever fights the team you drafted, so the pre-battle heal benched it with nothing but a line in the server log; it happened to him four times in one day and he fought floor 10 short-handed. And a restore that failed to find your Pokémon still announced that all of them had been returned. Both now say what actually happened, and the draft picker — which silently refused to open for client-mod users with a large PC — opens.' },
      { type: 'fixed', text: '💥 <strong>Two live server crashes, from the same mistake in 21 places.</strong> Engaging a dungeon boss removed entities while walking the world’s list of them, which corrupts the walk itself — it took the server down twice on Sep 9. The pattern was fixed everywhere it appeared, across dungeons, essentials and the Safari, where it had also been quietly abandoning the cleanup sweep halfway through.' },
      { type: 'improved', text: '💊 <strong>An Ability Capsule that cannot do anything now tells you why.</strong> Re-reported as “still broken” on normal Pokémon. It isn’t: a Capsule swaps between a species’ <em>common</em> abilities, and a species with only one has nothing to swap to — Salamence, for instance, has Intimidate and Moxie as its hidden one, so the Capsule is a correct no-op and the <strong>Ability Patch</strong> is the item that does something. It says so now instead of appearing to fail.' },
      { type: 'fixed', text: '📕 <strong>Book and Quill authoring is disabled server-wide</strong>, on exploit and crash-risk grounds, alongside removing its crafting recipe. Books you already have are untouched and still readable. 🕳️ In the same window: <strong>falling into the void in Area Zero is a death now, not a free escape</strong> — a rescue meant for a completely different bug was catching AZ players 59 blocks above the void kill and teleporting them to spawn with everything they were carrying.' },
    ],
  },
  {
    date: '2026-09-08',
    tag: 'Quality of Life',
    title: 'The daily buff stops deleting your potions, a dungeon party stops charging the members it leaves behind, and box legends stop leaking into the free Legend bar',
    changes: [
      { type: 'fixed', text: '🧪 <strong>The daily server buff was deleting your own potions.</strong> It removed and re-added its effect for every online player every few seconds — and a remove cannot tell its own buff from the Speed II you just drank, so your potion was stripped and downgraded to the buff’s weaker version within five seconds of drinking it. The remove was never necessary in the first place: the game already refreshes an effect correctly, and it even stores a weaker-but-longer buff underneath so it comes back when the stronger potion runs out. Not an Area Zero bug, though that is where it kept being noticed.' },
      { type: 'fixed', text: '🏰 <strong>Starting a dungeon as a party could charge members it then left behind.</strong> Each member was checked and charged one at a time, so if one of you was over the totem or god-apple limit, <strong>the rest were charged a weekly run and warped in without them</strong> — and there is no refund path. The whole party is validated before anyone is charged now.' },
      { type: 'fixed', text: '🐉 <strong>Box legendaries were leaking into the free Legend bar.</strong> The bar is meant to exclude them and the code that does it was correct — but Zacian, Zamazenta and Calyrex were arriving from an add-on mod with the “restricted” marker <em>stripped off</em>, so they read as ordinary legendaries and sat in the free pool at full weight. They are pinned by identity now rather than by a marker another mod can delete.' },
      { type: 'improved', text: '🔑 <strong>The Shard-Shop Dungeon Key no longer bypasses the weekly run budget without limit</strong> — it had no purchase cap at all, so the cap that makes runs scarce could simply be bought around. 🥊 And a gym battle interrupted by a crash used to leave your whole party stranded at that gym’s level cap with no record of the real levels; that is now visible and reported instead of silently sticking.' },
      { type: 'improved', text: '☀️ <strong>Solar Ascension was handing back the wrong Pokémon entirely.</strong> Every SolForge target was being looked up under a name that does not exist, and the fallback for “no such species” is a <em>random</em> one — so the forge had never once worked, on any restart, since it shipped. Nine consecutive attempts by one player produced nine unrelated Pokémon. Fixed, with a start-up check that now confirms all seven SolForge targets resolve before anyone can spend a shard.' },
    ],
  },
  {
    date: '2026-09-03',
    tag: 'Patched',
    title: 'Orbs get a real income, the big dungeon bosses can finally hit you, and a bounty stops printing money',
    changes: [
      { type: 'new', text: '🪙 <strong>Orb income is retuned across the whole server, and raids pay Orbs for the first time.</strong> Orbs are the Season 2 summon currency and almost every faucet moved at once: <strong>Daily Commissions 1 → 5 Orbs</strong> and <strong>Weekly Commissions 3 → 15</strong> (50 a week from the board alone, up from 10), the <strong>Battle Tower</strong> and <strong>Warzone</strong> shops both go from <strong>10 → 20 Orbs a week</strong>, and <strong>raid bosses now pay 1–3 Orbs by rarity</strong> with <strong>+1 to whoever dealt the most damage</strong>, capped at 15 a week. Raids were the last major group activity minting nothing. Buying Orbs with coins runs at <strong>25,000 coins each, 15 a day</strong> — the grant faucets carry the bulk of the new income deliberately, because any coin price low enough to buy a month of Orbs would make coins worthless for everything else they pay for.' },
      { type: 'new', text: '🎯 <strong>Name the 5★ you’re chasing — and pity now survives a rotation.</strong> On a group banner you can pick which featured legendary you want, and a 5★ award lands on that one instead of rolling across the five to eight members. The <strong>0.2% base rate, the 205/250 pity ramp and the 50/50 are all untouched</strong> — a target changes <em>which</em> 5★ you get, never how often. Separately, and worse: pity was keyed per banner, so <strong>every rotation stranded your counter</strong> — 180 pulls into one banner went to zero the moment the next opened, while the rates panel promised the opposite. All rotation banners now share one pity pool, existing counters were folded together taking the best of each, and the 50/50 guarantee carries too.' },
      { type: 'fixed', text: '💰 <strong>An Area Zero bounty was a money printer.</strong> Reported by staff: put 100k on someone, kill them yourself, and walk away with 150k. Bounties are funded by players at face value but were paid out through the <strong>server-reward door</strong>, which applies your donator coin boost — so every place-then-claim cycle minted your rank percentage out of nothing, as fast as two accounts could trade kills. The pot now leaves through two doors: <strong>the half other players funded pays unboosted</strong>, and the spree/hunt bounty the server minted itself still pays boosted, because the boost is correct for that half. A normal claim pays exactly the headline number it always did.' },
      { type: 'improved', text: '🗡️ <strong>The biggest dungeon bosses could never land a hit — and now they can.</strong> Eight separate pursue-and-melee loops measured reach <strong>centre to centre</strong> against a constant tuned for a player-sized mob, while scripted bosses spawn at 1.8–2.8× scale and Cobblemon scales the hitbox with the model. The largest ones had a body wider than their own reach — collision held you at the hitbox edge, already outside the range test. The <strong>Colossus and his Giants, the Warden, the Rayquaza pillar boss and the Sentinel</strong> were all melee-inert for the same reason, and it read as “they’re passive” because <em>your</em> reach is measured to the edge, so they were trivially hittable while physically unable to hit back. Reach is now measured from the body. ⚠️ <strong>This is a difficulty increase, not just a bug fix</strong> — Colossus in particular is a real fight for the first time, and a landed swing now carries knockback. Jester balloons throw you too.' },
      { type: 'new', text: '👥 <strong>Dungeon bosses scale with your party.</strong> Every scripted boss and its adds now run a headcount curve — <strong>0.67× solo, 1× duo, 1.5× trio, 2× for four</strong> — so a configured HP pool is the two-player number rather than an absolute. Headcount is a high-water mark that only rises, so tagging a boss with the clan and then soloing a shrunken pool doesn’t work, and a party that grows mid-fight grows the pool by the difference so damage already dealt stays dealt. The <strong>Jester now throws one balloon per fighter</strong> instead of one for the whole party — three of a four-stack could previously ignore the mechanic entirely.' },
      { type: 'fixed', text: '💍 <strong>A dungeon death put your armour in the body and dropped your rings at the boss.</strong> The corpse system exists so a dungeon death costs you nothing, but it only ever knew about vanilla slots — equipped accessories live in the accessories mod’s own containers, so they were never snapshotted and never cleared, and that mod’s death handler scattered them where you fell. Reported after an <strong>Omni Ring</strong> was lost. Accessories are now stripped into the corpse in the window before they can drop, and come back through the same Recovered Gear delivery as everything else.' },
      { type: 'fixed', text: '🚪 <strong>Adding an area to a boss-rush dungeon sealed its finale permanently.</strong> Holding all four keys, every hit on the final boss still answered “Sealed — clear the dungeon’s objectives first.” The damage gate was checking per-player <em>area</em> keys while boss-rush runs earn <em>shared run slots</em> — two different currencies — and nothing on a boss-rush run can grant an area key past the first, so the second area minted a requirement with no issuer. Deterministic and permanent, not a rare race. The gate now defers to the same key check the boss fight itself runs, so the two can no longer disagree. <strong>Ender Palace would have failed identically</strong> the first time anyone reached its finale.' },
      { type: 'fixed', text: '🏟️ <strong>Bosses teleporting to nowhere, arenas bouncing you mid-fight, and a spawn leak nobody reported.</strong> Three separate dungeon faults: a boss slot whose arena was never configured read as <code>0,0,0</code> — <strong>world origin</strong> — so regigigas and rayquaza were being flung hundreds of blocks the moment they moved; an unconfigured arena is now left alone instead. The soft band inside every room seal applied an inward shove <strong>with an upward hop, every tick</strong>, so fighting near the rim meant being bounced continuously; it now only pushes someone actually moving outward, with no hop. And a boss-rush run was quietly spawning <strong>an L100 alpha every four seconds into an unloaded chunk</strong> — 145 of them in ten minutes — because the keep-alive count can only see loaded chunks and kept topping up a marker 600 blocks from where the party was standing.' },
      { type: 'improved', text: '🌋 <strong>Magma Palace has PvP on too.</strong> The 27 August note said it was peaceful; as of now it is not — <strong>both open dungeons are PvP zones</strong>. Solforge Nexus (INSANE, 8 badges, Ace rank, 4 keys) and Magma Palace (HARD, 6 badges, 4 keys) can each be invaded by another party. Ender Palace is still being built. And <strong>friendly fire is off between party members</strong> in all of them — the spec was always “other parties can sabotage your run”, but the gate keyed on the arena alone, so a teammate could knock you into the fire mid-boss. Both the melee and the arrow/potion path refuse a same-party hit now; a player from a different party in the same room is still hostile.' },
      { type: 'fixed', text: '🏆 <strong>A Battle Tower run survives a client crash.</strong> Crash on floor 12 and you came back on floor 1 — a mid-battle disconnect ended the run, while a between-floors one already preserved it. It could not simply be switched on, because the opponent is generated fresh at every battle start: preserving the run alone would have re-opened the <code>/endbattle</code> re-roll closed last week, and made pulling the plug <em>strictly better</em> than a command. So the trainer is <strong>pinned to a seed stored on the run</strong> — a resumed floor regenerates the identical fight, never a new one — and it is allowed <strong>once per run</strong>. <code>/endbattle</code> and forfeit still end the run immediately.' },
      { type: 'fixed', text: '🥚 <strong>Regional forms breed true without an Everstone, and a bred Pokémon’s ability updates when it evolves.</strong> Breeding a Galar Slowpoke gave a Kanto Slowpoke: form inheritance sat entirely behind an Everstone check, so with no Everstone held the whole block was skipped and the baby hatched base form. That was Gen-7 rules on a Gen-9 server — mainline dropped the Everstone requirement from SwSh onward. The species-donating parent passes the form now, and <strong>an Everstone still wins when one is held</strong>. Separately, every bred Pokémon’s ability was <em>frozen for life</em>: the hatch pinned it as “forced”, and a forced ability is never re-resolved on evolution — so a bred Darumaka kept Hustle as a Darmanitan, and a bred Trapinch kept Hyper Cutter as a Flygon. Abilities now carry across evolution properly, <strong>Hidden Abilities included</strong>.' },
      { type: 'new', text: '🐣 <strong>A ranch holds three eggs, not one.</strong> Asked for as a paid <code>/passive</code> upgrade; shipped free for everyone instead — the egg trays were always built for seven slots, and the only thing holding a ranch to one egg was a config number. Also fixed: <strong>sneaking with an empty hand opened the vanilla pasture screen</strong>, so a pasture behaved as a ranch and a vanilla pasture at once. Don’t park Pokémon through that screen — adopting the ranch releases anything tethered in one.' },
      { type: 'fixed', text: '⚡ <strong>Mega evolving a Hidden Ability Pokémon and reverting stripped the HA — and it was our own protection doing it.</strong> The sweep that pins a Hidden Ability so it survives a save also <em>un-pins</em> any Pokémon whose form lists the same ability in both the regular and hidden slot — a correct rule, written for Ogerpon masks. But it read the form the Pokémon was wearing <em>right now</em>, and <strong>all twelve mega forms that declare abilities duplicate them across both slots</strong>. So every mega evolution outside battle looked exactly like an Ogerpon mask and had its pin stripped, permanently. It now tests the species’ <em>standard</em> form. ⚠️ The watcher we shipped to catch this was blind for the same reason — five days of zero alerts was never evidence it wasn’t happening.' },
      { type: 'new', text: '🏠 <strong>Returnee’s Quest — come back after two weeks and get paid for five days.</strong> Been away <strong>14+ days</strong>? <code>/returnee</code> pays a step a day for five days, one every 20 hours — coins, keys and a Battle Pass level, weighted toward catching up rather than power. Three gates keep it from being a reason to <em>take</em> a break: you must have been <strong>Ace rank with 10 hours played before the absence</strong>, it pays across five separate days so one login collects a fifth, and there is a <strong>60-day cooldown</strong> between runs.' },
      { type: 'new', text: '⛏️ <strong>Permanent Haste in <code>/passive</code>, and donator ranks finally do something at Guardian.</strong> Haste I / II / III at 300k / 600k / 1.2M coins, or 1,200 / 2,400 / 4,800 Tokens. And each donator tier you have reached now raises your <strong>combined passive cap by one</strong> at Explorer and Guardian — taking a base 3 to 4, then 5. Guardian was on that list deliberately: it was the rung that granted no new command at all. This raises the ceiling; it grants no tiers, skips no content and sells no power — you still buy every passive at full price.' },
      { type: 'fixed', text: '🎲 <strong>Marking a Bingo cell paid nothing — twelve of a card’s sixteen catches were worth zero.</strong> Nine per-cell reward values sat in the config and <strong>not one of them had a single caller anywhere in the codebase</strong>; only the fourth cell of a row registered anything, through the row bonus. The grind felt unrewarded because it was. A marked cell now pays <strong>8,000 Coins + 1 Token</strong> the moment you catch it, named on the same chat line as the mark — a full card moves from 600,000 to about 728,000 coins, with the extra paid as you play rather than in four lumps. Separately, a completed <strong>row was paying 1 Legend Energy instead of 20</strong>, and a full card 10 instead of 150: the live values had drifted from the intended ones with nothing recording why. Both restored.' },
      { type: 'fixed', text: '🔮 <strong><code>/legend</code>’s Training row could never move, and the bar now says what it cannot give you.</strong> Training’s energy cap was <strong>1,250,000</strong> where every other category sits between 150 and 1,500 — 833× its peers — so the row rendered <code>+0.0%</code> and a bar that never visibly moved, no matter how much Training you did. It reads as a <code>_000</code> typo and is now <strong>1,250</strong>. The screen also states outright that <strong>box legendaries never come from the bar</strong> — a player lost two weeks hunting a Zamazenta the bar structurally could not give them — and it names the route that does work: a <strong>Legendary Core</strong> can still roll them. And when a cap or the daily budget swallows an energy grant, we no longer announce “+20 Legend Energy” over a bar that did not move.' },
      { type: 'new', text: '🎰 <strong>Every <code>/legend</code> spin now costs 10 Orbs.</strong> The bar was free to spend, so the only thing between a player and a personal legendary was time. The fill still decides the <em>odds</em> — 20%, 50% or a full 100% — the Orbs buy the spin itself. Charged only once the spin is committed, and <strong>refunded with your bar if the legendary cannot materialise</strong>. A genuine miss keeps them, and the message says so rather than leaving you to work it out.' },
      { type: 'fixed', text: '📜 <strong>SolForge titles render again.</strong> The Archaeologist kept selling twelve SolForge titles for Sunken Relics — granting the permission, taking the relics — while <code>/title</code> draws from a registry those titles had been <em>pruned</em> from since June. Relics spent, permission real, title invisible; one player lost <strong>60+ Sunken Relics</strong> across two purchases. They are re-seeded as <strong>prestige</strong> titles, which is this engine’s word for “earned, never sold”, so they render and can never reappear in the title shop. The Archaeologist now reads that same registry before it will charge anyone, so a title the game cannot show can no longer be sold. <strong>11 of 12 are claimable on live.</strong>' },
      { type: 'fixed', text: '🛡️ <strong>An op could kill you in spawn, and you could not respawn.</strong> The staff PvP bypass ran <em>before</em> every world and zone check, so it reached into protected spawn — where nobody else can hit you and the victim has no recovery. It now falls through to the same rules as everyone else when the victim is standing somewhere protected, rather than refusing outright, which would have locked staff out of Boss Rush PvP entirely. Every legitimate staff PvP surface still works. ⚠️ The death-lock itself is still unexplained; this closes the route that produced it.' },
      { type: 'fixed', text: '🗺️ <strong>3,443 stray armor stands were making the old spawn unplayable.</strong> A leaderboard hologram is eleven invisible armor stands, and both of the paths that remove one <strong>can only see loaded chunks</strong> — so for a pillar nobody had loaded, every 300-second refresh silently failed to remove the old one and spawned eleven more on top. That is about 12,700 new entities a day, saved into the region file and surviving restarts. One pillar was carrying <strong>191 duplicate copies of itself</strong>, and players walking into that area reported <strong>3 fps</strong>. Holograms no longer spawn into an unloaded chunk, and staff have a sweep command for the backlog.' },
      { type: 'fixed', text: '🔗 <strong>The Creation Chain could be placed as a block — and then it was gone.</strong> The Chain’s carrier item is <code>minecraft:chain</code>, a block item, and its right-click handler only ever runs for a click into <em>air</em>. Aim at a block face and vanilla placed it first: the stack decremented, a plain chain went into the world, and the relic rode away on an item that no longer existed. Breaking the block back gives an ordinary chain. Three were lost. Placement is now refused outright rather than treated as a use — a sneaking right-click forges the Azure Flute and consumes the Chain, so guessing at an ambiguous click would trade a silent loss for an accidental irreversible spend. The Charged Star and the Azure Flute were never affected.' },
      { type: 'fixed', text: '👊 <strong>Iron Hands fought the opening of every raid on its natural learnset — Detect included.</strong> Third pass at this report, and the cause was the baseline: a raid starts at <strong>phase 0</strong>, the phase-moveset lookup is 1-based, so at phase 0 it returned an empty list — which means “no override”, which for a boss with no configured moves means <strong>whatever Cobblemon generates</strong>. Awakening is applied once, when the battle is built, so every player who engaged before the boss dropped below 75% HP fought that roster for their entire fight. In a shared-HP raid that is the whole opening. The baseline now uses phase 1’s authored moveset as its floor; the escalation at 50% and 25% is unchanged.' },
      { type: 'improved', text: '⚒️ <strong>Skills: netherite gates lowered and the curve cut by about 2.5×, with past grinding re-credited.</strong> A full netherite kit needed <strong>32 attribute points</strong> against a server median of <strong>2</strong> — the entire p50–p90 band sat under the gate, so it paced nobody. Netherite armour is now <strong>Vitality 10</strong>, sword and axe <strong>Strength 10</strong>, pickaxe, shovel and hoe <strong>Strength 8</strong>. One attribute point by mining alone drops from roughly 12,300 blocks to 4,800 — about six hours of grinding down to two and a half. <strong>Every stored profile was re-levelled from its lifetime XP under the new curve</strong>, so the hours you already put in count; the pass only ever raises a level, never lowers one.' },
      { type: 'fixed', text: '🏷️ <strong>Warzone was selling 750,000-coin Steal Protection against a mechanic that no longer exists.</strong> Losing a Warzone battle has not taken your Pokémon for two months, so the insurance protected against nothing. It is off the shop. Also in the Warzone: <strong>dens stopped spawning on rooftops</strong>, flight is blocked inside the zone, and five surfaces that still advertised the legacy flat 25 Warzone Points now quote what you actually earn.' },
      { type: 'fixed', text: '⚔️ <strong>Gym and PvP battles that wedged forever on a forced switch.</strong> When Showdown asks for a <strong>switch</strong> — a KO, Roar, Whirlwind, U-turn, an Eject Button — the recovery path was submitting a <em>move</em>, which cannot satisfy that request, so the turn never advanced and the battle hung permanently. A doubles gym where one side has fewer healthy Pokémon than slots to fill hit it every single time. All three copies of that code now answer with the response the game actually asked for. ⚠️ Not every gym wedge is this one — the remaining cases are still open.' },
      { type: 'improved', text: '📋 <strong>Ranked banlists, and a report we could not answer.</strong> Four species banned in singles were legal in doubles while doubles already banned their <em>weaker</em> forms — Necrozma-Ultra, Terapagos-Stellar, Marshadow and Spectrier are now banned in doubles too (53 → 57). Aurelion and Crythian Garchomp are banned in NatDex OU, and the custom-mon ban that only ever covered singles now covers both. A “banned mon in ranked” report also could not be answered at all, because <strong>nothing recorded which of the three ranked queues the player joined</strong> — and OU enforces species bans while Ubers and AG deliberately do not. The queue logs it now.' },
      { type: 'fixed', text: '🛒 <strong>The shop refused sells over an empty lore, and <code>/checkspawn</code> charged in silence.</strong> “Your Exp. Share carries extra item data, so it doesn’t match the listing” — about a stack the server had itself measured as clean. The catalogue entry carried a lore component with <strong>zero lines</strong> and the player’s stack had none at all, which the game treats as different; three earlier passes went hunting for a mod “decorating” the listing that never existed. Components carrying no information are now ignored, which clears every affected item at once. And <code>/checkspawn</code> printed its price <em>only when you couldn’t afford it</em>, so the only players who ever learned it costs tokens were the broke ones — someone lost about 3,000 tokens across three lookups they believed were free. It says what it took now, every time. The price is unchanged.' },
      { type: 'fixed', text: '🗿 <strong>Area Zero: your overflow goes to <code>/mail</code>, and the cap takes the spare rather than the totem in your hand.</strong> The item cap has to strip overflow in place — ejecting an over-cap player was being used as a free, safe exit — but it dropped it at your feet in an open-PvP zone, so a supply drop you had earned became loot for whoever was standing nearby. It is mailed now, with the ground drop kept as a fallback. Worse, and reported within hours: the sweep walked inventory slots in an order that puts the <strong>offhand last</strong>, so at a totem cap of 1 it kept the backpack copy and took the one you were <em>holding</em>. It sweeps equipped-first now — what you are holding is what you keep.' },
      { type: 'fixed', text: '📄 <strong>Paradox contracts could not be finished in Area Zero, and a weather vote stopped at the overworld border.</strong> Killing paradoxes in the sphere credited <code>/contracts</code> nothing — the code skipped them to avoid double-counting a wild paradox KO, which is true in the open world and false in Area Zero, where bosses run an HP pool and are caught rather than KO’d. That made <code>paradox_kills</code> unachievable in the one place people hunt paradoxes. And a <code>/weather</code> vote applied to the overworld only, so a vote won and paid for from the <strong>resource world</strong> changed nothing where the voter was standing. Weather now reaches every overworld-like world, minus the scripted ones whose atmosphere is authored content.' },
      { type: 'improved', text: '🧪 <strong>The Contract Board guarantee is visible before you lose, and there is a new Cloning Chamber.</strong> Contracts <em>are</em> guaranteed — 15 points of pity per failed attempt means a standard legend is certain on attempt 3 and a box art on attempt 4 — but both shop surfaces hid that line until after your first failure, so players read a guaranteed purchase as a flat 70% gamble and priced their Orbs accordingly. A 110-message thread asked for a feature that had shipped long ago, because the feature never said so. Both tiles show the ladder up front now. New in the Paradox Synthesizer: <strong>sacrifice a Mew, pay 200 Orbs, 25% for a wild Lv 70 Mewtwo</strong> — the first craft in there that can fail, and a losing roll is a completed attempt.' },
      { type: 'fixed', text: '🗃️ <strong><code>/vaultsee</code> could only ever see page 1, and staff edits were fighting the owner’s own vault.</strong> The command had no page argument, so every past “their vault is clean” only ever meant page one — and for donator tiers that start at ten pages, that is exactly the accounts most likely to appear in a dupe or scam claim. It reaches every page now, on offline players too. Both vault screens also write their whole snapshot back on every click without re-reading, so a staff edit and the owner’s open vault raced: the item came back — or, unreported and worse, the owner’s deposit was destroyed. One page can now be open in one place at a time.' },
      { type: 'improved', text: '🔈 <strong>Smaller things.</strong> The profanity filter <strong>muted a player for an hour over a one-key typo of “good luck”</strong>; phrase-shaped exceptions now exist, so the real slur stays blocked. <code>/ascwt ambush off</code> silences your own roadside encounters without nerfing them for everyone else. The Resource World <code>/rtp</code> button finally warns that builds there do not survive a season reset. Dungeons show <strong>proper names</strong> instead of ids like <code>solforge_nexus</code>. Battle Tower shop tiles that were blank — 16 of 59, and exactly the ones people ask about — carry descriptions. And a conceded friendly duel no longer counts toward a ranked Battle Pass quest.' },
    ],
  },
  {
    date: '2026-08-27',
    tag: 'Patched',
    title: 'Dungeons become a weekly run, Boss Rush turns hostile, and the raid watchdog stops cancelling fights you were winning',
    changes: [
      { type: 'new', text: '🏰 <strong>Dungeons are a weekly run now, not a daily grind.</strong> The rank-scaled daily key allowance is gone. Everyone — every rank — gets <strong>3 runs a week</strong>, and the daily sub-cap is switched off entirely, because with only three runs in a week it was a second refusal message for the same wall. Out of runs, <strong>Gems buy one back</strong> with <code>/dungeon attempts buy</code> at <strong>100 → 200 → 400</strong> Gems, up to 3 buy-backs a week. A bought run is added as extra allowance rather than rubbing out one you already used, so the meter stays honest: <code>2/3 used · +1 bought</code>. The Gems come out before the run goes in, so a failure can never mint a free one, and a buy is refused outright while you still have free runs left rather than quietly burning Gems on allowance you already had.' },
      { type: 'new', text: '🔑 <strong>A clear no longer drops a SolForge Crate Key — the weekly quest board pays them instead.</strong> Key income used to scale with how many runs you could fit into a day, which at 3 runs a week with buy-backs on sale would have made crate keys indirectly purchasable with Gems. Two weekly objectives now carry the entire supply: <strong>clear 1 dungeon → 1 Orb + 1 key</strong>, <strong>clear all 3 → 3 Orbs + 2 keys</strong>. Three keys for a full week, and the same three whether you burn your runs in one night or spread them out. Grade still drives coins, tokens, loot and the SolForge <em>part</em> roll — it is only the crate key that moved. Keys earned while you are offline are banked, not dropped on the floor.' },
      { type: 'new', text: '⚔️ <strong>Boss Rush is a PvP zone, and the Solforge Nexus is live with it on.</strong> Another party can walk into the dungeon and sabotage your run — that is the point of it. Both fighters have to be inside the same dungeon, so an arrow from outside the sphere still bounces and two adjacent dungeons never merge into one arena. A PvP kill <strong>spends a dungeon life</strong> like any other death, and your corpse stays owner-locked, so nobody loots the player they just killed: the sabotage is the lost life and the lost time, not your kit. <strong>Nobody finds out by dying</strong> — the entry banner prints <code>⚔ PvP IS ENABLED HERE</code> before the run starts and both dungeon browsers carry the warning on the tile. <strong>Magma Palace is peaceful</strong>; the Nexus is not.' },
      { type: 'new', text: '🌋 <strong>Magma Palace is open.</strong> A second dungeon, <strong>HARD</strong> against the Nexus’s INSANE, four keys to the final chamber, and no PvP. Ender Palace is still being built.' },
      { type: 'fixed', text: '🔒 <strong>The Solforge Nexus could never have had more than three keys, and one whole key type could never be earned.</strong> The slot range on every key command was hard-coded 1–3, so slots 4 and 5 were literally untypable — and no key could be satisfied by a <em>scripted</em> arena boss, because the seven authored bosses (Wraith, Colossus, Artificer…) reported their defeat down a path that never touched the key manager. A dungeon whose mid-run content <strong>is</strong> its gate bosses therefore had no way to turn one into a key. Both fixed: the Nexus now runs <strong>four keys before the final chamber</strong>, two of them from bosses. Five keys also overran the vanilla sidebar and pushed the <code>⛩ FINAL CHAMBER</code> row — the one line that tells you whether the run is finishable — off the bottom of the screen; the panel now squeezes cheapest-loss-first, and the chamber row and the key you are currently walking to always survive.' },
      { type: 'improved', text: '🍎 <strong>SolForge armor stays legal in Area Zero. The consumables get capped instead.</strong> A ban shipped on the 24th and was pulled the same day: the suggestion thread met in the middle and it was not the ban. Area Zero fights are decided by whoever runs out of heals last — unbreakable armor was one way to never lose that race, but capping the heals attacks the race itself without taking a paid item away from the people who bought it. Carrying into the sphere is now capped at <strong>16 Golden Apples, 2 Enchanted Golden Apples, 2 Totems of Undying and 16 Ender Pearls</strong>. Both sides of that thread signed off on these numbers.' },
      { type: 'fixed', text: '⚡ <strong>Killing Alphas and Paradox Pokémon in Area Zero credited nothing to <code>/legend</code> — and never could have.</strong> That category was granted from exactly one event, a Cobblemon battle victory, and <strong>Area Zero never produces one</strong>: ambient specials die as entity deaths from direct damage, and bosses die by having a shared HP pool drained. No battle is involved either way. The report came with its own proof — a Paradox kill that banked <strong>100,000 coins and 10,000 bounty in the same second, and zero Legend energy</strong>. Worse, the <code>/legend</code> screen named Area Zero as “the densest source” for that exact category. Both kill routes now credit the bar, the boss route carries its tier so an Alpha, a Paradox and a Legendary each land in the right category, and the screen’s copy is true rather than deleted.' },
      { type: 'fixed', text: '🎁 <strong>Catching a raid-den boss counted for nothing across three more systems.</strong> Den catches did not advance a <strong>Battle Pass “catch N” quest</strong>, did not build a <strong>Catch Combo</strong> (so none of the extra shiny rolls the combo exists to grant), and did not credit a <strong>DexQuest research task</strong> — you could catch the exact target species in a den and watch the task sit at 0. The den mod hands the Pokémon straight into your party without ever firing the capture event everything downstream listens for, and two existing bridges for this problem covered neither. All three now credit through the same shared path a Poké Ball catch uses, so a den catch is worth exactly what a normal catch is worth — and no more, because the two entry points are mutually exclusive by construction.' },
      { type: 'fixed', text: '🐉 <strong>The raid stall watchdog cancelled 57 battles that were about to be won.</strong> In a single ten-hour boot it force-cleared 64 raid battles, and <strong>57 of those players logged a win within two minutes</strong> — they were told “your battle timed out, use <code>/ascraid battle</code> to try again” in the middle of a fight they were winning, and re-queued out of it. The watchdog was asking “has this battle run too long?” of a field that records when the <em>previous</em> battle <em>ended</em>, so for a fight in progress it read either zero or a stale timestamp and went true within seconds of the first turn. It now reads a stamp written when the battle actually starts.' },
      { type: 'fixed', text: '🍬 <strong>The “-Def IV Candy” from a raid was a -HP candy.</strong> Two rows of the reward table were paired wrong — the pairing English suggests rather than the one Cobblemon uses — so the chat line and the item disagreed on <code>brittle_candy</code> and <code>sickly_candy</code>. The other ten were checked one by one against the live Cobblemon jar and are correct. Fixing the table alone would have reached nobody, because those labels were already written into all <strong>41 live boss files</strong> and the stored value wins, so the labels are repaired in place at load — text only, never a command, a chance or an item, and any label an admin renamed by hand is left alone.' },
      { type: 'new', text: '🏆 <strong><code>/ascbt unstuck</code> finally exists.</strong> It was described as working in three separate places in our own source and had <strong>never been registered as a command</strong>. That became urgent the moment <code>/endbattle</code> stopped handing out free floor re-rolls, because <code>/endbattle</code> was the only lever a wedged player had left — closing the exploit removed the recovery path. <code>/ascbt unstuck</code> force-ends the stuck battle and <strong>keeps your run</strong>: same floor, same party state. It is gated on the battle being at least <strong>90 seconds old</strong>, and that number is the whole anti-exploit — a genuine wedge lasts minutes, so it never obstructs a real one, while anyone farming re-rolls waits 90 seconds for a different trainer on the same floor carrying the same HP and PP. That is a worse deal than playing the floor.' },
      { type: 'fixed', text: '🔁 <strong><code>/endbattle</code> was a free Battle Tower re-roll.</strong> Use it mid-fight and you could take a fresh trainer on the floor you were already on, indefinitely — one helper was dropping the in-battle flag without ending the run, and every guard enforcing the one-shot gauntlet rule was keyed on that same flag, so a single call disarmed all three. The log had been carrying it plainly: one boot showed <strong>92 floor battles, 46 of them inside fifteen minutes at three-to-five second intervals, and not one run-end line all boot</strong>, with the opponents jumping around instead of climbing. Leaving a floor battle now ends the run the way it always should have. <strong>Nothing is being clawed back from anyone who used it</strong> — it was a live command doing what it appeared to do.' },
      { type: 'fixed', text: '🐄 <strong>The Ranch Upgrade has never once been visible in <code>/bt shop</code>.</strong> One character: the icon was registered under <code>ascbreeding:</code> and the item exists as <code>asc-breeding:</code>, with the hyphen. The lookup returned nothing, the entry was silently hidden from the shop on every boot, and so the thing a suggestion thread asked for was <strong>announced as shipped at 2,000 Tokens on the 18th and no player could ever see it</strong>. Nobody was short-changed — only the icon lookup was wrong — but there was no way to reach it. Fixed, with a migration, since the bad id was already written into the live shop file and would have outlived a corrected default forever.' },
      { type: 'fixed', text: '🗳 <strong>Voting offline and logging in later lost the reward.</strong> Delivery emptied the queue and saved it to disk <em>before</em> paying out, and it ran at a point in the join sequence where the reward commands could not resolve the player yet — so the vote was consumed, the reward silently did nothing, and the failure was reported to a silenced source and never reached the log. That is why it went unreported for so long: from the server’s side it looked like a clean delivery. <strong>40+ banked votes were sitting in the queue</strong> when this was reported. Delivery now waits until you are properly in the world, retries a join that is still settling, and <strong>a vote is removed only once it has actually been paid</strong>. Votes cast under a site username that is not your exact IGN were filed somewhere you could never reach — <code>Tamashi</code> waiting for <code>Tamashi_Rei</code>, <code>tippearies67</code> for <code>tipperaries67</code> — and staff can now find and release those.' },
      { type: 'fixed', text: '🧪 <strong>Every Repel bought from <code>/shop</code> was a plain glass bottle, and always had been.</strong> Buy one, get an empty bottle; right-click does nothing; <code>/repel</code> insists nothing is active. All three symptoms are one fault: a Repel’s entire identity is the data tag, name and lore written on top of a vanilla bottle, and the shop had stored all three tiers stripped of every one of them — byte-identical bare bottles. So <code>/repel</code> was correctly reporting an accurate absence, and the “bought air” guard could not catch it because the stack was not empty; only the identity on top was gone. It went unreported for weeks because a bottle that does nothing reads as user error. The shop now builds those three entries from code rather than depending on a file round-trip at all.' },
      { type: 'fixed', text: '⛏ <strong>Mining’s Motherlode perk was a coin printer.</strong> It returned a copy of a block’s loot while you kept the original, on <em>any</em> pickaxe-mineable block — so every place-then-break cycle multiplied your stock. On cobblestone that is a curiosity; on a placeable block the shop buys back it is a compounding faucet. One player minted roughly <strong>1,061 Deoxys Meteorites in a single session — about 10.6M coins of fabricated value</strong>. Motherlode is now restricted to <strong>ores only</strong> (plus Ancient Debris, which carries no ore tag in vanilla and would otherwise have been an unannounced nerf to the main reason people level Mining). Timber, Archaeology and Green Thumb are unchanged.' },
      { type: 'fixed', text: '🥊 <strong>There was no <code>/pvp</code> way out of an Elite Four battle.</strong> <code>/pvp forfeit</code> could not see a ladder bout at all — it searched the player-versus-player match list, and Elite Four, Champion and ranked ladder bouts live somewhere else entirely — so it answered “You’re not in a PvP battle” to someone plainly in one. Forfeit now covers ladder and AI bouts, and scores them with the same rules a disconnect uses rather than inventing new ones: a bout that never reached turn 1 is a genuine freeze and refunds the attempt, and a bout that was being played is a loss with the fee consumed.' },
      { type: 'new', text: '🛡 <strong><code>/ascclaim pvp on</code> — switch PvP on inside your own claim.</strong> Area Zero was the only place two players could hit each other, which is no use at all for sparring or checking whether a piece of Forge gear does what it says. Stand in your claim, run it, and any two players <strong>both inside that claim</strong> can fight while the server stays PvP-off everywhere else. Two things worth knowing before you flip it: it is a <strong>whole-claim switch, not a per-player grant</strong> — it applies to you too, and it cannot be scoped to your Co-Owner group no matter what that line in the Flan config looks like — and only the claim owner can change it.' },
      { type: 'fixed', text: '🐲 <strong>Rayevoir has been removed.</strong> The Rayquaza–Gardevoir fusion could Mega Evolve into a form with <strong>865 BST against Mega Rayquaza’s 780</strong>, while keeping Dragon/Fairy typing (no 4× Ice weakness, Fairy STAB) and a weather-lock ability — because to the game it <em>is</em> a Rayquaza, and nothing downstream re-checked the fusion. Both forms are now stripped at startup. <strong>Nothing is deleted from anyone’s box</strong>: a Pokémon carrying it resolves to an ordinary Rayquaza from that moment on.' },
      { type: 'fixed', text: '🎒 <strong>Switching the event world on emptied the players who were already standing in it.</strong> Enabling the sandbox ran the code meant for a player <em>joining</em> it, which flushed the inventory they were carrying — ordinary main-world items, from before the sandbox existed — into an event profile, and the first time they walked out they arrived in the overworld empty-handed with their belongings sealed in a profile only visible from inside. Nothing was deleted at that point, but it is indistinguishable from deletion to the player, and the recovery made it worse: with people reporting mass loss, event profiles were hand-cleared, which destroyed exactly the items they were missing. Enabling now flushes what you are carrying to your <strong>normal</strong> inventory, hands you the event profile immediately, and <strong>tells you in the world what just happened</strong>. Separately, <code>/ascwt nocommand</code> had never blocked a single command — a world typed without its namespace could never match, while the list rendered the bad entry straight back so the blocklist read as active. Events were run believing <code>/fly</code>, <code>/tpa</code> and <code>/speed</code> were off. Fixed across all 21 world settings, with a one-shot repair for entries already on disk.' },
      { type: 'fixed', text: '🏷 <strong>NPC nametag colours have been inert since they shipped.</strong> Two names were being set per NPC and the wrong one reached players, so colour codes rendered literally — <code>&amp;6Solis</code> rather than a gold <em>Solis</em> — and <code>/ascnpc setcolor</code>, including rainbow and the auto palette, has done nothing since v2.9.0. The feature read as working because an uncoloured nametag looks like a plain nametag.' },
      { type: 'improved', text: '🔐 <strong>Staff can whitelist a player through the alt gate by name, not just by address.</strong> The old exemption pinned the address a player was last seen on, so it stopped working the moment their IP changed and re-blocked everyone in the household on the new lease — which is what three tickets on the same day were: <em>“my brother had got us both verified but our ip’s changed”</em>. The gate now takes a username, checks it at every login, survives a new address, can be set before that player has ever connected, and — unlike the address exemption — does not switch alt protection off for everyone else on the same line.' },
      { type: 'improved', text: '🏅 <strong>Where we are with gym battles that refuse to start.</strong> Twelve releases went into this in five days and it is not closed, so rather than claim it is: the battle engine intermittently declines a gym battle, and both the decline and the recovery have now been instrumented end to end — the refusal names itself, a dead-on-arrival battle leaves evidence, and a parked dispatch is asked why it is parked. What the last boot proved is that the decline is <strong>transient</strong>, clearing on its own in 30 to 114 seconds, which means the immediate retry we shipped fires far too early to help. That is the next fix. In the meantime a gym that will not start is worth re-trying after a minute rather than repeatedly in the same breath. Two real fixes did land alongside the diagnosis: a challenger was being refused for one forme-changing ability while the leader was protected against five, and the ability gate now covers the same set on both sides.' },
    ],
  },
  {
    date: '2026-08-22',
    tag: 'Patched',
    title: 'Area Zero prices your head, gyms scale instead of refusing you, and the job board pays what it says',
    changes: [
      { type: 'new', text: '⚔️ <strong>Farming Area Zero now puts a price on your own head.</strong> Clearing the zone used to be free and completely invisible — you banked 50k–300k a boss and nobody ever knew you were in there. <strong>10% of every boss payout you bank now lands on you as a bounty</strong>: a 100k Paradox defeat prices you at <strong>10,000</strong>, a 300k Legendary at <strong>30,000</strong>. It is read off the coins you were actually paid, so it scales with your damage share and halves in BLUE mode along with the reward. Wild alphas and paradoxes pay no coins, so those use a flat tier instead — alpha 5,000, paradox 10,000, legendary 20,000, and an alpha legendary pays both. Cross <strong>5,000</strong> and you are WANTED server-wide; 25k, 50k, 100k and 250k each fire a “their price is climbing” broadcast, and it caps at <strong>250,000</strong>. <strong>It survives a logout and a restart</strong>, and dying to a boss or the environment does not wipe it — otherwise the answer to “someone put a price on me” would just be <code>/quit</code>. Walk into the sphere carrying a pot and the whole server is told, with your live board rank.' },
      { type: 'improved', text: '🏅 <strong>Gyms scale your team down for the fight instead of turning you away at the door.</strong> Three separate suggestion threads in ten days landed on the same complaint: everything else on this server is played at Lv 100, so a cap that <em>rejects</em> an over-tier party forces you to build and carry a second team that exists only for gyms — and new players only found out when they got bounced. Every party member above the seat’s tier is now set to that level for the battle and <strong>put back exactly as it was afterwards</strong>. EVs, IVs, nature, ability, held item and moves all carry in untouched, so a trained mon still beats an untrained one at the same level — the cap is on <em>level</em>, not on investment. It only ever scales <strong>down</strong>: a mon below the tier is left alone rather than handed free levels. It applies to player-held gyms on both sides too. ⚠️ <strong>Legendaries and mythicals are now banned from gym teams</strong> — leave them in the PC or the challenge is refused.' },
      { type: 'fixed', text: '💼 <strong>The job board has been advertising 25,000 and paying 10,000 all season.</strong> A payout multiplier of <strong>0.4</strong> was applied when you claimed a quest, and every screen that shows you a quest rendered the reward <em>without</em> it — so the board overstated its own payout by <strong>2.5×</strong> for the entire season, and the “jobs cap at 75k/day” figure everyone was quoting was really 30k. Quest claims no longer take the multiplier, and the rewards are tuned directly instead so the board and the paycheck cannot drift apart again. <strong>And they went up:</strong> a daily now pays <strong>50,000</strong> (was 25,000) and a weekly <strong>150,000</strong> (was 125,000) across all 99 quests, still scaled by your job tier — so a Master daily pays 80k. A full 3-daily board is <strong>150,000/day</strong> at Apprentice, against the 30,000 that was actually landing before.' },
      { type: 'fixed', text: '🏆 <strong>A Battle Tower run interrupted by a disconnect could permanently destroy a Pokémon.</strong> Not misplace it into the PC — destroy it. It happened twice on live, and the log recorded it as “kept for retry” both times, which is why it read as a storage hiccup rather than a loss. The restore now runs on the server thread it is supposed to, and a run that cannot hand your team back holds it rather than dropping it. <strong>If you lost a Pokémon to an interrupted run, open a ticket</strong> — we would much rather sort it out with you.' },
      { type: 'fixed', text: '🔑 <strong>A password with a symbol in it could never be typed.</strong> <code>/login</code>, <code>/register</code> and <code>/changepassword</code> only ever accepted letters, digits and <code>_ . + -</code>. Anything else — <code>Pass@123</code>, an exclamation mark, a <code>!</code> or a <code>#</code> — stopped parsing at the symbol and <strong>the command never ran at all</strong>. Nothing reached the server log either, because the failure happens before the command is dispatched, so from our side there was simply no evidence: two tickets of players stuck at spawn were triaged as a wifi problem. All three commands now accept <strong>every character</strong>, and a password with a <em>space</em> in it is refused with a message that says so. No existing account is affected — <code>/register</code> had the same limit, so a symbol password could never have been set in the first place.' },
      { type: 'fixed', text: '🎯 <strong>A ball lost to a battle error is now given back.</strong> When you throw a ball, the capture is written to the battle engine — and if the battle has already been torn down by the time that write lands, the ball is gone, the Pokémon is not caught, and nothing tells you why. Four players hit it on a single boot. The exact ball you threw is now <strong>returned to your inventory with a message</strong> saying the throw was lost before it reached the engine. To be straight with you: <strong>this is compensation, not a cure</strong> — the teardown ordering behind it is Cobblemon’s and we cannot reorder it, so the bug still happens; it just stops costing you anything.' },
      { type: 'fixed', text: '📬 <strong>A full inventory was eating your mail.</strong> Claiming a reward with no room decoded the payload, marked the mail claimed, and then failed to give you the items — so the mail was gone and so were the rewards. A claim that cannot fit is now <strong>blocked before anything is consumed</strong>, and tells you to make room.' },
      { type: 'fixed', text: '🎁 <strong>Every raid reward was lost if you disconnected mid-raid — and the log said “delivered”.</strong> Rewards for a player who had dropped were queued for their return, and the queue was drained at a point in the join sequence that ran before the player was ready to receive anything. It reported success and delivered nothing, which is why this went unnoticed for two months. Pending rewards now wait until you are properly in the world.' },
      { type: 'fixed', text: '🌿 <strong>Bloom of Helios was an infinite crop faucet.</strong> The set’s harvest AOE was re-triggering itself — each replanted crop counted as a new harvest, which fired the AOE again — so one swing could cascade into <strong>36 procs</strong>, bounded only by how fast you could click. It was also destroying tall crops rather than harvesting them. Both closed.' },
      { type: 'fixed', text: '🏝 <strong>The Safari was deleting encounters nobody was standing next to.</strong> The cleanup sweep asked the world for each encounter and treated “not loaded right now” as “despawned”, so walking away from a spawn far enough for its chunk to unload marked it for deletion — including <strong>special encounters you had beaten but not yet been paid for</strong>. The sweep now checks whether the chunk is actually loaded before it decides anything is gone. We went back through the logs afterwards: every sweep since had only ever removed encounters nobody had engaged, so <strong>nothing was owed to anyone</strong>.' },
      { type: 'fixed', text: '🥚 <strong>Four separate breeding bugs, one of which stopped eggs hatching entirely.</strong> A species whose display name carries punctuation — <strong>Mime Jr.</strong>, <strong>Farfetch’d</strong>, <strong>Type: Null</strong> — produced an egg that retried forever and never hatched, because the name was stored with the punctuation and the lookup that reads it back <em>throws</em> rather than returning empty, which took every fallback below it out of reach. Separately, a <strong>regional-form baby was rolling its base form’s abilities and egg moves</strong> — an Alolan Vulpix could hatch with a Kantonian ability — and the 80/60% pass chances made it read as bad luck for months. Breaking a ranch also destroyed unspent <strong>Skip Hourglass</strong> time; it now hands the hourglasses back. And the ranch tells you when the egg is due, on both the panel and the chest menu.' },
      { type: 'new', text: '🧭 <strong>Dungeons tell you which way, not just how far.</strong> A tracker that says <code>95m</code> tells a lost player nothing about whether to turn around — and in the Solforge Nexus, whose bottom hall is at y-49 and hub at y124, a flat distance had people walking into the wall directly beneath the target. Every tracked objective now renders an <strong>arrow relative to where you are facing</strong>, with an up/down cue, and a <strong>particle trail</strong> leaves you toward it once a second. The keys block also only ever existed on one of the two run panels, so <strong>players without the client mod never saw it at all</strong> — both surfaces now carry everything. Boss-rush runs are also finishable again: the miniboss key could never be earned, and the finale could be walked straight into.' },
      { type: 'new', text: '📋 <strong><code>/survey</code> — tell us what Season 2 actually feels like, and get paid for it.</strong> 22 questions covering the reset, progression pace, the economy, what you have actually tried, stability, and where we should aim next. It pays <strong>1 Ranch Upgrade + 2,000 Tokens + 1 Master Ball</strong>, once per account. One question a screen, a Back button and a review page before you commit — nothing is submitted until you say so.' },
      { type: 'new', text: '♻️ <strong><code>/recycle</code> is back, and its value table maintains itself now.</strong> Recycle an unwanted Legendary or Mythical for either banked points or <strong>3 Orbs</strong>, chosen per Pokémon. The old table had not just gone stale — it had <em>inverted</em>: it was built from a Season 1 census, and Mew and Hoopa, now the two most-owned legendaries on the server, were still priced as rarities at <strong>8×</strong> their real worth (Virizion was 12× off). It now re-derives itself weekly from the live population using percentile bands, so it can never rot across a wipe again.' },
      { type: 'fixed', text: '🔄 <strong>A Pokémon stuck as a Mega, an Ultra Burst or a Dynamax size can fix itself.</strong> A battle that ended badly could leave a mon permanently transformed, or pinned at Dynamax scale — and the key that was meant to restore its size was reading the very value that had been poisoned, so using it re-applied the bug. Both are now repaired on login. Species and regional forms are untouched — there is no such thing as a legitimately permanent Mega. If a traded Pokémon still refuses to change form, <code>/pe unpin</code> clears the pin that is blocking it.' },
      { type: 'improved', text: '🧠 <strong>The observer is ungated, and a refusal now names every requirement you are missing.</strong> The observer was sitting on the machine rung after the redstone ladder was halved, and it is the one piece there that ticks nothing on its own — it is out entirely. The current ladder is <strong>Intellect 3</strong> for levers, rails and inert parts, <strong>6</strong> for dust, repeaters and comparators, <strong>9</strong> for pistons, dispensers and droppers, <strong>12</strong> for the Crafter, with TNT alone still asking for both Intellect and Wisdom at 20. And a gate on two attributes used to admit to only one, so you would raise the stat it named and be refused again — it now lists <strong>every</strong> unmet requirement with your current level in each.' },
      { type: 'fixed', text: '🧪 <strong>Alchemy was paying for taking a potion out, not for brewing one.</strong> The XP hook fired on any removal from a brewing stand’s potion slots — so placing a potion in and pulling it straight back out paid full brew XP, repeatably, which also walked straight past the attribute gates. Alchemy now settles against brews the stand actually completed.' },
      { type: 'fixed', text: '🤝 <strong>The anti-scam trade ledger was recording nothing.</strong> Every Pokémon that moved through the GTS or a <code>/safetrade</code> was being written to the log as an empty record, so the audit trail that exists precisely for “they took my mon” disputes had no mon in it. Trades themselves always worked; it was the record that was blank. Fixed, and the same fault was swept out of <code>/pokegift</code> and <code>/pokeconvert</code>.' },
      { type: 'fixed', text: '🧰 <strong>Odds and ends.</strong> Catching a raid-den boss now credits your <code>/legend</code> bar — dens hand the Pokémon over without ever firing a capture, so every den catch was invisible to it. <code>/speed</code> above 1× is now refused <em>inside</em> Area Zero rather than only reset at the warp, so walking, <code>/tpa</code>-ing or respawning in no longer smuggles a boost past the gate. A raid boss with a three-move awakening phase now uses three moves rather than three plus whatever it already knew. And the vote party wheel no longer snatches away a screen you already had open — it skips you and leaves the link in chat instead.' },
    ],
  },
  {
    date: '2026-08-18',
    tag: 'Patched',
    title: 'Items that were doing nothing, one Elite Four, and the Creation Chain opens',
    changes: [
      { type: 'new', text: '⛓ <strong>The Creation Chain is open — a second road to the box legends.</strong> Right-click your own <strong>Uxie, Mesprit and Azelf</strong> with a plain Nether Star to imprint them, fuse the three Charged Stars into the <strong>Red Chain</strong>, and summon <strong>Dialga, Palkia or Giratina</strong> as a Mythic raid at the Spear Pillar. Beat it and it is <strong>genuinely catchable</strong> for 60 seconds at level 85 — anyone who did 1% of the damage may throw, first ball wins. Clear all three and a spare Chain shift-right-clicks into the <strong>Azure Flute</strong> for Arceus. One Chain per player per week; one imprint per guardian, forever; and guardians must be <strong>self-caught</strong> — a traded one is refused, so check <code>/ascraid chain</code> before you go hunting stars. <a href="features/creation.html">Full walkthrough here.</a>' },
      { type: 'new', text: '🏆 <strong><code>/ladder</code> is one Elite Four now, with a Champion on top.</strong> It used to carry <strong>six parallel ladders</strong> — OU, Ubers and AG, each in Singles and Doubles — for twenty-four seats between them, twenty-three of which had never been held by a player. There is now a single board: <strong>rank 1 is Champion, ranks 2–5 are Elite 1 through 4</strong>, and beating the holder takes their seat. Every seat reset to its NPC holder on this restart, because every rank shifted down one under the new Champion seat — that includes the one player-held seat on the old boards, which we are sorry about. The <strong>ranked queue still runs all six formats</strong>; it is only the throne room that narrowed.' },
      { type: 'fixed', text: '🧬 <strong>Ability Capsules and Ability Patches were doing nothing at all.</strong> Our own anti-revert pin — the thing that stops a Hidden Ability quietly reverting overnight — makes Cobblemon refuse both items outright: <strong>no message, no consumed item, no feedback of any kind</strong>, which is exactly why it read as "the item is broken" and went unreported for so long. The Patch was the real casualty: a <strong>50,000-token</strong> Battle Tower item and Dex-70 reward that was a guaranteed no-op on precisely the Pokémon you would buy it for. A deliberate right-click with a changer now beats the pin, and the pin re-applies within five seconds afterwards — so a successful Patch sticks, and a mis-click heals itself.' },
      { type: 'fixed', text: '🔮 <strong>A traded Deoxys could never change form again.</strong> Delivering a trade pinned the form it arrived in, so the Meteorite fired, set the form, and watched it snap straight back — same silent no-op as above, in a different mod. Trades now restore a form the way the game does, which is durable across a relog <em>and</em> still loses to an item you deliberately use. ⚠️ <strong>Pokémon already traded to you are still pinned</strong> — this only changes how future deliveries are written. Open a ticket with the mon and staff can clear it.' },
      { type: 'fixed', text: '⭐ <strong>Every prestige was crediting half a Star.</strong> A Star costs 100 levels and was being credited as 50, so each one silently cost you about <strong>17 attribute points</strong>, compounding with every prestige — which from the player\'s side looked like "the first 25 levels after a prestige give no points". Attribute points are worked out from your levels rather than stored, so <strong>everyone who has prestiged got their missing points back automatically on this restart</strong>. Nothing to claim, nothing to ask for.' },
      { type: 'fixed', text: '🗄️ <strong>The vault was refusing every enchanted, named or damaged item.</strong> The part that writes an item\'s extra data and the part that reads it back disagreed by two bytes, so every stored blob read back empty and the vault\'s own safety check — correctly — refused to store anything it could not round-trip. <strong>Nothing was ever lost; it was unstorable</strong>, and items already in the vault get their names, enchants, damage and lore back on the next load.' },
      { type: 'new', text: '🐄 <strong>More ranches, buyable three ways.</strong> The limit of 3 ranches is now a floor rather than a ceiling: each <strong>Ranch Slot</strong> permanently adds one, and they stack. Buy them with coins in <code>/passive</code> (the price doubles each time, starting at 500,000), or for a flat <strong>2,000 Tokens</strong> in either <code>/shop</code> or the Battle Tower shop. <code>/ascbreed info</code> shows your personal limit and how many you have bought.' },
      { type: 'improved', text: '💼 <strong>The job boards were showing you every quest they had.</strong> A board has 3 daily slots and 2 weekly ones; most jobs owned exactly 3 dailies and 1 weekly — so the "rotation" shuffled a pool and handed back all of it, and you saw the same board every day. It was worse for new players: an <strong>Apprentice saw 2 of 3 daily slots filled on 7 of 9 jobs</strong>, because a tier only ever draws quests at or below it. <strong>63 new quests, 36 → 99</strong>, so every board is full and genuinely rotates at every tier — and <strong>Master</strong>, which had no exclusive quests anywhere, now has one per job. Payouts are unchanged at 25,000 a daily and 125,000 a weekly; this adds variety, not income.' },
      { type: 'fixed', text: '🥚 <strong>An Everstone finally passes a regional form to the baby.</strong> Breeding an Alolan or Galarian parent with an Everstone gave you the base form every single time — the egg recorded the form\'s name and the hatch had no way to apply it. Regional forms now inherit, and the baby\'s ability is rolled from <strong>its own</strong> regional pool, so an Alolan Vulpix hatches with a Snow Cloak or Snow Warning roll rather than a Kantonian one. ⚠️ <strong>Eggs already sitting in a ranch were created without it and still hatch base form</strong> — new eggs carry it.' },
      { type: 'improved', text: '⚖️ <strong>Aurelion\'s recipe is considerably more expensive.</strong> The apex craft now takes <strong>Solgaleo + Arceus + Necrozma</strong> from your party, <strong>128</strong> Fire Essence and <strong>128</strong> Steel Essence (was 64 each), <strong>50 Ancient DNA and 50 Future DNA</strong>, and <strong>250 Orbs</strong> (was 50). Future DNA is the point of it: Ancient DNA drops from the ancient Paradox bosses and Future DNA only from the Iron line, so the craft can no longer be finished off a single Area Zero rotation. <strong>Nobody is grandfathered and nothing is refunded</strong> — if you were stockpiling for the old numbers, these are the new ones. Aurelions already crafted are untouched, and <code>/pwiki</code> and <code>/guide</code> now quote the new recipe.' },
      { type: 'fixed', text: '🌌 <strong>Aurelion could be caught wild in Area Zero, free.</strong> A <code>/bingo</code> card could roll it, and Area Zero force-spawns your active hunt and bingo targets into its ambient pool — so it turned up wild and catchable at level 100, topped back up every 45 seconds. <strong>One player got one this way and it has since been discarded.</strong> No ASC custom species can now land on a hunt, a bingo card or an Area Zero spawn, and cards issued before the fix are re-checked at spawn time rather than trusted. The Paradox Synthesizer and the Arctis crate grand prize remain the only ways to get one.' },
      { type: 'fixed', text: '🏔️ <strong>Off-theme Pokémon stop leaking into Safari regions.</strong> A Metagross in the ice mountains, and Mesa Canyons producing windswept-hills mons — one bug, not two. A fifth of every Safari spawn was skipping the region pool entirely and handing you whatever the underlying <em>biome</em> produces. Pool membership now decides: a spawn that belongs to the region still rolls as before, so the pools stay exactly as varied, but an off-theme one is always replaced. (Archaludon in Crystal Field is in that pool on purpose — that one was working as designed.)' },
      { type: 'improved', text: '⚡ <strong><code>/legend</code> now tells you why a kill paid nothing.</strong> "Paradox kills don\'t count" turned out to be two silent limiters: the Alphas &amp; Paradox category <strong>caps after six defeats</strong>, and there is a daily earning budget on top. Both were real and neither said a word, which is indistinguishable from a broken counter. You now get a one-line reason naming which limit stopped it — they clear differently, and that difference is the point: a daily budget resets at midnight, a capped category only frees up when you spend the bar. <strong>Neither limit is relaxed.</strong> They are the anti-farm rules that also closed the PvP loop — only your first <strong>3 wins a day against the same opponent</strong> pay, a bout has to last 3 turns, and there is a 60-second cooldown between paying wins.' },
      { type: 'improved', text: '🔧 <strong>The redstone ladder is halved.</strong> Levers and rails at <strong>Intellect 3</strong>, dust and repeaters at <strong>6</strong>, pistons and observers at <strong>9</strong>, the Crafter at <strong>12</strong> — TNT alone still wants both Intellect and Wisdom at 20. We measured the old numbers against the save first: of the <strong>166 players with skill data, 8 could reach Intellect 14 at all and exactly 1 had it</strong>, while the median player had 2 points in total. A gate one player in 166 can open is not pacing, and it produces reports that say "redstone is broken" rather than "redstone is gated".' },
      { type: 'fixed', text: '📖 <strong>The dex repairs itself during your session, not only at login.</strong> Cobblemon only registers a species when it lands in your <em>party</em>, so a PC delivery, a wondertrade, a staff grant or a third-party hand-off registers nothing — our repair has covered that for months, but it ran on join only, so a Pokémon acquired at 14:00 kept rendering <code>???</code> until you relogged. It now reconciles every 30 seconds, and the label fixes itself without a relog.' },
      { type: 'improved', text: '🏰 <strong>Pokémon killed inside a dungeon drop nothing, held items included.</strong> Dungeon areas top up their spawns continuously, so Cobblemon drops made any dungeon a drop farm running <em>on top of</em> the run payout. Everything a run is meant to give still comes from its reward pools, loot caches and drop points, and <strong>battle EXP is untouched</strong>.' },
      { type: 'fixed', text: '🧰 <strong>Odds and ends.</strong> <code>/claim</code> was completely silent for anyone who already had a golden shovel — which is item 6 of the Rookie kit, so that was most new players, on a tutorial step telling them to run it; it explains the mechanic either way now. <code>/skinurl</code> accepts NameMC and CDN links that have no <code>.png</code> in the address (it always read the actual file to check — it was the filename it was fussy about). And if the alt gate ever refuses you on a <strong>first</strong> join, staff can now clear it: a refused connection used to leave no record anywhere, which made the one player who needed help invisible to every staff tool at once.' },
    ],
  },
  {
    date: '2026-08-14',
    tag: 'Patched',
    title: 'A raid outage, a ladder that booked wins as losses, and a trade you can trust',
    changes: [
      { type: 'fixed', text: '🐲 <strong>One stale spawn pad was silently stopping every raid on the server.</strong> The countdown kept announcing "next raid in ~5 minutes" and nothing ever appeared — for three hours, until players worked out something was wrong before we did. The server had exactly one configured raid pad, in a world raids aren\'t allowed to use any more — and correctly refusing that pad made the auto-spawner give up for the whole cycle instead of falling through to the Safari it should have used. A pad we can\'t use is now skipped rather than treated as the only option. <strong>Thank you to the players who kept saying "the raid never came" instead of assuming they\'d missed it</strong> — that\'s what got it found.' },
      { type: 'fixed', text: '🎁 <strong>Raid participation rewards were paying out a random subset every clear.</strong> Each reward on the participation list was rolled separately, so you\'d get some and not others — and because the coin payout is a single line on that list, it read as "the money specifically didn\'t pay" and looked intermittent rather than broken. It wasn\'t intermittent, it was rolling. <strong>Every participation reward now simply pays</strong> once you\'re past the 2% damage threshold. This was meant to have been fixed back in June; the fix was live in the code and switched off in the config the entire time.' },
      { type: 'improved', text: '⚔️ <strong>Joining a raid no longer makes the break window harder.</strong> The damage goal was measured against the boss\'s scaled HP, which grows with the number of participants — so every extra body that wasn\'t dealing damage raised the bar for everyone who was, and a full raid could be strictly harder to break than a party of three. The goal is now fixed at spawn and means the same thing at 15 players as at 3.' },
      { type: 'fixed', text: '🏆 <strong>The ranked ladder was booking some wins as losses.</strong> When a battle ended without Cobblemon reporting a winner, the watchdog assumed you\'d dodged — so a won bout whose result went missing was recorded as a defeat, which cost the win, the entry fee <strong>and</strong> a 48-hour cooldown on that seat. It now scores from what it actually watched happen: if the AI\'s side was wiped, that\'s a win. Bouts that die within a minute of starting are read as a broken battle rather than a dodge. Genuinely walking out of a real fight still counts as a loss.' },
      { type: 'fixed', text: '🥊 <strong>Gym battles stop freezing.</strong> Across four days of logs, <strong>74 of 146 gym battles</strong> stalled or wedged outright. Singles gym battles have been moved off the trainer-battle engine that was hanging them. A gym leader\'s team also no longer stays standing in the world when you disconnect mid-fight.' },
      { type: 'fixed', text: '⚡ <strong>Whitney\'s Normal gym was fielding Zeraora and Magnezone.</strong> Two Electric-types on the Normal seat, against an authored roster of six Normal-types. It had been half-edited at some point, which made every safety net read it as a deliberate staff roster and protect it — through every restart and every rotation. The authored six are back. All eight seats were checked; only that one was wrong.' },
      { type: 'fixed', text: '🛡️ <strong>The Forge could duplicate the item you were forging.</strong> Picking an item in the forge screen and then relogging handed you a second copy — repeatable on demand, once per relog. There was a second door too: with a pick still live, opening the fallback chest menu rendered your item as a real takeable stack, and confirming there never consumed the original. Both are closed. <strong>If you have gear you know came from this, hand it in — we would much rather sort it out with you than find it later.</strong>' },
      { type: 'new', text: '🤝 <strong><code>/safetrade</code> — direct trades that can\'t be switched at the last second.</strong> Both sides put up what they\'re offering, both press ready, and <strong>changing anything resets both readies</strong>, so nothing can be swapped out after you\'ve agreed. There\'s a countdown, a disconnect cancels it, and the swap is atomic — it either happens completely or not at all. Also on <code>shift + right-click</code> a player, with <code>/trade</code> as an alias. <code>/tradehelp</code> has the checklist.' },
      { type: 'new', text: '🔍 <strong>Two commands for checking who you\'re dealing with.</strong> <code>/playtime check &lt;player&gt;</code> and <code>/bal &lt;player&gt;</code> both work on <strong>offline players</strong> — which is the case that matters, since the account you\'re asked to trust often isn\'t the one standing in front of you. Playtime reports active time with AFK stripped out, plus account age. Neither is staff-only: a scam-prevention tool you have to ask staff to run for you prevents nothing.' },
      { type: 'improved', text: '💎 <strong>Gems are purchase-only now.</strong> <code>/gem convert</code> (coins → Gems) and <code>/convert gems tokens</code> are both retired. The price on the coin route was steep enough that few people used it, which is exactly why it was easy to forget it was there — and it meant the premium economy had a coin-funded back door standing open the whole time. Gems now come from the store and from deliberate grants only. Both commands still answer and explain themselves rather than reading as "unknown command". <strong>Gem-bought content can\'t be traded or listed</strong>, which is the rule this makes real.' },
      { type: 'improved', text: '🎁 <strong>Seasonal crates are gear crates, and every key now pays.</strong> The SolForge and Arctis crates were handing out filler roughly 94% of the time. They\'ve been rebuilt on a flat table — <strong>2% a Level V Relic Piece, 68% seasonal gear, 30% a seasonal bonus item</strong> — so a specific Level V piece goes from about 1 in 2,400 keys to <strong>1 in 650</strong>, and any Level V piece to 1 in 50. The Pokémon moved to the Seasonal Pokémon Crate, and the four game-warping dex modifiers came out entirely.' },
      { type: 'fixed', text: '💰 <strong>Skills had stopped paying coins entirely.</strong> Every mcMMO payout had been failing silently since the last restart — you simply weren\'t paid, and nothing told you, because the failure only ever appeared in the server log. Fixed, and we\'ve swept the other five mods that share the same plumbing.' },
      { type: 'fixed', text: '🥚 <strong>Two ranches side by side were deleting each other\'s Pokémon.</strong> Each ranch clears stray display Pokémon near it, but it only recognised its own two — so ranches built in a row sat killing and respawning each other\'s parents every five seconds, which looked like duplication and was genuinely laggy. An <strong>empty</strong> pasture was the worst case: it recognises nothing, so one unused ranch could wipe every occupied one within twelve blocks. Verified on live before and after — 7 of 22 stocked ranches were affected, every one of them in a cluster.' },
      { type: 'fixed', text: '🧭 <strong>A failed teleport now tells you the thing that actually works.</strong> One player spent four minutes stuck in the Safari because every <code>/spawn</code> put him straight back, while the message told him to report it to staff. The fix was a single relog the whole time. When a teleport fails this specific way it now says so.' },
      { type: 'improved', text: '🚧 <strong>The Warzone finally has a fence.</strong> Crossing the boundary used to just print "You left the Warzone" and let you keep going — straight off the edge into raw terrain, and out of any fight you were tagged into. You now get bounced back inside. Leaving properly by <code>/spawn</code>, <code>/home</code> or a warp still works exactly as before.' },
      { type: 'improved', text: '🚫 <strong>Repels now stop random wild encounters.</strong> Repels and the new roadside encounters were two systems that had never been introduced to each other, so a Max Repel — up to 50,000 coins — did nothing about the thing most players bought it for. It does now.' },
      { type: 'fixed', text: '🛒 <strong>The skills shop stopped selling ten items the server refuses to place.</strong> Ten of the fourteen blocks on the anti-lag blocklist were also sold as Intellect unlocks, so players were grinding for, and paying for, things that could never be put down.' },
      { type: 'fixed', text: '📖 <strong><code>/pwiki</code> was quietly answering for the wrong form.</strong> Asking for <code>Landorus-Therian</code> got you Incarnate\'s page — including its hidden ability, which is a different ability. <strong>115 forms in the dex have a hidden ability that differs from their base form</strong>, and types and stats diverge too. The page now tells you when it has fallen back to the base species.' },
      { type: 'fixed', text: '🗝️ <strong>Vote Keys pulled from the Origin crate wouldn\'t open the Vote crate.</strong> Two spellings of the same crate name disagreed, so a key minted inside the Origin crate was inert in your hand with nothing explaining why. Any key you\'re still holding works now.' },
      { type: 'fixed', text: '💳 <strong>Store purchases can no longer be delivered twice — or lost.</strong> Roughly 4% of our calls to the store were timing out on connect, and a failed delivery confirmation meant the next check re-ran the purchase: a duplicate rank or Legendary Core. Every completed donation is now written to a ledger before it can be re-run, and dropped connections retry instead of giving up.' },
      { type: 'improved', text: '🛡️ <strong>Clan raid bosses, twice over.</strong> A clan whose raid turn collided with the public rotation silently forfeited and waited a full six hours for another chance — it now retries in five minutes with that clan still first in line. And the server now hears about it: everyone gets a line naming the clan and its colour, with <strong>no coordinates and no way to warp in</strong>. It\'s a "look what they\'re dealing with", not an invitation.' },
      { type: 'fixed', text: '🧰 <strong>Odds and ends.</strong> An item on your cursor survives a teleport instead of vanishing. A single Trial Chamber vault was stopping an entire chunk from saving. Raid dens stopped paying Elemental Essence they were never meant to. A level-up save that failed no longer loses your data. Dropped Discord chat lines retry instead of disappearing. Banners with no featured art now showcase their own rewards instead of rendering blank, and the seasonal crate holograms spell their own names.' },
    ],
  },
  {
    date: '2026-08-11',
    tag: 'Launch Week',
    title: 'Launch week — the first wave of Season 2 fixes',
    changes: [
      { type: 'fixed', text: '🩹 <strong>The server crashes are fixed.</strong> Two separate things were freezing the server for a full minute at a time and getting it killed: <code>/rtp</code> waiting on terrain to generate, and a Pokémon being sent out in a battle doing the same thing. Both now check whether the ground is there instead of stopping the server until it is. If you lost anything to one of those crashes, open a ticket.' },
      { type: 'improved', text: '⚔️ <strong>Early gyms stop out-investing a legal team.</strong> Gym seats 1 and 2 were fielding fully EV-trained, flawless-IV squads on Choice Bands at level 20 — a fair team simply could not match that. Those seats now drop their damage items, shed their EVs and cap IVs at 20. Species, levels and movesets are unchanged, and survivability items like Eviolite stay: an early gym should still beat a misplay, it just shouldn\'t one-shot you.' },
      { type: 'improved', text: '🔓 <strong>Skill gates opened up.</strong> <strong>Hoppers, brewing stands, enchanting tables and ender chests are ungated entirely</strong> — basic things you need on day one shouldn\'t have a price. <strong>All diamond gear, armour and tools are ungated too</strong>; netherite is now the only gated tier. Redstone became a ladder instead of a wall (simple parts at Intellect 6, wiring at 10, pistons and observers at 14), with only TNT still needing both stats maxed.' },
      { type: 'fixed', text: '🎣 <strong>The Fisher job counts the fishing this server actually has.</strong> Fisher quests were tracking a kind of catch Season 2 doesn\'t ship, so the job was unworkable — every cast now counts, and the quest text says what it counts. Note that the <strong>Poké Rod is not a starter item</strong>: it comes off casts at roughly 1 in 100, and it isn\'t in the shop.' },
      { type: 'fixed', text: '🥚 <strong>Breeding: three real problems.</strong> Releasing a Pokémon from a pasture left its body standing there forever, which piled up. <strong>Hatching an egg now counts toward your rank</strong> and toward the <strong>Breeding skill</strong>, which had no source of XP at all — so the skill was unlevellable for everyone who tried.' },
      { type: 'improved', text: '💰 <strong>"Buy-only" now actually means buy-only in <code>/shop</code>.</strong> Over a thousand catalogue entries that were never meant to be sold back — TMs, Z-crystals, mega rings, form items and the Orb exchange — were quietly paying out anyway, which made a few of them a money printer. They no longer pay. Sell those on <code>/bazaar</code>, where they\'re worth real value. A refused sale now tells you <em>which</em> rule refused it instead of one generic line.' },
      { type: 'new', text: '🔍 <strong><code>/shop</code> is searchable from the front door.</strong> The only search used to live inside a category, so you had to guess which of the 21 boxes stocked the thing you wanted. The landing screen now has <strong>Search all items</strong> across the whole 1,700-item catalogue, and every result names the category it came from.' },
      { type: 'fixed', text: '🧬 <strong>Hidden Abilities are pinned the moment you catch them</strong>, not at your next login. A HA Pokémon caught mid-session could be normalised back to its regular ability before the old repair ever got a chance to run — which is why HA mons "stopped being HA" overnight. ⚠️ This protects what you catch from now on; it can\'t restore ones already reverted, since the old ability was never recorded anywhere.' },
      { type: 'fixed', text: '🏆 <strong>Every PvP win feeds the Battle Pass</strong>, not just Elite Four ladder bouts — ranked and casual wins were being dropped on the floor. Friendly duels also can\'t be started across dimensions any more, which used to strand both players.' },
      { type: 'fixed', text: '📖 <strong><code>/pwiki</code> was promising something <code>/legend</code> never did.</strong> The Conditions block (time, weather, moon phase) describes <strong>natural spawns only</strong> — <code>/legend</code> rolls ignore all of it, which is why a "Time: noon" legendary could turn up at midnight. Legendary and Mythical entries now say so on the page.' },
      { type: 'fixed', text: '🧭 <strong>The starter questline tells you where the Job Board is.</strong> Quest 4 asked you to take a job without saying where to do it, which is a hard stop if you don\'t already know the spawn city.' },
      { type: 'improved', text: '❄️ <strong>Crates wear the season now.</strong> Every crate on the server was stuck wearing SolForge\'s chest and key — Arctis crates get their own frost art and ice gradient. Crate rewards also draw the <strong>real gear art</strong> in your pull history and previews instead of the plain base item, and command rewards no longer reveal as a blank name card.' },
      { type: 'fixed', text: '✨ <strong>Cosmetics can\'t be bought while they\'re switched off.</strong> Particle cosmetics have been disabled server-wide since the beta, but the shop was still happily charging <strong>15–300 million coins</strong> for one — and rendering nothing for anybody. Buying is now blocked with an honest message, and no, this doesn\'t turn cosmetics back on yet.' },
      { type: 'improved', text: '📜 <strong><code>/rules</code> carries the no-alt rule.</strong> One account per player; alt accounts are banned on sight. Sharing a connection with someone in your house? Open a ticket first and you\'ll be fine.' },
      { type: 'fixed', text: '🎛️ <strong>Odds and ends.</strong> <code>/sidebar</code> can finally hide the CobbleAsia panel (it was only ever hiding the vanilla one behind it). The <strong>Legendary Core preview reaches everyone</strong> — players on chest menus used to shatter one blind with no idea what was in it.' },
    ],
  },
  {
    date: '2026-08-08',
    tag: 'Season 2',
    title: 'Season 2 — Arctis is live',
    changes: [
      { type: 'new', text: '❄️ <strong>Arctis has begun.</strong> The Age of Eternal Winter is open to everyone on a fresh, pre-generated world with a new spawn city. Every account starts from zero — coins, Orbs, Pokémon, gear, levels and claims. Your <strong>donator rank</strong> and <strong>Season Vault</strong> carried over untouched.' },
      { type: 'new', text: '🖥️ <strong>The CobbleAsia modpack is required to join.</strong> Season 2 runs on a custom interface and the client mod ships in the pack — grab it from Discord before you connect. First join asks you to <code>/register &lt;password&gt;</code>, then <code>/login &lt;password&gt;</code> each time after.' },
      { type: 'new', text: '⚒️ <strong>Arctis is the season\'s Forge set</strong> — frost-forged gear with icy passives and the Domain of Arctis set bonus, plus eight signature frozen Pokémon led by Kyurem and Dialga. SolForge becomes a legacy set: keep it and play it, but no new keys or shards.' },
      { type: 'improved', text: '🩹 <strong>Everything the Open Beta turned up has been patched</strong> — well over a hundred fixes across dungeons, Safari, raid bosses, the Forge, jobs, breeding, fishing, crates, GTS and the Bazaar. Thank you to everyone who reported.' },
    ],
  },
  {
    date: '2026-08-05',
    tag: 'Schedule',
    title: 'The Open Beta is done — Season 2 launches August 8',
    changes: [
      { type: 'new', text: '🏁 <strong>The Open Beta is finished.</strong> Five days, dozens of reports, and well over a hundred fixes across every major system. Thank you to everyone who logged in, pushed on things and wrote it up — the list below is your list.' },
      { type: 'new', text: '🎮 <strong>Today is the last day of the beta.</strong> The server is still open — play it out.' },
      { type: 'new', text: '🧹 <strong>The wipe lands August 6</strong>, exactly as promised at the start of the beta. Coins, Orbs, Pokémon, gear, levels and land claims all reset so nobody starts the season ahead. Your <strong>donator rank</strong> and <strong>Season Vault</strong> are untouched.' },
      { type: 'new', text: '🚀 <strong>Season 2 officially launches August 8</strong> — one day earlier than the original August 9 date. The beta gave us what we needed, so there\'s no reason to make you wait. Bring the CobbleAsia modpack; the client mod is required to join.' },
    ],
  },
  {
    date: '2026-08-05',
    tag: 'Open Beta',
    title: 'Open Beta bug sweep — everything you reported, fixed for launch',
    changes: [
      { type: 'fixed', text: '<strong>A dupe exploit is closed.</strong> A Cobblemon dupe doing the rounds on YouTube desyncs the PC and trade systems so one Pokémon ends up in two slots, then sells the copies on repeat. Both cash-out paths — <code>/gts</code> listings and trades — now run an integrity check and refuse anything that fails it. Nothing you legitimately own is affected.' },
      { type: 'fixed', text: '<strong>Area Zero deaths were free.</strong> You could die to a Paradox boss, <code>/back</code> straight to your body with all your gear, and keep hitting the boss while still respawn-invulnerable — chip-killing anything with no armor. <code>/back</code> no longer returns you into Area Zero, and the spawn grace now drops the moment you attack.' },
      { type: 'fixed', text: '<strong>Raid bosses were spawning in the survival world</strong> — including a level 100 Kyurem in the open, and one inside a clan\'s private claim that anyone could <code>/ascraid join</code> to teleport into. Raids are Safari-only again, on every spawn path, including the clan raid boss. Defeating a boss also stopped reporting your damage as "1".' },
      { type: 'fixed', text: '<strong>Safari was eating your bosses.</strong> One <code>/endbattle</code> locked you out of every safari boss until the next restart; totem bosses, Alphas and Dynamax raids spawned underground about half the time; and leaving Safari could strand you on a bedrock pillar in the middle of nowhere. All three fixed, plus every region in the Safari screen draws its own block again instead of plain grass.' },
      { type: 'fixed', text: '<strong>Dungeons: the boss is mandatory again.</strong> A castle could be cleared without ever entering it. Being ejected from a locked area could also drop you <em>under</em> the dungeon, and SolForge tiles in <code>/dungeon shop</code> rendered as blank paper. Boss chambers now handle multiple parties properly, too — the kill credits the party that did the most damage instead of one group claiming the room.' },
      { type: 'fixed', text: '<strong>Crate rewards could vanish.</strong> If the server stopped during the reveal animation, the key was consumed and nothing came out — the spin now survives a restart. Bonus Vote Keys from PokéHunt turn-ins silently failed to deliver, crate previews showed obtainable rewards at 0%, and the Poké Spin could roll Paradox Pokémon it was never meant to.' },
      { type: 'fixed', text: '<strong><code>/summon</code> never worked for anyone but staff</strong> — vanilla Minecraft owns that command name, so the banner alias could never fire for a normal player. Every menu, hint and reward message now points at <code>/ascsummon</code>, which is the one that actually works.' },
      { type: 'fixed', text: '<strong>GTS: paid listings that delivered nothing</strong> are fixed, and non-Pokémon listings show their real item icon instead of a cardboard box.' },
      { type: 'fixed', text: '<strong><code>/shop</code> was selling two tiles literally named "Air"</strong> — one for 2,500 Tokens, one for 500,000 Coins. Gone. <code>/vault</code> also stopped refusing enchanted items, splicers, raid pouches and enchanted books it could store perfectly well.' },
      { type: 'fixed', text: '<strong>The starter questline hard-stopped at 10/11.</strong> "Claim your first paycheck" pointed at a command that can no longer pay, so nobody could finish it — the step now tracks the real Job NPC claim, and the questline explains what your job actually counts as work. Running <code>/asctut start</code> again after finishing also paid the whole thing out a second time; it can only pay once now.' },
      { type: 'fixed', text: '<strong>Jobs quests were paying for the wrong things.</strong> Fisher dailies and weeklies counted any catch at all, not just Poké Rod catches. Job quest payouts were also raised to <strong>25,000 per daily</strong> and <strong>125,000 per weekly</strong> — a full day of quests was worth less than a single crate key.' },
      { type: 'fixed', text: '<strong>Pokédex research quests paid nothing.</strong> Every research reward since launch announced a coin payout and moved no money. They pay now.' },
      { type: 'fixed', text: '<strong>Vote parties sat banked.</strong> When the player who arrived to clear the minimum-player gate joined, the check counted one player short and the party waited for another vote. It fires on the join now, and a party waiting on players says so in chat instead of failing silently.' },
      { type: 'fixed', text: '<strong>The forge bench is a real screen.</strong> <code>/forge</code> was the last menu still running on an old chest GUI — you now pick the item to upgrade out of your inventory instead of dragging it into a slot.' },
      { type: 'fixed', text: '<strong>Skills: two real problems.</strong> You could fly an elytra without meeting the Dexterity gate, and Vitality was priced in half-hearts — "+2.0 max health" grew your bar by exactly one heart. Both corrected.' },
      { type: 'fixed', text: '<strong>The dungeon HUD and sidebar never painted</strong>, and long objective lines ran off the right edge of the screen. Both were client-side and are fixed in the modpack\'s client mod — <strong>update your pack before launch</strong>. Custom screens also draw the correct custom-model icons now instead of falling back to base items.' },
      { type: 'fixed', text: '<strong>Battle Tower:</strong> the 60,000-Token Legendary Core was handing over a plain Nether Star, and a doubles run got stuck when you were down to your last Pokémon.' },
      { type: 'fixed', text: '<strong>Odds and ends:</strong> level grinder Pokémon leaked into the open world; NPCs stared due east instead of at players; the clan passives panel was unreadable; the <code>/legend</code> menu had a Recycler button that only printed an error; releasing a fishing catch could take the fish and pay nothing.' },
      { type: 'improved', text: '<strong>The Season 2 coin nerf is back in place.</strong> The wipe regenerated several config files from their pre-nerf defaults, so jobs, raid bosses and the Solar Pass spent the first days of the beta paying full Season 1 rates. All of it is re-applied in code, so it survives the next wipe too.' },
    ],
  },
  {
    date: '2026-07-30',
    tag: 'Season 2',
    title: 'Season 2 is built — everything landing for the Open Beta',
    changes: [
      { type: 'new', text: '<strong>One world, one border.</strong> Season 2 runs on a single freshly-generated overworld capped at <strong>10,000 × 10,000</strong> — 5,000 blocks out from spawn in every direction — and every chunk inside it is <strong>pre-generated</strong>, so exploring doesn\'t lag and nobody walks into raw terrain. The new spawn city is <strong>Dragonforstborn</strong>; <code>/spawn</code> takes you there and <code>/hub</code> still gets you to the old lobby.' },
      { type: 'improved', text: '<strong><code>/rtp</code> is now per-biome.</strong> It no longer picks a world — it picks a biome. Open <code>/rtp</code> for the picker (it shows every biome on this map and how much of the world it covers), or type it straight: <code>/rtp cherry_grove</code>, <code>/rtp desert</code>, <code>/rtp random</code>. Every trip is a genuinely random spot inside that biome, not the nearest one everybody else got. Oceans and cave-only biomes are excluded so you never land swimming or buried.' },
      { type: 'new', text: '<strong>A nine-step Starter Questline.</strong> New trainers now get walked through the server by playing it — craft a ball, catch something, spend your first Orb on the Starter Banner, claim land, take a job, collect a paycheck, buy something. Open it any time with <code>/quest</code>.' },
      { type: 'new', text: '<strong>Real menus at last.</strong> Over 20 mods have been rebuilt on a proper custom interface — actual panels, tabs, progress bars and animated reels instead of chests full of item icons. Banner pulls, the Battle Pass Shiny Spin, the Legend roulette and the Vote Party wheel all animate properly now. This renders through our client mod, which ships in the modpack and is <strong>required to join</strong>.' },
      { type: 'new', text: '<strong>Breeding has been rebuilt from scratch</strong> as an in-house ASC system. Right-click any <strong>Cobblemon pasture</strong> to turn it into a ranch, assign two parents, then build the environment around it — the blocks you place have to match your parents\' <strong>types</strong>, Pixelmon-style, and environment strength sets your egg speed. Eggs are items you <strong>walk to hatch</strong>, and hovering one shows its IVs, nature, ability, egg moves and size before it cracks. Full mainline inheritance (Destiny Knot, power items, Everstone, Masuda, egg moves, ball, size), Kuro\'s Hourglasses to skip the timer, a Shiny Charm held item, and <strong>Ditto × Ditto for a completely random species</strong>. <code>/ascbreed</code>' },
      { type: 'new', text: '<strong>Fishing 2.0 — you reel in Pokémon now.</strong> Every cast pulls up a water or coastal species: left-click to claim it to your party or PC, right-click to release it for coins. <strong>Alphas</strong> surface at 0.5% on uncommon-and-up, get announced server-wide and pay <strong>1 Orb</strong> (5/week cap). Tournaments run every two hours, and the <strong>Mystery Wormhole</strong> opens on weekends with double rare rates in one announced biome. <code>/fish</code>' },
      { type: 'new', text: '<strong>Vote Party.</strong> Server votes now build toward a party — when it fires, every online trainer\'s name goes on a roulette, the whole server watches it spin, and whoever it lands on gets a <strong>guaranteed Legendary spawn</strong>. Just be online. <code>/voteparty</code>' },
      { type: 'new', text: '<strong>Wish History</strong> is live on the banners. Every pull you\'ve ever made is recorded — see your full log, what you got, and exactly how far you are from pity. The rotation countdown is now live-ticking too. <code>/ascsummon history</code>' },
      { type: 'improved', text: '<strong><code>/bazaar</code> is where you sell now.</strong> The player order book is open: instant buy/sell, or place your own buy orders and sell offers and wait for someone to cross them. Orders are escrowed so fills are always honoured, and payouts wait for you in Claim All if you\'re offline. In exchange, <strong><code>/shop</code> buyback dropped to 2%</strong> — the shop is a dump bin, players are the market.' },
      { type: 'improved', text: '<strong>Jobs: you can finally see your quests.</strong> <code>/jobs</code> now opens with <strong>JOBS</strong> and <strong>MY QUESTS</strong> tabs — accepted quests with progress bars, what\'s claimable, and this rotation\'s board for every job you\'re in. <code>/job quests</code> prints the same in chat. Accepting and claiming still happen at the NPC.' },
      { type: 'improved', text: '<strong>Coin faucets cut about 60% across the board</strong> — jobs, fishing, hunts, the global hunt, Area Zero and raid bosses, contracts, bingo, daily login, playtime and the Solar Pass. Donator <strong>kit coin payouts</strong> were scaled to match, but the keys, Cores, candy and balls in every paid kit are untouched. The <strong>free kit ladder got buffed instead</strong> — about 50% more items, since free kits pay in gear rather than coins. Competitive payouts (gyms, PvP ladder, dungeons), voting and the casino are all unchanged.' },
      { type: 'improved', text: '<strong>The Legend bar is a manual two-roll roulette.</strong> Nothing fires on its own any more — fill your bar, then pull the trigger yourself with <code>/legend roll</code>. Roll one is a <strong>25% chance</strong> at Fate; hit it and roll two spins across every Legendary eligible where you\'re standing. Miss and the wheel stops there.' },
      { type: 'fixed', text: 'The Battle Tower command is <code>/bt</code> (or <code>/ascbt</code>) — the old dev-era <code>/bts2</code> literal has been retired now that there\'s only one tower.' },
    ],
  },
  {
    date: '2026-07-25',
    tag: 'Legendaries',
    title: 'Season 2: legendary hunting goes personal',
    changes: [
      { type: 'new', text: 'The shared <strong>Global Energy</strong> bar is retired. From Season 2, every player has their own <strong>Legend bar</strong> — fill it, and at <strong>100%</strong> you roll a <strong>25% chance</strong> for a Legendary to spawn <strong>for you</strong>. Win or lose, the bar then resets to 0%. No more waiting on the whole server to fill one bar, and no more watching someone else get the spawn you helped pay for. <code>/legend</code>' },
      { type: 'new', text: 'Fill it through <strong>Daily &amp; Weekly Quests</strong>, <strong>PvP wins</strong>, and defeating <strong>Alphas &amp; Paradox</strong> Pokémon, with <strong>Jobs</strong> and your usual catching, training, PokéHunts, Bingo and Battle Tower play chipping in. Every activity is <strong>capped</strong>, so no single grind can fill the bar on its own — you get there by playing across the server.' },
      { type: 'new', text: 'Your roll respects <strong>where you are</strong>. Biome, time of day and weather all matter, exactly as <code>/pwiki</code> describes them. Standing somewhere no Legendary can appear <strong>holds</strong> your full bar instead of wasting it — you\'ll be told to move, and you lose nothing.' },
      { type: 'improved', text: '<strong>Box legendaries are out of the wild spawn pool.</strong> Kyurem, Rayquaza, Mewtwo, Zacian, Koraidon and the rest of the box-art legends can no longer be rolled from a Legend bar. Every other Legendary and Mythical is still in.' },
    ],
  },
  {
    date: '2026-07-22',
    tag: 'Season 2',
    title: 'Revealed: Season 2 — ARCTIS, an age of Eternal Winter',
    changes: [
      { type: 'new', text: 'When Season 1 closes on <strong>July 26</strong>, <strong>Season 2 — Arctis</strong> begins — Open Beta <strong>August 1</strong>, official launch <strong>August 9</strong>. An <strong>Eternal Winter</strong> settles over Cobble Asia: an ancient frozen kingdom, aurora skies, crystal and permafrost, and the primordial cold of <strong>Kyurem</strong>. The whole site and server have been reforged in frost to match — new logo, new look, new age. Bundle up.' },
    ],
  },
  {
    date: '2026-07-22',
    tag: 'Arctis',
    title: 'Season 2 preview: the Arctis frozen gear set + signature Pokémon',
    changes: [
      { type: 'new', text: 'A new <strong>Arctis</strong> gear season is coming to the Forge — frost-forged <strong>armor, weapons and tools</strong> (Frostfang, Rimecleaver, Icebreaker and more) with icy passives that can freeze foes, boost Ice- &amp; Fairy-type catches, and scale all the way to <strong>Overmax</strong>. Complete the set for the <strong>Domain of Arctis</strong> bonus. <strong>SolForge</strong> gear stays on as a Season 1 legacy set. <code>/gear</code>' },
      { type: 'new', text: 'Eight signature <strong>Arctis Pokémon</strong> — frozen ultimate forms led by <strong>Arctis Kyurem</strong> and <strong>Arctis Dialga</strong> — headline the new roster, each with its own defining frost ability and signature move.' },
    ],
  },
  {
    date: '2026-07-18',
    tag: 'Schedule',
    title: 'Season 2 schedule — Season 1 ends July 26, Season 2 launches August 9',
    changes: [
      { type: 'new', text: '<strong>The end-of-Season-1 and Season-2 launch schedule is finalized.</strong> We’re taking extra time to test and polish so Season 2 launches in the best possible state.' },
      { type: 'new', text: '🏁 <strong>Season 1 last day — July 26.</strong> Season 1 officially concludes; make sure to finish anything you’d like to accomplish before then.' },
      { type: 'new', text: '🔧 <strong>Maintenance &amp; Season 2 prep — July 27–31.</strong> The server is offline while we prepare the update, run maintenance and finalize all new systems.' },
      { type: 'new', text: '🧪 <strong>Open Beta Test (OBT) — August 1–6.</strong> Everyone’s welcome to help test the revamped features, new mechanics and balance. All OBT progress is wiped before release, and rates may be temporarily increased to test progression more efficiently.' },
      { type: 'new', text: '🛠️ <strong>Bug fixes &amp; final prep — August 7–8.</strong> We review OBT bug reports, fix critical issues and make final balance adjustments before launch.' },
      { type: 'new', text: '🚀 <strong>Official Season 2 launch — August 9.</strong> Season 2 officially begins! A huge thank you to everyone who supported Season 1 — see you in Arctis. ❤️' },
    ],
  },
  {
    date: '2026-07-10',
    tag: 'Season Vault',
    title: 'New: the Season Vault — carry a few things across the wipe',
    changes: [
      { type: 'new', text: 'A brand-new <strong>Season Vault</strong> keeps a handful of your things safe from eco wipes, Poké wipes and season resets — open it with <strong>/svault</strong> (alias <code>/seasonvault</code>). Store <strong>legendary &amp; mythical Pokémon</strong> and <strong>SolForge Pokémon</strong>, plus items and <strong>SolForge gear</strong>; how much you can keep grows with your donator rank. A few rules keep it fair — no fusions or Manaphy on the Pokémon side, and dex modifiers, Master &amp; Origin Balls and shulker boxes can’t be stored. <code>/svault</code>' },
    ],
  },
  {
    date: '2026-07-10',
    tag: 'Event',
    title: 'New: END OF THE WORLD — the Season 1 finale',
    changes: [
      { type: 'new', text: 'Season 1 is going out with a bang. <strong>Global Energy is now unstable</strong> — a legendary can <strong>surge at any time</strong> instead of waiting on a fixed threshold, so keep a party ready at all times. The finale runs until the season wraps up on <strong>July 26</strong>.' },
    ],
  },
  {
    date: '2026-07-08',
    tag: 'Dungeons',
    title: 'Improved: clear grades reworked + a SolForge Key on every clear',
    changes: [
      { type: 'improved', text: 'Dungeon clears were regraded — the top <strong>S+</strong> rank now takes a sub-15-minute run — and <strong>every grade now drops a SolForge Key</strong>, so every clear moves you toward SolForge gear. <code>/dungeon</code>' },
    ],
  },
  {
    date: '2026-07-08',
    tag: 'Dungeons',
    title: 'Fixed: the Twin boss no longer freezes the fight',
    changes: [
      { type: 'fixed', text: 'The Twins’ finale could lock up mid-fight on the old ritual step. That step is gone — it’s now a clean <strong>twin-link + orb</strong> encounter that plays through without stalling. Totems also work again in every dungeon. <code>/dungeon</code>' },
    ],
  },
  {
    date: '2026-07-08',
    tag: 'SolForge',
    title: 'Improved: every SolForge piece comes fully enchanted',
    changes: [
      { type: 'improved', text: 'All SolForge gear now carries its <strong>full enchant set</strong>, and pieces already in circulation were topped up automatically — no more half-enchanted drops. A glitch that wiped a piece’s gradient name when enchanting it on an anvil is fixed too. <code>/gear</code>' },
    ],
  },
  {
    date: '2026-07-07',
    tag: 'Skills',
    title: 'New: McMMO-style Skills — thirteen skills that level as you play',
    changes: [
      { type: 'new', text: 'A whole new progression system landed: <strong>13 skills</strong> that level on their own as you play — five gathering (Mining, Woodcutting, Excavation, Herbalism, Fishing), four combat (Swords, Axes, Unarmed, Archery) and four utility (Taming from catching Pokémon, Acrobatics from surviving falls, Repair, Alchemy). Each climbs from 0 to <strong>1000</strong>. Your <strong>Power Level</strong> is the sum of them all and shows when players hover your name. Passing 25/50/75/100 in a skill earns <strong>Novice → Master</strong> titles (hover-only, never chat spam), the server is pinged every 50 levels, and every 10 levels pays a <strong>coin milestone</strong>. Track where you rank on the <strong>Power Level leaderboard</strong>. Open it all with <code>/skills</code>.' },
    ],
  },
  {
    date: '2026-07-07',
    tag: 'Mail',
    title: 'Fixed: crate keys and rewards can no longer be lost to a full inventory',
    changes: [
      { type: 'fixed', text: 'If your inventory was full when a <strong>crate key</strong> was granted or a reward was handed out, it could simply vanish. Overflow now goes to your <strong>/mail</strong> instead of dropping into the void, so you can always claim it later. <code>/mail</code>' },
    ],
  },
  {
    date: '2026-07-07',
    tag: 'Dungeons',
    title: 'Fixed: Arena chamber sealing quirks',
    changes: [
      { type: 'fixed', text: 'Arena chambers could seal a player into a spot they couldn’t stand in, and a second party could get tangled up in someone else’s sealed arena. Seals now drop you on solid ground and only admit <strong>your own engaging party</strong>. <code>/dungeon</code>' },
    ],
  },
  {
    date: '2026-07-06',
    tag: 'SolForge',
    title: 'Coming soon: Ceruledge joins the SolForge lineup',
    changes: [
      { type: 'new', text: 'A <strong>Steel/Fighting Ceruledge</strong> is joining the SolForge set as its sixth signature Pokémon, alongside Marshadow, Rayquaza, Hydreigon, Sigilyph and Armarouge. Its custom look is still being finished off, so keep an eye out for it dropping into the SolForge lineup soon.' },
    ],
  },
  {
    date: '2026-07-06',
    tag: 'SolForge',
    title: 'New: Solar Ascension — forge your own SolForge gear',
    changes: [
      { type: 'new', text: 'Once you’re wearing a <strong>4-piece</strong> SolForge set you can forge more of the set yourself: spend <strong>Solar Shards</strong> at <strong>/ascforge solforge</strong> to craft a fresh SolForge gear piece, no crate required. A new way to complete the set through pure play. <code>/gear</code>' },
    ],
  },
  {
    date: '2026-07-06',
    tag: 'Dungeons',
    title: 'Improved: bigger parties, bigger runs',
    changes: [
      { type: 'improved', text: 'Party dungeon runs are rebalanced so a full squad actually feels like one — <strong>mob spawns scale with party size</strong> instead of thinning out, kill rewards were bumped, and the clear payout rose from <strong>100k to 150k coins</strong>. Rallying six players is now clearly worth it. <code>/dungeon</code> · <code>/party</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Dungeons',
    title: 'New: party Set Bonuses — your six Cobblemon are a gear set',
    changes: [
      { type: 'new', text: 'Your dungeon party doubles as an MMO-style gear set. Share an <strong>elemental type</strong> across <strong>2, 4 or 6</strong> of your six Cobblemon and you unlock tiered <strong>Set Bonuses</strong> that stay active for the whole run — stronger hits, damage resistance, thorns, knockback and more. <strong>Dual-types count for both</strong> of their types, so a clever team can stack several bonuses at once. Preview what your current party grants with <strong>/dungeon setbonus</strong> (works outside a run too), and watch the active bonuses on the dungeon sidebar. <code>/dungeon setbonus</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Bingo',
    title: 'Improved: Catch Bingo is a relaxed weekly card again — and it pays itself',
    changes: [
      { type: 'improved', text: 'By popular request, <strong>/bingo</strong> is back to a <strong>weekly</strong> card instead of a 6-hour sprint — and rewards now <strong>pay out automatically</strong> the instant you complete a row or the full card, with no claim button and no rush. The 16-species roll and every bonus it feeds are unchanged; it’s just a cozy side-goal you chip away at over the week again. <code>/bingo</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Poké Hunts',
    title: 'Improved: the hardest Poké Hunts got less punishing',
    changes: [
      { type: 'improved', text: 'The <strong>Hard, Insane and Master</strong> hunt tiers are softened back toward their older difficulty: <strong>nature requirements are gone</strong> (an uncounterable 1-in-25 roll with no server Synchronize), Master no longer demands a <strong>Hidden Ability</strong>, and the single-stat and total IV floors are lowered across the board. Payouts, timers, entry fees and the poké-ball / fully-evolved gates are unchanged. <code>/hunt</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Dungeons',
    title: 'New: mob-wave Arena chambers + an on-screen objective bar',
    changes: [
      { type: 'new', text: 'Dungeons can now include <strong>Arena chambers</strong> — walk your whole party in and the room seals, then you fight <strong>five escalating waves</strong> of aggressive Pokémon (fodder, elites, and a scaled-up boss on the final wave) before it opens again. <code>/dungeon</code>' },
      { type: 'improved', text: 'Your <strong>current objective now shows on a boss bar</strong> at the top of the screen with a live progress gauge, so it’s no longer buried in chat. Sword-killing a dungeon mob also correctly counts toward kill objectives now — not just Cobblemon battles. <code>/dungeon</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Raid Boss',
    title: 'Improved: raid bosses now telegraph their weakness',
    changes: [
      { type: 'improved', text: 'A raid boss’s type weakness already rotates as it loses HP — now it’s actually <strong>visible</strong>. The raid boss bar shows the current <strong>⚠ WEAK: TYPE</strong>, and every phase change throws a center-screen title telling the whole raid what to bring next. No more spamming one move blind — you can read the fight. <code>/raid</code>' },
    ],
  },
  {
    date: '2026-07-03',
    tag: 'Quality of Life',
    title: 'Fixed: buying a PC box could always fail',
    changes: [
      { type: 'fixed', text: 'Buying an extra PC box (through <strong>/passive</strong>) could fail every single time with “couldn’t add a PC box right now — you were not charged.” The underlying box-resize call is fixed, so boxes now purchase and persist correctly. Anyone who hit the error was never charged. <code>/passive</code>' },
    ],
  },
  {
    date: '2026-07-02',
    tag: 'Gyms',
    title: 'Improved: every gym now runs on one stable battle engine',
    changes: [
      { type: 'improved', text: 'All gym battles — Singles and Doubles — now run through the same <strong>RCT</strong> engine Battle Tower uses, with the older AI kept only as an emergency fallback. This kills a whole class of mid-battle force-switch stalls. Singles gyms keep their Terastal ban, and a singles leader now appears as a humanoid NPC on the pad. <code>/gym</code>' },
      { type: 'improved', text: 'When the shared battle engine wedges, it now <strong>self-heals in seconds</strong> instead of minutes and stops throwing you into a dead engine while it recovers — so far fewer challenges get burned on a “no response from the battle engine” start. <code>/gym</code>' },
    ],
  },
  {
    date: '2026-07-02',
    tag: 'PvP',
    title: 'Fixed: base Kyurem is legal again in ranked & gyms',
    changes: [
      { type: 'fixed', text: 'Base <strong>Kyurem</strong> is National Dex OU, not Uber — it was being wrongly banned in Singles gym and ladder battles. It’s unbanned; only <strong>Kyurem-Black</strong> and <strong>Kyurem-White</strong> stay Uber-banned. <code>/pvp</code> · <code>/gym</code>' },
    ],
  },
  {
    date: '2026-07-01',
    tag: 'PvP',
    title: 'New: solo-queue AI fallback so you can climb off-peak',
    changes: [
      { type: 'new', text: 'Use <strong>/pvp queue</strong> and if no human match is found within 15 seconds you’ll battle an <strong>AI Trainer</strong> instead, so you can keep climbing toward Ultraball even when nobody’s online. AI wins pay reduced RP, don’t touch your win/loss record, and <strong>can’t promote you past Ultraball</strong> — Masterball stays strictly player-vs-player. <code>/pvp</code>' },
    ],
  },
  {
    date: '2026-07-01',
    tag: 'Fishing',
    title: 'Changed: fishing events run on a set schedule + rare fish are event-only',
    changes: [
      { type: 'improved', text: 'Fishing tournaments and the Mystery Tide no longer fire hourly — they now run on a <strong>fixed daily schedule</strong> (default 02:00, 07:00, 14:00 and 19:00 server time). The <strong>Mystery Tide</strong> is now a gamble: it names five candidate biomes but only <strong>one</strong> actually holds the tide, and there are <strong>no hints</strong> — fishing a wrong biome stays completely silent. <code>/fish</code>' },
      { type: 'improved', text: 'To stop around-the-clock macro farming, <strong>Legendary and Mythic fish now only bite during a live tournament window</strong>. Outside events the odds redistribute down to Epic-and-below. <code>/fish</code>' },
    ],
  },
  {
    date: '2026-06-28',
    tag: 'Ranks',
    title: 'New: Regional Dex tracks for every generation',
    changes: [
      { type: 'new', text: 'On top of the national Dex, every region from <strong>Kanto to Paldea</strong> now has its own completion track. Register <strong>25%, 50%, 75% and 100%</strong> of a region’s Pokémon and each milestone pays out — coins, tokens, and a <strong>Dex Crate key at 100%</strong>. It reuses the Pokémon you’ve <strong>already caught</strong>, so past progress counts the moment the track goes live. Open <strong>/regiondex</strong> to see all nine regions and how close you are on each. <code>/regiondex</code>' },
    ],
  },
  {
    date: '2026-06-28',
    tag: 'Mail',
    title: 'Fixed: mailbox clear no longer destroys unclaimed rewards',
    changes: [
      { type: 'fixed', text: 'A daily admin mailbox-clear was wiping mail that still held <strong>unclaimed</strong> items and currency — including level-crate keys players hadn’t collected yet. The clear is now safe by default: it removes spam, fully-claimed, expired and revoked mail, but <strong>preserves any mail still carrying unclaimed rewards</strong>, so nothing you haven’t opened gets deleted. <code>/mail</code>' },
    ],
  },
  {
    date: '2026-06-28',
    tag: 'PvP',
    title: 'Improved: friendly duels bring your full team + a visible move timer',
    changes: [
      { type: 'improved', text: 'Direct R-key challenges and <strong>/pvp challenge</strong> duels no longer force you to pick 4 of 6 in Team Preview — that VGC rule is now <strong>ranked / ladder only</strong>. Friendly duels bring your <strong>full party</strong>: you pick just your on-field lead(s) — 1 in Singles, 2 in Doubles — and the rest ride along as usable reserves, so you can finally practise the official National Dex Doubles OU format. <code>/pvp</code>' },
      { type: 'improved', text: 'The per-turn battle timer is now <strong>visible on the action bar</strong> — a green → yellow → red countdown shown to both players every second during the move-choice window, across every PvP battle type (ranked, ladder, Warzone, friendly). <code>/pvp</code>' },
    ],
  },
  {
    date: '2026-06-28',
    tag: 'Safari',
    title: 'Fixed: server crash when a Safari pass expired',
    changes: [
      { type: 'fixed', text: 'Closed a crash where the whole server could go down when a player’s Safari pass expired — the exit teleport was firing mid server-tick. Pass expiry and exit are now handled safely off the tick loop. <code>/safari</code>' },
    ],
  },
  {
    date: '2026-06-28',
    tag: 'Area Zero',
    title: 'Fixed: PvP kills could be farmed for skill charges',
    changes: [
      { type: 'fixed', text: 'Trading player kills in Area Zero could rapidly bank Paradox Gauge <strong>skill charges</strong> (the zone-wide AOE casts) — a player kill was the single biggest gauge fill and had no anti-farm guard, so two players (or an alt) could trade kills to spam zone-wide skills on everyone in the sphere. Kill-based gauge gain is now capped at the wild-mon rate, with a per-victim cooldown. <code>/skill</code>' },
    ],
  },
  {
    date: '2026-06-27',
    tag: 'Casino',
    title: 'New: Lucky Key Spin — a 100k coin-sink gamble',
    changes: [
      { type: 'new', text: 'A new game joins <strong>/casino</strong>: <strong>Lucky Key Spin</strong>. Pay a flat <strong>100,000 coins</strong> to spin an animated case-roll reel for a weighted key prize — <strong>45% Vote Key / 22.5% Legacy Key / 22.5% Origin Key</strong>, with a 10% bust as the house edge. Win a Legacy or Origin key and it’s announced server-wide. Everyone also gets <strong>one free spin every 24h</strong>. <code>/keyspin</code> (alias <code>/lucky</code>), or <code>/keyspin free</code> for the daily.' },
    ],
  },
  {
    date: '2026-06-27',
    tag: 'Playtime',
    title: 'New: Playtime Rewards — an infinite /playtime claim ladder',
    changes: [
      { type: 'new', text: '<strong>/playtime</strong> (alias <strong>/pt</strong>) opens a claim ladder that rewards <strong>active</strong> play: every 10h unlocks a tier, and every 100h pays a bigger haul — and it <strong>never stops</strong>, looping the major reward every 100h past 1000h. Click any glowing tile to claim everything you’re owed in one shot. Playtime is AFK-adjusted, so idling never advances it, and milestone titles drop at 100h / 250h / 500h / 1000h. <code>/playtime</code>' },
    ],
  },
  {
    date: '2026-06-27',
    tag: 'Raid Boss',
    title: 'Fixed: offline-at-payout raiders lost their rewards',
    changes: [
      { type: 'fixed', text: 'Top-damage raiders who briefly disconnected or lagged out the instant a raid boss died were skipped entirely by the coin payout — the classic “did enough damage, got no money” report. Payouts now reach everyone who qualified, even if they dropped at the exact moment of the kill. <code>/raid</code>' },
    ],
  },
  {
    date: '2026-06-27',
    tag: 'Ranks',
    title: 'New: instant Shiny Dex refresh',
    changes: [
      { type: 'new', text: 'Added <strong>/shinydex refresh</strong> (and a Refresh button in the GUI) so you can register stored shinies instantly instead of relogging. Background sweeps already pick up party + PC shinies within a minute, but the button gives you the update on demand — no more risky rapid relogging to force a scan. <code>/shinydex</code>' },
    ],
  },
  {
    date: '2026-06-27',
    tag: 'Pokémon',
    title: 'Fixed: fusion conversion, Pokédex voucher & breeding bugs',
    changes: [
      { type: 'fixed', text: '<strong>/pokeconvert</strong> now refuses fused Pokémon (Necrozma, Kyurem, Calyrex and addon fusions) instead of sealing them into a capsule they could never be split out of again — unfuse first, then convert.' },
      { type: 'fixed', text: 'The Pokédex Entry Voucher no longer offers species you’ve <strong>already</strong> registered — multi-word caught species (Tapu Koko and friends) now correctly drop out of the picker.' },
      { type: 'fixed', text: 'Single-ability Pokémon (e.g. Clauncher) are no longer mis-read as having a Hidden Ability and wrongly locked out of non-OT breeding.' },
    ],
  },
  {
    date: '2026-06-26',
    tag: 'Ranks',
    title: 'Improved: Pokédex completion rewards buffed + back-paid',
    changes: [
      { type: 'improved', text: 'Every Pokédex completion tier now pays out more coins, tokens and keys. Because dex tiers are one-time claims, anyone who <strong>already claimed</strong> a tier gets the difference <strong>back-paid to /mail</strong> on their next login — so early completionists aren’t shortchanged by the buff. <code>/ranks</code>' },
    ],
  },
  {
    date: '2026-06-26',
    tag: 'Jobs',
    title: 'Improved: Slayer now pays for 11 more mobs',
    changes: [
      { type: 'improved', text: 'The Slayer job was missing a chunk of common hostiles, so a lot of grinding paid nothing. Added <strong>11 more mob types</strong> to the kill table — zombified piglins, piglins, zoglins, vexes, shulkers, silverfish, endermites, and slimes / magma cubes (at a low per-kill rate so split-farms can’t trivially slam the paycheck cap). <code>/jobs</code>' },
    ],
  },
  {
    date: '2026-06-26',
    tag: 'Clans',
    title: 'Improved: /clan kick can now remove offline members',
    changes: [
      { type: 'improved', text: '<strong>/clan kick</strong> previously only matched currently-online players, so an inactive member who’d stopped logging in could never be removed. It now resolves clanmates by name (with tab-completion) and kicks offline members by UUID — the role rules for who-can-kick-whom are unchanged. <code>/clans</code>' },
    ],
  },
  {
    date: '2026-06-26',
    tag: 'Pokeditor',
    title: 'Fixed: Hidden Power charged tokens but never learned',
    changes: [
      { type: 'fixed', text: 'Teaching certain moves — notably <strong>Hidden Power</strong> — could spend move tokens without the Pokémon ever actually learning the move. Move-teaching now verifies the move applied and <strong>refunds your tokens</strong> if it can’t be learned. Past failed charges are being refunded manually. <code>/pokeditor</code>' },
    ],
  },
  {
    date: '2026-06-26',
    tag: 'Quality of Life',
    title: 'Fixed: broken Pokémon interaction wheel on right-click',
    changes: [
      { type: 'fixed', text: 'Right-clicking a Pokémon (Rayquaza especially) could spam errors and fail to open the interaction wheel, thanks to a bug in an external Mega-Evolution mod. The call site is now hardened so the wheel opens normally again — and a related server hard-crash from the same mod’s glow effect was closed too.' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Clans',
    title: 'New: clan member cap + buyable member slots',
    changes: [
      { type: 'new', text: 'Clans now have a roster cap of <strong>10 members</strong> (the leader counts toward it). To grow bigger, buy <strong>extra member slots</strong> from the shared clan bank on <strong>/clans shop</strong> — each slot costs more than the last (the 11th seat is 100,000 coins, ×1.5 every slot after) up to a hard cap of <strong>20 members</strong>. Clans already over 10 get a <strong>72-hour grace window</strong> to buy slots; after that the <strong>newest-joined</strong> members are auto-removed down to the cap — leaders, vice-leaders and officers are never auto-kicked. <code>/clans shop</code>' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Leaderboard',
    title: 'New: a Dex % leaderboard',
    changes: [
      { type: 'new', text: 'A new <strong>Dex %</strong> board joins the Collection row of <strong>/lb</strong> — it ranks Pokédex completion as a percentage (e.g. <strong>73.2% (751/1025)</strong>) instead of a raw species count, so you can see who is closest to a living dex. <code>/lb</code>' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Gyms',
    title: 'Fixed: dead-on-arrival gym battles & stuck "leader is busy"',
    changes: [
      { type: 'fixed', text: 'Gym battles that silently failed to start — cancelled after ~15 seconds with no battle ever appearing — are now handled automatically. The server detects when the shared battle engine has wedged, recovers it for everyone at once, and briefly blocks new challenges with a clear <em>“the battle engine is recovering — this is NOT a loss”</em> message instead of letting you eat another dead battle. <code>/gym</code>' },
      { type: 'fixed', text: 'A gym battle that got force-closed or wedged no longer leaves the leader stuck as permanently <em>“busy with another challenge”</em> — the busy lock now clears itself (and on disconnect), so the leader is challengeable again without a restart.' },
      { type: 'fixed', text: 'Zygarde’s 10% Forme is no longer wrongly rejected as banned in NatDex Doubles OU gyms — gym legality is now form-aware, so only the actually-banned formes are blocked.' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Pokémon',
    title: 'Fixed: held-item dupe & duplicate Pokémon',
    changes: [
      { type: 'fixed', text: 'Closed a held-item duplication exploit where a Pokémon’s held item could drop to the ground during gym, Elite Four and Battle Tower battles while the Pokémon kept the item. Pokémon in your party or PC never drop their held item now — only genuinely wild ones do.' },
      { type: 'fixed', text: 'Added a duplicate-Pokémon integrity sweep that detects and removes copies of the same Pokémon left in two slots at once (party/PC), checked automatically when you join.' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Ranks',
    title: 'Fixed: Shiny Dex now registers PC shinies automatically',
    changes: [
      { type: 'fixed', text: 'The <strong>Shiny Dex</strong> no longer only counts the shinies in your party at login. It now reconciles your <strong>PC boxes</strong> — and any shiny you get mid-session via hatch, trade, GTS, crate or <code>/pokegive</code> — within about a minute, so you no longer have to cycle 6 shinies into your party and relog to register them 6 at a time. <code>/shinydex</code>' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Crates',
    title: 'Fixed: SolForge Marshadow leaking into banner pulls',
    changes: [
      { type: 'fixed', text: 'The server-exclusive <strong>SolForge Marshadow</strong> (a Black Market–only mon) could be pulled as a rare consolation prize from several <strong>/banner</strong> gacha pools. The reward pools now exclude every SolForge species, so it stays obtainable only where it’s meant to be.' },
    ],
  },
  {
    date: '2026-06-25',
    tag: 'Quality of Life',
    title: 'Improved: colored NPC nametags',
    changes: [
      { type: 'improved', text: 'NPC floating nametags are no longer all plain white — each NPC now gets a stable color from a readable palette, so a hub full of trainers actually has some variety to it.' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'World Tweaks',
    title: 'New: archaeology digs drop Cobblemon loot',
    changes: [
      { type: 'new', text: 'Brushing <strong>suspicious sand and gravel</strong> — at desert wells, desert pyramids, warm & cold ocean ruins and trail ruins — now has a chance to turn up <strong>Cobblemon loot</strong> on top of the usual pottery sherds: <strong>Rare Candy, EXP Candy, Poké Balls, relic coins</strong>, and a rare <strong>Master Ball</strong> jackpot. The bonus is additive, so you never lose the vanilla sherds. Rarely a brush even yields a <strong>Bottle Cap</strong> for IV training — occasionally a Gold (perfect-IV) one. Works in every world.' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Battle Pass',
    title: 'New: the Solar Pass — 30 days of daily rewards',
    changes: [
      { type: 'new', text: 'A new gem-only premium pass, separate from the Battle Pass. Open <strong>/bp</strong> and pick <strong>Solar Pass</strong> — buy it with Gems and you’re paid a reward bundle <strong>every day for 30 days</strong>: <strong>67,000 coins + 1 Origin Key + 1 Legacy Key + 2 Master Balls</strong>, delivered to your <strong>/mail</strong> even while you’re offline. Buy again any time to <strong>extend</strong> your days, and check days remaining + your next reward in the Solar Pass menu. <code>/bp</code>' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Economy',
    title: 'New: Gem conversion + the SolForge Black Market',
    changes: [
      { type: 'new', text: 'Gems are now earnable in-game. <strong>/gem convert &lt;n&gt;</strong> turns coins into Gems at <strong>100,000,000 coins = 1 Gem</strong> — a one-way coin sink for the server’s rarest currency. <code>/gem convert</code>' },
      { type: 'new', text: 'A shady merchant — the <strong>SolForge Black Market</strong> — now appears at Spawn on a rotating timer (every 8h for 1h) with a random, stock-limited, server-wide inventory paid in Gems. Open it with <strong>/gem shop</strong>, <strong>/blackmarket</strong> or <strong>/bm</strong> while the merchant is in town. <code>/blackmarket</code>' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Quality of Life',
    title: 'New: /effects — a premium temporary-buff shop',
    changes: [
      { type: 'new', text: '<strong>/effects</strong> (alias <strong>/buff</strong>) opens a shop that sells a <strong>temporary</strong> beneficial status effect for a premium coin price — speed, haste, strength, regeneration, night vision and more. Each buy runs for a set duration, then wears off. <code>/effects</code>' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'PvP',
    title: 'New: /scout — Battle-Scout team tracker',
    changes: [
      { type: 'new', text: 'Tired of memorising which of your opponent’s Pokémon have already been out? <strong>/scout</strong> (alias <strong>/ascscout</strong>) opens a live tracker for the battle you’re in or spectating — who’s been revealed, who’s on the field, who’s fainted, plus form, HP% and a computed speed tier. <code>/scout</code>' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Progression',
    title: 'New: Prestige — Levels Star Reset & Battle Tower Seasonal Prestige',
    changes: [
      { type: 'new', text: '<strong>Levels Prestige</strong> — hit Lv.100 and run <strong>/asclvl prestige</strong> (or <strong>/levels</strong> for the GUI) to reset to Lv.1 for a permanent <strong>Star ✨</strong>. Each Star adds a wild-shiny boost (up to +50%); Prestige is infinite. <code>/levels</code>' },
      { type: 'new', text: '<strong>Battle Tower Prestige</strong> — clear Floor 100 on a tower+format, then <strong>/ascbt prestige &lt;tower&gt;</strong> to wipe that ladder back to Floor 1 for a permanent (until the season wipe) token bonus and softened level decay. <code>/ascbt prestige</code>' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Crates',
    title: 'New: Mythical & Ultra Beast Spins',
    changes: [
      { type: 'new', text: 'Four new Spin tiers join the rotation — <strong>Mythical</strong>, <strong>Shiny Mythical</strong>, <strong>Ultra Beast</strong> and <strong>Shiny Ultra Beast</strong> — each rolling from its own dedicated pool. The Legendary Spin is now <strong>legendary-only</strong>, so every tier feels distinct.' },
    ],
  },
  {
    date: '2026-06-24',
    tag: 'Jobs',
    title: 'New: Job ranks — Novice → Master',
    changes: [
      { type: 'new', text: 'Every job now tracks its own lifetime earnings and ranks up through <strong>Novice → Apprentice → Journeyman → Expert → Master</strong>, each tier paying a bigger payout multiplier and a higher cycle cap. Check your progress with <strong>/job rank</strong>. <code>/job rank</code>' },
    ],
  },
  {
    date: '2026-06-23',
    tag: 'Quality of Life',
    title: 'New: /events — an in-game events board',
    changes: [
      { type: 'new', text: '<strong>/events</strong> opens an in-game board of upcoming events and contests, so you don’t have to watch Discord to catch them. Browse upcoming and <em>Coming soon!</em> events with their date, time (GMT+8) and signup count, and <strong>click an event to register or leave</strong> — or use <code>/events register</code> / <code>/events unregister</code>. <code>/events</code>' },
    ],
  },
  {
    date: '2026-06-23',
    tag: 'Ranks',
    title: 'Raid-den catches now count toward /dex',
    changes: [
      { type: 'fixed', text: 'Pokémon caught in <strong>raid dens</strong> now register toward your <strong>/dex</strong> completion. They previously only appeared in the native Cobblemon Pokédex — opening <code>/dex</code> now reconciles your catches on the spot, so den catches (and trades, <code>/pokegive</code> and crate grants) count immediately instead of only after a relog. <code>/dex</code>' },
    ],
  },
  {
    date: '2026-06-23',
    tag: 'PvP',
    title: 'Warzone raid dens are live',
    changes: [
      { type: 'new', text: '<strong>Raid dens now spawn inside the Warzone</strong> — wild dens appear on a timer, and a <strong>legendary den</strong> opens when Warzone Energy maxes out. Hold the area to make it open, then fight for the reward. <code>/warzone</code>' },
    ],
  },
  {
    date: '2026-06-23',
    tag: 'Area Zero',
    title: 'Fixed: phantom boss announcements',
    changes: [
      { type: 'fixed', text: 'Area Zero will no longer announce a boss that never actually spawned. A failed spawn could still fire the “a boss has spawned” alert and send you to empty coordinates — the announcement now only fires when the boss is really there.' },
    ],
  },
  {
    date: '2026-06-22',
    tag: 'Progression',
    title: 'Milestone crate keys re-grant after prestige',
    changes: [
      { type: 'fixed', text: 'After <strong>prestiging</strong>, re-hitting level milestones (50/60/70/80/90/100) now grants your <strong>level-crate keys</strong> again. They were being swallowed on the second climb — the full Lv1→100 re-climb is the gate, so the keys come back each prestige. <code>/asclvl</code>' },
    ],
  },
  {
    date: '2026-06-22',
    tag: 'Raid Boss',
    title: 'Fixed: a raid ending could lose your other battle',
    changes: [
      { type: 'fixed', text: 'Ending a <strong>raid</strong> no longer force-closes an unrelated battle you happen to be in (Elite Four, PvP or wild) and scores it as a loss. Raid cleanup is now scoped to actual raid-boss battles only, so your separate fight — and its entry fee — stays safe.' },
    ],
  },
  {
    date: '2026-06-21',
    tag: 'PvP',
    title: 'Warzone win spoils & Warzone Energy',
    changes: [
      { type: 'new', text: 'Every <strong>Warzone win</strong> now pays <strong>coins, tokens and a weighted item drop</strong> on top of your Warzone Points — and the payout scales with risk. Win <strong>without holding Steal Protection</strong> for the bigger reward (including a shot at a <strong>Legendary Core</strong>); play it safe with protection up and the rewards are leaner. <code>/pvp</code>' },
      { type: 'new', text: '<strong>Warzone Energy</strong> — a zone-wide bar that fills as players rack up <strong>wins and successful steals</strong>. When it maxes out, a <strong>wild legendary spawns inside the Warzone</strong> for everyone to fight over, then the bar drains. Server-wide alerts fire at every milestone to pull people into the zone.' },
    ],
  },
  {
    date: '2026-06-21',
    tag: 'PvP',
    title: 'Ash-Greninja is legal on Singles OU',
    changes: [
      { type: 'fixed', text: '<strong>Battle Bond / Ash-Greninja is now legal on the Singles NatDex OU ladder</strong> — it is an OU Pokémon, not Ubers. All Greninja forms are allowed in Singles again. <code>/pvp</code>' },
    ],
  },
  {
    date: '2026-06-21',
    tag: 'Titles',
    title: 'Exclusive titles are now truly one-of-a-kind',
    changes: [
      { type: 'new', text: 'Bespoke <strong>exclusive titles</strong> are now <strong>auto-granted to their owner on join</strong> — no waiting on staff to hand them over.' },
      { type: 'fixed', text: 'These one-of-a-kind titles are now <strong>locked out of the title shop</strong> so they can never be bought by anyone else. <code>/title</code>' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'Crates',
    title: 'Summon banner pricing & GUI fixes',
    changes: [
      { type: 'fixed', text: 'Group <strong>summon-banner prices are back to 50,000 a pull and 450,000 for a 10-pull</strong> after they had drifted up to 100k/900k. The correct price is restored automatically. <code>/summon</code>' },
      { type: 'fixed', text: 'The <strong>banner select screen</strong> no longer floods with duplicated tiles — it now cleanly shows the live banners plus a short “next up” preview.' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'New Player',
    title: 'Tutorial video — now in-game and on the site',
    changes: [
      { type: 'new', text: 'A full <strong>server tutorial video</strong> is now one command away. Type <code>/tutorial</code> in-game (there is also a link in <code>/help</code>) to get the official YouTube walkthrough, and it is embedded on the website at the new <strong>Tutorial</strong> page — a video version of the Beginner’s Guide.' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'Leaderboards',
    title: 'Five new leaderboards & a refreshed hub',
    changes: [
      { type: 'new', text: 'Five new leaderboards — <strong>Shiny Dex, Pokédex, PvP Wins, Total Catches and Shinies Owned</strong> — bringing the board count from 11 to 16. <code>/lb</code>' },
      { type: 'improved', text: 'The leaderboard hub now <strong>previews the live #1 leader</strong> on every tile, and your own row is highlighted with a glint and a <strong>“This is you”</strong> marker — even when your standing sits on another page.' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'Dungeons',
    title: 'A proper Dungeons hub menu',
    changes: [
      { type: 'new', text: '<code>/dungeon</code> now opens a clean <strong>hub menu</strong> instead of dropping you straight into a list — browse dungeons, track <strong>Quests &amp; Objectives</strong> with live progress bars, hit the Shard Shop, and check <strong>My Stats</strong> (completions, currency balances and your current-run state) all from one screen.' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'Safari',
    title: 'Roaming Megas can now wander outside the Safari',
    changes: [
      { type: 'new', text: 'Safari’s <strong>roaming Mega encounters</strong> can now also roll in satellite worlds like the <strong>build world and resource world</strong> — so you might cross paths with a wandering Mega outside the Safari zone itself. Raids and ambient alpha/totem spawns stay Safari-only. <code>/safari</code>' },
    ],
  },
  {
    date: '2026-06-20',
    tag: 'Area Zero',
    title: 'Ender pearls limited in Area Zero',
    changes: [
      { type: 'improved', text: '<strong>Ender pearls are now limited inside Area Zero</strong> — a possession cap plus a throw cooldown — to stop players chain-pearling away to dodge fights. PvP in the zone is meant to be committed, not a teleport spam war. <code>/az</code>' },
    ],
  },
  {
    date: '2026-06-19',
    tag: 'Ranks',
    title: 'Shiny Dex rewards & Dex Crate keys',
    changes: [
      { type: 'new', text: 'A separate <strong>Shiny Dex reward track</strong> now pays out as you register distinct shiny species, and every <strong>Dex milestone grants a Dex Crate key</strong> on top of its existing reward. <code>/ranks</code>' },
      { type: 'improved', text: 'Every tile in the <code>/ranks</code> GUI now showcases the <strong>perks that rank unlocks</strong> — not just the one you are currently on — so you can see what each rank up is worth at a glance.' },
      { type: 'fixed', text: 'Several Dex and Shiny-Dex reward tiers were paying their coins but <strong>silently skipping the Battle Tower Token reward</strong>. Every token tier now delivers both, and any tokens players were owed have been reimbursed.' },
    ],
  },
  {
    date: '2026-06-19',
    tag: 'Crates',
    title: 'Paradox & legendary IV guarantees fixed',
    changes: [
      { type: 'fixed', text: 'Summon-banner pulls of <strong>Paradox Pokémon</strong> (Walking Wake, Iron Hands, Roaring Moon…) were rolling <strong>fully random IVs</strong> instead of the guaranteed three perfect IVs. They now land on the proper IV floor. <code>/summon</code>' },
      { type: 'improved', text: '<strong>Legendary and shiny-legendary Pokémon Spins</strong> now also carry the guaranteed 3×31 IV floor (and are a touch rarer to match the banner pulls).' },
    ],
  },
  {
    date: '2026-06-19',
    tag: 'PvP',
    title: 'Urshifu-Rapid-Strike is legal on Singles OU',
    changes: [
      { type: 'fixed', text: '<strong>Urshifu-Rapid-Strike is now legal on the Singles NatDex OU ladder</strong> — it is an OU Pokémon, not Ubers. Only the <strong>Single-Strike</strong> form stays banned, so the two forms are now gated separately. <code>/pvp</code>' },
    ],
  },
  {
    date: '2026-06-19',
    tag: 'Gyms',
    title: 'Gym challenge & banlist fixes',
    changes: [
      { type: 'fixed', text: 'A live gym challenge could <strong>silently fail</strong> and show your opponent “No pending gym challenge” when the challenger’s lead Pokémon was locked by Cobblemon. Challenges now register reliably. <code>/gym</code>' },
      { type: 'fixed', text: 'Gym teams now follow the correct <strong>NatDex Doubles OU</strong> banlist, so Doubles-legal Pokémon like <strong>Manaphy</strong> are allowed in your teams again.' },
    ],
  },
  {
    date: '2026-06-19',
    tag: 'PokéWiki',
    title: 'Spawn data fixed for the Tapus & space-named species',
    changes: [
      { type: 'fixed', text: '<code>/pwiki</code> showed <strong>no spawn biomes or conditions</strong> for species whose names contain a space — the <strong>Tapus, Roaring Moon, Iron Hands, Great Tusk, Flutter Mane and Walking Wake</strong>. Their spawn data now displays correctly. <code>/pwiki</code>' },
    ],
  },
  {
    date: '2026-06-18',
    tag: 'Battle Tower',
    title: 'Battle Tower menus refreshed',
    changes: [
      { type: 'improved', text: 'All three Battle Tower screens got a visual overhaul. The hub is now a full-size board of <strong>mode-coloured tier cards</strong> with aligned Best / Rank / Floors lore, your lifetime floors climbed, and both wallets (BT Tokens + Limited Tokens) inline. <strong>Singles and Doubles are now two separate icons</strong> — the active format glows — instead of one toggle. The shop and leaderboard match the new style, with comma-formatted balances and cleaner tooltips throughout. <code>/bt</code>' },
    ],
  },
  {
    date: '2026-06-18',
    tag: 'Anti-Dupe',
    title: 'Held-item exploits closed',
    changes: [
      { type: 'fixed', text: 'Closed a set of <strong>held-item exploits</strong>. Pokémon could <strong>duplicate held crate keys and cores</strong> when fainting in battle, and <code>/pokeconvert</code> / <code>/pokegift</code> / <code>/wondertrade</code> could <strong>silently delete a held item</strong> such as a Mega Stone. Held items are now preserved on conversion and can no longer be duplicated.' },
      { type: 'fixed', text: '<strong>Starlight Fusion Pokémon can no longer be gifted or wonder-traded</strong> — they were slipping past the fusion gate because they layer forms rather than using a fusion namespace.' },
    ],
  },
  {
    date: '2026-06-18',
    tag: 'Area Zero',
    title: 'Closed a free Area Zero escape',
    changes: [
      { type: 'fixed', text: 'Patched an exploit where players could <strong>overflow the gear cap</strong> to get teleported safely to spawn — a free, no-risk exit out of Area Zero. The cap is now enforced properly. <code>/az</code>' },
    ],
  },
  {
    date: '2026-06-18',
    tag: 'Quality of Life',
    title: 'Fossil Pokémon get an IV floor',
    changes: [
      { type: 'improved', text: '<strong>Fossil-machine Pokémon</strong> now revive with a guaranteed <strong>three perfect IVs</strong>, matching the floor already used on legendary banner and crate pulls. Reviving a fossil is finally worth it.' },
    ],
  },
  {
    date: '2026-06-18',
    tag: 'Flight',
    title: 'Passive flight buyers can use /fly again',
    changes: [
      { type: 'fixed', text: '<strong>Passive flight now actually works with <code>/fly</code></strong>. The 1,000,000-coin / 24h timed-flight perk only responded to double-tap jump, and clan-fly was silently grounding it every few seconds. Both issues are fixed, so paid flight stays on. <code>/fly</code>' },
    ],
  },
  {
    date: '2026-06-16',
    tag: 'Titles',
    title: 'Prestige Crowns: Emperor, Hunter & Warden',
    changes: [
      { type: 'new', text: 'A new family of <strong>rotating prestige crowns</strong> that move to whoever earns them — separate from the permanent ♛ Conqueror crowns. The <strong>♚ Tower Emperor</strong> goes to the trainer who has climbed the <strong>furthest</strong> (highest floor and tier) in the Battle Tower; lose the lead and the crown moves.' },
      { type: 'new', text: 'Area Zero now awards three <strong>Hunter</strong> crowns — <strong>Alpha Hunter, Paradox Hunter and Legendary Hunter</strong> — to the players who have defeated the most <strong>wild Alpha, Paradox, and Legendary/Mythical Pokémon</strong> inside the zone. Every wild kill in Area Zero now counts toward them. <code>/az</code>' },
      { type: 'new', text: 'The <strong>❀ Safari Warden</strong> crown goes to the most active Safari trainer, scored on total <strong>catches plus Tera &amp; Dynamax raid clears</strong> across all your runs. <code>/safari</code>' },
      { type: 'improved', text: 'The <code>/titles</code> list is now <strong>sorted by rarity</strong>, so your rarest titles sit up top.' },
    ],
  },
  {
    date: '2026-06-16',
    tag: 'Jobs',
    title: 'Job ranks — progression tiers with perks',
    changes: [
      { type: 'new', text: 'Every job now ranks up on its own, from <strong>Novice → Apprentice → Journeyman → Expert → Master</strong>, based on that job’s all-time earnings (each job grinds independently). Higher rank means a <strong>bigger payout multiplier</strong> (up to ×1.35 at Master), a <strong>bigger per-cycle cap</strong>, and a cosmetic badge like <strong>“✦ Master Farmer”</strong> shown on your job tiles. Hitting Master broadcasts server-wide. Check it with <code>/job rank</code>.' },
      { type: 'improved', text: 'No reset — everyone starts at Novice and ranks up from current activity, with no change to existing balances. <code>/jobs</code>' },
    ],
  },
  {
    date: '2026-06-16',
    tag: 'PvP',
    title: 'Elite Four & VGC Doubles fixes',
    changes: [
      { type: 'fixed', text: '<strong>VGC Doubles now battles with the four Pokémon you pick</strong> at team preview, not your whole party. Pick your four and those are the ones that fight — un-picked Pokémon are never touched, and fused/aspect forms keep their data.' },
      { type: 'fixed', text: 'A <strong>frozen Elite Four battle no longer counts as a loss</strong>. If a challenge genuinely hangs mid-fight, it’s now resolved as a void — your entry fee is <strong>refunded</strong> and <strong>no cooldown</strong> is applied. Playing then quitting to dodge a defeat still counts as a loss, so the anti-dodge protection stays.' },
      { type: 'improved', text: 'The lost-challenge cooldown is cut from <strong>48 hours to 12 hours</strong>, keeping the ladder active without removing the anti-spam gate. <code>/ladder</code>' },
    ],
  },
  {
    date: '2026-06-16',
    tag: 'Battle Tower',
    title: 'Two competitive move loopholes closed',
    changes: [
      { type: 'fixed', text: 'In <strong>Little Cup</strong>, the fixed-damage moves <strong>Dragon Rage</strong> (40 HP) and <strong>Sonic Boom</strong> (20 HP) are now banned — at the Lv.5 lock they OHKO/2HKO almost the whole format, which is exactly why Smogon bans them.' },
      { type: 'fixed', text: 'Closed a defuse-and-keep-move exploit: a player could fuse, learn the fusion-exclusive move <strong>Nihil Light</strong>, then defuse back to plain Rayquaza (tier-legal in Ubers) while keeping the move. Fusion-exclusive moves are now banned in every clause-enforced tier.' },
    ],
  },
  {
    date: '2026-06-15',
    tag: 'PvP',
    title: 'Warzone daily format rotation',
    changes: [
      { type: 'new', text: 'The <strong>Warzone format now rotates every day at midnight (SGT)</strong>. The tier cycles <strong>NatDex OU → NatDex Ubers → Anything Goes</strong>: Ubers days let legendaries loose, Anything Goes days drop all competitive bans. Every day still requires level 100, fully evolved, and no duplicate species. <code>/pvp</code>' },
      { type: 'new', text: 'The battle style now <strong>alternates Singles ↔ Doubles</strong> daily too. With both cycles flipping, you get fresh combos all week — <em>OU Singles → Ubers Doubles → AG Singles → OU Doubles…</em> A server message announces each day’s format; check <code>/pvp</code> or the Enter-the-Warzone button to see what’s live.' },
    ],
  },
  {
    date: '2026-06-15',
    tag: 'Crates',
    title: 'One flat summon price on every banner',
    changes: [
      { type: 'improved', text: 'Every summon banner now costs the same — <strong>100,000 coins per pull</strong> and <strong>900,000 for a 10-pull</strong>. No more banner being a cheaper outlier, and rotations no longer reset a banner to a stale low price. <code>/summon</code>' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'Battle Tower',
    title: 'Battle Tower Seasons & Conqueror Crowns',
    changes: [
      { type: 'new', text: 'The Battle Tower now runs on <strong>rolling 30-day seasons</strong>. When a season rolls over every floor and first-clear leaderboard wipes and everyone re-climbs from Floor 1 — your <strong>currency and lifetime stats are kept</strong>. Check the timer with <code>/bt season</code>.' },
      { type: 'new', text: 'Seven <strong>♛ Conqueror crowns</strong> (MYTHIC titles) go to the <strong>first player to clear Floor 50</strong> of each tier — Uber, OU, UU, RU, NU, Little Cup and Anything Goes. Win one and it’s <strong>yours forever</strong>; only the “reigning champ” pointer moves when someone else first-clears next season.' },
      { type: 'fixed', text: 'Closed an exploit where the <strong>Uber tower ran no clauses at all</strong> — Starlight Fusions (e.g. a Cosmog + Rayquaza fusion), the Species Clause and the Mega-Rayquaza guard were all being skipped. Every tier now enforces its banlist.' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'Dungeons',
    title: 'Puzzles, parkour & trainer battles',
    changes: [
      { type: 'new', text: 'Dungeons gained three new objective types: <strong>block-sequence puzzles</strong>, <strong>parkour courses</strong> (fall and you’re sent back to your last checkpoint, not the start), and <strong>skill-check trainer battles</strong> against full authored teams — built for paradox squads. Lose a trainer fight and you’re healed and returned to your checkpoint to retry.' },
      { type: 'new', text: 'A live <strong>dungeon sidebar</strong> now shows your objective, sidequests, party HP &amp; lives, and the boss HP bar during chamber fights — just like Area Zero. <code>/dungeon</code>' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'Jobs',
    title: 'New job: Lumberjack',
    changes: [
      { type: 'new', text: 'A dedicated <strong>🪓 Lumberjack</strong> job pays <strong>60 coins per log</strong> you chop (every wood, stem and hyphae type). Logs moved off Farmer, so chopping is now its own role. Placing a log then breaking it pays nothing. <code>/jobs</code>' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'Gyms',
    title: 'Gym coins are now a first-clear bonus',
    changes: [
      { type: 'improved', text: 'Gym coin rewards no longer repeat daily (you could re-beat all 18 gyms for ~2.5M coins/day, forever). Coins now pay out <strong>only on your first-ever clear</strong> of each gym — the full ladder reward (15k → 270k) plus the one-time token bonus. <strong>Rare candies and TMs still drop on every re-clear</strong>, so the daily run still pays something. <code>/gym</code>' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'PvP',
    title: 'Warzone payouts buffed & Steal Protection',
    changes: [
      { type: 'improved', text: 'Warzone now pays <strong>+25 WP per win</strong> (up from +5) — a Legendary Core drops from 300 wins to 60, a Shiny Legendary from 500 to 100. <code>/pvp</code>' },
      { type: 'new', text: 'Buy <strong>Steal Protection</strong> — coin-bought insurance that shields your Pokémon from being lost on a Warzone defeat. Priced at <strong>750,000 coins</strong> so it’s a real economy sink and a deliberate choice before a risky run.' },
    ],
  },
  {
    date: '2026-06-14',
    tag: 'Quality of Life',
    title: 'Every menu now has a guide book',
    changes: [
      { type: 'new', text: 'Almost every in-game menu — crates, dungeons, gyms, jobs, safari, ranks, leaderboards, levels, mail, the Pokéditor, the PokéWiki, raids, the Battle Tower and PvP — now has an <strong>“ℹ How it works” book</strong> in the corner that explains the feature in plain language. No more asking in chat how a screen works.' },
      { type: 'improved', text: 'Added short command aliases to match the rest: <code>/npc</code>, <code>/ranks</code>, <code>/worldtweaks</code>, <code>/lvl</code> and <code>/raid</code> all work now.' },
    ],
  },
  {
    date: '2026-06-13',
    tag: 'Titles',
    title: 'Titles are now a tradeable item',
    changes: [
      { type: 'new', text: 'Titles can now be bought, sold and traded as <strong>nametag items</strong> in six rarities (Common → Mythic). Right-click one to unlock and equip that title. They show up in crates, with dungeon / raid / Area Zero drops to follow.' },
      { type: 'improved', text: 'Your <strong>Shards</strong> and <strong>Gems</strong> balances are back on the sidebar.' },
    ],
  },
  {
    date: '2026-06-13',
    tag: 'Dungeons',
    title: 'Parties, lives & the Shard Shop',
    changes: [
      { type: 'new', text: 'Run dungeons as a <strong>party</strong> with a shared pool of lives — team up and clear together. <code>/dungeon</code>' },
      { type: 'new', text: 'The new <strong>Shard Shop</strong> spends your Shards on premium goods. <code>/dungeon shop</code>' },
      { type: 'improved', text: '<code>/dungeon</code> is now the main command (the old <code>/ascdun</code> still works). Dungeons also gained sealable boss chambers, side-quest NPCs, collectible drop nodes and mixed passive/aggressive wild spawns.' },
    ],
  },
  {
    date: '2026-06-13',
    tag: 'Crates',
    title: 'Open crates with a full inventory',
    changes: [
      { type: 'improved', text: 'Crates no longer require 10 free slots to open — anything that doesn’t fit is now <strong>mailed to you</strong> instead of being lost or dropped on the ground. <code>/mail</code>' },
    ],
  },
  {
    date: '2026-06-13',
    tag: 'Battle Tower',
    title: 'Doubles banlist fixed',
    changes: [
      { type: 'fixed', text: 'Restricted Pokémon (a <strong>Kyogre</strong> rain team, an <strong>Urshifu-Rapid-Strike</strong> team) were leaking into the OU/UU/RU/NU Doubles towers from the shared fallback pool. Those tiers now run a clean, legal team list.' },
    ],
  },
  {
    date: '2026-06-12',
    tag: 'Battle Tower',
    title: 'Endless Decay & token rebalance',
    changes: [
      { type: 'new', text: '<strong>Endless Decay</strong> is live: past a threshold your party is level-synced <em>down</em> while opponents stay at Lv.100, so high floors stay a real challenge instead of free farm. Opt-in per tower.' },
      { type: 'new', text: 'A <strong>Challenge Voucher</strong> consumable skips your high-floor loss cooldown — earnable from raids, dungeons and Area Zero.' },
      { type: 'improved', text: 'Capped the high-floor <strong>token payout</strong> so deep runs no longer print hundreds of tokens per floor and out-earn every sink in the economy.' },
    ],
  },
  {
    date: '2026-06-12',
    tag: 'Economy',
    title: 'Season 1 economy pass',
    changes: [
      { type: 'improved', text: '<code>/ecoguide</code> and the GTS “Recommended Price” tooltip now reflect the current <strong>Season 1</strong> valuations, so the marketplace and chat flex agree.' },
      { type: 'improved', text: 'Repriced the cheap-but-powerful <code>/pokeditor</code> edits (Hidden Ability, etc.) to match the rebalanced token economy.' },
    ],
  },
  {
    date: '2026-06-12',
    tag: 'Crates',
    title: 'Cosmog pity restored',
    changes: [
      { type: 'fixed', text: 'Players who had built pity on the old standalone <strong>Cosmog</strong> banner had it reset to 0 when Cosmog joined the Light Trio. Your accumulated pity has been transferred back onto the group banner.' },
    ],
  },
  {
    date: '2026-06-12',
    tag: 'Quality of Life',
    title: 'Jailed players no longer AFK-kicked',
    changes: [
      { type: 'fixed', text: 'A jailed player who couldn’t move far enough to reset the idle timer was being AFK-kicked (and in one case locked out). Jailed players are now exempt from the AFK kick.' },
    ],
  },
  {
    date: '2026-06-11',
    tag: 'Area Zero',
    title: 'Boats banned & fairer surges',
    changes: [
      { type: 'fixed', text: 'You can no longer place or ride <strong>boats</strong> inside Area Zero to skate past the combat layer.' },
      { type: 'improved', text: 'The Energy Surge fill-gate now scales with the online player count, so off-peak players still get wild legendary spawns instead of waiting hours. The Global Energy bar color reflects the active surge tier.' },
    ],
  },
  {
    date: '2026-06-11',
    tag: 'Crates',
    title: 'Crate visuals survive restarts',
    changes: [
      { type: 'fixed', text: 'Crates in custom dimensions (like the SolForge crate) no longer lose their floating name and 3D chest model after a server restart.' },
    ],
  },
  {
    date: '2026-06-11',
    tag: 'Clans',
    title: 'Land claiming fix',
    changes: [
      { type: 'fixed', text: '<code>/clans claim</code> no longer silently spends a claimblock without actually claiming the land when the claim fails.' },
    ],
  },
  {
    date: '2026-06-10',
    tag: 'PvP',
    title: 'Terastal banned on the Singles ladder',
    changes: [
      { type: 'improved', text: 'The <strong>Singles</strong> ranked ladder now runs a Terastal Clause to match National Dex OU — Tera is disabled in Singles bouts. The <strong>Doubles</strong> ladder keeps Tera legal. <code>/ladder</code>' },
    ],
  },
  {
    date: '2026-06-10',
    tag: 'Quality of Life',
    title: 'Movement & Safari fixes',
    changes: [
      { type: 'fixed', text: 'Fixed a bug that could leave you completely unable to walk or sprint (zeroed movement speed). Affected players are now auto-healed, and <code>/speed</code> / <code>/walkspeed</code> / <code>/flyspeed</code> gained a <code>reset</code> option.' },
      { type: 'fixed', text: 'The <strong>Safari</strong> is now build-protected — no more scooping or placing water and lava in the shared Safari world.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Passives',
    title: 'Toggle your Night Vision passive',
    changes: [
      { type: 'new', text: 'Bought the <strong>Permanent Night Vision</strong> passive? You can now switch the effect on/off without losing the unlock — click the tile in <code>/passive</code> or use <code>/passive nv</code>.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Raid Boss',
    title: 'Fairer raid payouts',
    changes: [
      { type: 'improved', text: 'Every raider past the damage threshold now gets the <strong>full participation reward</strong> — no more RNG, and no more high-damage raiders walking away empty-handed.' },
      { type: 'improved', text: 'Top rewards are back to <strong>Top 1–3</strong>; everyone placing 4th and below gets the guaranteed participation coins + candies.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Casino',
    title: 'Animated dice & blackjack',
    changes: [
      { type: 'new', text: '<code>/dice</code> now opens a chest GUI with a spinning d100 reel that decelerates and lands on your roll.' },
      { type: 'new', text: '<code>/bj</code> blackjack is now a visual card game — cards render as items, the dealer’s hole card stays face-down, and <strong>Hit / Stand / Double</strong> are clickable. Typed commands still work and the odds are unchanged.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Area Zero',
    title: 'Boss & exploit fixes',
    changes: [
      { type: 'fixed', text: 'Bosses that could linger for hours now have a hard lifespan cap and always despawn on time.' },
      { type: 'fixed', text: 'A lag-related bug that could consume your ball without delivering a boss catch is fixed.' },
      { type: 'fixed', text: 'Combat-logging exploits closed — logging out mid-fight no longer saves your kit, and you can’t shake the combat tag by dodging until it expires.' },
      { type: 'improved', text: 'Legendary bosses no longer drop the IV Boost token (coins, tokens, EXP and candies are unchanged).' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Voting',
    title: 'Date-filtered vote leaderboard',
    changes: [
      { type: 'new', text: '<code>/vote top</code> shows the all-time top 10 voters, and <code>/vote top &lt;days&gt;</code> shows the leaders over the last N days (e.g. <code>/vote top 7</code>).' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Competitive',
    title: 'Doubles ladders fixed',
    changes: [
      { type: 'fixed', text: 'The <strong>Battle Tower</strong> and <code>/ladder</code> Doubles formats now use the correct NatDex Doubles banlist — Doubles-legal Pokémon like Mega Salamence, Flutter Mane and Urshifu-Rapid-Strike are no longer wrongly rejected.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Quality of Life',
    title: 'Cooking Pot fix',
    changes: [
      { type: 'fixed', text: 'Quick-crafting a Poké Snack from the recipe book no longer deletes the finished snack.' },
    ],
  },
  {
    date: '2026-06-09',
    tag: 'Quality of Life',
    title: 'Shorter commands & a fresh site',
    changes: [
      { type: 'improved', text: 'Every system now has a short command — <code>/bt</code>, <code>/raid</code>, <code>/az</code>, <code>/dungeon</code>, <code>/gear</code>, <code>/ranks</code>, <code>/pvp</code> and more. The clunky <code>/asc</code> prefix is gone.' },
      { type: 'new', text: 'Added this Patch Notes page and a full staff Team page, and made the whole website mobile-friendly.' },
    ],
  },
  {
    date: '2026-06-08',
    tag: 'Dungeons',
    title: 'Relic & Key system',
    changes: [
      { type: 'new', text: 'Seasonal dungeons now drop <strong>relics</strong> and feature side-quests for bonus rewards.' },
      { type: 'new', text: 'Daily dungeon keys now scale with your rank.' },
    ],
  },
  {
    date: '2026-06-08',
    tag: 'Gyms',
    title: 'Gym reward revamp',
    changes: [
      { type: 'improved', text: 'Gym payouts are massively up — earn as much as <strong>120k coins</strong> on the toughest leaders, plus more Rare Candies.' },
      { type: 'new', text: 'Added a one-time <strong>first-clear bonus</strong> for every gym you beat for the first time.' },
      { type: 'fixed', text: 'Fixed a bug where some gym clears silently paid out zero coins.' },
    ],
  },
  {
    date: '2026-06-07',
    tag: 'Progression',
    title: 'Permanent Passives',
    changes: [
      { type: 'new', text: 'Buy permanent account passives with coins and tokens via <code>/passive</code> — they stack with your clan passives for even bigger bonuses.' },
    ],
  },
  {
    date: '2026-06-07',
    tag: 'PvP',
    title: 'Elite Four ladder & the Warzone',
    changes: [
      { type: 'new', text: 'The PvP ladder is now an <strong>Elite Four</strong> — beat a seat holder to claim their seat and earn daily passive income while you defend it. <code>/ladder</code>' },
      { type: 'new', text: 'The <strong>Warzone</strong> is open: hit another trainer to trigger an instant ranked battle and win Warzone Points. <code>/pvp</code>' },
    ],
  },
  {
    date: '2026-06-07',
    tag: 'Crates',
    title: 'Daily banner rotation',
    changes: [
      { type: 'improved', text: 'Gacha banners now rotate <strong>daily</strong> instead of weekly, so there is always something new to pull. <code>/summon</code>' },
    ],
  },
  {
    date: '2026-06-05',
    tag: 'Exploration',
    title: 'Umera Safari rework',
    changes: [
      { type: 'improved', text: 'A full Safari overhaul across 26 regions — roaming Megas & Totems, Tera & Dynamax raids, swarms and timed expeditions. <code>/safari</code>' },
    ],
  },
];

// =====================================================================
//  THIRD-PARTY MOD CREDITS (credits.html). Pulled from the live Pebble
//  /mods/ folder 2026-06-09 — excludes our own asc-* mods. Links/authors
//  filled in where confidently known; others listed by name + version.
// =====================================================================
const CREDITS = [
  {
    group: 'Cobblemon & Add-ons',
    items: [
      { name: 'Cobblemon', ver: '1.8.1+1.21.1', by: 'Cobblemon Team', url: 'https://modrinth.com/mod/cobblemon' },
      { name: 'Mega Showdown', ver: '1.2.0+1.8.1', url: 'https://modrinth.com/mod/mega-showdown' },
      { name: 'Starlight Fusion', ver: '1.8.0', url: 'https://modrinth.com/datapack/starlightfusion' },
      { name: 'ZA Mega Pack (zamega)', ver: '1.8.1+1.8' },
      { name: "Horret's Extended Mega", ver: '1.7.7' },
      { name: 'TMCraft', ver: '1.4.19+1.8.1' },
      { name: 'PokéBlocks', ver: '1.5.0' },
      { name: 'CobbleNav', ver: '2.4.1', by: 'gatekeep06', url: 'https://modrinth.com/mod/cobblemon-pokenav' },
      { name: 'More Cobblemon Tweaks', ver: '1.3.4', url: 'https://modrinth.com/mod/more-cobblemon-tweaks' },
      { name: 'Cobblemon Raid Dens', ver: '0.12.1', url: 'https://modrinth.com/mod/cobblemon-raid-dens' },
      { name: 'CobbleFurnies', ver: '1.2' },
      { name: 'Cobblemon No Fullness', ver: '1.0.0' },
      { name: 'Cobblemon Size Variation', ver: '1.4.0' },
      { name: 'Cobblemon Journey Mounts', ver: '1.7.2' },
      { name: 'Cobblemon EXP All', ver: '0.0.1' },
      { name: 'Capture XP', ver: '1.3.0' },
      { name: 'TIM Core', ver: '1.33.2' },
      { name: 'Catch Indicator', ver: '3.0' },
      { name: 'Complete Cobblemon Collection — Myths & Legends Compat', ver: '2.21' },
      { name: 'Safe Pastures', ver: '1.1.2' },
      { name: 'CobbleOptimizer', ver: '5.0.0' },
    ],
  },
  {
    group: 'Performance & Optimization',
    items: [
      { name: 'Sodium', ver: '0.8.12', by: 'CaffeineMC', url: 'https://modrinth.com/mod/sodium' },
      { name: 'Lithium', ver: '0.15.4', by: 'CaffeineMC', url: 'https://modrinth.com/mod/lithium' },
      { name: 'Krypton', ver: '0.2.8', by: 'astei', url: 'https://modrinth.com/mod/krypton' },
      { name: 'FerriteCore', ver: '7.0.3', by: 'malte0811', url: 'https://modrinth.com/mod/ferrite-core' },
      { name: 'ModernFix', ver: '5.25.1', by: 'embeddedt', url: 'https://modrinth.com/mod/modernfix' },
      { name: 'ImmediatelyFast', ver: '1.6.11', by: 'RaphiMC', url: 'https://modrinth.com/mod/immediatelyfast' },
      { name: 'Entity Culling', ver: '1.10.5', by: 'tr7zw', url: 'https://modrinth.com/mod/entityculling' },
      { name: 'Dynamic FPS', ver: '3.11.4', by: 'juliand665', url: 'https://modrinth.com/mod/dynamic-fps' },
      { name: 'ServerCore', ver: '1.5.19', by: 'Wesley1808', url: 'https://modrinth.com/mod/servercore' },
      { name: 'Clumps', ver: '19.0.0.1', by: 'Jaredlll08', url: 'https://modrinth.com/mod/clumps' },
      { name: 'spark', ver: '1.10.109', by: 'lucko', url: 'https://modrinth.com/mod/spark' },
      { name: 'StutterFix', ver: '0.2.3' },
      { name: 'PacketFixer', ver: '3.3.1' },
    ],
  },
  {
    group: 'Gameplay, Admin & Quality of Life',
    items: [
      { name: 'LuckPerms', ver: '5.4.140', by: 'Luck', url: 'https://luckperms.net/' },
      { name: 'TAB', ver: '5.5.0', by: 'NEZNAMY' },
      { name: 'Flan', ver: '1.12.6', by: 'Flemmli97', url: 'https://modrinth.com/mod/flan' },
      { name: 'WorldEdit', ver: '7.3.8', by: 'EngineHub', url: 'https://modrinth.com/plugin/worldedit' },
      { name: 'Chunky', ver: '1.4.23', by: 'pop4959', url: 'https://modrinth.com/mod/chunky' },
      { name: "Xaero's Minimap", ver: '26.5.0', by: 'xaero96', url: 'https://modrinth.com/mod/xaeros-minimap' },
      { name: 'Exposure', ver: '1.9.19', by: 'mortuusars', url: 'https://modrinth.com/mod/exposure' },
      { name: 'Multiworld', ver: '1.13.1' },
      { name: 'Simple Voice Chat', ver: '2.6.21', by: 'henkelmax', url: 'https://modrinth.com/mod/simple-voice-chat' },
      { name: 'Emotecraft', ver: '2.4.12', url: 'https://modrinth.com/mod/emotecraft' },
      { name: 'Ledger', ver: '1.3.5', url: 'https://modrinth.com/mod/ledger' },
      { name: 'Styled Chat', ver: '2.6.1', by: 'Patbox', url: 'https://modrinth.com/mod/styled-chat' },
      { name: 'Chat Notify', ver: '2.6.9' },
      { name: 'Fabric Tailor', ver: '2.5.0', by: 'Patbox', url: 'https://modrinth.com/mod/fabrictailor' },
      { name: '3D Skin Layers', ver: '1.11.2', url: 'https://modrinth.com/mod/3dskinlayers' },
      { name: 'Jade', ver: '15.10.5', by: 'Snownee', url: 'https://modrinth.com/mod/jade' },
      { name: 'Roughly Enough Items', ver: '16.0.799', by: 'shedaniel', url: 'https://modrinth.com/mod/rei' },
      { name: 'Inventory Control Tweaks', ver: '1.4.1' },
      { name: 'Zoomify', ver: '2.15.2', url: 'https://modrinth.com/mod/zoomify' },
      { name: 'Better Third Person', ver: '1.9.0', url: 'https://modrinth.com/mod/better-third-person' },
      { name: 'Advancement Plaques', ver: '1.6.8', url: 'https://modrinth.com/mod/advancement-plaques' },
      { name: 'Visuality', ver: '0.7.7', url: 'https://modrinth.com/mod/visuality' },
      { name: 'Particular', ver: '1.5.5', url: 'https://modrinth.com/mod/particular' },
      { name: 'Wakes', ver: '0.4.1', url: 'https://modrinth.com/mod/wakes' },
      { name: 'Reactive Music', ver: '1.2.2', url: 'https://modrinth.com/mod/reactive-music' },
      { name: 'Language Reload', ver: '1.7.6', url: 'https://modrinth.com/mod/language-reload' },
      { name: 'Handcrafted', ver: '4.0.3', url: 'https://modrinth.com/mod/handcrafted' },
      { name: 'Moar Concrete', ver: '1.3.1' },
      { name: 'HoloDisplays', ver: '0.4.8' },
      { name: 'NuVotifier', ver: '1.1.0' },
      { name: 'Skies Clear', ver: '1.1.2' },
    ],
  },
  {
    group: 'Libraries & API',
    items: [
      { name: 'Fabric Loader', ver: '0.19.2', url: 'https://fabricmc.net/' },
      { name: 'Fabric API', ver: '0.116.14', url: 'https://modrinth.com/mod/fabric-api' },
      { name: 'Fabric Language Kotlin', ver: '1.13.13', url: 'https://modrinth.com/mod/fabric-language-kotlin' },
      { name: 'Architectury API', ver: '13.0.11', by: 'shedaniel', url: 'https://modrinth.com/mod/architectury-api' },
      { name: 'Cloth Config', ver: '15.0.140', by: 'shedaniel', url: 'https://modrinth.com/mod/cloth-config' },
      { name: 'owo-lib', ver: '0.12.15.4', by: 'glisco', url: 'https://modrinth.com/mod/owo-lib' },
      { name: 'GeckoLib', ver: '4.9.2', url: 'https://modrinth.com/mod/geckolib' },
      { name: 'Trinkets', ver: '3.10.0', url: 'https://modrinth.com/mod/trinkets' },
      { name: 'Accessories', ver: '1.1.0-beta.53', url: 'https://modrinth.com/mod/accessories' },
      { name: 'Accessories Compat Layer', ver: '0.1.12' },
      { name: 'Polymer', ver: '0.9.19', by: 'Patbox', url: 'https://modrinth.com/mod/polymer' },
      { name: 'Athena', ver: '4.0.3', url: 'https://modrinth.com/mod/athena' },
      { name: 'Resourceful Lib', ver: '3.0.12', url: 'https://modrinth.com/mod/resourceful-lib' },
      { name: 'RCT API + RCT Mod', ver: '0.16.1-beta / 0.19.2-beta' },
      { name: 'Placeholder API', ver: '2.4.2', by: 'Patbox', url: 'https://modrinth.com/mod/placeholder-api' },
      { name: 'Forge Config API Port', ver: '21.1.6', url: 'https://modrinth.com/mod/forge-config-api-port' },
      { name: 'Iceberg', ver: '1.3.2' },
      { name: 'YetAnotherConfigLib', ver: '3.8.2', url: 'https://modrinth.com/mod/yacl' },
      { name: 'Mod Menu', ver: '11.0.4', by: 'TerraformersMC', url: 'https://modrinth.com/mod/modmenu' },
      { name: 'Filament', ver: '0.9.12' },
    ],
  },
];

// =====================================================================
//  STAFF TEAM (team.html). NOTE: the Discord MCP bot can only read
//  messages, not enumerate members/roles — owners below are confirmed;
//  fill in the rest (name, role, optional `mc` username for a head icon).
// =====================================================================
const TEAM = [
  {
    group: 'Core Staff',
    members: [
      { name: 'Kuro', handle: 'kuwusaki', role: 'Owner & Lead Developer', avatar: 'assets/team/kuro.gif',
        motto: 'I only require $112/month for Claude Code.',
        socials: [{ label: 'YouTube', url: 'https://www.youtube.com/@kuwusaki_' }, { label: 'GitHub', url: 'https://github.com/ASC-kuro-code' }] },
      { name: 'Indi', handle: 'IndigoPulse13_', role: 'Owner & Content Design', avatar: 'assets/team/indigopulse.jpg',
        motto: "My whole life is consistent. Everything I do — from what I eat, to when I sleep, to my recovery, to my loved ones. Everything's consistent. It's a routine for me at this point." },
      { name: 'Velpecula', handle: 'VelpeculaTheFox', role: 'Owner & Finance', avatar: 'assets/team/velpecula.gif',
        motto: "Be the baddest one they'll ever see." },
    ],
  },
  {
    group: 'Admins',
    members: [
      { name: 'Yberuuuu', role: 'Head Admin', avatar: 'assets/team/yberu.png', motto: 'Ogerponnnn.' },
      { name: 'Zeta', handle: 'justt_zeta', role: 'Manager', avatar: 'assets/team/zeta.png',
        motto: 'You only live once.' },
      { name: 'SamsonTheManiac', role: 'Admin', avatar: 'assets/team/samson.jpg',
        motto: 'MiHoYo if you’re reading this by some miracle, I am on my hands and knees BEGGING you E6S5 my Cipher on NA 615786308 PLEASEEEEE CIFERA I NEED THIS' },
      { name: 'TheGreatJenish', role: 'Admin', avatar: 'assets/team/jenish.jpg',
        motto: 'Either give up at the very beginning, or never give up.' },
      { name: 'CallMeAtom', role: 'Admin', avatar: 'assets/team/atom.jpg',
        motto: "I've died before. It was boring, so I stood up." },
    ],
  },
  {
    group: 'Moderators',
    members: [
      { name: 'LilCamo', role: 'Head Moderator', avatar: 'assets/team/lilcamo.jpg',
        motto: 'All truly strong people are kind.' },
      { name: 'VJ', role: 'Moderator', avatar: 'assets/team/vj_drawing.png' },
      { name: 'claooo', role: 'Moderator', avatar: 'assets/team/clao.png',
        motto: 'All in.', socials: [{ label: 'TikTok', url: 'https://www.tiktok.com/@ca1oooo' }, { label: 'Twitch', url: 'https://www.twitch.tv/calooloowa' }] },
      { name: 'Athyyyyy', role: 'Moderator', avatar: 'assets/team/athy.png',
        motto: 'What is life?', socials: [{ label: 'TikTok', url: 'https://www.tiktok.com/@athy_25' }, { label: 'Twitch', url: 'https://www.twitch.tv/athyyy015' }] },
      { name: 'thunderwarlord', role: 'Moderator', avatar: 'assets/team/thunder.png',
        motto: 'Be happy.' },
      { name: 'Skylermacy', role: 'Moderator' },
      { name: 'iLLus1onOp', role: 'Moderator', avatar: 'assets/team/illus1on.png', motto: 'Yum.' },
    ],
  },
  {
    group: 'Head Builder',
    members: [
      { name: 'BnanakinSkyWalkr', handle: 'rtd111', role: 'Head Builder', avatar: 'assets/team/bnanakin.png',
        motto: 'I like Potatoes.' },
    ],
  },
];

// =====================================================================
//  FAQ (faq.html). Grouped Q&A built from the most-asked questions in
//  our Discord (community-support, bug-reports, suggestions). Answers
//  may use <code>, <b>, <a> — keep them short and player-facing.
// =====================================================================
const FAQ = [
  {
    cat: 'Connecting & Setup',
    items: [
      {
        q: 'How do I join? What is the server IP?',
        a: 'The IP is <code>play.cobbleasia.net</code>. Cobble Asia runs on <b>Minecraft 1.21.1 (Fabric)</b>, so you need our modpack installed first — grab it and the step-by-step install guides from our <a class="js-discord" href="#">Discord</a>. When you join you arrive in the network lobby: type <code>/servers</code> and pick <b>Cobblemon</b>. Everything you need (downloads, launchers, versions) lives there.',
      },
      {
        q: 'I get a "NETWORK PROTOCOL ERROR" / Connection refused when joining',
        a: 'Almost always this means your client mods don\'t match the server. Check three things: (1) you\'re on <b>Fabric</b>, not Forge; (2) you\'re on Minecraft <b>1.21.1</b> exactly; (3) the <b>full Cobble Asia modpack</b> is installed in your <code>mods</code> folder. <b>Do not update individual mods</b> unless we announce it — a single mismatched mod will drop you. Still stuck? Post in <b>#community-support</b> with a screenshot of your mod list.',
      },
      {
        q: 'Which Minecraft version and loader do I need? Does Forge work?',
        a: 'Only <b>Minecraft 1.21.1 with the Fabric loader</b>. We do not support Forge, or any version higher or lower than 1.21.1 — that\'s the version Cobblemon is built for. If your launcher offers a "Forge 1.21.1" profile, that is the wrong one.',
      },
      {
        q: 'My mods won\'t load / the mod list is empty',
        a: 'Make sure you <b>extracted the mod .jar files</b> out of the downloaded zip and placed them directly inside your <code>mods</code> folder — leaving the zip in there does nothing. Don\'t mix in mods from other versions, and don\'t keep two copies of the same mod. The title screen should show "Fabric" and a mod count at the bottom-left.',
      },
      {
        q: 'Can I play on TLauncher / Prism / mobile (PojavLauncher)?',
        a: 'Yes. Our Discord has install guides for the common launchers — <b>Modrinth</b> is the easiest one-click setup, and there are separate guides for Prism/TLauncher and for mobile via <b>PojavLauncher</b>. If you use TLauncher, disable its "TL Skins" add-on, as it can conflict.',
      },
      {
        q: 'How do I register and log in?',
        a: 'We\'re an offline-mode server, so on your <b>first join</b> you set a password with <code>/register &lt;password&gt;</code>. Every join after that, log in with <code>/login &lt;password&gt;</code>. Keep your password safe — if you lose it, staff can reset it for you.',
      },
    ],
  },
  {
    cat: 'Getting Started In-Game',
    items: [
      {
        q: 'I can\'t pick a starter / the starter screen disappeared',
        a: 'This happens if you <b>catch a wild Pokémon before choosing your starter</b> — Cobblemon then thinks you already have one and hides the prompt. It\'s a Cobblemon limitation, not a bug. Ask a staff member to reset your starter eligibility and the picker will come back.',
      },
      {
        q: 'How do I set a home and get around?',
        a: 'Use <code>/sethome &lt;name&gt;</code> to save a spot and <code>/home</code> to return to it. <code>/spawn</code> takes you to spawn, <code>/rtp</code> random-teleports you into the wild to explore and catch, <code>/warp</code> reaches named destinations, <code>/back</code> returns you where you just were, and <code>/tpa &lt;player&gt;</code> requests a teleport to a friend.',
      },
      {
        q: 'How do I contact staff or get help in-game?',
        a: 'Message an online staff member with <code>/msg &lt;name&gt;</code>. For bugs, post in the <b>#bug-reports</b> forum on Discord; for setup/connection help, use <b>#community-support</b>. Add <code>help</code> after any command (e.g. <code>/bt help</code>) to see what it does.',
      },
    ],
  },
  {
    cat: 'Catching & Finding Pokémon',
    items: [
      {
        q: 'How do I find where a specific Pokémon spawns?',
        a: 'Use <code>/pwiki &lt;species&gt;</code> to look up a Pokémon\'s spawn biomes and info, or <code>/checkspawns</code> to see what can spawn where you\'re standing. The in-client <b>PokéNav</b> item also gives you a live spawn check around you. For target catches, <code>/hunt</code> points you at species worth chasing.',
      },
      {
        q: 'What is the PokéNav?',
        a: 'PokéNav is an in-client item (the CobbleNav mod, part of our pack) that shows what\'s spawning near you, RSE-style. The GUI is client-side and ships in the modpack — if you don\'t have it, reinstall the latest pack from Discord.',
      },
      {
        q: 'How do legendary and mythical spawns work?',
        a: 'Every player has their own <b>Legend bar</b> — open it with <code>/legend</code>. Playing fills it, and <b>a full bar is a guaranteed Legendary</b>: spend it with <code>/legend roll</code> and one spawns <b>for you</b>. <b>Every spin costs 10 Orbs</b> whatever the bar reads — the fill decides the odds, the Orbs buy the spin, and they come back with your bar if the Legendary can\'t materialise. You can also cash out early from around <b>20%</b> — that\'s a gamble at the odds your bar has earned (50% of the bar is roughly a 25% chance, 75% is roughly 56%), and win or lose it costs you the whole bar. Either way the bar resets to 0% and you start building again. The old shared server-wide Global Energy bar is gone — legendary hunting is personal now.',
      },
      {
        q: 'How do I fill my Legend bar?',
        a: 'Mainly <b>Daily and Weekly Quests</b> (<code>/bp</code>), <b>PvP wins</b> (<code>/pvp</code>), and defeating <b>Alpha and Paradox</b> Pokémon <b>in battle</b>. <b>Jobs</b> claims help a little, and catching (raid-den catches included), training, PokéHunts, Bingo and Battle Tower all still chip in. Every activity has a <b>cap</b> on how much of the bar it can fill — Alphas &amp; Paradox pays 100 a defeat and caps at 600, i.e. six a day — and there is a daily earning budget on top, so no single grind gets you there. If a kill pays nothing, <code>/legend</code> now tells you <b>which</b> limit stopped it. Skip an activity for a day and its energy slowly decays. ⚠️ <b>Area Zero is a known gap:</b> its alphas and paradoxes die to direct damage rather than in a Cobblemon battle, so those kills currently pay coins and bounty but no Legend energy. A fix is built and goes live with the next server update.',
      },
      {
        q: 'My Legend bar is full but nothing happened — why?',
        a: 'You have to be somewhere a Legendary can actually appear. Biome, time of day and weather all count, exactly like the spawn conditions <code>/pwiki &lt;species&gt;</code> lists. If nothing is eligible where you\'re standing, the game <b>holds your full bar</b> rather than spending it, and tells you to move — you lose nothing. Travel to a matching biome and the roll fires.',
      },
      {
        q: 'Can I get a box legendary from the Legend bar?',
        a: 'No. <b>Box legendaries are not in the wild spawn pool</b> — Mewtwo, Lugia, Ho-Oh, Kyogre, Groudon, Rayquaza, Dialga, Palkia, Giratina, Reshiram, Zekrom, Kyurem, Xerneas, Yveltal, Solgaleo, Lunala, Necrozma, Zacian, Zamazenta, Eternatus, Calyrex, Koraidon and Miraidon can\'t be rolled from your Legend bar. Everything else legendary and mythical is fair game. Box legends have their own route: <b>Legendary Contracts</b> on the Contract Board.',
      },
      {
        q: 'What is /hunt?',
        a: '<code>/hunt</code> is your personal board of tiered catch-bounties (Easy → Master) — catch a Pokémon matching the requirements and turn it in for big coins, EXP and bonus rolls. <code>/ghunt</code> is the server-wide version where the <b>first</b> player to catch the target wins the whole prize. Hunts are some of the best income on the server.',
      },
    ],
  },
  {
    cat: 'Money, EXP & Progression',
    items: [
      {
        q: 'How do I make money fast?',
        a: 'The strongest steady income is <code>/hunt</code> (personal bounties pay 75k–750k by tier) and <code>/ghunt</code> (global hunts up to 1,000,000). <code>/jobs</code> is now right behind them: a full 3-daily board pays <b>150,000 a day</b> at Apprentice and more at higher tiers, claimed from that job’s NPC. On top of that: beat <code>/gym</code> leaders, farm Area Zero bosses with <code>/az</code> (50k–300k a boss — though 10% of it goes on your own head as a bounty), <code>/vote</code> daily, and sell to other players on the <code>/bazaar</code> order book or via <code>/chestshop</code> and <code>/gts</code>. <code>/shop</code> only buys back at 2%, so it is a last resort.',
      },
      {
        q: 'How do I get EXP / level up my Pokémon?',
        a: 'Visit the <b>Training Grounds</b> with <code>/tg</code> for stacking EXP buffs, and earn Rare Candies from gyms, raids and hunts. There\'s no single official "XP farm" warp — the community builds their own and shares them as player warps (<code>/pwarp</code>), so ask around or browse the warp list.',
      },
      {
        q: 'What are relic coins for?',
        a: 'Relic coins are a base-Cobblemon item, mainly used to <b>evolve Gimmighoul into Gholdengo</b> (1,000 coins). There\'s no extra server-side use planned for them, but you can freely trade or sell spares to other players via <code>/gts</code>.',
      },
      {
        q: 'What are gems and how do I use them?',
        a: 'Gems are the server\'s <b>premium currency</b>, separate from coins. <b>They can no longer be bought with coins</b> — <code>/gem convert</code> and <code>/convert gems tokens</code> were both retired, so gems now enter play only through the store and deliberate server grants (the playtime ladder, the daily calendar, contracts and global hunts). That\'s what makes gem-priced content genuinely premium, and it\'s why <b>gem-bought Pokémon can\'t be traded or listed on the GTS</b>. Spend them in the <b>SolForge Black Market</b> (<code>/gem shop</code> or <code>/bm</code>), a rotating shop of custom Pokémon and high-end gear.',
      },
      {
        q: 'How does the Elite Four / ladder work?',
        a: '<code>/ladder</code> is <b>one board</b>: rank 1 is the <b>Champion</b>, ranks 2–5 are <b>Elite 1 through 4</b>. It used to be six parallel ladders across three formats and two styles — twenty-four seats, twenty-three of which had never been held by a player — so it was collapsed into a single throne room. You need <b>all 8 gym badges</b> to take a seat, beating the holder takes it from them, and while you hold it you are paid <b>daily by mail</b>: Champion 500,000 coins + 500 Tokens, down to Elite 4 at 150,000 + 100. Lose and you keep everything except the title, plus a <b>12-hour cooldown</b> on challenging again (buyable off for 200,000 if you are impatient). <b>Fusions are banned</b>, and a seat decays back to its NPC if the holder stops showing up. Challenge fees are currently switched <b>off</b> — when they are on, the fee goes straight to the player holding the seat.',
      },
      {
        q: 'My team is Lv 100 — can I still challenge a gym?',
        a: 'Yes. Gyms used to <b>refuse</b> an over-tier party at the door, which meant building a second team that existed only for gyms. They now <b>scale you down for the fight and put you back exactly as you were afterwards</b> — EVs, IVs, nature, ability, held item and moves all carry in untouched, so a trained Pokémon still beats an untrained one at the same level. It only ever scales <b>down</b>: a Pokémon below the seat’s tier is left alone, not handed free levels. <b>Legendaries and mythicals are banned from gym teams</b> — leave them in the PC or the challenge is refused.',
      },
      {
        q: 'What PvP is there besides the ladder?',
        a: 'Three systems, each different. <code>/ladder</code> is the <b>Elite Four</b> — take and hold one of five seats (Champion, then Elite 1–4) for daily passive income. <code>/pvp queue &lt;singles|doubles&gt;</code> enters the <b>Poké Ball League</b>, a ranked seasonal ladder where you climb tiers for rewards. <code>/warzone</code> (<code>/wz</code>) is a <b>force-fight zone</b> with a daily rotating battle format. Type <code>/pvp</code> for the hub.',
      },
      {
        q: 'Why is there a countdown/delay when I teleport?',
        a: 'The teleport warm-up is tied to your <b>rank</b> — higher progression ranks have a much shorter delay (near-instant at the top). It can\'t be removed entirely because instant teleport would let players escape PvP zones mid-fight.',
      },
    ],
  },
  {
    cat: 'World Rules & Common Confusions',
    items: [
      {
        q: 'Why can\'t I break blocks somewhere?',
        a: 'Usually one of two reasons. Some areas are <b>protected zones</b> — the server spawns, Safari, Area Zero and similar event maps are build-locked on purpose. Everywhere else, land can be <b>claimed</b> by other players (Flan claims), and you can\'t build or break inside someone else\'s claim. The <b>Nether and the normal wild are open</b> — if you can\'t break in the Nether you\'re almost certainly standing in a claim. Claim your own land to build freely.',
      },
      {
        q: 'Why are some Cooking Pot / Campfire recipes locked?',
        a: 'That\'s a Cobblemon mechanic, not a server restriction. Cooking Pot recipes <b>unlock progressively</b> as you obtain the required ingredients and plants — until then they won\'t appear in the recipe book or REI. Keep gathering ingredients and more recipes open up.',
      },
      {
        q: 'Can I use fusion / custom Pokémon in Battle Tower?',
        a: 'Yes — within each tier\'s rules. Fusions are checked against the tier you\'re entering, and some are restricted in specific tiers to keep things fair. The old crash/stall issues with fusion and Terastal forms have been <b>fixed</b>: if a team isn\'t legal for a tier the tower now tells you up front instead of erroring out mid-run.',
      },
      {
        q: 'Will the server ever wipe or reset?',
        a: 'Not within a season. Cobble Asia runs in <b>seasons</b>, and a new season is the one thing that resets the map — <b>Season 2 (Arctis) started on August 8, 2026</b>, so everything you earn now is safe for the rest of it. When a season does turn over it is announced <b>well in advance</b>, and the things that carried across the last one carried for a reason: <b>donator ranks and Season Vault contents were never touched by the Season 1 wipe</b>, and legacy SolForge gear is still playable today.',
      },
      {
        q: 'Are alternate accounts (alts) allowed?',
        a: '<b>No — one account per player.</b> Alt accounts are banned on sight, and the server enforces it at the door: if your connection already has an account on it, a second, different account is <b>refused at join</b> automatically. <b>Genuinely sharing a connection</b> with someone in your house? <b>Open a ticket first</b> and staff will add you to the exempt list — do it before the second person tries to join, not after.',
      },
      {
        q: 'I\'m being kicked at join and told my IP already has an account — am I IP banned?',
        a: 'Almost certainly not. That kick is the <b>alt-account gate</b>, not a ban — your name is nowhere in the ban list, which is why asking staff to "unban" or pardon you does nothing. Two things trigger it: someone else in your house is already playing (open a ticket to get your connection exempted), or <b>you renamed yourself</b>. We run in offline mode, so a new name counts as a brand-new account, and your old one is the "alt" it\'s seeing. <b>The quickest fix for a rename is to change your name back to the one you first joined with</b> — that always gets you in. If you can\'t, open a ticket and staff will sort it out.',
      },
    ],
  },
];

// =====================================================================
//  VOTE (vote.html). One entry per vote site — add a site by adding a
//  line here. `name` is the display name, `url` is the vote link.
//  Rewards mirror asc-voting's in-game config (vote key + coins, plus
//  streak bonuses) — keep in sync if the in-game rewards change.
// =====================================================================
const VOTE_SITES = [
  { name: 'Minecraft-MP', url: 'https://minecraft-mp.com/server/357992/vote/' },
  { name: 'MinecraftServers.org', url: 'https://minecraftservers.org/vote/687471' },
  { name: 'TopG', url: 'https://topg.org/minecraft-servers/server-682257' },
  { name: 'TopMinecraftServers', url: 'https://topminecraftservers.org/vote/43474' },
  { name: 'Minecraft-ServerList', url: 'https://minecraft-serverlist.com/server/5283/vote' },
  { name: 'MineList.net', url: 'https://minelist.net/vote/5293' },
  { name: 'Minecraft-Server-List.com', url: 'https://minecraft-server-list.com/server/520843/vote/' },
  { name: 'MinecraftBestServers', url: 'https://minecraftbestservers.com/server-cobbleasia.7049/vote/' },
];

const VOTE_REWARDS = {
  perVote: ['1× Vote Crate Key', '5,000 coins'],
  streaks: [
    { day: 7, reward: '2× Vote Crate Keys' },
    { day: 30, reward: '5× Vote Crate Keys' },
  ],
};
