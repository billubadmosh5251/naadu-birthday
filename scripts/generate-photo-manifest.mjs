
import fs from "node:fs";
import path from "node:path";

const memoriesDir = path.resolve("public/memories");
const outputFile = path.join(memoriesDir, "photos.json");

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif"
];

if (!fs.existsSync(memoriesDir)) {
  fs.mkdirSync(memoriesDir, { recursive: true });
}

const photos = fs
  .readdirSync(memoriesDir)
  .filter((file) =>
    supportedExtensions.includes(path.extname(file).toLowerCase())
  )
  .sort()
  .map((file) => ({
    src: `/memories/${file}`,
    name: path.parse(file).name
  }));

fs.writeFileSync(outputFile, JSON.stringify(photos, null, 2));

console.log(`Found ${photos.length} photos for Naadu's gallery 🩷`);
 