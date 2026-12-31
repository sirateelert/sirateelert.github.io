import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import site from '../data/site.json';

// Keeps /resume.pdf pointing at whichever PDF was chosen in the editor.
export const GET: APIRoute = async () => {
  const root = resolve('public/files');
  const file = resolve(join('public', site.resume));
  if (!file.startsWith(root + sep) || !file.toLowerCase().endsWith('.pdf')) {
    throw new Error('Résumé must be a PDF inside public/files');
  }
  return new Response(new Uint8Array(await readFile(file)), { headers: { 'Content-Type': 'application/pdf' } });
};
