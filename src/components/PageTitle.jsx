import {Link} from 'react-router-dom';
export default function PageTitle({title,crumb,description}){
 return <div className="page-heading"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{crumb&&<><Link to={crumb.to}>{crumb.label}</Link><span>/</span></>}<span aria-current="page">{title}</span></div><h1>{title}</h1>{description&&<p>{description}</p>}</div>;
}
