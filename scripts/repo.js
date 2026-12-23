// Where this fork's feeds, prompts and history live.
// Override with FOLLOW_BUILDERS_REPO=owner/name (e.g. to point back upstream).

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { join } from 'path';
import { homedir } from 'os';

export const REPO = process.env.FOLLOW_BUILDERS_REPO || 'XuyangZz/follow-builders-personally';
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main`;
export const HISTORY_RAW_BASE = `${RAW_BASE}/history`;
export const PICKED_PATH = join(homedir(), '.follow-builders', 'picked.json');

export async function loadPicked() {
  if (!existsSync(PICKED_PATH)) return [];
  try {
    const data = JSON.parse(await readFile(PICKED_PATH, 'utf-8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
