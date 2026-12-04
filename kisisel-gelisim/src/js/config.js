import site from '../data/site.json';

export const SITE = site;
export const WA_NUMBER = site.whatsapp;
export const CALENDAR_URL = site.calendarUrl || '';
export const CONTACT_EMAIL = site.email || '';
export const HERO_VIDEO = Boolean(site.heroVideo);
export const MOTION_KEY = 'zirve:motion';
export const INTRO_SEEN_KEY = 'zirve:intro';
export const WHEEL_KEY = 'zirve:wheel';
export const WHEEL_SNAPSHOT_KEY = 'zirve:wheel:snapshot';
export const BP_DESKTOP = 900;
export const DEBUG = /[?&]debug(=|&|$)/.test(location.search);
