import { onLangChange } from '../i18n';

/**
 * Las capturas del juego están en sus cinco idiomas (src/assets/media/shots/<idioma>/<nombre>.jpg), como el resto de la
 * página: al cambiar de idioma, cada <img data-shot="nombre"> pasa a la suya. El HTML sale con las inglesas (sin
 * JavaScript se quedan esas) y las de los otros idiomas solo se descargan si alguien elige ese idioma.
 */
const urls = import.meta.glob<string>('../assets/media/shots/*/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function initShots(root: ParentNode = document): void {
  const images = [...root.querySelectorAll<HTMLImageElement>('img[data-shot]')];
  onLangChange((lang) => {
    for (const image of images) {
      const url = urls[`../assets/media/shots/${lang}/${image.dataset.shot}.jpg`];
      if (url && image.getAttribute('src') !== url) image.src = url;
    }
  });
}
