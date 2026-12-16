import type { Messages } from './en';

/**
 * Français, avec les termes du jeu (Jetons, Petite blinde, La réserve, Le Bonneteur…).
 * Espaces insécables ( ) avant « : ; ! ? » et à l’intérieur des guillemets.
 */
export const fr: Messages = {
  'meta.title': 'Pip & Spin : un roguelike de dés et de roulette',
  'meta.description':
    'Lance les dés, mise sur le tapis, fais tourner la roulette et bats un croupier après l’autre… ou signe le pacte. Un roguelike en pixel art de Tundra Games, bientôt sur Steam.',

  'a11y.skip': 'Aller au contenu',
  'lang.label': 'Langue',

  'nav.label': 'Sections',
  'nav.table': 'Comment jouer',
  'nav.trailer': 'Bande-annonce',
  'nav.croupiers': 'Croupiers',
  'nav.daily': 'Défi du jour',
  'nav.bar': 'Le bar',
  'nav.pact': 'Playtest',

  'hero.logoAlt': 'Pip & Spin',
  'hero.ribbon': 'ROGUELIKE DE DÉS ET ROULETTE',
  'hero.menuLabel': 'Par ici',
  'hero.menu.trailer': 'BANDE-ANNONCE',
  'hero.menu.steam': 'STEAM',
  'hero.menu.table': 'COMMENT JOUER',
  'hero.menu.croupiers': 'CROUPIERS',
  'hero.menu.bar': 'LE BAR',
  'hero.menu.playtest': 'PLAYTEST',
  'hero.menu.discord': 'DISCORD',
  'hero.hint.default': 'Bientôt sur Steam',
  'hero.hint.trailer': '32 secondes de jeu',
  'hero.hint.steamSoon': 'Page bientôt',
  'hero.hint.steam': 'Ajouter à ta liste',
  'hero.hint.table': 'Une main, pas à pas',
  'hero.hint.croupiers': 'Quatorze boss',
  'hero.hint.bar': '56 améliorations',
  'hero.hint.playtest': 'macOS et Windows',
  'hero.hint.discord': 'Prends place',

  'table.title': 'Une main, deux jeux de hasard',
  'table.lead':
    'Un roguelike de score au rythme de [i]Balatro[/], joué avec des dés de poker et la roulette européenne. Les [m]dés donnent le Mult[/], la [c]roulette paie presque tous les Jetons[/] et chaque main vaut [c]Jetons[/] × [m]Mult[/]. Chaque somme arrive dans l’ordre : des chiffres qui sautent, un son qui monte et un court arrêt sur image.',
  'board.label': 'Tableau des scores : 1785 Jetons fois 3 de Mult font une main de 5355',
  'board.chips': 'JETONS',
  'board.mult': 'MULT',
  'board.hand': 'MAIN',
  'table.shotAlt':
    'Une main à La Maison contre la Petite blinde : cinq dés sur le tapis, des jetons sur le rouge, la deuxième douzaine et le 17, la roulette et le tableau des scores qui attend le lancer.',
  'table.stepsLabel': 'Une main, étape par étape',
  'table.step1.title': 'Lance',
  'table.step1.text':
    'Clique sur le gobelet (ou appuie sur Q) pour lancer cinq dés. Garde ceux qui te plaisent et relance le reste : tu as deux relances par main.',
  'table.step2.title': 'Mise',
  'table.step2.text':
    'Place tes six jetons sur le tapis : pleins, rouge ou noir, pair ou impair, manque ou passe, et douzaines. Plus c’est risqué, plus chaque jeton rapporte : un plein gagnant rend [c]576 Jetons[/], une douzaine [c]36[/] et une chance simple [c]6[/].',
  'table.step3.title': 'Tourne',
  'table.step3.text':
    'Clique sur la roulette (ou appuie sur W). « Rien ne va plus… » Un gros plan suit la bille de case en case jusqu’à ce qu’elle s’arrête.',
  'table.step4.title': 'Compte',
  'table.step4.text':
    'Les mises gagnantes apportent les [c]Jetons[/]. La combinaison des dés fixe la base, du Dé haut [c]5[/] × [m]1[/] au Quintuplé [c]50[/] × [m]21[/], et les dés assortis à tes mises gagnantes ajoutent du [m]Mult[/]. Viennent ensuite le numéro porte-bonheur, le zéro de la maison, tes cocktails et la règle du boss.',

  'risk.title': 'La maison veut toujours sa part',
  'risk.miss.title': 'Rater fait mal',
  'risk.miss.stamp': '×0,5',
  'risk.miss.text':
    'Si aucune mise ne gagne, la maison coupe le [m]Mult[/] de la main en deux. Et tes jetons couvrent au plus 28 des 37 numéros : il reste toujours de la place pour la malchance.',
  'risk.slam.title': 'Frappe la table',
  'risk.slam.text':
    'Quand la bille entre dans la dernière ligne droite, le temps ralentit et E frappe la table : la bille saute de 1 à 3 cases, mais chaque jeton a 1 chance sur 6 de tomber.',
  'risk.slam.alt':
    'Gros plan sur la bille : elle va tomber sur le 36 et le message dit « 36 ? · E : coup ! », sous l’œil du croupier.',
  'risk.anger.title': 'Le croupier est rancunier',
  'risk.anger.text':
    'Chaque coup met le croupier en colère, et chaque point de colère coupe ton [m]Mult[/] en deux jusqu’à ce que ça lui passe, à raison d’un point par blinde passée. Un verre au comptoir aide.',
  'risk.anger.alt':
    'Le croupier, en colère et avec une marque ×0,5 au-dessus de la tête, prévient : « Encore une et tu vas voir. Mult ×0,5. »',

  'cup.title': 'Secoue le gobelet',
  'cup.text':
    'Essaie les dés comme on les lance à table : lance, clique sur ceux que tu veux garder et relance le reste, deux fois.',
  'cup.roll': 'Lancer',
  'cup.reroll': 'Relancer ({n})',
  'cup.newHand': 'Nouvelle main',
  'cup.hint.start': 'Cinq dés, deux relances.',
  'cup.hint.hold': 'Clique sur un dé pour le garder, puis relance le reste.',
  'cup.hint.done': 'Plus de relances. Dans une vraie main, c’est le moment de miser et de faire tourner.',
  'cup.empty': 'Le gobelet attend.',
  'cup.result': '[b]{combo}[/] : [c]{chips}[/] × [m]{mult}[/]',
  'cup.die': 'Dé {n} : {value}',
  'cup.dieHeld': 'Dé {n} : {value}, gardé',
  'cup.diceLabel': 'Tes dés',
  'cup.tableTitle': '[b]Combinaisons :[/] [c]Jetons[/] × [m]Mult[/]',
  'cup.tableNote': 'Valeurs de base à La Maison. Les astuces du bar font monter chaque combinaison de niveau.',
  'combo.high': 'Dé haut',
  'combo.pair': 'Paire',
  'combo.twoPair': 'Double paire',
  'combo.three': 'Brelan',
  'combo.straight': 'Suite',
  'combo.full': 'Full',
  'combo.four': 'Carré',
  'combo.five': 'Quintuplé',

  'run.title': 'Une partie, ante après ante',
  'run.small': 'Petite blinde',
  'run.big': 'Grosse blinde',
  'run.boss': 'Boss',
  'run.bar': 'Bar',
  'run.text':
    'Chaque ante compte trois manches, chacune avec un objectif de points et quatre mains pour l’atteindre. Après chaque blinde passée, la table t’emmène au bar. Bats cinq boss dans une même partie pour terminer la table et débloquer la suivante, puis continue en mode infini ou choisis une autre table.',
  'run.lose':
    'Si tu perds une blinde, tu découvres que la partie était un pacte pour ton âme : la table brûle, le croupier devient démon et te tend le contrat.',

  'trailer.title': 'En mouvement',
  'trailer.lead':
    'Trente-deux secondes enregistrées dans le jeu lui-même, avec sa musique, ses bruitages et les voix sans paroles des boss.',
  'trailer.play': 'Lancer la bande-annonce',
  'trailer.duration': '0:32',
  'trailer.posterAlt':
    'Visuel de Pip & Spin : les croupiers autour de la table, avec le logo dans un tourbillon de feu.',
  'trailer.galleryLabel': 'Captures',
  'gallery.street':
    'Le menu : le bar par une nuit de pluie, avec l’affiche du défi du jour près de la porte.',
  'gallery.streetAlt':
    'Le menu de la rue : une façade en briques sous la pluie, l’enseigne Pip & Spin en flammes, l’ardoise avec les options et l’affiche du défi à côté de l’enseigne BAR.',
  'gallery.pickTable': 'Choisis ta table : sept tables, chacune avec ses dés et ses jetons.',
  'gallery.pickTableAlt':
    'L’écran « Choisis ta table » : La Maison choisie, cinq tables verrouillées tant que tu n’as pas battu la précédente, la Hardcore toujours ouverte et un aperçu de ses dés ivoire et de ses jetons cyan.',
  'gallery.poker': 'La table de poker : des dés à douze faces, de l’A au K.',
  'gallery.pokerAlt':
    'Une main à la table de poker : des dés qui montrent 9, 7, 7, J et J, des jetons sur le tapis et le croupier devant le comptoir.',
  'gallery.hardcore': 'Hardcore : pleins seuls, avec 11 jetons par main.',
  'gallery.hardcoreAlt':
    'Une main à la Hardcore : des jetons répartis sur des numéros seuls et le zéro, et un avertissement indiquant que cette table n’accepte que les pleins.',
  'gallery.tycoon': 'Boss : Le Magnat. Pas de piège : sa blinde exige juste plus.',
  'gallery.tycoonAlt':
    'Le Magnat à la table, chapeau de cow-boy et cravate-lacet, dit « Pas de piège. On paie juste plus. » L’objectif du tour est de 3120.',
  'gallery.devil': 'Boss : Le Diable, seulement en mode infini.',
  'gallery.devilAlt':
    'Le Diable à la table, rouge et cornu, dit « Que des numéros. Je double tes jetons. » L’objectif est de 18 480 et les mises extérieures sont barrées.',

  'croupiers.title': 'Les croupiers',
  'croupiers.lead':
    'Chaque rival s’assoit en face de toi avec son buste, ses mains, son aura, ses répliques et sa voix sans paroles. Treize boss aux règles pensées pour qu’aucune stratégie ne marche contre tous, et un quatorzième réservé au mode infini. Leur ordre sort de la graine de la partie, comme d’un sac : aucun ne revient avant que tous soient passés.',
  'croupiers.blinds':
    'Avant chaque boss, les blindes : l’arnaqueur à la visière verte, puis le même, promu au fedora et au cigare.',
  'croupiers.smallBlind': 'Petite blinde',
  'croupiers.bigBlind': 'Grosse blinde',
  'croupiers.boss': 'Boss',
  'croupiers.endless': 'Seulement en mode infini, dès l’ante 6.',
  'boss.banker.name': 'Le Banquier Aveugle',
  'boss.banker.rule':
    'Il annule ton dé le plus haut. Il compte pour la combinaison, mais ne s’assortit à rien.',
  'boss.cardsharp.name': 'Le Tricheur',
  'boss.cardsharp.rule': 'La Paire et la Double paire ne donnent ni leur [m]Mult[/] ni leur niveau.',
  'boss.widow.name': 'La Veuve Noire',
  'boss.widow.rule':
    'Elle refuse les chances simples : ni couleur, ni parité, ni moitiés. Seulement pleins et douzaines.',
  'boss.lady.name': 'La Dame en Rouge',
  'boss.lady.rule': 'Si le rouge ne sort pas, ton [m]Mult[/] finit la main à ×0,5. Le 0 aussi.',
  'boss.brute.name': 'La Brute',
  'boss.brute.rule': 'Chaque main sans gain monte sa [m]colère[/] de 1, et chaque coup de 2.',
  'boss.teetotaler.name': 'L’Abstinente',
  'boss.teetotaler.rule':
    'Elle ne sert que tes 3 cocktails les plus récents. Les autres restent éteints au comptoir.',
  'boss.shellman.name': 'Le Bonneteur',
  'boss.shellman.rule':
    'Si la bille allait te payer, il la décale de 1 à 3 cases. Il le fait deux fois par blinde.',
  'boss.notary.name': 'Le Notaire',
  'boss.notary.rule': 'Il interdit de rejouer les zones de la main d’avant et ton dernier plein.',
  'boss.knight.name': 'Le Chevalier Noir',
  'boss.knight.rule':
    'L’inverse de la Dame : noir avec un gain, ton [m]Mult[/] passe à ×1,5. Rouge, ×0,5.',
  'boss.tailor.name': 'Le Tailleur',
  'boss.tailor.rule': 'Il baisse le [c]plafond de couverture[/] de 10 numéros, jamais sous 18.',
  'boss.fortune.name': 'La Voyante',
  'boss.fortune.rule':
    'La combinaison de la main d’avant ne donne ni [m]Mult[/] ni niveau. La première main est libre.',
  'boss.automaton.name': 'L’Automate',
  'boss.automaton.rule':
    'Quand il s’assoit, il bannit ta combinaison la plus jouée : ni [m]Mult[/] ni niveau.',
  'boss.tycoon.name': 'Le Magnat',
  'boss.tycoon.rule': 'Il n’interdit rien. Sa blinde exige juste [b]35 %[/] de plus.',
  'boss.devil.name': 'Le Diable',
  'boss.devil.rule': 'Pleins seuls, mais il double tes jetons à chaque main ([c]×2[/]).',

  'daily.title': 'Un nouveau défi chaque jour',
  'daily.lead':
    'L’affiche près de la porte du bar annonce le [b]Défi du jour[/] : un seul tour avec un départ fixé, le même pour tout le monde ce jour-là. Lis le prospectus et, avant de t’asseoir, la une de [b]DERNIÈRE HEURE[/] t’en donne les conditions.',
  'daily.paper': 'La une du jour : Le Bonneteur, et 7000 à atteindre en 8 mains.',
  'daily.paperAlt':
    'Le journal DERNIÈRE HEURE du 16 décembre 2026, titré « Frettes et ruses ! » : les améliorations de départ, la règle du Bonneteur, l’objectif de 7000 en 8 mains (le moins de mains gagne), l’essai 1 sur 3 et le bouton « À la table ».',
  'daily.factsLabel': 'Comment marche le défi du jour',
  'daily.fact.cycle':
    '[b]31 défis[/] sur un cycle de 31 jours, remélangés à chaque cycle. Chacun est un seul tour à La Maison, à la table de poker ou à la Hardcore, avec ses améliorations, ses poches, son argent et la colère du croupier déjà fixés.',
  'daily.fact.rules':
    'Certains amènent un boss dès la première main ; d’autres, des règles dures comme [m]Tapis étroit[/], [m]Gobelet usé[/], [m]Service court[/] ou [m]La maison relance[/]. L’objectif est prévu pour 5 à 11 mains.',
  'daily.fact.attempts':
    '[b]Trois essais officiels[/] par profil et par jour, un par languette de l’affiche. Abandonner compte comme un échec ; après le troisième, tu peux continuer à jouer, hors concours.',
  'daily.fact.marks':
    'Chaque jour se joue sur un score : le moins de mains, la main la plus haute, le plus d’argent, le moins de relances ou le moins de jetons. Le classement reste sur ton ordinateur.',
  'daily.fact.code':
    'Chaque défi a son code, comme [b]R-2026-12-16[/] : tape-le dans le panneau de la graine pour jouer un jour passé.',
  'daily.moreLabel': 'Plus sur le défi du jour',
  'daily.flyer':
    'Le prospectus de l’affiche : l’offre du jour, tes trois essais et les meilleurs scores sur cet ordinateur.',
  'daily.flyerAlt':
    'Le prospectus « Offre du jour ! » du 16 décembre 2026 : Frettes et ruses, avec le croquis du Bonneteur, trois cases d’essais, les scores du jour sur cet ordinateur et le bouton « Jouer défi 1/3 ».',
  'daily.tycoon': 'Un autre jour, un autre boss : au ranch du Magnat, le plus d’argent gagne.',
  'daily.tycoonAlt':
    'La une de DERNIÈRE HEURE du 15 décembre 2026, titrée « Le ranch ! » : la blinde du Magnat exige 35 % de plus et l’objectif est de 8100 en 8 mains ; le plus d’argent gagne.',
  'daily.hardcore': 'À la Hardcore : tout sur un numéro, et la main la plus haute gagne.',
  'daily.hardcoreAlt':
    'La une de DERNIÈRE HEURE du 21 novembre 2026, titrée « Tout sur un numéro ! » : départ avec Absinthe et Pisco sour, objectif 65 000 en 8 mains ; la main la plus haute gagne.',
  'daily.result': 'Défi réussi : ton score, ton rang sur cet ordinateur et les essais qu’il te reste.',
  'daily.resultAlt':
    'Le panneau « Défi réussi ! » : Frettes et ruses, un score de 5 mains, ton record du jour, rang 1 sur 3 ici, 2 essais restants et les boutons « Rejouer (2/3) » et « Au menu ».',

  'bar.title': 'Le bar et la réserve',
  'bar.lead':
    'Après chaque blinde passée, la table t’emmène toute seule au bar. Tu encaisses [b]$3, $4 ou $5[/] selon la blinde, [b]$1[/] par main restante et [b]$1[/] d’intérêt tous les $5 que tu gardes. Ensuite, tu achètes, rebattes les offres, revends ou offres un verre au croupier pour calmer sa colère.',
  'bar.bartenderAlt':
    'Le barman derrière le comptoir : il se repose, se penche, astique un verre, secoue le shaker, verse, lève le pouce et salue.',
  'bar.shopAlt':
    'La réserve : le barman sert un verre et dit « Comme d’hab ? Tranquille, ici je te couvre. » Sur le comptoir, les offres avec leurs prix ; à droite, la fiche du Verre d’anis (+1 Mult de base à chaque main) et les boutons pour acheter, remélanger et continuer.',
  'bar.barman.title': 'Le barman',
  'bar.barman.text':
    'Il te salue, secoue, sert et essuie le comptoir, et de derrière il te glisse des indices sur ce qui t’attend : il est de ton côté, même s’il ne le dit jamais. Après un boss, tu peux aussi offrir des shots au croupier, [b]$3[/] l’un. Il en tient trois. Le quatrième… tu verras.',
  'bar.upgradesAlt': 'Quelques améliorations de la réserve : montées de niveau, cocktails et consommables.',
  'bar.count': '56 améliorations en trois familles, chacune avec son icône et sa couleur.',
  'bar.levelups.title': 'Montées de niveau',
  'bar.levelups.text':
    '12 améliorations de règles et 8 astuces, pour toute la partie. Les règles changent la table (jeton en plus, vieux gobelet, jetons de nacre, dés pipés, tapis large…) ; les astuces font monter une combinaison de niveau, de ×1,5 au niveau 1 à ×3,5 au niveau 5.',
  'bar.cocktails.title': 'Cocktails',
  'bar.cocktails.text':
    '22 passifs sous condition, comme des jokers : une Sangria si le rouge sort, un Negroni par cocktail servi, un Martini si tu gagnes en couvrant peu. Le comptoir en accueille cinq ; en commander un autre retire le plus ancien.',
  'bar.consumables.title': 'Consommables',
  'bar.consumables.text':
    '8 outils à usage unique sur le plateau de la table (aimant, diapason, quitte ou double, pouce…) et 6 cases à poser sur un numéro pour toute la partie. Tu en portes 3 au maximum.',

  'tables.title': 'Sept tables, chacune avec ses dés',
  'tables.lead':
    'Chaque table change le début de la partie et apporte ses propres dés et jetons. Terminer une table ouvre la suivante et ses niveaux +1, +2 et +3, chacun avec un jeton de moins par main.',
  'tables.house.name': 'La Maison',
  'tables.house.rule': 'La table de toujours : $4 et 4 mains par blinde.',
  'tables.openBar.name': 'Bar ouvert',
  'tables.openBar.rule': 'Tu commences avec un Negroni au comptoir, mais sans argent.',
  'tables.highRoller.name': 'Flambeur',
  'tables.highRoller.rule': 'Tu commences avec $14, mais le croupier est déjà en colère.',
  'tables.oldCup.name': 'Vieux gobelet',
  'tables.oldCup.rule': 'Deux Vieux gobelets (+2 relances par main), mais une main de moins par blinde.',
  'tables.marked.name': 'Table marquée',
  'tables.marked.rule': 'La Paire et le Brelan commencent au niveau 1.',
  'tables.poker.name': 'Table de poker',
  'tables.poker.rule': 'Dés à douze faces : A, 2–9, J (vaut 10), Q et K.',
  'tables.hardcore.name': 'Hardcore',
  'tables.hardcore.rule': 'Toujours ouverte : pleins seuls, avec 11 jetons par main. Chaque partie entre dans son classement.',

  'extras.label': 'Et aussi',
  'extras.practice': 'Une partie guidée en 19 étapes qui ne se bloque jamais.',
  'extras.shelf':
    'Une étagère coulissante avec 16 succès, 14 trophées de boss, un platine et quelques secrets.',
  'extras.profiles': 'Trois profils, chacun avec sa partie, ses tables et ses âmes perdues.',
  'extras.seeds':
    'Des graines à partager : copie le code depuis le menu pause et défie qui tu veux sur la même partie.',
  'extras.controls':
    'Q lance les dés, W la roulette et E frappe ; tu peux les changer dans Options ▸ Commandes.',
  'extras.languages': 'Cinq langues, à changer en direct avec les drapeaux du menu.',

  'pact.title': 'PACTE DE LA MAISON',
  'pact.lines': 'Qui s’assoit à cette table\nmise bien plus que des jetons.',
  'pact.statusLabel': 'État',
  'pact.status': 'En développement, avec des versions de test (v1.0) pour macOS et Windows.',
  'pact.steamLabel': 'Sortie',
  'pact.steam': 'Bientôt sur Steam.',
  'pact.text':
    'Envie de jouer avant tout le monde ? Demande une version de test sur notre Discord et raconte-nous jusqu’où tu es allé avant que la maison encaisse.',
  'pact.cta.discord': 'Rejoindre le Discord',
  'pact.cta.playtest': 'Demander une version de test',
  'pact.cta.wishlist': 'Ajouter à ma liste de souhaits Steam',
  'pact.cta.steamSoon': 'Page Steam bientôt en ligne',
  'pact.contact': 'Presse et partenariats : écris à Tundra Games sur Discord.',
  'pact.contactEmail': 'Presse et partenariats :',
  'pact.signatureLabel': 'Signature :',
  'pact.signature': 'ton âme.',

  'footer.studio': 'Un jeu de Tundra Games',
  'footer.note': 'Pip & Spin est en développement. Ce que tu vois ici peut changer avant la sortie.',
  'footer.top': 'Retour dans la rue',
  'footer.studioAlt': 'Tundra Games',
};
