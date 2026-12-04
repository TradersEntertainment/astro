import { initMotionToggles } from './prefs.js';
import { initNav } from './ui/nav.js';
import { initMedia } from './ui/media.js';
import { initWhatsApp } from './ui/whatsapp.js';
import { initPrograms } from './ui/routes.js';
import { initFaq } from './ui/faq.js';
import { initWheel } from './ui/wheel.js';
import { initBreath } from './ui/breath.js';
import { startMotion } from './motion/index.js';
import { heroIntro } from './motion/heroIntro.js';
import { parallax } from './motion/parallax.js';
import { reveals } from './motion/reveals.js';
import { splitHeads } from './motion/splitHeads.js';
import { reading } from './motion/reading.js';
import { portrait } from './motion/portrait.js';
import { initDebug } from './debug.js';

initMotionToggles();
initMedia();
initNav();
initWhatsApp();
initPrograms();
initFaq();
initWheel();
initBreath();
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

startMotion([heroIntro, parallax, reveals, splitHeads, reading, portrait]);
initDebug();
