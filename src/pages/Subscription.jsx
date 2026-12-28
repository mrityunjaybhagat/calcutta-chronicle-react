import {Link} from 'react-router-dom';
import PageTitle from '../components/PageTitle';
import {issues} from '../data/content';
import {Cover} from '../components/Cards';
export default function Subscription(){return <div className="container section text-page"><PageTitle title="Subscription" description="A monthly journey through the life, culture and heritage of Calcutta."/><div className="issue-detail"><div className="detail-cover"><Cover issue={issues[0]}/></div><div><h2>Subscribe to Calcutta Chronicle</h2><p>Contact our team for the latest subscription information and access to digital issues.</p><Link to="/contact" className="button primary">SUBSCRIPTION ENQUIRY</Link> <Link to="/magazines" className="button outline">VIEW MAGAZINES</Link></div></div></div>;}
