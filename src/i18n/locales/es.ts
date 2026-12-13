import type { Messages } from './en';

/** Español: el idioma original del juego. */
export const es: Messages = {
  'meta.title': 'Pip & Spin: un roguelike de dados y ruleta',
  'meta.description':
    'Tira los dados, apuesta en el tapete, gira la ruleta y gánale la partida a un crupier tras otro… o firma el pacto. Un roguelike en pixel art de Tundra Games, próximamente en Steam.',

  'a11y.skip': 'Saltar al contenido',
  'lang.label': 'Idioma',

  'nav.label': 'Secciones',
  'nav.table': 'Cómo se juega',
  'nav.trailer': 'Tráiler',
  'nav.croupiers': 'Crupieres',
  'nav.bar': 'El bar',
  'nav.pact': 'Pruebas',

  'hero.logoAlt': 'Pip & Spin',
  'hero.ribbon': 'ROGUELIKE DE DADOS Y RULETA',
  'hero.menuLabel': 'Empieza aquí',
  'hero.menu.trailer': 'TRAILER',
  'hero.menu.steam': 'STEAM',
  'hero.menu.table': 'COMO SE JUEGA',
  'hero.menu.croupiers': 'CRUPIERES',
  'hero.menu.bar': 'EL BAR',
  'hero.menu.playtest': 'PRUEBAS',
  'hero.menu.discord': 'DISCORD',
  'hero.hint.default': 'Pronto en Steam',
  'hero.hint.trailer': '32 s de partida',
  'hero.hint.steamSoon': 'Página muy pronto',
  'hero.hint.steam': 'Añadir a deseados',
  'hero.hint.table': 'Así va una mano',
  'hero.hint.croupiers': 'Once jefes',
  'hero.hint.bar': '56 mejoras',
  'hero.hint.playtest': 'macOS y Windows',
  'hero.hint.discord': 'Siéntate a la mesa',

  'table.title': 'Una mano, dos juegos de azar',
  'table.lead':
    'Un roguelike de puntuación con el ritmo de [i]Balatro[/], jugado con dados de póker y ruleta europea. Los [m]dados ponen el Mult[/], la [c]ruleta pone casi todas las Fichas[/] y cada mano suma [c]Fichas[/] × [m]Mult[/]. Cada suma llega por orden: números que saltan, un sonido que sube de tono y un parón breve.',
  'board.label': 'Marcador: 1785 Fichas por 3 de Mult dan una mano de 5355',
  'board.chips': 'FICHAS',
  'board.mult': 'MULT',
  'board.hand': 'MANO',
  'table.shotAlt':
    'Una mano en curso: cinco dados en el tapete, fichas en el tablero de apuestas, la ruleta y el crupier esperando junto al marcador.',
  'table.stepsLabel': 'Una mano, paso a paso',
  'table.step1.title': 'Tira',
  'table.step1.text':
    'Haz clic en el cubilete (o pulsa Z) para volcar cinco dados. Guarda los que te gusten y vuelve a tirar el resto: tienes dos re-tiradas por mano.',
  'table.step2.title': 'Apuesta',
  'table.step2.text':
    'Reparte tus seis fichas por el tapete: plenos, rojo o negro, par o impar, falta o pasa y docenas. Lo arriesgado paga más por ficha: un pleno ganador devuelve [c]576 Fichas[/], una docena [c]36[/] y una suerte sencilla [c]6[/].',
  'table.step3.title': 'Gira',
  'table.step3.text':
    'Haz clic en la ruleta (o pulsa Espacio). «No va más…». Un plano detalle sigue a la bola de casilla en casilla hasta que se para.',
  'table.step4.title': 'Suma',
  'table.step4.text':
    'Las apuestas ganadoras ponen las [c]Fichas[/]. La combinación de los dados pone la base, de Dado alto [c]5[/] × [m]1[/] a Repóker [c]50[/] × [m]21[/], y los dados afines a tus apuestas ganadoras suman [m]Mult[/]. Después llegan el número de la suerte, el cero de la casa, tus cócteles y la regla del jefe.',

  'risk.title': 'La casa siempre quiere su parte',
  'risk.miss.title': 'Fallar duele',
  'risk.miss.stamp': '×0,5',
  'risk.miss.text':
    'Si no aciertas ninguna apuesta, la casa parte el [m]Mult[/] de la mano por la mitad. Y tus fichas cubren como mucho 28 de los 37 números: siempre queda sitio para la mala suerte.',
  'risk.slam.title': 'Golpea la mesa',
  'risk.slam.text':
    'Cuando la bola entra en el tramo final, el tiempo se frena y Espacio golpea la mesa: la bola se mueve de 1 a 3 casillas, pero cada ficha tiene 1 entre 6 de salirse.',
  'risk.slam.alt': 'Plano detalle de la bola: va hacia el 3 y el aviso dice «Espacio: ¡golpe!»',
  'risk.anger.title': 'El crupier es rencoroso',
  'risk.anger.text':
    'Cada golpe cabrea al crupier, y cada punto de cabreo parte tu [m]Mult[/] por la mitad hasta que se le pasa, a razón de un punto por ciega superada. Una copa en el bar ayuda.',
  'risk.anger.alt': 'El crupier, cabreado, avisa: «Vuelve a hacerlo y verás. Mult ×0,5».',

  'cup.title': 'Agita el cubilete',
  'cup.text':
    'Prueba los dados tal y como se tiran en la mesa: tira, haz clic en los que quieras guardar y vuelve a tirar el resto, dos veces.',
  'cup.roll': 'Tirar',
  'cup.reroll': 'Re-tirar ({n})',
  'cup.newHand': 'Otra mano',
  'cup.hint.start': 'Cinco dados, dos re-tiradas.',
  'cup.hint.hold': 'Haz clic en un dado para guardarlo y re-tira el resto.',
  'cup.hint.done': 'No quedan re-tiradas. En una mano de verdad, ahora toca apostar y girar.',
  'cup.empty': 'El cubilete espera.',
  'cup.result': '[b]{combo}[/]: [c]{chips}[/] × [m]{mult}[/]',
  'cup.die': 'Dado {n}: {value}',
  'cup.dieHeld': 'Dado {n}: {value}, guardado',
  'cup.diceLabel': 'Tus dados',
  'cup.tableTitle': '[b]Jugadas:[/] [c]Fichas[/] × [m]Mult[/]',
  'cup.tableNote': 'Valores de base en La casa. Los trucos del bar suben de nivel cada jugada.',
  'combo.high': 'Dado alto',
  'combo.pair': 'Pareja',
  'combo.twoPair': 'Doble pareja',
  'combo.three': 'Trío',
  'combo.straight': 'Escalera',
  'combo.full': 'Full',
  'combo.four': 'Póker',
  'combo.five': 'Repóker',

  'run.title': 'Una partida, ante a ante',
  'run.small': 'Ciega pequeña',
  'run.big': 'Ciega grande',
  'run.boss': 'Jefe',
  'run.bar': 'Bar',
  'run.text':
    'Cada ante tiene tres rondas, cada una con un objetivo de puntos y cuatro manos para alcanzarlo. Tras cada ciega superada, la mesa te lleva sola al bar. Vence a cinco jefes en una misma partida para completar la mesa y abrir la siguiente, y después sigue en el modo infinito o elige otra mesa.',
  'run.lose':
    'Si pierdes una ciega, descubres que la partida era un pacto por tu alma: la mesa arde, el crupier se vuelve demonio y te ofrece el contrato.',

  'trailer.title': 'Míralo en marcha',
  'trailer.lead':
    'Treinta y dos segundos grabados en el propio juego, con su música, sus sonidos y las voces sin palabras de los jefes.',
  'trailer.play': 'Reproducir el tráiler',
  'trailer.duration': '0:32',
  'trailer.posterAlt':
    'Imagen de Pip & Spin: los crupieres alrededor de la mesa, con el logo en un remolino de fuego.',
  'trailer.galleryLabel': 'Capturas',
  'gallery.street': 'El menú: la fachada del bar en una noche de lluvia.',
  'gallery.score': 'Una mano enorme: el marcador echa fuego.',
  'gallery.tailor': 'Jefe: El Sastre te ajusta el tapete.',
  'gallery.devil': 'Jefe: El Diablo, solo en el modo infinito.',

  'croupiers.title': 'Los crupieres',
  'croupiers.lead':
    'Cada rival se sienta al otro lado de la mesa con su propio busto, sus manos, su aura, sus frases y su voz sin palabras. Diez jefes con reglas pensadas para que ninguna estrategia valga contra todos, y un undécimo reservado para el modo infinito. Su orden sale de la semilla de la partida, como de una bolsa: no se repite ninguno hasta que han salido todos.',
  'croupiers.blinds':
    'Antes de cada jefe, las ciegas: el buscavidas de la visera verde y, después, el mismo, ascendido a fedora y puro.',
  'croupiers.smallBlind': 'Ciega pequeña',
  'croupiers.bigBlind': 'Ciega grande',
  'croupiers.boss': 'Jefe',
  'croupiers.endless': 'Solo en el modo infinito, desde el ante 6.',
  'boss.banker.name': 'El Banquero Ciego',
  'boss.banker.rule':
    'Anula tu dado más alto. Sigue contando para la combinación, pero no es afín a nada.',
  'boss.cardsharp.name': 'El Tahúr',
  'boss.cardsharp.rule': 'La Pareja y la Doble pareja no dan su [m]Mult[/] ni su nivel.',
  'boss.widow.name': 'La Viuda Negra',
  'boss.widow.rule':
    'No admite suertes sencillas: ni color, ni paridad, ni mitades. Solo plenos y docenas.',
  'boss.lady.name': 'La Dama de Rojo',
  'boss.lady.rule': 'Si no sale rojo, tu [m]Mult[/] acaba la mano en ×0,5. También con el 0.',
  'boss.brute.name': 'El Matón',
  'boss.brute.rule': 'Cada mano sin aciertos le sube el [m]cabreo[/] en 1, y cada golpe a la mesa, en 2.',
  'boss.teetotaler.name': 'La Abstemia',
  'boss.teetotaler.rule':
    'Solo sirve tus 3 cócteles más nuevos. Los demás se quedan apagados en la barra.',
  'boss.shellman.name': 'El Trilero',
  'boss.shellman.rule':
    'Si la bola va a pagarte, la desvía de 1 a 3 casillas. Lo hace dos veces por ciega.',
  'boss.notary.name': 'El Notario',
  'boss.notary.rule': 'No deja repetir las zonas de la mano anterior ni tu último pleno.',
  'boss.knight.name': 'El Caballero del Negro',
  'boss.knight.rule':
    'Lo contrario de la Dama: con negro y algún acierto, tu [m]Mult[/] va ×1,5. Con rojo, ×0,5.',
  'boss.tailor.name': 'El Sastre',
  'boss.tailor.rule': 'Baja 10 números el [c]tope de cobertura[/], nunca por debajo de 18.',
  'boss.devil.name': 'El Diablo',
  'boss.devil.rule': 'Solo plenos, pero te duplica las fichas de cada mano ([c]×2[/]).',

  'bar.title': 'El bar y la trastienda',
  'bar.lead':
    'Tras cada ciega superada, la mesa te lleva sola al bar. Cobras [b]$3, $4 o $5[/] según la ciega, [b]$1[/] por cada mano sobrante y [b]$1[/] de interés por cada $5 que guardes. Después compras, barajas las ofertas, vendes o invitas al crupier a una copa para bajarle el cabreo.',
  'bar.bartenderAlt': 'El camarero: en reposo, agitando la coctelera, sirviendo y saludando.',
  'bar.upgradesAlt': 'Algunas mejoras de la trastienda: subidas de nivel, cócteles y utilizables.',
  'bar.count': '56 mejoras en tres familias, cada una con su icono y su color.',
  'bar.levelups.title': 'Subidas de nivel',
  'bar.levelups.text':
    '12 mejoras de reglas y 8 trucos, para toda la partida. Las reglas cambian la mesa (ficha de más, cubilete viejo, fichas de nácar, dados cargados, tapete ancho…); los trucos suben de nivel una jugada, de ×1,5 en el nivel 1 a ×3,5 en el 5.',
  'bar.cocktails.title': 'Cócteles',
  'bar.cocktails.text':
    '22 pasivos con condición, al estilo de los comodines: Sangría si sale rojo, Negroni por cada cóctel servido, Martini si aciertas cubriendo poco. Caben cinco en la barra; pedir otro retira el más antiguo.',
  'bar.consumables.title': 'Utilizables',
  'bar.consumables.text':
    '8 herramientas de un solo uso desde la bandeja de la mesa (imán, diapasón, doble o nada, pulgar…) y 6 casillas que se ponen en un número para toda la partida. Llevas 3 como mucho.',

  'tables.title': 'Siete mesas, cada una con sus dados',
  'tables.lead':
    'Cada mesa cambia cómo empieza la partida y trae sus propios dados y fichas. Completar una mesa abre la siguiente y sus niveles +1, +2 y +3, cada uno con una ficha menos por mano.',
  'tables.house.name': 'La casa',
  'tables.house.rule': 'La mesa de siempre: $4 y 4 manos por ciega.',
  'tables.openBar.name': 'Barra abierta',
  'tables.openBar.rule': 'Empiezas con un Negroni en la barra, pero sin dinero.',
  'tables.highRoller.name': 'Gran apostador',
  'tables.highRoller.rule': 'Empiezas con $14, pero el crupier ya está cabreado.',
  'tables.oldCup.name': 'Cubilete viejo',
  'tables.oldCup.rule': 'Dos Cubiletes viejos (+2 re-tiradas por mano), pero una mano menos por ciega.',
  'tables.marked.name': 'Mesa marcada',
  'tables.marked.rule': 'Pareja y Trío empiezan en nivel 1.',
  'tables.poker.name': 'Mesa de póker',
  'tables.poker.rule': 'Dados de doce caras: A, 2–9, J (vale 10), Q y K.',
  'tables.hardcore.name': 'Hardcore',
  'tables.hardcore.rule': 'Siempre abierta: solo plenos, con 11 fichas por mano. Cada partida entra en su ranking.',

  'extras.label': 'Y además',
  'extras.practice': 'Una práctica guiada de 19 pasos que nunca se atasca.',
  'extras.shelf': 'Una estantería que se desliza, con 14 logros y 11 trofeos de jefe.',
  'extras.profiles': 'Tres perfiles, cada uno con su partida, sus mesas y sus almas perdidas.',
  'extras.languages': 'Cinco idiomas, cambiables en vivo desde las banderas del menú.',

  'pact.title': 'PACTO DE LA CASA',
  'pact.lines': 'Quien se sienta a esta mesa\napuesta algo más que fichas.',
  'pact.statusLabel': 'Estado',
  'pact.status': 'En desarrollo, con versiones de prueba (v1.0) para macOS y Windows.',
  'pact.steamLabel': 'Lanzamiento',
  'pact.steam': 'Próximamente en Steam.',
  'pact.text':
    '¿Quieres jugar antes que nadie? Pide una versión de prueba en nuestro Discord y cuéntanos hasta dónde llegaste antes de que la casa cobrara.',
  'pact.cta.discord': 'Únete al Discord',
  'pact.cta.playtest': 'Pide una versión de prueba',
  'pact.cta.wishlist': 'Añadir a deseados en Steam',
  'pact.cta.steamSoon': 'Página de Steam, muy pronto',
  'pact.contact': 'Prensa y contacto profesional: escribe a Tundra Games en Discord.',
  'pact.contactEmail': 'Prensa y contacto profesional:',
  'pact.signatureLabel': 'Firma:',
  'pact.signature': 'tu alma.',

  'footer.studio': 'Un juego de Tundra Games',
  'footer.note': 'Pip & Spin está en desarrollo. Lo que ves aquí puede cambiar antes del lanzamiento.',
  'footer.top': 'Volver a la calle',
  'footer.studioAlt': 'Tundra Games',
};
