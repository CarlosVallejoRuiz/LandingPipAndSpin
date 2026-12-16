import '@fontsource-variable/alegreya/wght.css';
import '@fontsource-variable/alegreya/wght-italic.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';

import { DEFAULT_LANG, setLang } from './i18n';
import { initChalkBoard } from './ui/chalk-board';
import { initDiceTray } from './ui/dice-tray';
import { initHeader } from './ui/header';
import { initHeroScene } from './ui/hero-scene';
import { initLanguagePicker } from './ui/language-picker';
import { applyLinks } from './ui/links';
import { initShots } from './ui/shots';
import { initTitleSign } from './ui/title-sign';
import { initTrailer } from './ui/trailer';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector);

applyLinks();
initShots();
// Siempre en inglés al entrar: ni se recuerda el último idioma ni se adivina el del navegador.
setLang(DEFAULT_LANG);

const picker = $('[data-language-picker]');
if (picker) initLanguagePicker(picker);

const header = $('[data-header]');
const hero = $('[data-hero]');
if (header && hero) initHeader(header, hero);

if (hero) initHeroScene(hero);

const sign = $('[data-title-sign]');
if (sign) initTitleSign(sign);

const board = $('[data-board]');
if (board) initChalkBoard(board);

const tray = $('[data-dice-tray]');
if (tray) initDiceTray(tray);

const trailer = $('[data-trailer]');
if (trailer) initTrailer(trailer);

document.documentElement.classList.add('js');
