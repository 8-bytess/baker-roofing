import fs from 'fs';

const html = fs.readFileSync('design/reference/forgeline_page.html', 'utf8');

function extractTag(tag, className) {
  const reg = new RegExp(`<${tag}[^>]*class="[^"]*${className}[^"]*"[\\s\\S]*?<\\/${tag}>`, 'i');
  const m = html.match(reg);
  return m ? m[0] : null;
}

const hero = extractTag('section', 'hero');
console.log('--- HERO ---');
console.log(hero ? hero.slice(0, 1500) : 'none');

const services = extractTag('section', 'sec');
console.log('--- SEC 1 ---');
console.log(services ? services.slice(0, 1500) : 'none');
