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
  'nav.daily': 'Sfida del giorno',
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
  'hero.hint.croupiers': 'Quattordici boss',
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
    'Una mano a La Casa contro il Piccolo buio: cinque dadi sul panno, fiche sul rosso, sulla seconda dozzina e sul 17, la roulette e il segnapunti in attesa del lancio.',
  'table.stepsLabel': 'Una mano, passo dopo passo',
  'table.step1.title': 'Lancia',
  'table.step1.text':
    'Clicca il bussolotto (o premi Q) per lanciare cinque dadi. Tieni quelli che ti piacciono e rilancia il resto: hai due rilanci per mano.',
  'table.step2.title': 'Punta',
  'table.step2.text':
    'Metti le tue sei fiche sul panno: pieni, rosso o nero, pari o dispari, manque o passe e dozzine. Più rischi, più ogni fiche paga: un pieno vincente rende [c]576 Fiches[/], una dozzina [c]36[/] e una chance semplice [c]6[/].',
  'table.step3.title': 'Gira',
  'table.step3.text':
    'Clicca la roulette (o premi W). «Rien ne va plus…» Un primo piano segue la pallina di casella in casella finché si ferma.',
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
    'Quando la pallina entra nel tratto finale, il tempo rallenta ed E colpisce il tavolo: la pallina si sposta di 1–3 caselle, ma ogni fiche ha 1 probabilità su 6 di cadere.',
  'risk.slam.alt':
    'Primo piano della pallina: sta per cadere sul 36 e l’avviso dice «36? · E: colpo!», mentre il croupier guarda.',
  'risk.anger.title': 'Il croupier non dimentica',
  'risk.anger.text':
    'Ogni colpo fa arrabbiare il croupier, e ogni punto di rabbia dimezza il tuo [m]Mult[/] finché non gli passa, un punto per ogni buio superato. Un drink al bancone aiuta.',
  'risk.anger.alt':
    'Il croupier, arrabbiato e con un segno ×0,5 sopra la testa, avverte: «Un’altra e vedrai. Mult ×0,5».',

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
  'gallery.street':
    'Il menu: il bar in una notte di pioggia, con il manifesto della sfida del giorno accanto alla porta.',
  'gallery.streetAlt':
    'Il menu della strada: una facciata di mattoni sotto la pioggia, l’insegna di Pip & Spin in fiamme, la lavagna con le opzioni e il manifesto della sfida accanto all’insegna BAR.',
  'gallery.pickTable': 'Scegli tavolo: sette tavoli, ognuno con i suoi dadi e le sue fiche.',
  'gallery.pickTableAlt':
    'La schermata «Scegli tavolo»: La Casa scelta, cinque tavoli chiusi finché non batti il precedente, l’Hardcore sempre aperto e l’anteprima dei suoi dadi d’avorio e delle fiche ciano.',
  'gallery.poker': 'Il tavolo da poker: dadi a dodici facce, dall’A al K.',
  'gallery.pokerAlt':
    'Una mano al tavolo da poker: dadi con 9, 7, 7, J e J, fiche sul panno e il croupier davanti al bancone.',
  'gallery.hardcore': 'Hardcore: solo pieni, con 11 fiche per mano.',
  'gallery.hardcoreAlt':
    'Una mano all’Hardcore: fiche sparse su numeri singoli e sullo zero, e un avviso che questo tavolo accetta solo pieni.',
  'gallery.tycoon': 'Boss: Il Magnate. Niente trucchi: il suo buio chiede solo di più.',
  'gallery.tycoonAlt':
    'Il Magnate al tavolo, con cappello da cowboy e cravatta texana, dice «Niente trucchi. Si paga solo di più». L’obiettivo del round è 3120.',
  'gallery.devil': 'Boss: Il Diavolo, solo in modalità infinita.',
  'gallery.devilAlt':
    'Il Diavolo al tavolo, rosso e cornuto, dice «Solo numeri. Ti raddoppio le fiche». L’obiettivo è 18.480 e le puntate esterne sono barrate.',

  'croupiers.title': 'I croupier',
  'croupiers.lead':
    'Ogni rivale siede dall’altra parte del tavolo con il suo busto, le sue mani, la sua aura, le sue battute e la sua voce senza parole. Tredici boss con regole pensate perché nessuna strategia valga contro tutti, e un quattordicesimo riservato alla modalità infinita. L’ordine esce dal seme della partita, come da un sacchetto: nessuno si ripete finché non sono usciti tutti.',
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
  'boss.fortune.name': 'La Veggente',
  'boss.fortune.rule':
    'La combinazione della mano prima non dà né [m]Mult[/] né livello. La prima mano è libera.',
  'boss.automaton.name': 'L’Automa',
  'boss.automaton.rule':
    'Quando si siede vieta la tua combinazione più giocata: niente [m]Mult[/] né livello.',
  'boss.tycoon.name': 'Il Magnate',
  'boss.tycoon.rule': 'Non ti vieta nulla. Il suo buio chiede solo il [b]35%[/] in più.',
  'boss.devil.name': 'Il Diavolo',
  'boss.devil.rule': 'Solo pieni, ma ti raddoppia le fiche di ogni mano ([c]×2[/]).',

  'daily.title': 'Una sfida nuova ogni giorno',
  'daily.lead':
    'Il manifesto accanto alla porta del bar annuncia la [b]Sfida del giorno[/]: un solo round con una partenza fissa, uguale per tutti quel giorno. Leggi il volantino e, prima di sederti, la prima pagina di [b]ULTIM’ORA[/] ti spiega le condizioni.',
  'daily.paper': 'La prima pagina di oggi: Il Truffatore e 7000 da raggiungere in 8 mani.',
  'daily.paperAlt':
    'Il giornale ULTIM’ORA del 16 dicembre 2026, con il titolo «Tasti e trucchi!»: i potenziamenti di partenza, la regola del Truffatore, l’obiettivo di 7000 in 8 mani (vince chi usa meno mani), il tentativo 1 di 3 e il pulsante «Al tavolo».',
  'daily.factsLabel': 'Come funziona la sfida del giorno',
  'daily.fact.cycle':
    '[b]31 sfide[/] in un ciclo di 31 giorni, rimescolate a ogni ciclo. Ognuna è un solo round a La Casa, al tavolo da poker o all’Hardcore, con potenziamenti, tasche, soldi e rabbia del croupier già fissati.',
  'daily.fact.rules':
    'Alcune portano un boss dalla prima mano; altre, regole dure come [m]Tappeto stretto[/], [m]Bussolotto consumato[/], [m]Turno breve[/] o [m]Il banco rilancia[/]. L’obiettivo è pensato per 5–11 mani.',
  'daily.fact.attempts':
    '[b]Tre tentativi ufficiali[/] per profilo e giorno, uno per ogni striscia del manifesto. Arrendersi conta come sconfitta; dopo il terzo puoi continuare a giocare, fuori classifica.',
  'daily.fact.marks':
    'Ogni giorno si decide su un risultato: meno mani, la mano più alta, più soldi, meno rilanci o meno fiche. La classifica resta sul tuo computer.',
  'daily.fact.code':
    'Ogni sfida ha il suo codice, come [b]R-2026-12-16[/]: scrivilo nel pannello del seme per giocare un giorno passato.',
  'daily.moreLabel': 'Altro sulla sfida del giorno',
  'daily.flyer':
    'Il volantino del manifesto: l’offerta di oggi, i tuoi tre tentativi e i migliori risultati su questo computer.',
  'daily.flyerAlt':
    'Il volantino «Offerta di oggi!» del 16 dicembre 2026: Tasti e trucchi, con lo schizzo del Truffatore, tre caselle dei tentativi, i risultati di oggi su questo computer e il pulsante «Gioca sfida 1/3».',
  'daily.tycoon': 'Un altro giorno, un altro boss: al ranch del Magnate vince chi finisce con più soldi.',
  'daily.tycoonAlt':
    'La prima pagina di ULTIM’ORA del 15 dicembre 2026, con il titolo «Il ranch!»: il buio del Magnate chiede il 35% in più e l’obiettivo è 8100 in 8 mani; vince chi finisce con più soldi.',
  'daily.hardcore': 'All’Hardcore: tutto su un numero, e vince la mano più alta.',
  'daily.hardcoreAlt':
    'La prima pagina di ULTIM’ORA del 21 novembre 2026, con il titolo «Tutto su un numero!»: si parte con Assenzio e Pisco sour e bisogna arrivare a 65.000 in 8 mani; vince la mano più alta.',
  'daily.result':
    'Sfida superata: il tuo risultato, la tua posizione su questo computer e i tentativi che ti restano.',
  'daily.resultAlt':
    'Il pannello «Sfida superata!»: Tasti e trucchi, un risultato di 5 mani, il tuo meglio di oggi, posto 1 di 3 qui, 2 tentativi rimasti oggi e i pulsanti «Ancora (2/3)» e «Al menu».',

  'bar.title': 'Il bar e il retro',
  'bar.lead':
    'Dopo ogni buio superato, il tavolo ti porta da solo al bar. Incassi [b]$3, $4 o $5[/] secondo il buio, [b]$1[/] per ogni mano avanzata e [b]$1[/] di interesse ogni $5 che conservi. Poi compri, rimescoli le offerte, vendi oppure offri un drink al croupier per calmargli la rabbia.',
  'bar.bartenderAlt':
    'Il barista dietro il bancone: riposa, si appoggia, lucida un bicchiere, agita lo shaker, versa, alza il pollice e saluta.',
  'bar.shopAlt':
    'Il retro: il barista versa da bere e dice «Il solito? Tranquillo, qui ti copro io». Sul bancone, le offerte con i prezzi; a destra, la scheda del Bicchiere d’anice (+1 Mult base a ogni mano) e i pulsanti per comprare, rimescolare e proseguire.',
  'bar.barman.title': 'Il barista',
  'bar.barman.text':
    'Ti saluta, agita, serve e passa lo straccio, e da dietro il bancone ti lascia indizi su quello che arriva: sta dalla tua parte, anche se non lo dice mai. Dopo un boss puoi anche offrire al croupier qualche shot, [b]$3[/] l’uno. Ne regge tre. Il quarto… vedrai.',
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
  'extras.shelf':
    'Una vetrina scorrevole con 16 obiettivi, 14 trofei dei boss, un platino e qualche segreto.',
  'extras.profiles': 'Tre profili, ognuno con la sua partita, i suoi tavoli e le sue anime perdute.',
  'extras.seeds':
    'Semi da condividere: copia il codice dal menu di pausa e sfida chi vuoi sulla stessa partita.',
  'extras.controls':
    'Q lancia i dadi, W gira la roulette ed E colpisce; puoi cambiarli in Opzioni ▸ Comandi.',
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
