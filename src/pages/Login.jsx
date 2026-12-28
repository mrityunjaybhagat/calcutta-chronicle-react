import {useState} from 'react';
import {Link} from 'react-router-dom';
export default function Login(){
 const [feedback,setFeedback]=useState(false);
 return <section className="section login-section"><div className="auth-card"><Link to="/"><img src="/images/logo.webp" className="auth-logo" alt="Calcutta Chronicle"/></Link><h1>Welcome back</h1><p>Log in to your Calcutta Chronicle account.</p><form className="contact-form" onSubmit={e=>{e.preventDefault();setFeedback(true)}}><label>Email address<input type="email" autoComplete="email" required placeholder="Enter your email"/></label><label>Password<input type="password" autoComplete="current-password" required placeholder="Enter your password"/></label><button className="button primary" type="submit">LOGIN</button>{feedback&&<p className="form-note" role="status">This frontend preview is not connected to an authentication server. No credentials are stored or transmitted.</p>}</form><div className="auth-footer">Need membership details? <Link to="/membership">Explore membership</Link></div></div></section>;
}
