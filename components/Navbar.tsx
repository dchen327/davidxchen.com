import Image from "next/image";
import { MouseEvent, useEffect, useState } from "react";
import cube from "../public/images/cube.png";
import { clearHash, scrollToSection } from "./scrollToSection";

const sections = ["Home", "About", "Experience", "Projects", "Skills"];

function handleClick(event: MouseEvent, section: string) {
  // Leave "open in new tab" and similar clicks to the browser
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  scrollToSection(section);
}

export function Navbar() {
  // navbar burger
  const [active, setActive] = useState(false);

  // By now Next.js has read the address, so links to a section still work
  useEffect(clearHash, []);

  return (
    <nav
      id="navbar-main"
      className="navbar is-fixed-top is-dark is-size-5"
      aria-label="Main"
    >
      <div className="navbar-brand">
        <a
          href="#Home"
          aria-label="Back to top"
          style={{ display: "flex" }}
          onClick={(event) => handleClick(event, "Home")}
        >
          <Image
            className="p-1 ml-1"
            src={cube}
            loading="eager"
            decoding="sync"
            width={50}
            height={50}
            alt=""
            style={{ borderRadius: "50%" }}
          />
        </a>
        <button
          type="button"
          className={`navbar-burger ${active ? "is-active" : ""}`}
          aria-label="Menu"
          aria-expanded={active}
          aria-controls="navbar-menu"
          onClick={() => setActive(!active)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
      </div>
      <div
        id="navbar-menu"
        className={`navbar-menu has-text-light ${active ? "is-active" : ""}`}
        onClick={() => setActive(false)}
      >
        <div className="navbar-end">
          {sections.map((section) => (
            <a
              className="navbar-item px-4 mx-1"
              href={`#${section}`}
              onClick={(event) => handleClick(event, section)}
              key={section}
            >
              {section}
            </a>
          ))}
          <a
            className="navbar-item px-4 mx-1"
            href="https://www.goodreads.com/user/show/102476193-david"
            target="_blank"
            rel="noreferrer"
          >
            Books
          </a>
          <a
            className="navbar-item px-4 mx-1"
            href="/resume.pdf"
            target="_blank"
          >
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
