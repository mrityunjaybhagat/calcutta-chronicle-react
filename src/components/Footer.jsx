import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, contact } from "../data/content";
import Icon from "./Icons";
const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Tales", "/tales"],
  ["Kaleidoscope", "/kaleidoscope"],
  ["Magazines", "/magazines"],
  ["Subscription", "/subscription"],
  ["Membership", "/membership"],
  ["Contact Us", "/contact"],
  ["Privacy Policy", "/privacy"],
];
const socials = [
  ["twitter", "Twitter", "https://twitter.com/search?q=Calcutta%20Chronicle"],
  [
    "facebook",
    "Facebook",
    "https://www.facebook.com/search/top?q=Calcutta%20Chronicle",
  ],
  [
    "youtube",
    "YouTube",
    "https://www.youtube.com/results?search_query=Calcutta+Chronicle",
  ],
  ["instagram", "Instagram", "https://www.instagram.com/"],
];
export default function Footer() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState(false);
  const subscribe = (e) => {
    e.preventDefault();
    setFeedback(true);
  };
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-grid">
          <section className="footer-about">
            <Link to="/">
              <img
                className="footer-logo"
                src="/images/logo.jpg"
                alt="Calcutta Chronicle"
              />
            </Link>
            <p>
              Calcutta Chronicle is a digital English magazine from Guide India
              Publication, celebrating the stories, culture and heritage of the
              city of joy, for Calcuttans near and far.
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href={"mailto:" + contact.email}>{contact.email}</a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a href={"tel:" + contact.phoneHref}>{contact.phone}</a>
            </p>
            <p>
              <strong>Address:</strong> 19B, Allenby Road, Kolkata 20
            </p>
          </section>
          <section>
            <h3>About</h3>
            <ul>
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Top Stories</h3>
            <ul className="footer-stories">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={"/tales/" + c.slug}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section className="footer-map">
            <h3>Find Us</h3>
            <a
              href={contact.mapLink}
              target="_blank"
              rel="noreferrer"
              className="map-image"
            >
              <img
                src="/images/city-map.webp"
                alt="Map of the Allenby Road area in Kolkata"
              />
              <span>
                <Icon name="pin" size={15} /> Open in Maps
              </span>
            </a>
            <p>Continue exploring the great places.</p>
          </section>
        </div>
        <div className="footer-bottom-grid">
          <section>
            <h3>Signup For Latest News</h3>
            <form className="subscribe-form" onSubmit={subscribe}>
              <Icon name="mail" size={17} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setFeedback(false);
                }}
                placeholder="Enter your email"
                aria-label="Email address for updates"
              />
              <button className="button primary" type="submit">
                SUBSCRIBE
              </button>
            </form>
            {feedback && (
              <p className="form-note" role="status">
                Your email is ready. Newsletter delivery requires the live
                backend.
              </p>
            )}
          </section>
          <section>
            <h3>Connect Socially</h3>
            <div className="socials">
              {socials.map(([name, label, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer">
                  <span>
                    <Icon name={name} size={16} />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
      <div className="copyright">
        Guide India Publication – All rights reserved.
      </div>
    </footer>
  );
}
