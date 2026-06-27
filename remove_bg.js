import { removeBackground } from '@imgly/background-removal-node';
import fs from 'fs';
import path from 'path';

async function processImage(inputPath, outputPath) {
  try {
    console.log(`Processing ${inputPath}...`);
    // Read the file as a buffer
    const buffer = fs.readFileSync(inputPath);
    // Convert buffer to Blob for imgly
    const mimeType = inputPath.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg';
    const blob = new Blob([buffer], { type: mimeType });
    
    // Remove background
    const resultBlob = await removeBackground(blob);
    
    // Convert back to buffer and save
    const arrayBuffer = await resultBlob.arrayBuffer();
    const resultBuffer = Buffer.from(arrayBuffer);
    
    fs.writeFileSync(outputPath, resultBuffer);
    console.log(`Saved transparent image to ${outputPath}`);
  } catch (err) {
    console.error(`Error processing ${inputPath}:`, err);
  }
}

async function main() {
  const images = [
    { in: 'public/images/magnum_70_real.png', out: 'public/images/magnum_70_transparent.png' },
    { in: 'public/images/magnum_100_raw.jpg', out: 'public/images/magnum_100_transparent.png' },
    { in: 'public/images/magnum_500_real.jpg', out: 'public/images/magnum_500_transparent.png' },
    { in: 'public/images/magnum_dryer_raw.jpg', out: 'public/images/magnum_dryer_transparent.png' }
  ];

  for (const img of images) {
    await processImage(img.in, img.out);
  }
}

main();
