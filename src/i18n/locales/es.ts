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
  'nav.daily': 'Reto del día',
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
  'hero.hint.croupiers': 'Catorce jefes',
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
    'Una mano en La casa contra la Ciega pequeña: cinco dados en el tapete, fichas al rojo, a la segunda docena y al 17, la ruleta y el marcador esperando el giro.',
  'table.stepsLabel': 'Una mano, paso a paso',
  'table.step1.title': 'Tira',
  'table.step1.text':
    'Haz clic en el cubilete (o pulsa Q) para volcar cinco dados. Guarda los que te gusten y vuelve a tirar el resto: tienes dos re-tiradas por mano.',
  'table.step2.title': 'Apuesta',
  'table.step2.text':
    'Reparte tus seis fichas por el tapete: plenos, rojo o negro, par o impar, falta o pasa y docenas. Lo arriesgado paga más por ficha: un pleno ganador devuelve [c]576 Fichas[/], una docena [c]36[/] y una suerte sencilla [c]6[/].',
  'table.step3.title': 'Gira',
  'table.step3.text':
    'Haz clic en la ruleta (o pulsa W). «No va más…». Un plano detalle sigue a la bola de casilla en casilla hasta que se para.',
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
    'Cuando la bola entra en el tramo final, el tiempo se frena y E golpea la mesa: la bola se mueve de 1 a 3 casillas, pero cada ficha tiene 1 entre 6 de salirse.',
  'risk.slam.alt':
    'Plano detalle de la bola: está a punto de caer en el 36 y el aviso dice «¿36? · E: ¡golpe!», mientras el crupier mira.',
  'risk.anger.title': 'El crupier es rencoroso',
  'risk.anger.text':
    'Cada golpe cabrea al crupier, y cada punto de cabreo parte tu [m]Mult[/] por la mitad hasta que se le pasa, a razón de un punto por ciega superada. Una copa en el bar ayuda.',
  'risk.anger.alt':
    'El crupier, cabreado y con una marca de ×0,5 sobre la cabeza, avisa: «Otra y verás. Mult ×0,5».',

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
  'gallery.street':
    'El menú: el bar en una noche de lluvia, con el cartel del reto del día junto a la puerta.',
  'gallery.streetAlt':
    'El menú de la calle: una fachada de ladrillo bajo la lluvia, el rótulo de Pip & Spin en llamas, la pizarra con las opciones y el cartel del reto junto al letrero del BAR.',
  'gallery.pickTable': 'Elige mesa: siete mesas, cada una con sus dados y sus fichas.',
  'gallery.pickTableAlt':
    'La pantalla «Elige mesa»: La casa elegida, cinco mesas cerradas hasta superar la anterior, la Hardcore siempre abierta y la vista previa de sus dados de marfil y sus fichas cian.',
  'gallery.poker': 'La mesa de póker: dados de doce caras, del A a la K.',
  'gallery.pokerAlt':
    'Una mano en la mesa de póker: dados con 9, 7, 7, J y J, fichas en el tapete y el crupier delante de la barra.',
  'gallery.hardcore': 'Hardcore: solo plenos, con 11 fichas por mano.',
  'gallery.hardcoreAlt':
    'Una mano en la Hardcore: fichas repartidas por números sueltos y el cero, y un aviso de que esta mesa solo acepta plenos.',
  'gallery.tycoon': 'Jefe: El Magnate. Sin trampas: su ciega, sencillamente, pide más.',
  'gallery.tycoonAlt':
    'El Magnate en la mesa, con sombrero vaquero y corbata de lazo, dice «Aquí no hay trampas. Solo hay que pagar más». El objetivo de la ronda es 3120.',
  'gallery.devil': 'Jefe: El Diablo, solo en el modo infinito.',
  'gallery.devilAlt':
    'El Diablo en la mesa, rojo y con cuernos, dice «Solo números. Te doblo las fichas». El objetivo es 18 480 y las apuestas exteriores están tachadas.',

  'croupiers.title': 'Los crupieres',
  'croupiers.lead':
    'Cada rival se sienta al otro lado de la mesa con su propio busto, sus manos, su aura, sus frases y su voz sin palabras. Trece jefes con reglas pensadas para que ninguna estrategia valga contra todos, y un decimocuarto reservado para el modo infinito. Su orden sale de la semilla de la partida, como de una bolsa: no se repite ninguno hasta que han salido todos.',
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
  'boss.fortune.name': 'La Pitonisa',
  'boss.fortune.rule':
    'La combinación de tu mano anterior no da su [m]Mult[/] ni su nivel. La primera mano va libre.',
  'boss.automaton.name': 'El Autómata',
  'boss.automaton.rule': 'Al sentarse veta tu combinación más jugada: no da su [m]Mult[/] ni su nivel.',
  'boss.tycoon.name': 'El Magnate',
  'boss.tycoon.rule': 'No te prohíbe nada. Su ciega, sencillamente, pide un [b]35 %[/] más.',
  'boss.devil.name': 'El Diablo',
  'boss.devil.rule': 'Solo plenos, pero te duplica las fichas de cada mano ([c]×2[/]).',

  'daily.title': 'Un reto nuevo cada día',
  'daily.lead':
    'El cartel junto a la puerta del bar anuncia el [b]Reto del día[/]: una sola ronda con una salida fija, la misma para todo el mundo ese día. Lee el folleto y, antes de sentarte, la portada de [b]ÚLTIMA HORA[/] te cuenta las condiciones.',
  'daily.paper': 'La portada de hoy: El Trilero y 7000 que alcanzar en 8 manos.',
  'daily.paperAlt':
    'El periódico ÚLTIMA HORA del 16 de diciembre de 2026, con el titular «¡Trastes y trampas!»: las mejoras de salida, la regla de El Trilero, la meta de 7000 en 8 manos (gana quien use menos manos), el intento 1 de 3 y el botón «A la mesa».',
  'daily.factsLabel': 'Cómo funciona el reto del día',
  'daily.fact.cycle':
    '[b]31 retos[/] en un ciclo de 31 días, que se barajan de nuevo en cada ciclo. Cada uno es una sola ronda en La casa, la mesa de póker o la Hardcore, con sus mejoras, sus bolsillos, su dinero y el cabreo del crupier ya puestos.',
  'daily.fact.rules':
    'Unos traen un jefe desde la primera mano; otros, normas duras como [m]Tapete estrecho[/], [m]Cubilete gastado[/], [m]Turno corto[/] o [m]La casa sube[/]. La meta se fija para entre 5 y 11 manos.',
  'daily.fact.attempts':
    '[b]Tres intentos oficiales[/] por perfil y día, uno por cada tira del cartel. Rendirse cuenta como fallo; después del tercero puedes seguir jugando, fuera de concurso.',
  'daily.fact.marks':
    'Cada día se decide por una marca: menos manos, la mano más alta, más dinero, menos re-tiradas o menos fichas. La clasificación se queda en tu equipo.',
  'daily.fact.code':
    'Cada reto tiene su código, como [b]R-2026-12-16[/]: escríbelo en el panel de la semilla para jugar un día pasado.',
  'daily.moreLabel': 'Más del reto del día',
  'daily.flyer':
    'El folleto del cartel: la oferta de hoy, tus tres intentos y las mejores marcas de este equipo.',
  'daily.flyerAlt':
    'El folleto «¡Oferta de hoy!» del 16 de diciembre de 2026: Trastes y trampas, con el boceto de El Trilero, tres casillas de intentos, las marcas de hoy en este equipo y el botón «Jugar reto 1/3».',
  'daily.tycoon': 'Otro día, otro jefe: en el rancho de El Magnate gana quien acabe con más dinero.',
  'daily.tycoonAlt':
    'La portada de ÚLTIMA HORA del 15 de diciembre de 2026, con el titular «¡El rancho!»: la ciega de El Magnate pide un 35 % más y la meta es 8100 en 8 manos; gana quien acabe con más dinero.',
  'daily.hardcore': 'En la Hardcore: todo al número, y gana la mano más alta.',
  'daily.hardcoreAlt':
    'La portada de ÚLTIMA HORA del 21 de noviembre de 2026, con el titular «¡Todo al número!»: sales con Absenta y Pisco sour y hay que llegar a 65 000 en 8 manos; gana la mano más alta.',
  'daily.result': 'Reto superado: tu marca, tu puesto en este equipo y los intentos que te quedan.',
  'daily.resultAlt':
    'El panel «¡Reto superado!»: Trastes y trampas, una marca de 5 manos, tu mejor marca de hoy, el puesto 1 de 3 en este equipo, 2 intentos más hoy y los botones «Otro intento (2/3)» y «Al menú».',

  'bar.title': 'El bar y la trastienda',
  'bar.lead':
    'Tras cada ciega superada, la mesa te lleva sola al bar. Cobras [b]$3, $4 o $5[/] según la ciega, [b]$1[/] por cada mano sobrante y [b]$1[/] de interés por cada $5 que guardes. Después compras, barajas las ofertas, vendes o invitas al crupier a una copa para bajarle el cabreo.',
  'bar.bartenderAlt':
    'El barman tras la barra: descansa, se apoya, saca brillo a un vaso, agita la coctelera, sirve, levanta el pulgar y saluda.',
  'bar.shopAlt':
    'La trastienda: el barman sirve una copa y dice «¿Lo de siempre? Tú tranquilo, que aquí te cubro yo». En la barra, las ofertas con sus precios; a la derecha, la ficha de la Copa de anís (+1 de Mult base en cada mano) y los botones de comprar, barajar y seguir.',
  'bar.barman.title': 'El barman',
  'bar.barman.text':
    'Te saluda, agita, sirve y pasa el trapo, y desde la barra te suelta pistas de lo que viene: está de tu parte, aunque nunca lo diga. Después de un jefe también puedes invitar al crupier a chupitos, a [b]$3[/] cada uno. Aguanta tres. El cuarto… ya verás.',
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
  'extras.shelf':
    'Una estantería que se desliza, con 16 logros, 14 trofeos de jefe, un platino y algún secreto.',
  'extras.profiles': 'Tres perfiles, cada uno con su partida, sus mesas y sus almas perdidas.',
  'extras.seeds':
    'Semillas para compartir: copia el código desde el menú de pausa y reta a quien quieras a la misma partida.',
  'extras.controls': 'Q tira, W gira y E golpea; puedes cambiarlas en Opciones ▸ Controles.',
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
