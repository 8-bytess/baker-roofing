import https from 'https';
import fs from 'fs';

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed with status ${res.statusCode}`));
      }
      const stream = fs.createWriteStream(dest);
      res.pipe(stream);
      stream.on('finish', () => stream.close(resolve));
    }).on('error', reject);
  });
}

// Curated high quality roofing & architectural construction images matching warm stone/charcoal/safety orange tones
const images = [
  // Commercial flat roof with warm stone tones and skyline
  { name: 'hero_roofing.jpg', url: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861563?q=80&w=1600&auto=format&fit=crop' },
  // Modern metal architectural roof
  { name: 'metal_roofing.jpg', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop' },
  // Commercial TPO / industrial roof membrane
  { name: 'commercial_roofing.jpg', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop' },
  // Residential high-end roofing
  { name: 'residential_roofing.jpg', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop' },
  // Roof repair & inspection craftsman
  { name: 'repair_roofing.jpg', url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1200&auto=format&fit=crop' },
  // Roofing / construction craftsmen team
  { name: 'craftsman_crew.jpg', url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop' },
  // Clean roof architecture closeup
  { name: 'roof_detail.jpg', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop' },
  // Tile / slate roofing texture
  { name: 'tile_roofing.jpg', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop' }
];

async function run() {
  for (const img of images) {
    try {
      console.log(`Downloading ${img.name}...`);
      await download(img.url, `public/images/${img.name}`);
      console.log(`Saved public/images/${img.name}`);
    } catch (e) {
      console.warn(`Could not download ${img.name}: ${e.message}`);
    }
  }
}

run();
