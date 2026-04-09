/**
 * WhatIDo.tsx — "What I Do" expandable skills section.
 *
 * Two skill cards (Frontend / Backend) that expand on hover (desktop)
 * or tap (mobile) to reveal a tag cloud of technologies.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Skills tags → edit the <div className="what-tags"> elements.
 * • Descriptions → update the <h4> and <p> text in each card.
 * • To add a third card, duplicate a "what-content" block.
 */

import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  /** Store refs for each skill card */
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    /* On touch devices, toggle cards via click instead of hover */
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          {/* ── Vertical dashed borders ── */}
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>

          {/* ══════════════════════════════════════════════════════
              FRONTEND CARD
              ══════════════════════════════════════════════════════ */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="80%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>FLUTTER</h3>
              <h4>Building Cross-Platform Mobile Apps</h4>
              <p>
                Developing high-performance, cross-platform mobile applications using Flutter.
                I build beautiful,
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {/* ── Edit tags here ── */}
                <div className="what-tags">Flutter</div>
                <div className="what-tags">DART</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">HTML5</div>
                <div className="what-tags">CSS3</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════
              BACKEND CARD
              ══════════════════════════════════════════════════════ */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>BACKEND</h3>
          
              <p>
                Building reliable backend integrations for Flutter applications.
                I connect mobile apps with secure APIs and cloud databases to
                manage real-time data efficiently.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {/* ── Edit tags here ── */}
                <div className="what-tags">Flutter</div>
                <div className="what-tags">DART</div>
                <div className="what-tags">Express.js</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">Git</div>
                <div className="what-tags">REST APIs</div>
                <div className="what-tags">AI Tools</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

/** Toggle expand/collapse of a skill card on touch devices */
function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
