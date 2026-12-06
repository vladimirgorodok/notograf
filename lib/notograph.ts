export type Song = { id: string; artist: string; title: string };
export type AudioFile = { id: string; identifier: string; name: string; title: string; artist: string; format: string; size: number | null; duration: number | null; bitrate: number | null; approximate: boolean; license: string; licenseUrl: string | null; allowed: boolean; source: string };
export type Result = { song: Song; files: AudioFile[]; error?: string };
export function parseLines(text: string): Song[] { return text.split(/[\n;]+/).map(s=>s.trim().replace(/^\s*\d+[.)]\s*/, '')).filter(Boolean).slice(0,40).map((line,i)=> { const parts=line.split(/\s+[—–-]\s+|\s*\|\s*/); return { id: `line-${i}`, artist: parts.length>1?parts.shift()!:"", title: parts.join(' — ')||line }; }); }
export function bytes(n: number | null) { return n == null ? 'Нет данных' : `${(n/1048576).toFixed(1)} МБ`; }
export function length(n: number | null) { return n == null ? 'Нет данных' : `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`; }
export function safeName(s:string) { const cleaned=s.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/[. ]+$/,'').slice(0,170) || 'audio'; return /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)/i.test(cleaned)?`_${cleaned}`:cleaned; }
