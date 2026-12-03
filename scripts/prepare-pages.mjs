import { access, lstat, readFile, rm, writeFile } from "node:fs/promises";

const out = new URL("../out/", import.meta.url);
const required = [
  "index.html",
  "100days/index.html",
  "1st/index.html",
  "_next/static",
  "100days/images/share-thumbnail.jpg",
  "100days/images/baby-sticker.svg",
  "100days/fonts/gaegu-bold.woff2",
  "100days/main/fonts/gaegu-regular.woff2",
];

await Promise.all(required.map((path) => access(new URL(path, out))));

const rootHtml = await readFile(new URL("index.html", out), "utf8");
if (!rootHtml.includes('http-equiv="refresh"') || !rootHtml.includes("0; url=/100days/")) {
  throw new Error("The static root redirect to /100days/ is missing.");
}

// Retain the image scan and color profile while removing EXIF, XMP, IPTC and comments.
function stripJpegMetadata(jpeg) {
  if (jpeg.readUInt16BE(0) !== 0xffd8) throw new Error("Expected embedded JPEG.");

  const chunks = [jpeg.subarray(0, 2)];
  let offset = 2;
  while (offset < jpeg.length) {
    const start = offset;
    if (jpeg[offset++] !== 0xff) throw new Error("Invalid JPEG marker.");
    while (jpeg[offset] === 0xff) offset++;
    const marker = jpeg[offset++];
    if (marker === 0xda) return Buffer.concat([...chunks, jpeg.subarray(start)]);

    const length = jpeg.readUInt16BE(offset);
    if (length < 2 || offset + length > jpeg.length) throw new Error("Invalid JPEG segment.");
    offset += length;
    if (![0xe1, 0xed, 0xfe].includes(marker)) chunks.push(jpeg.subarray(start, offset));
  }
  throw new Error("JPEG scan is missing.");
}

for (const filename of ["greeting-polaroid.svg", "profile-polaroid.svg"]) {
  const file = new URL(`100days/images/${filename}`, out);
  const svg = await readFile(file, "utf8");
  const embedded = /data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/g;
  if (!svg.match(embedded)) throw new Error(`No embedded JPEG in ${filename}.`);
  const sanitized = svg.replace(embedded, (_, bytes) =>
    `data:image/jpeg;base64,${stripJpegMetadata(Buffer.from(bytes, "base64")).toString("base64")}`
  );
  await writeFile(file, sanitized);
}

const excluded = [
  ".DS_Store",
  "code",
  "100days/code",
  "100days/images/baby.png",
  "100days/stickers/accent-lines.png",
  "100days/stickers/bear.png",
  "100days/stickers/crown.png",
  "100days/stickers/flower-blue.png",
  "100days/stickers/flower-pink.png",
  "100days/stickers/bear.svg",
  "100days/stickers/crown.svg",
  "100days/stickers/dino.svg",
  "100days/stickers/rabbit.svg",
];

await Promise.all(excluded.map((path) => rm(new URL(path, out), { recursive: true, force: true })));
await Promise.all(excluded.map(async (path) => {
  try {
    await lstat(new URL(path, out));
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  throw new Error(`Excluded path is still present in out/: ${path}`);
}));
console.log("Verified static routes and assets. Prepared out/ for GitHub Pages.");
