import type { Messages } from './en';

/** Italiano, con la terminologia del gioco (Fiches, Piccolo buio, Il retro, Il Truffatore…). */
export const it: Messages = {
  'meta.title': 'Pip & Spin: un roguelike di dadi e roulette',
  'meta.description':
    'Lancia i dadi, punta sul panno, gira la roulette e batti un croupier dopo l’altro… oppure firma il patto. Un roguelike in pixel art di Tundra Games, presto su Steam.',

  'a11y.skip': 'Vai al contenuto',
  'lang.label': 'Lingua',

  'nav.label': 'Sezioni',
  'nav.table': 'Come si gioca',
  'nav.trailer': 'Trailer',
  'nav.croupiers': 'Croupier',
  'nav.bar': 'Il bar',
  'nav.pact': 'Playtest',

  'hero.logoAlt': 'Pip & Spin',
  'hero.ribbon': 'ROGUELIKE DI DADI E ROULETTE',
  'hero.menuLabel': 'Inizia da qui',
  'hero.menu.trailer': 'TRAILER',
  'hero.menu.steam': 'STEAM',
  'hero.menu.table': 'COME SI GIOCA',
  'hero.menu.croupiers': 'CROUPIER',
  'hero.menu.bar': 'IL BAR',
  'hero.menu.playtest': 'PLAYTEST',
  'hero.menu.discord': 'DISCORD',
  'hero.hint.default': 'Presto su Steam',
  'hero.hint.trailer': '32 secondi di gioco',
  'hero.hint.steamSoon': 'Pagina in arrivo',
  'hero.hint.steam': 'Aggiungi ai desideri',
  'hero.hint.table': 'Come va una mano',
  'hero.hint.croupiers': 'Undici boss',
  'hero.hint.bar': '56 potenziamenti',
  'hero.hint.playtest': 'macOS e Windows',
  'hero.hint.discord': 'Siediti al tavolo',

  'table.title': 'Una mano, due giochi d’azzardo',
  'table.lead':
    'Un roguelike a punteggio con il ritmo di [i]Balatro[/], giocato con dadi da poker e roulette europea. I [m]dadi danno il Mult[/], la [c]roulette paga quasi tutte le Fiches[/] e ogni mano vale [c]Fiches[/] × [m]Mult[/]. Ogni somma arriva in ordine: numeri che saltano, un suono che sale di tono e una breve pausa.',
  'board.label': 'Segnapunti: 1785 Fiches per 3 di Mult fanno una mano da 5355',
  'board.chips': 'FICHES',
  'board.mult': 'MULT',
  'board.hand': 'MANO',
  'table.shotAlt':
    'Una mano in corso: cinque dadi sul panno, fiches sul tavolo delle puntate, la roulette e il croupier che aspetta accanto al segnapunti.',
  'table.stepsLabel': 'Una mano, passo dopo passo',
  'table.step1.title': 'Lancia',
  'table.step1.text':
    'Clicca il bussolotto (o premi Z) per lanciare cinque dadi. Tieni quelli che ti piacciono e rilancia il resto: hai due rilanci per mano.',
  'table.step2.title': 'Punta',
  'table.step2.text':
    'Metti le tue sei fiche sul panno: pieni, rosso o nero, pari o dispari, manque o passe e dozzine. Più rischi, più ogni fiche paga: un pieno vincente rende [c]576 Fiches[/], una dozzina [c]36[/] e una chance semplice [c]6[/].',
  'table.step3.title': 'Gira',
  'table.step3.text':
    'Clicca la roulette (o premi Spazio). «Rien ne va plus…» Un primo piano segue la pallina di casella in casella finché si ferma.',
  'table.step4.title': 'Conta',
  'table.step4.text':
    'Le puntate vincenti portano le [c]Fiches[/]. La combinazione dei dadi dà la base, da Dado alto [c]5[/] × [m]1[/] a Repoker [c]50[/] × [m]21[/], e i dadi affini alle puntate vincenti aggiungono [m]Mult[/]. Poi arrivano il numero fortunato, lo zero del banco, i tuoi cocktail e la regola del boss.',

  'risk.title': 'Il banco vuole sempre la sua parte',
  'risk.miss.title': 'Sbagliare fa male',
  'risk.miss.stamp': '×0,5',
  'risk.miss.text':
    'Se nessuna puntata vince, il banco dimezza il [m]Mult[/] della mano. E le tue fiche coprono al massimo 28 dei 37 numeri: c’è sempre spazio per la sfortuna.',
  'risk.slam.title': 'Colpisci il tavolo',
  'risk.slam.text':
    'Quando la pallina entra nel tratto finale, il tempo rallenta e Spazio colpisce il tavolo: la pallina si sposta di 1–3 caselle, ma ogni fiche ha 1 probabilità su 6 di cadere.',
  'risk.slam.alt': 'Primo piano della pallina: punta verso il 3 e l’avviso dice «Spazio: colpo!»',
  'risk.anger.title': 'Il croupier non dimentica',
  'risk.anger.text':
    'Ogni colpo fa arrabbiare il croupier, e ogni punto di rabbia dimezza il tuo [m]Mult[/] finché non gli passa, un punto per ogni buio superato. Un drink al bancone aiuta.',
  'risk.anger.alt': 'Il croupier, arrabbiato, avverte: «Rifallo e vedrai. Mult ×0,5».',

  'cup.title': 'Scuoti il bussolotto',
  'cup.text':
    'Prova i dadi come si lanciano al tavolo: lancia, clicca quelli che vuoi tenere e rilancia il resto, due volte.',
  'cup.roll': 'Lancia',
  'cup.reroll': 'Rilancia ({n})',
  'cup.newHand': 'Nuova mano',
  'cup.hint.start': 'Cinque dadi, due rilanci.',
  'cup.hint.hold': 'Clicca un dado per tenerlo, poi rilancia il resto.',
  'cup.hint.done': 'Rilanci finiti. In una mano vera, ora si punta e si gira.',
  'cup.empty': 'Il bussolotto aspetta.',
  'cup.result': '[b]{combo}[/]: [c]{chips}[/] × [m]{mult}[/]',
  'cup.die': 'Dado {n}: {value}',
  'cup.dieHeld': 'Dado {n}: {value}, tenuto',
  'cup.diceLabel': 'I tuoi dadi',
  'cup.tableTitle': '[b]Combinazioni:[/] [c]Fiches[/] × [m]Mult[/]',
  'cup.tableNote': 'Valori base a La Casa. I trucchi del bar alzano di livello ogni combinazione.',
  'combo.high': 'Dado alto',
  'combo.pair': 'Coppia',
  'combo.twoPair': 'Doppia coppia',
  'combo.three': 'Tris',
  'combo.straight': 'Scala',
  'combo.full': 'Full',
  'combo.four': 'Poker',
  'combo.five': 'Repoker',

  'run.title': 'Una partita, ante dopo ante',
  'run.small': 'Piccolo buio',
  'run.big': 'Grande buio',
  'run.boss': 'Boss',
  'run.bar': 'Bar',
  'run.text':
    'Ogni ante ha tre round, ciascuno con un obiettivo di punti e quattro mani per raggiungerlo. Dopo ogni buio superato, il tavolo ti porta al bar. Batti cinque boss nella stessa partita per completare il tavolo e aprire il successivo, poi continua in modalità infinita o scegli un altro tavolo.',
  'run.lose':
    'Se perdi un buio, scopri che la partita era un patto per la tua anima: il tavolo brucia, il croupier diventa un demone e ti porge il contratto.',

  'trailer.title': 'Guardalo in azione',
  'trailer.lead':
    'Trentadue secondi registrati nel gioco stesso, con la sua musica, i suoi suoni e le voci senza parole dei boss.',
  'trailer.play': 'Guarda il trailer',
  'trailer.duration': '0:32',
  'trailer.posterAlt':
    'Immagine di Pip & Spin: i croupier attorno al tavolo, con il logo in un vortice di fuoco.',
  'trailer.galleryLabel': 'Immagini',
  'gallery.street': 'Il menu: la facciata del bar in una notte di pioggia.',
  'gallery.score': 'Una mano enorme: il segnapunti prende fuoco.',
  'gallery.tailor': 'Boss: Il Sarto ti stringe il panno.',
  'gallery.devil': 'Boss: Il Diavolo, solo in modalità infinita.',

  'croupiers.title': 'I croupier',
  'croupiers.lead':
    'Ogni rivale siede dall’altra parte del tavolo con il suo busto, le sue mani, la sua aura, le sue battute e la sua voce senza parole. Dieci boss con regole pensate perché nessuna strategia valga contro tutti, e un undicesimo riservato alla modalità infinita. L’ordine esce dal seme della partita, come da un sacchetto: nessuno si ripete finché non sono usciti tutti.',
  'croupiers.blinds':
    'Prima di ogni boss, i bui: l’imbroglione con la visiera verde e poi lo stesso, promosso a fedora e sigaro.',
  'croupiers.smallBlind': 'Piccolo buio',
  'croupiers.bigBlind': 'Grande buio',
  'croupiers.boss': 'Boss',
  'croupiers.endless': 'Solo in modalità infinita, dall’ante 6.',
  'boss.banker.name': 'Il Banchiere Cieco',
  'boss.banker.rule':
    'Annulla il tuo dado più alto. Conta ancora per la combinazione, ma non è affine a nulla.',
  'boss.cardsharp.name': 'Il Baro',
  'boss.cardsharp.rule': 'Coppia e Doppia coppia non danno né il loro [m]Mult[/] né il livello.',
  'boss.widow.name': 'La Vedova Nera',
  'boss.widow.rule':
    'Non accetta chance semplici: niente colore, parità o metà. Solo pieni e dozzine.',
  'boss.lady.name': 'La Dama in Rosso',
  'boss.lady.rule': 'Se non esce rosso, il tuo [m]Mult[/] chiude la mano a ×0,5. Anche con lo 0.',
  'boss.brute.name': 'Il Bruto',
  'boss.brute.rule': 'Ogni mano senza vincite gli alza la [m]rabbia[/] di 1, e ogni colpo di 2.',
  'boss.teetotaler.name': 'L’Astemia',
  'boss.teetotaler.rule':
    'Serve solo i tuoi 3 cocktail più nuovi. Gli altri restano spenti al bancone.',
  'boss.shellman.name': 'Il Truffatore',
  'boss.shellman.rule':
    'Se la pallina sta per pagarti, la sposta di 1–3 caselle. Lo fa due volte per buio.',
  'boss.notary.name': 'Il Notaio',
  'boss.notary.rule': 'Non lascia ripetere le zone della mano prima né il tuo ultimo pieno.',
  'boss.knight.name': 'Il Cavaliere Nero',
  'boss.knight.rule':
    'L’opposto della Dama: con nero e una vincita, il tuo [m]Mult[/] va ×1,5. Con rosso, ×0,5.',
  'boss.tailor.name': 'Il Sarto',
  'boss.tailor.rule': 'Abbassa di 10 numeri il [c]tetto di copertura[/], mai sotto 18.',
  'boss.devil.name': 'Il Diavolo',
  'boss.devil.rule': 'Solo pieni, ma ti raddoppia le fiche di ogni mano ([c]×2[/]).',

  'bar.title': 'Il bar e il retro',
  'bar.lead':
    'Dopo ogni buio superato, il tavolo ti porta da solo al bar. Incassi [b]$3, $4 o $5[/] secondo il buio, [b]$1[/] per ogni mano avanzata e [b]$1[/] di interesse ogni $5 che conservi. Poi compri, rimescoli le offerte, vendi oppure offri un drink al croupier per calmargli la rabbia.',
  'bar.bartenderAlt': 'Il barista: a riposo, mentre agita lo shaker, mentre serve e mentre saluta.',
  'bar.upgradesAlt': 'Alcuni potenziamenti del retro: aumenti di livello, cocktail e consumabili.',
  'bar.count': '56 potenziamenti in tre famiglie, ognuna con la sua icona e il suo colore.',
  'bar.levelups.title': 'Aumenti di livello',
  'bar.levelups.text':
    '12 potenziamenti di regole e 8 trucchi, per tutta la partita. Le regole cambiano il tavolo (fiche in più, bussolotto vecchio, fiches di perla, dadi truccati, panno largo…); i trucchi alzano di livello una combinazione, da ×1,5 al livello 1 a ×3,5 al 5.',
  'bar.cocktails.title': 'Cocktail',
  'bar.cocktails.text':
    '22 passivi con una condizione, come i jolly: una Sangria se esce rosso, un Negroni per ogni cocktail servito, un Martini se vinci coprendo poco. Al bancone ne stanno cinque; ordinarne un altro toglie il più vecchio.',
  'bar.consumables.title': 'Consumabili',
  'bar.consumables.text':
    '8 attrezzi monouso dal vassoio del tavolo (calamita, diapason, lascia o raddoppia, pollice…) e 6 caselle da mettere su un numero per tutta la partita. Ne porti al massimo 3.',

  'tables.title': 'Sette tavoli, ognuno con i suoi dadi',
  'tables.lead':
    'Ogni tavolo cambia l’inizio della partita e porta i suoi dadi e le sue fiche. Completare un tavolo apre il successivo e i suoi livelli +1, +2 e +3, ognuno con una fiche in meno per mano.',
  'tables.house.name': 'La Casa',
  'tables.house.rule': 'Il tavolo di sempre: $4 e 4 mani per buio.',
  'tables.openBar.name': 'Open bar',
  'tables.openBar.rule': 'Inizi con un Negroni al bancone, ma senza soldi.',
  'tables.highRoller.name': 'Giocatore d’azzardo',
  'tables.highRoller.rule': 'Inizi con $14, ma il croupier è già arrabbiato.',
  'tables.oldCup.name': 'Bussolotto vecchio',
  'tables.oldCup.rule': 'Due Bussolotti vecchi (+2 rilanci per mano), ma una mano in meno per buio.',
  'tables.marked.name': 'Tavolo segnato',
  'tables.marked.rule': 'Coppia e Tris partono dal livello 1.',
  'tables.poker.name': 'Tavolo da poker',
  'tables.poker.rule': 'Dadi a dodici facce: A, 2–9, J (vale 10), Q e K.',
  'tables.hardcore.name': 'Hardcore',
  'tables.hardcore.rule': 'Sempre aperto: solo pieni, con 11 fiche per mano. Ogni partita entra nella sua classifica.',

  'extras.label': 'E inoltre',
  'extras.practice': 'Una pratica guidata in 19 passi che non si blocca mai.',
  'extras.shelf': 'Una vetrina scorrevole con 14 obiettivi e 11 trofei dei boss.',
  'extras.profiles': 'Tre profili, ognuno con la sua partita, i suoi tavoli e le sue anime perdute.',
  'extras.languages': 'Cinque lingue, da cambiare al volo con le bandiere del menu.',

  'pact.title': 'PATTO DELLA CASA',
  'pact.lines': 'Chi si siede a questo tavolo\npunta più delle sue fiches.',
  'pact.statusLabel': 'Stato',
  'pact.status': 'In sviluppo, con build di prova (v1.0) per macOS e Windows.',
  'pact.steamLabel': 'Uscita',
  'pact.steam': 'Presto su Steam.',
  'pact.text':
    'Vuoi giocarci prima di tutti? Chiedi una build di prova sul nostro Discord e raccontaci fin dove sei arrivato prima che la casa riscuotesse.',
  'pact.cta.discord': 'Unisciti al Discord',
  'pact.cta.playtest': 'Chiedi una build di prova',
  'pact.cta.wishlist': 'Aggiungi alla lista desideri di Steam',
  'pact.cta.steamSoon': 'Pagina Steam in arrivo',
  'pact.contact': 'Stampa e contatti professionali: scrivi a Tundra Games su Discord.',
  'pact.contactEmail': 'Stampa e contatti professionali:',
  'pact.signatureLabel': 'Firma:',
  'pact.signature': 'la tua anima.',

  'footer.studio': 'Un gioco di Tundra Games',
  'footer.note': 'Pip & Spin è in sviluppo. Quello che vedi qui può cambiare prima dell’uscita.',
  'footer.top': 'Torna in strada',
  'footer.studioAlt': 'Tundra Games',
};
