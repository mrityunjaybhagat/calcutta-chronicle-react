import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from './Icons';
export function usePagination(items,pageSize){
 const [params,setParams]=useSearchParams();
 const lastPage=Math.max(1,Math.ceil(items.length/pageSize));
 const requested=Number(params.get('page')||1);
 const page=Number.isInteger(requested)?Math.max(1,Math.min(lastPage,requested)):1;
 useEffect(()=>{if(params.has('page')&&requested!==page){const next=new URLSearchParams(params);if(page===1)next.delete('page');else next.set('page',page);setParams(next,{replace:true})}},[page,requested,params,setParams]);
 const setPage=n=>{const next=new URLSearchParams(params);if(n<=1)next.delete('page');else next.set('page',String(n));setParams(next);window.scrollTo({top:0,behavior:'smooth'});};
 return {page,lastPage,setPage,shown:items.slice((page-1)*pageSize,page*pageSize),start:items.length?(page-1)*pageSize+1:0,end:Math.min(page*pageSize,items.length)};
}
export default function Pagination({page,lastPage,setPage,total,start,end}){
 if(!total)return null;
 const visiblePages=lastPage<=7?Array.from({length:lastPage},(_,i)=>i+1):[...new Set([1,...Array.from({length:5},(_,i)=>Math.max(2,Math.min(lastPage-5,page-2))+i).filter(n=>n>1&&n<lastPage),lastPage])].sort((a,b)=>a-b);
 const numbered=visiblePages.flatMap((n,i)=>i>0&&n-visiblePages[i-1]>1?['gap-'+n,n]:[n]);
 return <div className="pagination-wrap"><p className="results-count">Showing {start}–{end} of {total} results</p>{lastPage>1&&<nav className="pagination" aria-label="Pagination"><button disabled={page===1} onClick={()=>setPage(page-1)} aria-label="Previous page"><Icon name="left" size={17}/><span>Previous</span></button>{numbered.map(n=>typeof n==='string'?<span key={n} className="page-gap" aria-hidden="true">…</span>:<button key={n} className={page===n?'selected':''} onClick={()=>setPage(n)} aria-label={'Page '+n} aria-current={page===n?'page':undefined}>{n}</button>)}<button disabled={page===lastPage} onClick={()=>setPage(page+1)} aria-label="Next page"><span>Next</span><Icon name="right" size={17}/></button></nav>}</div>;
}
