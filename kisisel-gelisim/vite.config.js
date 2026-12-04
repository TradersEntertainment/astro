import { defineConfig } from 'vite';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

function loadSiteTokens() {
    const raw = JSON.parse(readFileSync(resolve(import.meta.dirname, 'src/data/site.json'), 'utf8'));
    const domain = String(raw.domain || '').replace(/\/+$/, '');
    const scheduleRows = (raw.schedule || []).map((row) =>
        `<tr><td>${row.program}</td><td>${row.start}</td><td>${row.slot}</td><td><span class="tag${row.open ? ' tag--open' : ''}">${row.status}</span></td></tr>`
    ).join('\n                            ');
    return {
        brand: raw.brand,
        tagline: raw.tagline,
        coach: raw.coach,
        certificate: raw.certificate,
        certificateOrg: raw.certificateOrg,
        education: raw.education,
        experience: raw.experience,
        city: raw.city,
        domain,
        whatsapp: raw.whatsapp,
        email: raw.email,
        instagram: raw.instagram,
        priceDonusum: raw.prices?.donusum ?? '( FİYAT )',
        priceOdak: raw.prices?.odak ?? '( FİYAT )',
        scheduleRows,
    };
}

function siteConfigHtml() {
    return {
        name: 'site-config-html',
        transformIndexHtml(html) {
            const tokens = loadSiteTokens();
            return html.replace(/\{\{(\w+)\}\}/g, (match, key) => (key in tokens ? tokens[key] : match));
        },
        closeBundle() {
            const { domain } = loadSiteTokens();
            for (const name of ['sitemap.xml', 'robots.txt']) {
                const file = resolve(import.meta.dirname, 'dist', name);
                if (existsSync(file)) {
                    const txt = readFileSync(file, 'utf8').replaceAll('https://ALANADI.com', domain);
                    writeFileSync(file, txt, 'utf8');
                }
            }
        },
        handleHotUpdate({ file, server }) {
            if (file.endsWith('/src/data/site.json')) {
                server.ws.send({ type: 'full-reload' });
            }
        },
    };
}

export default defineConfig({
    plugins: [siteConfigHtml()],
    build: {
        target: 'es2022',
        modulePreload: { polyfill: false },
        rollupOptions: {
            input: { index: 'index.html', notlar: 'notlar.html', kvkk: 'kvkk.html' },
        },
    },
    preview: { allowedHosts: true },
});
