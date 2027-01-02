import { useState } from "react";

const links = ["Home", "How it works", "Features", "Pricing"];

function Navbar() {
  const [open, setOpen] = useState(false);

  // close the menu after clicking a link
  const closeMenu = () => setOpen(false);

  return (
    <nav className={open ? "navbar open" : "navbar"}>
      <a href="#" className="logo">Logo</a>

      <button
        className="toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        {open ? "✕" : "☰"}
      </button>

      <div className="menu">
        <ul>
          {links.map((link) => (
            <li key={link}>
              <a href="#" onClick={closeMenu}>{link}</a>
            </li>
          ))}
        </ul>
        <button className="cta" onClick={closeMenu}>Create Account</button>
      </div>
    </nav>
  );
}

export default Navbar;
