import PageTitle from '../components/PageTitle';
import {contact} from '../data/content';
export default function Privacy(){return <section className="section container text-page"><PageTitle title="Privacy Policy"/><div className="prose"><p>This is a frontend preview of Calcutta Chronicle. A complete, approved privacy policy will be published before the live website collects personal information.</p><h2>Contact</h2><p>For questions about the website or how information is used, contact <a href={'mailto:'+contact.email}>{contact.email}</a>.</p></div></section>;}
