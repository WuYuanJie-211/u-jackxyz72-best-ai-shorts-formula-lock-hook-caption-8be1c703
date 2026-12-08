import { writeFileSync } from "node:fs";

const entry = 'Hook: 06:00 alarm, balance up $400, loop: "Did it break?" Mid: Word-by-word Futura bottom, yellow on numbers. Cut: 0-2s alarm, 3-10s 02:00/03:30/05:00 logs, 11-20s gas glitch, 21-30s net profit + next test. Stack: Midjourney, ElevenLabs Adam, CapCut. Carry: Same font, alarm, tag.';
const outputFile = process.argv[2] ?? "/output/entry.txt";
const characters = Array.from(entry).length;
const utf8Bytes = Buffer.byteLength(entry, "utf8");

if (!entry.trim() || characters !== 280 || utf8Bytes !== 280) {
  throw new Error(`Entry must match the 280-character UTF-8 contract; got ${characters} characters and ${utf8Bytes} bytes.`);
}
writeFileSync(outputFile, entry, "utf8");
