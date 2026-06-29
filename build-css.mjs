import { compile } from 'tailwindcss';
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, resolve, dirname } from 'path';

const dir = resolve(import.meta.dirname);
const twPkg = resolve(dir, 'node_modules/tailwindcss');

// Read tailwindcss index.css to understand what it imports
const twIndex = readFileSync(join(twPkg, 'index.css'), 'utf-8');

const inputCSS = `
@theme {
  --font-sans: 'Inter', sans-serif;
  --font-serif: 'Playfair Display', serif;
  --font-mono: 'JetBrains Mono', monospace;
  --color-mapuared: #C8102E;
  --color-mapuagold: #d4af37;
  --color-obsidian: #0d0d0d;
}
`;

// Collect all class names from HTML files
const htmlFiles = readdirSync(dir).filter(f => f.endsWith('.html'));
const jsFiles = ['assets/js/nav.js', 'assets/js/footer.js'];
const allClasses = new Set();
for (const f of [...htmlFiles, ...jsFiles]) {
  const content = readFileSync(join(dir, f), 'utf-8');
  for (const m of content.matchAll(/class="([^"]*)"/g)) {
    for (const cls of m[1].split(/\s+/)) {
      if (cls) allClasses.add(cls);
    }
  }
}
// Safelist: classes set via JS variables (navClass, ddLink, ddContainer) or classList.add()
// The class scanner only finds class="..." literals — JS variable contents are invisible to it.
const safelist = [
  // classList.add() — scroll-shrink nav
  'bg-transparent', 'border-transparent',
  'bg-[#0d0d0d]/95', 'backdrop-blur-md',
  'border-b', 'border-white/10',
  'py-4', 'py-5',
  'hover:-translate-y-0.5',
  'hidden',

  // navClass variable — fixed nav
  'fixed', 'top-0', 'left-0', 'right-0', 'z-50',
  'px-8', 'md:px-16', 'lg:px-32', 'transition-all', 'duration-300',

  // navClass variable — absolute nav
  'absolute', 'z-30', 'py-7',

  // ddLink — dark theme
  'px-6', 'py-3', 'hover:bg-white/5', 'hover:text-[#dcb360]', 'text-white/80',
  'transition-colors', 'normal-case', 'tracking-normal', 'text-[14px]', 'font-medium',
  'border-white/5', 'last:border-0', 'block', 'w-full', 'whitespace-nowrap',

  // ddLink — light theme
  'hover:bg-[#f6f4ed]', 'hover:text-[#A62D38]', 'text-[#1a1a1a]',
  'border-[#e5e0d3]/50',

  // ddContainer — dark theme
  'bg-[#1a1a1a]', 'shadow-2xl', 'rounded-sm', 'py-2', 'flex', 'flex-col', 'min-w-[280px]',

  // ddContainer — light theme
  'bg-white', 'border-[#e5e0d3]', 'shadow-xl',
];
safelist.forEach(c => allClasses.add(c));

const candidates = [...allClasses];

function resolveFile(id, base) {
  // Bare "tailwindcss" specifier → package index
  if (id === 'tailwindcss') return join(twPkg, 'index.css');
  if (id.startsWith('tailwindcss/')) return join(twPkg, id.slice('tailwindcss/'.length));
  // Relative path from current base
  if (id.startsWith('.')) return resolve(base, id);
  return resolve(base, id);
}

async function loadStylesheet(id, base) {
  const filePath = resolveFile(id, base);
  try {
    const content = readFileSync(filePath, 'utf-8');
    return { content, base: dirname(filePath) };
  } catch {
    throw new Error(`Cannot resolve stylesheet: ${id} from ${base} (tried ${filePath})`);
  }
}

// Pre-load the tailwindcss base CSS directly
const twBaseCSS = twIndex + '\n' + inputCSS;

const compiler = await compile(twBaseCSS, {
  base: twPkg,
  loadStylesheet,
});

const css = compiler.build(candidates);

writeFileSync(join(dir, 'assets/css/tailwind.css'), css);
console.log(`✓ Built assets/css/tailwind.css — ${(css.length / 1024).toFixed(1)} KB (${candidates.length} unique classes)`);
