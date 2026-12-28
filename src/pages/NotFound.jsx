import {Link} from 'react-router-dom';
export default function NotFound(){return <section className="container section empty-state"><h1>Page not found</h1><p>The page you’re looking for is unavailable.</p><Link className="button primary" to="/">RETURN HOME</Link></section>;}
