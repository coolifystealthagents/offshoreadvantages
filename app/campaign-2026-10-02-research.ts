import type { ResearchPost } from './fleet-data';
export const october2ResearchDate='2026-10-02';
type S={heading:string;body:string}; type Study={slug:string;title:string;excerpt:string;cluster:string;service:string;label:string;stats:string[];sources:{name:string;url:string}[];sections:S[]};
const studies:Study[]=[

];
export const october2ResearchPosts:readonly ResearchPost[]=studies.map(s=>({...s,published:october2ResearchDate,thumbnail:'/research/research-default.svg',serviceHandoff:{href:s.service,label:s.label,body:'Turn this research into a bounded Philippines-based role brief with documented authority, source access, examples, review, and escalation.'}}));
