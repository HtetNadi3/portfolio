"use client";

import { Menu, X, Terminal } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Journey", "journey"], ["Contact", "contact"]];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap"><nav className="nav-shell" aria-label="Main navigation">
    <a href="#home" className="brand" onClick={() => setOpen(false)}><span className="brand-icon"><Terminal size={17} /></span><span>htet<span className="accent">.</span>dev</span></a>
    <div className="nav-links">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
    <div className="nav-actions"><ThemeToggle /><a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a><button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </nav>{open && <div className="mobile-links">{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}</div>}</header>;
}
