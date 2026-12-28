import React from 'react';
const paths={
 pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></>,
 phone:<path d="M21 16.2v3a2 2 0 0 1-2.2 2 17.5 17.5 0 0 1-7.6-2.7 17 17 0 0 1-5.3-5.3 17.6 17.6 0 0 1-2.7-7.7A2 2 0 0 1 5.2 3h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.6 2l-1.3 1.3a14 14 0 0 0 4.2 4.2l1.3-1.3a2 2 0 0 1 2-.6l3 .6a2 2 0 0 1 1.6 2.3Z"/>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
 search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
 menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,
 left:<path d="m14 6-6 6 6 6"/>,
 right:<path d="m10 6 6 6-6 6"/>,
 instagram:<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
 youtube:<><rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/></>,
 facebook:<path d="M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3.2L15 3c-3 0-5 1.8-5 5v2H7v3h3v8"/>,
 twitter:<path d="M22 5a9 9 0 0 1-2.6.7A4.5 4.5 0 0 0 12 9.6V11A13 13 0 0 1 3 6s-4 9 5 13a10 10 0 0 1-6 1.8c9 5 20-2 19-13.3Z"/>,
 check:<path d="m5 12 4 4L19 6"/>,
 book:<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3Z"/><path d="M8 7h8M8 11h6"/></>
};
export default function Icon({name,size=20,...props}) {return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;}
