import Link from "next/link";
import Brand from "./Brand";
import { portfolio } from "@/data/portfolio";
import { contacts } from "@/data/contacts";
import { links } from "@/data/nav";

export default function Footer() {
  return (
    <footer className="x-footer">
      <div className="wrap fgrid">
        <div>
          <Link className="brand" href="/">
            <Brand />
          </Link>
          <p className="ftag">{portfolio.tagline}</p>
          <div className="mini-social">
            {contacts.slice(1, 5).map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          {links.map(([l, h]) => (
            <Link key={h} href={h}>
              {l}
            </Link>
          ))}
        </div>
        <div>
          <h4>Connect</h4>
          {contacts.map(({ label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
            >
              <span>{label}:</span> {value}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap fbottom">
        <span>
          © {new Date().getFullYear()} {portfolio.name}. All rights reserved.
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
