/**
 * Contact.tsx — Contact & footer section.
 *
 * Shows email, social links (GitHub / LinkedIn), and the
 * footer credit line with copyright year.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Email → update the mailto href and visible text.
 * • Social links → update the href for GitHub / LinkedIn.
 * • To add more links, duplicate an <a> block with the
 *   "contact-social" className.
 */

import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          {/* ── Email & education ── */}
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:ahmedaziz55223@gmail.com" data-cursor="disable">
                ahmedaziz55223@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p>BSc in Software Engineering</p>
          </div>

          {/* ── Social links ── */}
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/ahmed-aziz-55"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/ahmedaziz-flutter"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
          </div>

          {/* ── Footer credit ── */}
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Ahmed Aziz</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
