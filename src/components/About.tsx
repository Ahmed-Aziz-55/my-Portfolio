/**
 * About.tsx — "About Me" section of the portfolio.
 *
 * Contains the professional bio / introduction paragraph.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Update the <p> text to change the bio.
 * • Keep it concise — 2-4 sentences works best for readability.
 */

import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>

        {/* ── Professional bio ── */}
        <p className="para">
          Passionate Flutter Developer specializing in building elegant,
           high-performance cross-platform mobile applications. Proficient in Flutter and Dart,
            with experience in designing responsive UI, integrating APIs,
             and developing scalable app architectures.
              I enjoy transforming complex ideas into smooth,
               user-friendly mobile experiences while leveraging
                modern development tools and best practices to deliver
                 reliable products from concept to deployment.
        </p>
      </div>
    </div>
  );
};

export default About;
