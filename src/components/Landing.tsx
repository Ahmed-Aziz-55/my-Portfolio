/**
 * Landing.tsx — Hero / intro section of the portfolio.
 *
 * Displays the main name heading ("AA DEVELOPERS") and the animated
 * role title ("Software Engineer / Developer").
 *
 * The {children} slot is used by MainContainer to render the 3D
 * character model on mobile viewports (it renders outside this
 * component on desktop).
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Change the name → update the <h1> text below.
 * • Change the role → update the <h3> and <h2> text below.
 */

import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          {/* ── Name heading ── */}
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
            
              <br />
              <span>Ahmed Aziz</span>
            </h1>
          </div>

          {/* ── Animated role title ── */}
          <div className="landing-info">
            <h3>A Software</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Engineer</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">Engineer</div>
            </h2>
          </div>
        </div>

        {/* 3D character model is injected here on mobile */}
        {children}
      </div>
    </>
  );
};

export default Landing;
