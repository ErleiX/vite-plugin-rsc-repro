import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import extract from 'extract-zip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectDir = path.resolve(__dirname, '..');
const zipPath = path.join(projectDir, 'repo-custom-event.zip');
const targetDir = path.join(projectDir, 'node_modules', '@repo', 'custom-event');

async function pathExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  if (!(await pathExists(zipPath))) {
    console.error(`Zip not found: ${zipPath}`);
    process.exitCode = 1;
    return;
  }

  await fs.mkdir(path.dirname(targetDir), { recursive: true });
  await fs.rm(targetDir, { recursive: true, force: true });
  await fs.mkdir(targetDir, { recursive: true });

  await extract(zipPath, { dir: targetDir });

  console.log(`Successfully installed @repo/custom-event to ${targetDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
