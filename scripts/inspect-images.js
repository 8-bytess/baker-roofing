import fs from 'fs';

const html = fs.readFileSync('design/reference/forgeline_page.html', 'utf8');
const regex = /<img[^>]+src=["']([^"']+)["']/g;
let match;
const images = [];
while ((match = regex.exec(html)) !== null) {
  images.push(match[1]);
}
console.log('Total images found:', images.length);
console.log('Unique images:', Array.from(new Set(images)));
