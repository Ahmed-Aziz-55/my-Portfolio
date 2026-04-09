/**
 * Navbar.tsx — Top navigation bar.
 *
 * Shows the brand initials (top-left), email link, and section
 * anchors (About / Work / Contact).  Also sets up GSAP
 * ScrollSmoother for smooth scrolling on desktop.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Brand initials → change the "AA" text in the navbar-title <a>.
 * • Email → update the href and visible text in navbar-connect <a>.
 */

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });
    window.addEventListener("resize", () => {
      ScrollSmoother.refresh(true);
    });
  }, []);

  return (
    <>
      <div className="header">
        {/* ── Brand initials (top-left) ── */}
        <a href="/#" className="navbar-title" data-cursor="disable">
          AA
        </a>

        {/* ── Contact email (top-right on desktop) ── */}
        <a
          href="mailto:contact@aadevelopers.dev"
          className="navbar-connect"
          data-cursor="disable"
        >
          Contact:ahmedaziz55223@gmail.com
        </a>

        {/* ── Section navigation links ── */}
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
