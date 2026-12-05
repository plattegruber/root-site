/**
 * Build static/favicon.ico from static/favicon.svg.
 *
 * The SVG is the icon browsers use; the .ico is for everything that asks
 * for /favicon.ico on its own without reading the page: Safari, link
 * previews, feed readers, crawlers. Without it every one of those requests
 * was a 404 through the Worker. An .ico may carry PNG entries (Vista
 * onwards, every current browser), so this renders the SVG at three sizes
 * and wraps the PNGs in the ICO directory by hand.
 *
 *   node scripts/generate-favicon.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const svgPath = path.join(__dirname, '..', 'static', 'favicon.svg');
const icoPath = path.join(__dirname, '..', 'static', 'favicon.ico');
const sizes = [16, 32, 48];

const svg = readFileSync(svgPath);
const pngs = await Promise.all(
	sizes.map((size) =>
		sharp(svg, { density: (72 * size) / 32 })
			.resize(size, size)
			.png()
			.toBuffer()
	)
);

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(pngs.length, 4);

const entries = Buffer.alloc(16 * pngs.length);
let offset = header.length + entries.length;
pngs.forEach((png, i) => {
	const size = sizes[i];
	const at = i * 16;
	entries.writeUInt8(size, at); // width
	entries.writeUInt8(size, at + 1); // height
	entries.writeUInt8(0, at + 2); // palette colours (none)
	entries.writeUInt8(0, at + 3); // reserved
	entries.writeUInt16LE(1, at + 4); // colour planes
	entries.writeUInt16LE(32, at + 6); // bits per pixel
	entries.writeUInt32LE(png.length, at + 8);
	entries.writeUInt32LE(offset, at + 12);
	offset += png.length;
});

writeFileSync(icoPath, Buffer.concat([header, entries, ...pngs]));
console.log(
	`wrote ${path.relative(process.cwd(), icoPath)} (${sizes.join(', ')} px, ${offset} bytes)`
);
