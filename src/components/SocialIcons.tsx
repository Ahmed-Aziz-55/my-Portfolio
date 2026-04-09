/**
 * SocialIcons.tsx — Floating social-icon sidebar + resume button.
 *
 * Renders GitHub and LinkedIn icons on the left edge of the
 * viewport (desktop only) with a magnetic hover effect, plus a
 * "RESUME" button below them.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Update social URLs in the <a href="…"> tags below.
 * • To add more icons, import them from react-icons and add a
 *   new <span><a>…</a></span> block inside #social.
 * • Resume link → update the href on ".resume-button".
 */

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      /** Smoothly interpolate icon position toward cursor */
      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      /** Track mouse within the icon bounding box */
      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        {/* ── GitHub ── */}
        <span>
          <a href="https://github.com/ahmed-aziz-55" target="_blank">
            <FaGithub />
          </a>
        </span>

        {/* ── LinkedIn ── */}
        <span>
          <a href="https://linkedin.com/in/ahmedaziz-flutter" target="_blank">
            <FaLinkedinIn />
          </a>
        </span>
      </div>

      {/* ── Resume download button ── */}
      
    </div>
  );
};

export default SocialIcons;
