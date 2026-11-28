import https from 'https';
import fs from 'fs';

https.get('https://forgeline.vercel.app/styles/css/style.css', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('design/reference/forgeline_style.css', data);
    console.log('Downloaded style.css, size:', data.length);
  });
}).on('error', (err) => {
  console.error('Error downloading CSS:', err);
});
