import { openDB } from 'idb';
import type { Result, Song } from './notograph';
export type History = {id:string;date:number;text:string;songs:Song[];results:Result[]};
const db=()=>openDB('notograph',1,{upgrade(db){db.createObjectStore('history',{keyPath:'id'});db.createObjectStore('settings');}});
export async function historyList():Promise<History[]> { return (await (await db()).getAll('history')).sort((a,b)=>b.date-a.date); }
export async function historySave(h:History) { const d=await db();await d.put('history',h); const all=await historyList(); for(const old of all.slice(30)) await d.delete('history',old.id); }
export async function historyClear(){await (await db()).clear('history');}
export async function draftSave(text:string){await (await db()).put('settings',text,'draft');}
export async function draftLoad(){return (await (await db()).get('settings','draft'))||'';}
