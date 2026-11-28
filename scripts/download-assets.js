import https from 'https';
import fs from 'fs';
import path from 'path';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return downloadFile(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${url}`));
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

async function main() {
  const fontTasks = [
    { url: 'https://forgeline.vercel.app/styles/fonts/big-shoulders-display.woff2', dest: 'public/fonts/big-shoulders-display.woff2' },
    { url: 'https://forgeline.vercel.app/styles/fonts/hanken-grotesk.woff2', dest: 'public/fonts/hanken-grotesk.woff2' }
  ];

  for (const f of fontTasks) {
    try {
      await downloadFile(f.url, f.dest);
      console.log(`Downloaded font: ${f.dest}`);
    } catch (e) {
      console.warn(`Font download issue ${f.url}: ${e.message}`);
    }
  }

  // Also download the reference images from Forgeline so we have exact architectural textures if needed
  const imgTasks = [
    { url: 'https://forgeline.vercel.app/images/hero.jpg', dest: 'public/images/forgeline_hero.jpg' },
    { url: 'https://forgeline.vercel.app/images/home-page-img/03.jpeg', dest: 'public/images/forgeline_03.jpeg' },
    { url: 'https://forgeline.vercel.app/images/home-page-img/02.jpeg', dest: 'public/images/forgeline_02.jpeg' },
    { url: 'https://forgeline.vercel.app/images/home-page-img/04.jpeg', dest: 'public/images/forgeline_04.jpeg' },
    { url: 'https://forgeline.vercel.app/images/about-us-img/1.jpeg', dest: 'public/images/forgeline_about.jpeg' },
    { url: 'https://forgeline.vercel.app/images/home-page-img/08.jpeg', dest: 'public/images/forgeline_08.jpeg' }
  ];

  for (const it of imgTasks) {
    try {
      await downloadFile(it.url, it.dest);
      console.log(`Downloaded img: ${it.dest}`);
    } catch (e) {
      console.warn(`Img download issue ${it.url}: ${e.message}`);
    }
  }
}

main();
