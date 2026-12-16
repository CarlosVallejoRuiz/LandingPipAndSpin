/**
 * English: the page's default language and the source of every key.
 * The terms (Chips, Mult, Small Blind, Back Room, The Shell Man…) are the game's own English texts.
 * Colour marks: [c] cyan = Chips, [m] crimson = Mult and croupiers, [b] brass = money, rounds and combos.
 */
export const en = {
  'meta.title': 'Pip & Spin: a roguelike of dice and roulette',
  'meta.description':
    'Roll the dice, bet on the felt, spin the wheel and beat one croupier after another… or sign the pact. A pixel-art roguelike by Tundra Games, coming soon to Steam.',

  'a11y.skip': 'Skip to content',
  'lang.label': 'Language',

  'nav.label': 'Sections',
  'nav.table': 'How it plays',
  'nav.trailer': 'Trailer',
  'nav.croupiers': 'Croupiers',
  'nav.daily': 'Daily',
  'nav.bar': 'The bar',
  'nav.pact': 'Playtest',

  'hero.logoAlt': 'Pip & Spin',
  // Espacios de no separación: si la cinta se parte (móvil), que sea «DICE & ROULETTE / ROGUELIKE».
  'hero.ribbon': 'DICE\u00a0&\u00a0ROULETTE ROGUELIKE',
  'hero.menuLabel': 'Start here',
  'hero.menu.trailer': 'TRAILER',
  'hero.menu.steam': 'STEAM',
  'hero.menu.table': 'HOW TO PLAY',
  'hero.menu.croupiers': 'CROUPIERS',
  'hero.menu.bar': 'THE BAR',
  'hero.menu.playtest': 'PLAYTEST',
  'hero.menu.discord': 'DISCORD',
  'hero.hint.default': 'Soon on Steam',
  'hero.hint.trailer': '32 seconds of play',
  'hero.hint.steamSoon': 'Page coming soon',
  'hero.hint.steam': 'Add to wishlist',
  'hero.hint.table': 'How a hand goes',
  'hero.hint.croupiers': 'Fourteen bosses',
  'hero.hint.bar': '56 upgrades',
  'hero.hint.playtest': 'macOS and Windows',
  'hero.hint.discord': 'Join the table',

  'table.title': 'One hand, two games of chance',
  'table.lead':
    'A score-chasing roguelike with the rhythm of [i]Balatro[/], played with poker dice and European roulette. The [m]dice set the Mult[/], the [c]wheel pays most of the Chips[/], and every hand scores [c]Chips[/] × [m]Mult[/]. Each sum lands in order, with numbers that jump, a rising pitch and a short hit-stop.',
  'board.label': 'Scoreboard: 1785 Chips times 3 Mult makes a 5355 hand',
  'board.chips': 'CHIPS',
  'board.mult': 'MULT',
  'board.hand': 'HAND',
  'table.shotAlt':
    'A hand at The House against the Small Blind: five dice on the felt, chips on red, the second dozen and the 17, the roulette wheel, and the scoreboard waiting for the spin.',
  'table.stepsLabel': 'A hand, step by step',
  'table.step1.title': 'Roll',
  'table.step1.text':
    'Click the cup (or press Q) to throw five dice. Keep the ones you like and re-roll the rest: you get two re-rolls per hand.',
  'table.step2.title': 'Bet',
  'table.step2.text':
    'Place your six chips on the felt: singles, red or black, even or odd, low or high, and dozens. Riskier bets pay more per chip: a winning single returns [c]576 Chips[/], a dozen [c]36[/] and an even-money bet [c]6[/].',
  'table.step3.title': 'Spin',
  'table.step3.text':
    'Click the wheel (or press W). “No more bets…” A close-up follows the ball from pocket to pocket until it settles.',
  'table.step4.title': 'Score',
  'table.step4.text':
    'Winning bets bring the [c]Chips[/]. Your dice combo sets the base, from High Die [c]5[/] × [m]1[/] to Five of a Kind [c]50[/] × [m]21[/], and dice that match your winning bets add [m]Mult[/]. Then come the lucky number, the house zero, your cocktails and the boss rule.',

  'risk.title': 'The house always wants its cut',
  'risk.miss.title': 'Missing hurts',
  'risk.miss.stamp': '×0.5',
  'risk.miss.text':
    'If none of your bets wins, the house halves the hand’s [m]Mult[/]. And your chips can cover 28 of the 37 numbers at most, so there is always room for bad luck.',
  'risk.slam.title': 'Slam the table',
  'risk.slam.text':
    'When the ball enters the final stretch, time slows down and E slams the table: the ball jumps 1 to 3 pockets, but each chip has a 1 in 6 chance of falling off.',
  'risk.slam.alt':
    'Ball close-up: the ball is about to drop into 36 and the prompt reads “36? · E: slam!”, while the croupier watches.',
  'risk.anger.title': 'The croupier holds a grudge',
  'risk.anger.text':
    'Every slam angers the croupier, and each point of anger halves your [m]Mult[/] until it wears off, one point per blind cleared. A drink at the bar helps.',
  'risk.anger.alt':
    'The angry croupier, with a ×0.5 mark over his head, warns: “Do that again and see. Mult ×0.5.”',

  'cup.title': 'Shake the cup',
  'cup.text':
    'Try the dice as they roll at the table: throw, click the ones you want to keep and re-roll the rest, twice.',
  'cup.roll': 'Roll',
  'cup.reroll': 'Re-roll ({n})',
  'cup.newHand': 'New hand',
  'cup.hint.start': 'Five dice, two re-rolls.',
  'cup.hint.hold': 'Click a die to keep it, then re-roll the rest.',
  'cup.hint.done': 'No re-rolls left. In a real hand, now you bet and spin.',
  'cup.empty': 'The cup is waiting.',
  'cup.result': '[b]{combo}[/]: [c]{chips}[/] × [m]{mult}[/]',
  'cup.die': 'Die {n}: {value}',
  'cup.dieHeld': 'Die {n}: {value}, kept',
  'cup.diceLabel': 'Your dice',
  'cup.tableTitle': '[b]Dice combos:[/] [c]Chips[/] × [m]Mult[/]',
  'cup.tableNote': 'Base values at The House. Tricks bought at the bar level each combo up.',
  'combo.high': 'High Die',
  'combo.pair': 'Pair',
  'combo.twoPair': 'Two Pair',
  'combo.three': 'Three of a Kind',
  'combo.straight': 'Straight',
  'combo.full': 'Full House',
  'combo.four': 'Four of a Kind',
  'combo.five': 'Five of a Kind',

  'run.title': 'A run, ante by ante',
  'run.small': 'Small Blind',
  'run.big': 'Big Blind',
  'run.boss': 'Boss',
  'run.bar': 'Bar',
  'run.text':
    'Each ante has three rounds, each with a score target and four hands to reach it. After every blind cleared, the table takes you to the bar. Beat five bosses in one run to complete the table and unlock the next one, then keep going in endless mode or pick another table.',
  'run.lose':
    'Lose a blind and you find out the run was a pact for your soul: the table burns, the croupier turns into a demon and hands you the contract.',

  'trailer.title': 'See it in motion',
  'trailer.lead':
    'Thirty-two seconds recorded in the game itself, with its own music and sound effects and the bosses’ wordless voices.',
  'trailer.play': 'Play the trailer',
  'trailer.duration': '0:32',
  'trailer.posterAlt':
    'Pip & Spin key art: the croupiers around the table, with the logo inside a swirl of fire.',
  'trailer.galleryLabel': 'Screenshots',
  'gallery.street': 'The menu: the bar on a rainy night, with the daily challenge poster by the door.',
  'gallery.streetAlt':
    'The street menu: a brick facade in the rain, the Pip & Spin sign in flames, the chalkboard with the options and the daily poster next to the BAR sign.',
  'gallery.pickTable': 'Pick a table: seven tables, each with its own dice and chips.',
  'gallery.pickTableAlt':
    'The Pick a table screen: The House chosen, five tables locked until you beat the previous one, Hardcore always open, and a preview of the ivory dice and cyan chips.',
  'gallery.poker': 'The Poker Table: twelve-sided dice, from A to K.',
  'gallery.pokerAlt':
    'A hand at the Poker Table: dice showing 9, 7, 7, J and J, chips on the felt and the croupier in front of the bar.',
  'gallery.hardcore': 'Hardcore: singles only, with 11 chips per hand.',
  'gallery.hardcoreAlt':
    'A Hardcore hand: chips spread over single numbers and the zero, and a tooltip warning that this table only takes singles.',
  'gallery.tycoon': 'Boss: The Tycoon. No tricks: his blind just asks for more.',
  'gallery.tycoonAlt':
    'The Tycoon at the table, in a cowboy hat and bolo tie, says “No tricks here. You just pay more.” The round target is 3120.',
  'gallery.devil': 'Boss: The Devil, only in endless mode.',
  'gallery.devilAlt':
    'The Devil at the table, red and horned, says “Numbers only. I double your chips.” The target is 18,480 and the outside bets are crossed out.',

  'croupiers.title': 'The croupiers',
  'croupiers.lead':
    'Every rival sits across the table with their own bust, hands, aura, lines and wordless voice. Thirteen bosses with rules built so that no single strategy beats them all, and a fourteenth saved for endless mode. Their order comes from the run’s seed, like drawing from a bag: none repeats until all have appeared.',
  'croupiers.blinds':
    'Before each boss, the blinds: the hustler with the green visor, then the same man, promoted to fedora and cigar.',
  'croupiers.smallBlind': 'Small Blind',
  'croupiers.bigBlind': 'Big Blind',
  'croupiers.boss': 'Boss',
  'croupiers.endless': 'Endless mode only, from ante 6.',
  'boss.banker.name': 'The Blind Banker',
  'boss.banker.rule':
    'He voids your highest die. It still counts for the combination, but matches nothing.',
  'boss.cardsharp.name': 'The Cardsharp',
  'boss.cardsharp.rule': 'Pair and Two Pair give neither their [m]Mult[/] nor their level.',
  'boss.widow.name': 'The Black Widow',
  'boss.widow.rule':
    'She takes no even-money bets: no colour, parity or halves. Only singles and dozens.',
  'boss.lady.name': 'The Lady in Red',
  'boss.lady.rule': 'If red does not come up, your [m]Mult[/] ends the hand at ×0.5. The 0 too.',
  'boss.brute.name': 'The Brute',
  'boss.brute.rule': 'Each hand with no hits raises his [m]anger[/] by 1, and each slam by 2.',
  'boss.teetotaler.name': 'The Teetotaler',
  'boss.teetotaler.rule':
    'She only serves your 3 newest cocktails. The rest stay dimmed on the bar.',
  'boss.shellman.name': 'The Shell Man',
  'boss.shellman.rule':
    'If the ball would pay you, he knocks it 1 to 3 pockets. He does it twice per blind.',
  'boss.notary.name': 'The Notary',
  'boss.notary.rule': 'You cannot repeat last hand’s zones or your last single.',
  'boss.knight.name': 'The Black Knight',
  'boss.knight.rule':
    'The Lady’s opposite: black with any hit puts your [m]Mult[/] at ×1.5. Red, ×0.5.',
  'boss.tailor.name': 'The Tailor',
  'boss.tailor.rule': 'He lowers the [c]coverage cap[/] by 10 numbers, never below 18.',
  'boss.fortune.name': 'The Fortune Teller',
  'boss.fortune.rule':
    'Your previous hand’s combo gives neither its [m]Mult[/] nor its level. The first hand is free.',
  'boss.automaton.name': 'The Automaton',
  'boss.automaton.rule':
    'When he sits down, he bans your most-played combo: it gives no [m]Mult[/] and no level.',
  'boss.tycoon.name': 'The Tycoon',
  'boss.tycoon.rule': 'He forbids nothing. His blind simply asks for [b]35%[/] more.',
  'boss.devil.name': 'The Devil',
  'boss.devil.rule': 'Singles only, but he doubles your chips every hand ([c]×2[/]).',

  'daily.title': 'A new challenge every day',
  'daily.lead':
    'The poster by the bar door announces the [b]Daily[/]: a single round with a set start, the same for everyone that day. Read the flyer and, before you sit down, the [b]STOP PRESS[/] front page sets out the terms.',
  'daily.paper': 'Today’s front page: The Shell Man, and 7000 to reach in 8 hands.',
  'daily.paperAlt':
    'The STOP PRESS newspaper for December 16, 2026, headlined “Frets and tricks!”: the starting upgrades, The Shell Man’s rule, the goal of 7000 in 8 hands with fewest hands winning, attempt 1 of 3 and the “To the table” button.',
  'daily.factsLabel': 'How the daily works',
  'daily.fact.cycle':
    '[b]31 challenges[/] on a 31-day cycle, shuffled again each cycle. Each one is a single round at The House, the Poker Table or Hardcore, with its own upgrades, pockets, money and croupier’s anger from the start.',
  'daily.fact.rules':
    'Some bring a boss from the first hand; others, hard rules like [m]Narrow felt[/], [m]Worn cup[/], [m]Short shift[/] or [m]The house raises[/]. The target is set for 5 to 11 hands.',
  'daily.fact.attempts':
    '[b]Three official attempts[/] per profile and day, one per strip on the poster. Giving up counts as a loss; after the third you can keep playing, unranked.',
  'daily.fact.marks':
    'Each day is decided on one mark: fewest hands, highest hand, most money, fewest re-rolls or fewest chips. The ranking stays on your computer.',
  'daily.fact.code':
    'Every daily has its own code, like [b]R-2026-12-16[/]: type it in the Seed panel to play a past day.',
  'daily.moreLabel': 'More from the daily',
  'daily.flyer': 'The poster’s flyer: today’s deal, your three attempts and the best marks on this computer.',
  'daily.flyerAlt':
    'The “Today’s deal!” flyer for December 16, 2026: Frets and tricks, with The Shell Man’s sketch, three attempt boxes, today’s marks on this computer and the “Play daily 1/3” button.',
  'daily.tycoon': 'Another day, another boss: at The Tycoon’s ranch, most money wins.',
  'daily.tycoonAlt':
    'The STOP PRESS front page for December 15, 2026, headlined “The ranch!”: The Tycoon’s blind asks 35% more, and the goal is 8100 in 8 hands, with most money winning.',
  'daily.hardcore': 'At Hardcore: all on one number, and the highest hand wins.',
  'daily.hardcoreAlt':
    'The STOP PRESS front page for November 21, 2026, headlined “All on one number!”: start with Absinthe and a Pisco sour and reach 65,000 in 8 hands; the highest hand wins.',
  'daily.result': 'Daily cleared: your mark, your rank on this computer and the attempts you have left.',
  'daily.resultAlt':
    'The “Daily cleared!” panel: Frets and tricks, a mark of 5 hands, your best today, rank 1 of 3 on this computer, 2 attempts left today, and the “Again (2/3)” and “To menu” buttons.',

  'bar.title': 'The bar and the back room',
  'bar.lead':
    'After every blind cleared, the table takes you to the bar on its own. You cash in [b]$3, $4 or $5[/] depending on the blind, [b]$1[/] per hand left over and [b]$1[/] of interest for every $5 you keep. Then you buy, shuffle the offers, sell, or treat the croupier to a drink to cool his anger.',
  'bar.bartenderAlt':
    'The barman behind the bar: he rests, leans in, polishes a glass, shakes a cocktail, pours, gives a thumbs-up and waves.',
  'bar.shopAlt':
    'The Back Room: the barman pours a drink and says “The usual? Relax, I’ve got you covered here.” On the bar, the offers with their prices; on the right, the Anise Glass card (+1 base Mult each hand) and the Buy, Reroll and Onward buttons.',
  'bar.barman.title': 'The barman',
  'bar.barman.text':
    'He greets you, shakes, serves and wipes the bar, and from behind it he drops hints about what’s coming: he’s on your side, though he never says so. After a boss you can also buy the croupier shots, [b]$3[/] each. He can hold three. The fourth… you’ll see.',
  'bar.upgradesAlt': 'Some upgrades from the back room: level-ups, cocktails and consumables.',
  'bar.count': '56 upgrades in three families, each with its own icon and colour.',
  'bar.levelups.title': 'Level-ups',
  'bar.levelups.text':
    '12 rule upgrades and 8 tricks, for the whole run. Rules change the table (an extra chip, an old cup, pearl chips, loaded dice, a wide felt…); tricks level up a combo, from ×1.5 at level 1 to ×3.5 at level 5.',
  'bar.cocktails.title': 'Cocktails',
  'bar.cocktails.text':
    '22 passives with a condition, like jokers: a Sangria if red comes up, a Negroni for every cocktail served, a Martini if you hit while covering little. Five fit on the bar; ordering another retires the oldest.',
  'bar.consumables.title': 'Consumables',
  'bar.consumables.text':
    '8 one-use tools from the table tray (magnet, tuning fork, double or nothing, thumb…) and 6 pockets you place on a number for the whole run. You carry 3 at most.',

  'tables.title': 'Seven tables, each with its own dice',
  'tables.lead':
    'Each table changes how the run starts and brings its own dice and chips. Completing a table opens the next one and its +1, +2 and +3 levels, each with one chip fewer per hand.',
  'tables.house.name': 'The House',
  'tables.house.rule': 'The usual table: $4 and 4 hands per blind.',
  'tables.openBar.name': 'Open Bar',
  'tables.openBar.rule': 'You start with a Negroni on the bar, but no money.',
  'tables.highRoller.name': 'High Roller',
  'tables.highRoller.rule': 'You start with $14, but the croupier is already angry.',
  'tables.oldCup.name': 'Old Cup',
  'tables.oldCup.rule': 'Two Old Cups (+2 re-rolls per hand), but one hand fewer per blind.',
  'tables.marked.name': 'Marked Table',
  'tables.marked.rule': 'Pair and Three of a Kind start at level 1.',
  'tables.poker.name': 'Poker Table',
  'tables.poker.rule': 'Twelve-sided dice: A, 2–9, J (worth 10), Q and K.',
  'tables.hardcore.name': 'Hardcore',
  'tables.hardcore.rule': 'Always open: singles only, with 11 chips per hand. Every run joins its leaderboard.',

  'extras.label': 'Also in the game',
  'extras.practice': 'A 19-step guided practice that never gets stuck.',
  'extras.shelf': 'A sliding shelf with 16 achievements, 14 boss trophies, a platinum and a few secrets.',
  'extras.profiles': 'Three profiles, each with its own run, tables and lost souls.',
  'extras.seeds': 'Shareable seeds: copy the code from the pause menu and challenge someone to the same run.',
  'extras.controls': 'Q rolls, W spins and E slams; you can rebind them in Options ▸ Controls.',
  'extras.languages': 'Five languages, switchable live from the menu flags.',

  'pact.title': 'THE HOUSE PACT',
  'pact.lines': 'Whoever sits at this table\nbets more than chips.',
  'pact.statusLabel': 'Status',
  'pact.status': 'In development, with playtest builds (v1.0) for macOS and Windows.',
  'pact.steamLabel': 'Release',
  'pact.steam': 'Coming soon to Steam.',
  'pact.text':
    'Want to play before anyone else? Ask for a playtest build on our Discord, and tell us how far you got before the house collected.',
  'pact.cta.discord': 'Join the Discord',
  'pact.cta.playtest': 'Ask for a playtest build',
  'pact.cta.wishlist': 'Wishlist on Steam',
  'pact.cta.steamSoon': 'Steam page coming soon',
  'pact.contact': 'Press and business: write to Tundra Games on Discord.',
  'pact.contactEmail': 'Press and business:',
  'pact.signatureLabel': 'Signature:',
  'pact.signature': 'your soul.',

  'footer.studio': 'A game by Tundra Games',
  'footer.note': 'Pip & Spin is in development. What you see here may change before launch.',
  'footer.top': 'Back to the street',
  'footer.studioAlt': 'Tundra Games',
} as const satisfies Record<string, string>;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
