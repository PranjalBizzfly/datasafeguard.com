/**
 * Writes .md-site.json (Master Dashboard Site content) from the header and footer as built.
 * Run after `npm run build`: node scripts/md-site.cjs — and again whenever the header or footer changes.
 */
const fs = require('fs');
const h = fs.readFileSync('.next/server/app/index.html', 'utf8');
const dec = (t) => t.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').trim();
const head = h.slice(h.indexOf('<header'), h.indexOf('</header>'));
const foot = h.slice(h.indexOf('<footer'), h.indexOf('</footer>'));

const nav = [{ label: 'Home', url: '/' }];
for (const p of head.split('data-nav-group="').slice(1)) {
  const label = p.slice(0, p.indexOf('"')).replace(/&amp;/g, '&');
  const seen = new Set();
  const kids = [...p.matchAll(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g)]
    .map((m) => ({ label: dec(m[2]), url: m[1] }))
    .filter((k) => k.label && !seen.has(k.url) && seen.add(k.url));
  nav.push({ label, children: kids });
}

const groups = [];
const re = /<div class="relative mb-4 border-b border-hair pb-3">(.*?)<\/div><ul class="space-y-2.5">(.*?)<\/ul>/g;
let m;
while ((m = re.exec(foot))) {
  const url = (m[1].match(/href="([^"]+)"/) || [])[1];
  const title = dec(m[1]);
  const links = [...m[2].matchAll(/<li[^>]*>(.*?)<\/li>/g)].map((x) => {
    const u = (x[1].match(/href="([^"]+)"/) || [])[1];
    return u ? { label: dec(x[1]), url: u } : { label: dec(x[1]) };
  });
  if (title && links.length && title !== 'Why Data Safeguard') groups.push(url ? { title, url, links } : { title, links });
}

const cards = [...foot.matchAll(/<a class="glass rounded-xl border border-hair flex items-center[^"]*" href="([^"]+)">(.*?)<\/a>/g)].map((x) => {
  const sp = [...x[2].matchAll(/<span class="block[^"]*">(.*?)<\/span>/g)].map((y) => dec(y[1]));
  const b = (x[2].match(/rounded-full bg-sky\/10[^"]*">(.*?)<\/span>/) || [])[1];
  return { title: sp[0], subtitle: sp[1], badge: b && dec(b), url: x[1] };
});
const badges = [...foot.matchAll(/<a class="glass rounded-xl border border-hair flex items-start[^"]*" href="[^"]+">(.*?)<\/a>/g)].map((x) => dec(x[1]));

const legal = [...foot.matchAll(/<a[^>]*href="(\/legal\/[^"]+)"[^>]*>(.*?)<\/a>/g)].map((x) => [x[1], dec(x[2])]);
const slugMap = { '/legal/privacy-policy': 'privacy', '/legal/terms-of-service': 'terms', '/legal/cookies': 'cookie', '/legal/data-processing-agreement': 'dpa' };
const login = 'https://app.datasafeguard.ullaa.com/login';

const out = {
  content: {
    header: {
      nav,
      buttons: [{ label: 'Contact', url: '/contact', plain: true }, { label: 'Sign In', url: login }],
      search_placeholder: 'Search features, solutions, guides...',
      show_socials: false,
      show_contact: false,
    },
    brand: {
      name: 'Data Safeguard',
      banner: 'Back Up Everything. Secure It All.',
      description: 'Automated, encrypted, multi-tenant backups for your databases, repositories and cloud storage, in one place for every organization you manage.',
      copyright: '© {year} Data Safeguard. All Rights Reserved.',
    },
    // The built-in social links point at each platform's home page (placeholders), so no real link yet.
    socials: { facebook: '', instagram: '', linkedin: '', x: '', youtube: '' },
    social_order: ['facebook', 'instagram', 'linkedin', 'x', 'youtube'],
    social_placement: 'brand',
    groups,
    cards,
    badges,
    payment_groups: [{ title: 'We Accept', items: ['Mastercard', 'Maestro', 'Diners Club', 'PayPal', 'American Express', 'Visa'].map((label) => ({ label })) }],
    cta: { button: { label: 'Sign In', url: login } },
  },
  layout: {
    header: {
      colors: { background: '#0A0E16', text: '#E8EDF5', link: '#E8EDF5' },
      style: { h: 72, font: 'Inter, sans-serif', size: 14, weight: 600, align: 'left', border: '#1C2028',
        btn: { bg: '#2DD4BF', color: '#0A0E16', r: 999, px: 20, size: 14, weight: 600 },
        btn2: { color: '#E8EDF5', bc: '#1C2028', r: 999, px: 20, size: 14, weight: 600 } },
    },
    footer: {
      colors: { background: '#0A0E16', text: '#9AA6B8', heading: '#E8EDF5', link: '#9AA6B8' },
      place: { cards: 'brand', badges: 'col:Why Data Safeguard', socials: 'brand', cta: 'col:Why Data Safeguard', legal: 'bottom', copyright: 'center' },
      brand_order: ['name', 'desc', 'socials', 'cards'],
      soon: 'plain',
    },
  },
  pages: legal.map(([u, t]) => ({ slug: slugMap[u] || u.split('/').pop(), title: t, mode: 'link', url: u })),
};
fs.writeFileSync('.md-site.json', JSON.stringify(out, null, 2) + '\n');
console.log('nav', nav.map((n) => n.label + ':' + (n.children || []).length).join(' '), '| groups', groups.length, '| cards', cards.length, JSON.stringify(cards[0]), '| badges', badges.length, '| pages', out.pages.map((p) => p.slug).join(','));
