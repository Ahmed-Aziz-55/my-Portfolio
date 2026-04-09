/**
 * Career.tsx — "My Career & Experience" timeline section.
 *
 * Renders a vertical timeline with career milestones.
 * Each entry has a role, company, year, and a short description.
 *
 * ── Edit guide ──────────────────────────────────────────────────
 * • Add / remove entries by editing the JSX blocks inside
 *   "career-info-box".  Copy an existing block as a template.
 * • Each block: role (<h4>), company (<h5>), year (<h3>), desc (<p>).
 */

import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <div className="career-header">
          <h2>
            My career <span>&</span>
            <br /> experience
          </h2>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
            data-cursor="disable"
          >
            RESUME
            <span className="resume-icon">📄</span>
          </a>
        </div>
        <div className="career-info">
          {/* ── Timeline dot ── */}
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* ── Entry 1: Junior Software Engineer ── */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Learner</h4>
                <h5>Self Learning</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Started my journey in software development by learning programming
              fundamentals and modern development tools. Gained hands-on experience
              with Git, GitHub, and web technologies while building small practice
              projects to strengthen problem-solving and coding skills.
            </p>
          </div>

          {/* ── Entry 2: Software Engineer ── */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Personal Projects Developer</h4>
                <h5>Independent Projects</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built multiple personal projects including responsive web applications
              and mobile apps using modern frameworks. Focused on writing clean,
              maintainable code while experimenting with UI design, API integration,
              and database management to create real-world applications.
            </p>
          </div>

          {/* ── Entry 3: Senior Software Engineer (current) ── */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Flutter & Software Developer</h4>
                <h5>Independent</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently focused on developing cross-platform mobile applications
              using Flutter and Dart. Continuously improving skills by building
              real-world apps, exploring modern development tools, and integrating
              AI-assisted workflows to increase productivity and code quality.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
