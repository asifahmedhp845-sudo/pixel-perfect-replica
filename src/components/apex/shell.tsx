import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ArrowUpRight, Instagram, Facebook, Youtube, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, socialProfiles, workingSocialUrl } from "@/lib/contact";
const links = [
  { to: "/collection", label: "Collection" },
  { to: "/about", label: "About" },
  { to: "/performance", label: "Performance" },
  { to: "/gallery", label: "Gallery" },
] as const;
export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="APEX MOTORS home">
      <span className="apex-symbol" aria-hidden="true" />
      <span className="wordmark-name">
        APEX<small>MOTORS</small>
      </span>
    </Link>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <nav aria-label="Main navigation" className="desktop-nav">
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Button className="header-cta" variant="silver" asChild>
          <Link to="/test-drive">
            Book a test drive <ArrowUpRight />
          </Link>
        </Button>
        <Button
          className="mobile-toggle"
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link to="/test-drive" onClick={() => setOpen(false)}>
            Test Drive
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const icons = { Instagram, Facebook, YouTube: Youtube, TikTok: Music2 };
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Wordmark />
          <p className="text-muted-foreground text-xs mt-5">
            Driven by passion. Defined by precision.
          </p>
          <div className="flex gap-3 mt-6" aria-label="Social profiles">
            {socialProfiles.map((profile) => {
              const Icon = icons[profile.name];
              const url = workingSocialUrl(profile.url);
              return url ? (
                <Button key={profile.name} variant="ghost" size="icon" asChild>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={profile.name}
                    title={profile.name}
                  >
                    <Icon />
                  </a>
                </Button>
              ) : (
                <span
                  key={profile.name}
                  className="inline-flex size-9 items-center justify-center border border-border text-muted-foreground"
                  title={`${profile.name} — demonstration placeholder`}
                  aria-label={`${profile.name} — not connected`}
                >
                  <Icon size={16} />
                </span>
              );
            })}
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
          <Link to="/test-drive">Test Drive</Link>
        </nav>
        <div>
          <div className="eyebrow">CONNECT WITH APEX</div>
          <div className="text-xs text-muted-foreground flex flex-col gap-3 mt-5">
            <span>{contact.email}</span>
            <span>{contact.phone}</span>
            <span>{contact.location}</span>
          </div>
          <p className="text-[10px] text-muted-foreground mt-4">
            Demonstration contact details · Social profiles not connected
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} APEX MOTORS. All rights reserved.</span>
        <span>Original automotive concepts · Beyond the limits.</span>
      </div>
    </footer>
  );
}
