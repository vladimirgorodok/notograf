import { AudioFile } from './notograph';
const scalar = (v: unknown): string => Array.isArray(v) ? v.map(scalar).join(', ') : v == null ? '' : String(v);
export async function archiveJson(path:string, signal?:AbortSignal) { const r=await fetch(`https://archive.org${path}`,{signal: signal ? AbortSignal.any([signal,AbortSignal.timeout(18000)]) : AbortSignal.timeout(18000)}).catch((e)=>{if(signal?.aborted)throw new Error('Поиск отменён');throw new Error(e.name==='TimeoutError'?'Internet Archive не ответил вовремя. Повторите позже.':'Не удалось подключиться к Internet Archive. Проверьте сеть или повторите позже.');}); if(!r.ok) throw new Error(`Internet Archive: HTTP ${r.status}`); return r.json(); }
export function licenseInfo(metadata: Record<string,unknown>) {
 const raw=scalar(metadata.licenseurl); const match=raw.match(/https?:\/\/(?:www\.)?creativecommons\.org\/(licenses\/(?:by|by-sa|by-nc|by-nd|by-nc-sa|by-nc-nd)\/\d\.\d|publicdomain\/(?:zero|mark)\/1\.0)\/?(?:$|[\s,])/i);
 if(match) { const url=match[0].trim().replace(/,$/,''); const type=match[1]; return { allowed:true,license:type.startsWith('publicdomain') ? (type.includes('zero')?'CC0 · Public Domain':'Public Domain Mark') : `CC ${type.split('/')[1].toUpperCase()} ${type.split('/')[2]}`,licenseUrl:url }; }
 return {allowed:false,license:raw ? 'Лицензия требует проверки' : 'Лицензия неизвестна',licenseUrl:null};
}
export async function getFiles(identifier:string,signal?:AbortSignal):Promise<AudioFile[]> {
 if(!/^[a-zA-Z0-9_.-]{1,200}$/.test(identifier)) throw new Error('Некорректный идентификатор');
 const data=await archiveJson(`/metadata/${encodeURIComponent(identifier)}`,signal); const m=data.metadata||{}; const license=licenseInfo(m);
 return (data.files||[]).filter((f: Record<string,unknown>)=>/\.(mp3|flac|ogg)$/i.test(scalar(f.name)) && !/video/i.test(scalar(f.format))).map((f:Record<string,unknown>)=>{
 const name=scalar(f.name), format=name.split('.').pop()!.toUpperCase(); const size=Number(f.size)>0?Number(f.size):null; const raw=scalar(f.length); const parts=raw.split(':').map(Number); const seconds=parts.reduce((a,b)=>a*60+b,0); const duration=seconds>0?seconds:null; const declared=Number(f.bitrate); const bitrate=declared>0?declared:size&&duration?Math.round(size*8/duration/1000):null;
 return {id:`${identifier}/${name}`,identifier,name,title:scalar(f.title)||name.replace(/\.[^.]+$/,''),artist:scalar(f.artist)||scalar(f.creator)||scalar(m.creator)||'Нет данных',format,size,duration,bitrate,approximate:!(declared>0)&&bitrate!=null,...license,source:`https://archive.org/details/${encodeURIComponent(identifier)}`}; });
}
export function fileUrl(f:AudioFile) { return `https://archive.org/download/${encodeURIComponent(f.identifier)}/${f.name.split('/').map(encodeURIComponent).join('/')}`; }
