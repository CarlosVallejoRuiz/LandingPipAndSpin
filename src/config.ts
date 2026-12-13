/**
 * Enlaces de la página. Lo que se deja vacío no se enseña o cae en el Discord:
 * - steam: la página de la tienda. Vacío: el botón dice «Steam page coming soon» y el héroe invita al tráiler.
 * - playtest: un formulario para pedir la versión de prueba. Vacío: lleva al Discord.
 * - email: correo de prensa. Vacío: el contacto remite al Discord.
 */
export interface Links {
  discord: string;
  steam: string;
  playtest: string;
  email: string;
}

export const links: Links = {
  discord: 'https://discord.gg/wcUTYjm62',
  steam: '',
  playtest: '',
  email: '',
};
