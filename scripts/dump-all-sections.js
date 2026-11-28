import fs from 'fs';

const html = fs.readFileSync('design/reference/forgeline_page.html', 'utf8');

const regex = /<section[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/section>/g;
let match;
let idx = 0;
while ((match = regex.exec(html)) !== null) {
  console.log(`=== SECTION ${idx} (class: ${match[1]}) ===`);
  console.log(match[0].slice(0, 800));
  idx++;
}
