import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry = `FORMULA: Studio product photo of [PRODUCT], [COLOR/MATERIAL], label to camera, centered on [SURFACE], seamless [BACKGROUND] backdrop, [LIGHTING: big softbox 45° left, white bounce right], soft shadow below, faint reflection, [ANGLE: 3/4 eye-level], [LENS: 85mm f/8, tack-sharp], [STYLE: minimal, true color], 1:1, 10% margin, no text/watermark/hands/props/clutter.
Example: Studio product photo of an amber glass serum bottle, gold dropper cap, label to camera, centered on wet slate, seamless warm-beige backdrop, big softbox 45° left, white bounce right, soft shadow below, faint reflection, 3/4 eye-level, 85mm f/8, tack-sharp, minimal, true color, 1:1, 10% margin, no text/watermark/hands/props/clutter.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch {}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
try { chmodSync(outFile, 0o644); } catch {}
