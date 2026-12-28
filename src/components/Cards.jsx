import { Link } from 'react-router-dom';
export function CategoryCard({category,showCount=false}){
 return <Link to={'/tales/'+category.slug} className="category-card"><img src={category.image} alt="" loading="lazy"/><div className="category-label"><h3>{category.name}</h3>{showCount&&<span>{category.count} {category.count===1?'Article':'Articles'}</span>}</div></Link>;
}
export function StoryCard({story,excerpt=false}){
 return <article className="story-card"><Link to={'/article/'+story.slug} className="story-image"><img src={story.image} alt={story.title} loading="lazy"/></Link><div className="story-body"><Link to={'/tales/'+story.categorySlug} className="story-category">{story.category}</Link><Link to={'/article/'+story.slug}><h3>{story.title}</h3></Link>{excerpt&&<p>{story.excerpt}</p>}<Link to={'/article/'+story.slug} className="button outline small">READ MORE</Link></div></article>;
}
export function Cover({issue}){
 return issue.cover?<img className="issue-cover" src={issue.cover} alt={issue.title+' cover'} loading="lazy"/>:<div className="issue-cover mock-cover" style={{backgroundImage:'linear-gradient(180deg,#0005,#0003 45%,#000b), url("'+issue.background+'")'}}><span className="cover-masthead">Calcutta <small>CHRONICLE</small></span><strong>{issue.theme}</strong><span>{issue.month} {issue.year}</span></div>;
}
export function MagazineCard({issue}){
 return <article className="magazine-card"><Link to={'/magazines/'+issue.id} className="magazine-cover-link"><Cover issue={issue}/></Link><div className="magazine-body"><h3>{issue.title}</h3><p>{issue.month} {issue.year}</p><Link to={'/magazines/'+issue.id} className="button primary small">READ</Link></div></article>;
}
