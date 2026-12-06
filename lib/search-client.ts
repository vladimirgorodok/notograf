'use client';

// Клиентский поиск в Internet Archive (CORS-разрешённый). Сервер не нужен.
import { archiveJson, getFiles } from './archive';
import type { AudioFile, Song } from './notograph';

const clean = (s: string) => s.replace(/[+\-!(){}\[\]^"~*?:\\/&|]/g, ' ').trim();

export async function searchSong(song: Song, signal?: AbortSignal): Promise<AudioFile[]> {
  const terms = [clean(song.artist), clean(song.title)].filter(Boolean).map(s => `"${s}"`).join(' AND ');
  if (!terms) return [];
  const query = `mediatype:audio AND (${terms})`;
  const p = new URLSearchParams({ q: query, output: 'json', rows: '5', 'fl[]': 'identifier' });
  const data = await archiveJson(`/advancedsearch.php?${p}`, signal);
  if (data.error) throw new Error('Internet Archive отклонил запрос');
  const docs = data.response?.docs;
  if (!Array.isArray(docs)) throw new Error('Некорректный ответ Internet Archive');
  const files: AudioFile[] = [];
  for (let i = 0; i < docs.length; i += 2) {
    const batch = await Promise.allSettled(
      docs.slice(i, i + 2).map((d: { identifier: string }) => getFiles(d.identifier, signal)),
    );
    for (const result of batch) if (result.status === 'fulfilled') files.push(...result.value);
  }
  const words = clean(song.title).toLowerCase().split(/\s+/).filter(w => w.length > 2);
  const score = (f: AudioFile) => words.filter(w => f.title.toLowerCase().includes(w)).length;
  files.sort((a, b) => score(b) - score(a) || Number(b.allowed) - Number(a.allowed));
  return files.slice(0, 35);
}
