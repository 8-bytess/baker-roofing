import fs from 'fs';

const html = fs.readFileSync('design/reference/forgeline_page.html', 'utf8');

// Match sections, classes, headings
const regex = /<(header|nav|section|footer|div\s+class="[^"]*(?:hero|proj|cta|stat|phase)[^"]*")[^>]*>([\s\S]*?)<\/\1>/gi;
const sectionMatches = html.match(/<section[^>]*>[\s\S]*?<\/section>/gi) || [];

console.log('Total sections in Forgeline page:', sectionMatches.length);
sectionMatches.forEach((s, i) => {
  const classMatch = s.match(/class=["']([^"']+)["']/);
  const idMatch = s.match(/id=["']([^"']+)["']/);
  const hMatch = s.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i);
  console.log(`Section ${i}: id="${idMatch ? idMatch[1] : ''}" class="${classMatch ? classMatch[1] : ''}" heading="${hMatch ? hMatch[1].replace(/<[^>]+>/g, '').trim().replace(/\s+/g, ' ') : ''}"`);
});
