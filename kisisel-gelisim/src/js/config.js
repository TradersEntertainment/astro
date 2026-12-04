export const WA_NUMBER = '905000000000';
export const MOTION_KEY = 'zirve:motion';
export const SOUND_KEY = 'zirve:sound';
export const OPENING_SEEN_KEY = 'zirve:opening';
export const WHEEL_KEY = 'zirve:wheel';
export const BP_DESKTOP = 900;
export const DEBUG = /[?&]debug(=|&|$)/.test(location.search);
// Playwright'ta deterministik olsun diye debug'da scrub gecikmesiz
export const SCRUB = DEBUG ? true : 0.8;
// Sayfanın toplam "irtifası" (metre) — altimetre ve kamp etiketleri buna göre ölçeklenir
export const SUMMIT_M = 4810;
