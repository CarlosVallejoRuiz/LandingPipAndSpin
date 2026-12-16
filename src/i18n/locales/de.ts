import type { Messages } from './en';

/** Deutsch, mit den Begriffen des Spiels (Chips, Small Blind, Hinterraum, Der Hütchenspieler…). */
export const de: Messages = {
  'meta.title': 'Pip & Spin: ein Roguelike mit Würfeln und Roulette',
  'meta.description':
    'Würfle, setz auf das Tuch, dreh das Roulette und schlag einen Croupier nach dem anderen… oder unterschreib den Pakt. Ein Pixel-Art-Roguelike von Tundra Games, bald auf Steam.',

  'a11y.skip': 'Zum Inhalt springen',
  'lang.label': 'Sprache',

  'nav.label': 'Abschnitte',
  'nav.table': 'So wird gespielt',
  'nav.trailer': 'Trailer',
  'nav.croupiers': 'Croupiers',
  'nav.daily': 'Tagesrunde',
  'nav.bar': 'Die Bar',
  'nav.pact': 'Playtest',

  'hero.logoAlt': 'Pip & Spin',
  'hero.ribbon': 'WÜRFEL-ROULETTE-ROGUELIKE',
  'hero.menuLabel': 'Hier geht’s los',
  'hero.menu.trailer': 'TRAILER',
  'hero.menu.steam': 'STEAM',
  'hero.menu.table': 'SPIELABLAUF',
  'hero.menu.croupiers': 'CROUPIERS',
  'hero.menu.bar': 'DIE BAR',
  'hero.menu.playtest': 'PLAYTEST',
  'hero.menu.discord': 'DISCORD',
  'hero.hint.default': 'Bald auf Steam',
  'hero.hint.trailer': '32 Sekunden Spiel',
  'hero.hint.steamSoon': 'Seite folgt bald',
  'hero.hint.steam': 'Auf die Wunschliste',
  'hero.hint.table': 'So läuft eine Hand',
  'hero.hint.croupiers': 'Vierzehn Bosse',
  'hero.hint.bar': '56 Upgrades',
  'hero.hint.playtest': 'macOS und Windows',
  'hero.hint.discord': 'Setz dich zu uns',

  'table.title': 'Eine Hand, zwei Glücksspiele',
  'table.lead':
    'Ein Punkte-Roguelike im Rhythmus von [i]Balatro[/], gespielt mit Pokerwürfeln und europäischem Roulette. Die [m]Würfel liefern den Mult[/], das [c]Roulette zahlt fast alle Chips[/], und jede Hand zählt [c]Chips[/] × [m]Mult[/]. Jede Summe kommt der Reihe nach: springende Zahlen, ein steigender Ton und ein kurzer Ruck.',
  'board.label': 'Anzeige: 1785 Chips mal 3 Mult ergeben eine Hand von 5355',
  'board.chips': 'CHIPS',
  'board.mult': 'MULT',
  'board.hand': 'HAND',
  'table.shotAlt':
    'Eine Hand im Haus gegen den Small Blind: fünf Würfel auf dem Tuch, Chips auf Rot, dem zweiten Dutzend und der 17, das Roulette und die Punkteanzeige, die auf den Dreh wartet.',
  'table.stepsLabel': 'Eine Hand, Schritt für Schritt',
  'table.step1.title': 'Würfeln',
  'table.step1.text':
    'Klick auf den Becher (oder drück Q), um fünf Würfel zu werfen. Behalte, was dir gefällt, und wirf den Rest neu: Du hast zwei Neuwürfe pro Hand.',
  'table.step2.title': 'Setzen',
  'table.step2.text':
    'Verteil deine sechs Chips auf dem Tuch: Pleins, Rot oder Schwarz, Gerade oder Ungerade, Manque oder Passe und Dutzende. Je riskanter, desto mehr zahlt jeder Chip: Ein gewonnenes Plein bringt [c]576 Chips[/], ein Dutzend [c]36[/] und eine einfache Chance [c]6[/].',
  'table.step3.title': 'Drehen',
  'table.step3.text':
    'Klick auf das Roulette (oder drück W). „Nichts geht mehr…“ Eine Nahaufnahme folgt der Kugel von Feld zu Feld, bis sie liegen bleibt.',
  'table.step4.title': 'Zählen',
  'table.step4.text':
    'Gewonnene Wetten bringen die [c]Chips[/]. Deine Würfelkombi legt die Basis fest, von Hoher Würfel [c]5[/] × [m]1[/] bis Fünfling [c]50[/] × [m]21[/], und Würfel, die zu deinen gewonnenen Wetten passen, geben [m]Mult[/] dazu. Danach kommen die Glückszahl, die Null des Hauses, deine Cocktails und die Regel des Bosses.',

  'risk.title': 'Das Haus will immer seinen Anteil',
  'risk.miss.title': 'Danebensetzen tut weh',
  'risk.miss.stamp': '×0,5',
  'risk.miss.text':
    'Gewinnt keine deiner Wetten, halbiert das Haus den [m]Mult[/] der Hand. Und deine Chips decken höchstens 28 der 37 Zahlen ab: Für Pech ist immer Platz.',
  'risk.slam.title': 'Hau auf den Tisch',
  'risk.slam.text':
    'Wenn die Kugel ins letzte Stück rollt, wird die Zeit langsamer und E haut auf den Tisch: Die Kugel springt 1 bis 3 Felder weiter, aber jeder Chip fällt mit einer Chance von 1 zu 6 vom Feld.',
  'risk.slam.alt':
    'Nahaufnahme der Kugel: Sie fällt gleich in die 36, der Hinweis lautet „36? · E: Schlag!“, und der Croupier schaut zu.',
  'risk.anger.title': 'Der Croupier ist nachtragend',
  'risk.anger.text':
    'Jeder Schlag macht den Croupier wütend, und jeder Punkt Wut halbiert deinen [m]Mult[/], bis sie verraucht: ein Punkt pro geschafftem Blind. Ein Drink an der Bar hilft.',
  'risk.anger.alt':
    'Der wütende Croupier, mit einem ×0,5-Zeichen über dem Kopf, warnt: „Noch einmal, und du siehst. Mult ×0,5.“',

  'cup.title': 'Schüttel den Becher',
  'cup.text':
    'Probier die Würfel so aus, wie sie am Tisch fallen: würfeln, die gewünschten anklicken und den Rest zweimal neu werfen.',
  'cup.roll': 'Würfeln',
  'cup.reroll': 'Neu werfen ({n})',
  'cup.newHand': 'Neue Hand',
  'cup.hint.start': 'Fünf Würfel, zwei Neuwürfe.',
  'cup.hint.hold': 'Klick einen Würfel an, um ihn zu behalten, und wirf den Rest neu.',
  'cup.hint.done': 'Keine Neuwürfe mehr. In einer echten Hand wird jetzt gesetzt und gedreht.',
  'cup.empty': 'Der Becher wartet.',
  'cup.result': '[b]{combo}[/]: [c]{chips}[/] × [m]{mult}[/]',
  'cup.die': 'Würfel {n}: {value}',
  'cup.dieHeld': 'Würfel {n}: {value}, behalten',
  'cup.diceLabel': 'Deine Würfel',
  'cup.tableTitle': '[b]Würfelkombis:[/] [c]Chips[/] × [m]Mult[/]',
  'cup.tableNote': 'Basiswerte im Haus. Tricks von der Bar heben jede Kombi eine Stufe an.',
  'combo.high': 'Hoher Würfel',
  'combo.pair': 'Paar',
  'combo.twoPair': 'Zwei Paare',
  'combo.three': 'Drilling',
  'combo.straight': 'Straße',
  'combo.full': 'Full House',
  'combo.four': 'Vierling',
  'combo.five': 'Fünfling',

  'run.title': 'Ein Lauf, Ante für Ante',
  'run.small': 'Small Blind',
  'run.big': 'Big Blind',
  'run.boss': 'Boss',
  'run.bar': 'Bar',
  'run.text':
    'Jede Ante hat drei Runden, jede mit einem Punkteziel und vier Händen, um es zu erreichen. Nach jedem geschafften Blind bringt dich der Tisch an die Bar. Schlag fünf Bosse in einem Lauf, um den Tisch zu schaffen und den nächsten freizuschalten, und spiel dann im Endlosmodus weiter oder wähl einen anderen Tisch.',
  'run.lose':
    'Verlierst du einen Blind, erfährst du, dass der Lauf ein Pakt um deine Seele war: Der Tisch brennt, der Croupier wird zum Dämon und legt dir den Vertrag vor.',

  'trailer.title': 'In Bewegung sehen',
  'trailer.lead':
    'Zweiunddreißig Sekunden, aufgenommen im Spiel selbst, mit eigener Musik, eigenen Sounds und den wortlosen Stimmen der Bosse.',
  'trailer.play': 'Trailer abspielen',
  'trailer.duration': '0:32',
  'trailer.posterAlt':
    'Titelbild von Pip & Spin: die Croupiers um den Tisch, das Logo in einem Feuerwirbel.',
  'trailer.galleryLabel': 'Bilder',
  'gallery.street': 'Das Menü: die Bar in einer Regennacht, mit dem Plakat der Tagesrunde neben der Tür.',
  'gallery.streetAlt':
    'Das Straßenmenü: eine Backsteinfassade im Regen, das Pip-&-Spin-Schild in Flammen, die Tafel mit den Optionen und das Plakat der Tagesrunde neben dem BAR-Schild.',
  'gallery.pickTable': 'Tisch wählen: sieben Tische, jeder mit eigenen Würfeln und Chips.',
  'gallery.pickTableAlt':
    'Der Bildschirm „Tisch wählen“: Das Haus ausgewählt, fünf Tische gesperrt, bis du den vorigen schaffst, Hardcore immer offen und eine Vorschau der elfenbeinfarbenen Würfel und cyanfarbenen Chips.',
  'gallery.poker': 'Der Pokertisch: zwölfseitige Würfel, von A bis K.',
  'gallery.pokerAlt':
    'Eine Hand am Pokertisch: Würfel mit 9, 7, 7, J und J, Chips auf dem Tuch und der Croupier vor der Theke.',
  'gallery.hardcore': 'Hardcore: nur Pleins, mit 11 Chips pro Hand.',
  'gallery.hardcoreAlt':
    'Eine Hardcore-Hand: Chips auf einzelnen Zahlen und der Null verteilt und ein Hinweis, dass dieser Tisch nur Pleins annimmt.',
  'gallery.tycoon': 'Boss: Der Magnat. Keine Tricks: Seine Blind will einfach mehr.',
  'gallery.tycoonAlt':
    'Der Magnat am Tisch, mit Cowboyhut und Bolo-Krawatte, sagt „Keine Tricks. Man zahlt nur mehr.“ Das Rundenziel ist 3120.',
  'gallery.devil': 'Boss: Der Teufel, nur im Endlosmodus.',
  'gallery.devilAlt':
    'Der Teufel am Tisch, rot und gehörnt, sagt „Nur Zahlen. Ich verdopple deine Chips.“ Das Ziel ist 18.480, und die Außenwetten sind durchgestrichen.',

  'croupiers.title': 'Die Croupiers',
  'croupiers.lead':
    'Jeder Gegner sitzt dir gegenüber, mit eigener Büste, eigenen Händen, eigener Aura, eigenen Sprüchen und wortloser Stimme. Dreizehn Bosse mit Regeln, gegen die keine Strategie überall hilft, und ein vierzehnter, der für den Endlosmodus reserviert ist. Ihre Reihenfolge ergibt sich aus dem Seed des Laufs wie aus einem Beutel: Keiner kommt doppelt, bevor alle dran waren.',
  'croupiers.blinds':
    'Vor jedem Boss die Blinds: der Gauner mit dem grünen Schirm und danach derselbe, befördert zu Fedora und Zigarre.',
  'croupiers.smallBlind': 'Small Blind',
  'croupiers.bigBlind': 'Big Blind',
  'croupiers.boss': 'Boss',
  'croupiers.endless': 'Nur im Endlosmodus, ab Ante 6.',
  'boss.banker.name': 'Der Blinde Bankier',
  'boss.banker.rule':
    'Er streicht deinen höchsten Würfel. Er zählt noch für die Kombination, passt aber zu nichts.',
  'boss.cardsharp.name': 'Der Falschspieler',
  'boss.cardsharp.rule': 'Paar und Zwei Paare bringen weder ihren [m]Mult[/] noch ihre Stufe.',
  'boss.widow.name': 'Die Schwarze Witwe',
  'boss.widow.rule':
    'Sie nimmt keine einfachen Chancen: keine Farbe, Parität oder Hälften. Nur Pleins und Dutzende.',
  'boss.lady.name': 'Die Dame in Rot',
  'boss.lady.rule': 'Fällt kein Rot, endet dein [m]Mult[/] die Hand bei ×0,5. Auch bei der 0.',
  'boss.brute.name': 'Der Schläger',
  'boss.brute.rule': 'Jede Hand ohne Treffer erhöht seine [m]Wut[/] um 1, jeder Schlag um 2.',
  'boss.teetotaler.name': 'Die Abstinenzlerin',
  'boss.teetotaler.rule':
    'Sie serviert nur deine 3 neuesten Cocktails. Die anderen bleiben an der Theke gedimmt.',
  'boss.shellman.name': 'Der Hütchenspieler',
  'boss.shellman.rule':
    'Würde dir die Kugel zahlen, lenkt er sie 1 bis 3 Felder ab, zweimal pro Blind.',
  'boss.notary.name': 'Der Notar',
  'boss.notary.rule': 'Die Zonen der letzten Hand und dein letztes Plein sind gesperrt.',
  'boss.knight.name': 'Der Schwarze Ritter',
  'boss.knight.rule':
    'Das Gegenteil der Dame: Schwarz mit Treffer bringt deinen [m]Mult[/] auf ×1,5. Rot, ×0,5.',
  'boss.tailor.name': 'Der Schneider',
  'boss.tailor.rule': 'Er senkt das [c]Abdeckungslimit[/] um 10 Zahlen, nie unter 18.',
  'boss.fortune.name': 'Die Wahrsagerin',
  'boss.fortune.rule':
    'Die Kombination der letzten Hand bringt weder [m]Mult[/] noch Stufe. Die erste Hand ist frei.',
  'boss.automaton.name': 'Der Automat',
  'boss.automaton.rule':
    'Wenn er sich setzt, sperrt er deine meistgespielte Kombination: kein [m]Mult[/], keine Stufe.',
  'boss.tycoon.name': 'Der Magnat',
  'boss.tycoon.rule': 'Er verbietet nichts. Seine Blind will einfach [b]35 %[/] mehr.',
  'boss.devil.name': 'Der Teufel',
  'boss.devil.rule': 'Nur Pleins, aber er verdoppelt deine Chips in jeder Hand ([c]×2[/]).',

  'daily.title': 'Jeden Tag eine neue Herausforderung',
  'daily.lead':
    'Das Plakat neben der Bartür kündigt die [b]Tagesrunde[/] an: eine einzige Runde mit festem Start, für alle an diesem Tag gleich. Lies den Zettel, und bevor du dich setzt, nennt dir die Titelseite der [b]EILMELDUNG[/] die Bedingungen.',
  'daily.paper': 'Die Titelseite von heute: der Hütchenspieler und 7000 in 8 Händen.',
  'daily.paperAlt':
    'Die Zeitung EILMELDUNG vom 16. Dezember 2026 mit der Schlagzeile „Bünde und Tricks!“: die Start-Upgrades, die Regel des Hütchenspielers, das Ziel von 7000 in 8 Händen (die wenigsten Hände gewinnen), Versuch 1 von 3 und der Knopf „Zum Tisch“.',
  'daily.factsLabel': 'So funktioniert die Tagesrunde',
  'daily.fact.cycle':
    '[b]31 Herausforderungen[/] in einem 31-Tage-Zyklus, in jedem Zyklus neu gemischt. Jede ist eine einzige Runde im Haus, am Pokertisch oder im Hardcore, mit festen Upgrades, Fächern, Geld und Croupier-Wut von Anfang an.',
  'daily.fact.rules':
    'Manche bringen ab der ersten Hand einen Boss mit, andere harte Regeln wie [m]Enger Filz[/], [m]Abgenutzter Becher[/], [m]Kurze Schicht[/] oder [m]Das Haus erhöht[/]. Das Ziel ist auf 5 bis 11 Hände ausgelegt.',
  'daily.fact.attempts':
    '[b]Drei offizielle Versuche[/] pro Profil und Tag, einer pro Abriss am Plakat. Aufgeben zählt als Niederlage; nach dem dritten kannst du weiterspielen, außer Wertung.',
  'daily.fact.marks':
    'Jeder Tag wird nach einem Ergebnis entschieden: die wenigsten Hände, die höchste Hand, das meiste Geld, die wenigsten Neuwürfe oder die wenigsten Chips. Die Rangliste bleibt auf deinem Computer.',
  'daily.fact.code':
    'Jede Tagesrunde hat ihren Code, etwa [b]R-2026-12-16[/]: Gib ihn im Seed-Feld ein, um einen vergangenen Tag zu spielen.',
  'daily.moreLabel': 'Mehr von der Tagesrunde',
  'daily.flyer':
    'Der Zettel vom Plakat: das Angebot des Tages, deine drei Versuche und die besten Ergebnisse auf diesem Computer.',
  'daily.flyerAlt':
    'Der Zettel „Nur heute!“ vom 16. Dezember 2026: Bünde und Tricks, mit der Skizze des Hütchenspielers, drei Kästchen für die Versuche, den heutigen Ergebnissen auf diesem Computer und dem Knopf „Spielen 1/3“.',
  'daily.tycoon': 'Neuer Tag, neuer Boss: Auf der Ranch des Magnaten gewinnt das meiste Geld.',
  'daily.tycoonAlt':
    'Die Titelseite der EILMELDUNG vom 15. Dezember 2026 mit der Schlagzeile „Die Ranch!“: Die Blind des Magnaten will 35 % mehr, das Ziel ist 8100 in 8 Händen, und das meiste Geld gewinnt.',
  'daily.hardcore': 'Im Hardcore: alles auf eine Zahl, und die höchste Hand gewinnt.',
  'daily.hardcoreAlt':
    'Die Titelseite der EILMELDUNG vom 21. November 2026 mit der Schlagzeile „Alles auf eine Zahl!“: Start mit Absinth und Pisco Sour, Ziel 65.000 in 8 Händen; die höchste Hand gewinnt.',
  'daily.result':
    'Geschafft: dein Ergebnis, dein Platz auf diesem Computer und die Versuche, die dir bleiben.',
  'daily.resultAlt':
    'Das Fenster „Geschafft!“: Bünde und Tricks, ein Ergebnis von 5 Händen, dein Bestes heute, Platz 1 von 3 hier, noch 2 Versuche heute und die Knöpfe „Nochmal (2/3)“ und „Zum Menü“.',

  'bar.title': 'Die Bar und der Hinterraum',
  'bar.lead':
    'Nach jedem geschafften Blind bringt dich der Tisch von selbst an die Bar. Du kassierst [b]$3, $4 oder $5[/] je nach Blind, [b]$1[/] pro übrig gebliebener Hand und [b]$1[/] Zinsen pro $5, die du behältst. Dann kaufst du, mischst die Angebote neu, verkaufst oder lädst den Croupier auf einen Drink ein, damit seine Wut verraucht.',
  'bar.bartenderAlt':
    'Der Barkeeper hinter der Theke: Er ruht, lehnt sich vor, poliert ein Glas, schüttelt den Shaker, schenkt ein, zeigt den Daumen und winkt.',
  'bar.shopAlt':
    'Der Hinterraum: Der Barkeeper schenkt ein und sagt „Wie immer? Ganz ruhig, hier pass ich auf dich auf.“ Auf der Theke die Angebote mit ihren Preisen; rechts die Karte des Anisglases (+1 Basis-Mult pro Hand) und die Knöpfe zum Kaufen, Neu Mischen und Weitergehen.',
  'bar.barman.title': 'Der Barkeeper',
  'bar.barman.text':
    'Er grüßt, shakt, serviert und wischt die Theke, und von dahinter gibt er dir Hinweise auf das, was kommt: Er ist auf deiner Seite, auch wenn er es nie sagt. Nach einem Boss kannst du dem Croupier auch Shots spendieren, je [b]$3[/]. Drei verträgt er. Der vierte… wirst du sehen.',
  'bar.upgradesAlt': 'Einige Upgrades aus dem Hinterraum: Stufenaufstiege, Cocktails und Verbrauchsgüter.',
  'bar.count': '56 Upgrades in drei Familien, jede mit eigenem Symbol und eigener Farbe.',
  'bar.levelups.title': 'Stufenaufstiege',
  'bar.levelups.text':
    '12 Regel-Upgrades und 8 Tricks, für den ganzen Lauf. Regeln verändern den Tisch (Extra-Chip, alter Becher, Perlmutt-Chips, gezinkte Würfel, breites Tuch…); Tricks heben eine Kombi an, von ×1,5 auf Stufe 1 bis ×3,5 auf Stufe 5.',
  'bar.cocktails.title': 'Cocktails',
  'bar.cocktails.text':
    '22 Passive mit Bedingung, wie Joker: ein Sangria, wenn Rot fällt, ein Negroni pro serviertem Cocktail, ein Martini, wenn du mit wenig Abdeckung triffst. Fünf passen an die Theke; ein weiterer verdrängt den ältesten.',
  'bar.consumables.title': 'Verbrauchsgüter',
  'bar.consumables.text':
    '8 Einweg-Werkzeuge vom Tablett des Tisches (Magnet, Stimmgabel, Doppelt oder nichts, Daumen…) und 6 Felder, die du für den ganzen Lauf auf eine Zahl legst. Du trägst höchstens 3.',

  'tables.title': 'Sieben Tische, jeder mit eigenen Würfeln',
  'tables.lead':
    'Jeder Tisch verändert den Start des Laufs und bringt eigene Würfel und Chips mit. Wer einen Tisch schafft, öffnet den nächsten und dessen Stufen +1, +2 und +3, jede mit einem Chip weniger pro Hand.',
  'tables.house.name': 'Das Haus',
  'tables.house.rule': 'Der übliche Tisch: $4 und 4 Hände pro Blind.',
  'tables.openBar.name': 'Offene Bar',
  'tables.openBar.rule': 'Du startest mit einem Negroni an der Theke, aber ohne Geld.',
  'tables.highRoller.name': 'High Roller',
  'tables.highRoller.rule': 'Du startest mit $14, aber der Croupier ist schon wütend.',
  'tables.oldCup.name': 'Alter Becher',
  'tables.oldCup.rule': 'Zwei Alte Becher (+2 Neuwürfe pro Hand), aber eine Hand weniger pro Blind.',
  'tables.marked.name': 'Gezinkter Tisch',
  'tables.marked.rule': 'Paar und Drilling starten auf Stufe 1.',
  'tables.poker.name': 'Pokertisch',
  'tables.poker.rule': 'Zwölfseitige Würfel: A, 2–9, J (zählt 10), Q und K.',
  'tables.hardcore.name': 'Hardcore',
  'tables.hardcore.rule': 'Immer offen: nur Pleins, mit 11 Chips pro Hand. Jeder Lauf kommt in die Rangliste.',

  'extras.label': 'Außerdem',
  'extras.practice': 'Eine geführte Übung in 19 Schritten, die nie hängen bleibt.',
  'extras.shelf':
    'Ein verschiebbares Regal mit 16 Erfolgen, 14 Boss-Trophäen, einer Platin-Trophäe und ein paar Geheimnissen.',
  'extras.profiles': 'Drei Profile, jedes mit eigenem Lauf, eigenen Tischen und verlorenen Seelen.',
  'extras.seeds':
    'Teilbare Seeds: Kopier den Code aus dem Pausenmenü und fordere jemanden zum selben Lauf heraus.',
  'extras.controls': 'Q würfelt, W dreht und E haut zu; ändern kannst du das unter Optionen ▸ Steuerung.',
  'extras.languages': 'Fünf Sprachen, live umschaltbar über die Flaggen im Menü.',

  'pact.title': 'PAKT DES HAUSES',
  'pact.lines': 'Wer an diesem Tisch sitzt,\nsetzt mehr als nur Chips.',
  'pact.statusLabel': 'Stand',
  'pact.status': 'In Entwicklung, mit Testversionen (v1.0) für macOS und Windows.',
  'pact.steamLabel': 'Erscheinen',
  'pact.steam': 'Bald auf Steam.',
  'pact.text':
    'Willst du vor allen anderen spielen? Frag auf unserem Discord nach einer Testversion und erzähl uns, wie weit du gekommen bist, bevor das Haus kassiert hat.',
  'pact.cta.discord': 'Zum Discord',
  'pact.cta.playtest': 'Testversion anfragen',
  'pact.cta.wishlist': 'Auf Steam zur Wunschliste',
  'pact.cta.steamSoon': 'Steam-Seite folgt bald',
  'pact.contact': 'Presse und Geschäftliches: Schreib Tundra Games auf Discord.',
  'pact.contactEmail': 'Presse und Geschäftliches:',
  'pact.signatureLabel': 'Unterschrift:',
  'pact.signature': 'deine Seele.',

  'footer.studio': 'Ein Spiel von Tundra Games',
  'footer.note': 'Pip & Spin ist in Entwicklung. Was du hier siehst, kann sich bis zum Start noch ändern.',
  'footer.top': 'Zurück auf die Straße',
  'footer.studioAlt': 'Tundra Games',
};
