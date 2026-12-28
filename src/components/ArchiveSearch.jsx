import { useSearchParams } from 'react-router-dom';
import Icon from './Icons';
export default function ArchiveSearch({placeholder='Search stories...',categories,withCategory=false}){
 const [params,setParams]=useSearchParams();
 const update=(key,value)=>{const next=new URLSearchParams(params);value?next.set(key,value):next.delete(key);next.delete('page');setParams(next,{replace:true})};
 return <div className="archive-search"><label className="search-input"><Icon name="search" size={18}/><input type="search" aria-label="Search" placeholder={placeholder} value={params.get('q')||''} onChange={e=>update('q',e.target.value)}/></label>{withCategory&&<select aria-label="Filter by category" value={params.get('category')||''} onChange={e=>update('category',e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select>}</div>;
}
