"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiExternalLink, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import {
  contactDetails,
  education,
  experience,
  navItems,
  projects,
  skillGroups,
} from "@/data/siteData";

export default function Home() {
  const formRef = useRef(null);
  const [submitState, setSubmitState] = useState("idle");
  const [menuOpen, setMenuOpen] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sendEmail = async (e) => {
    e.preventDefault();

    const formData = new FormData(formRef.current);
    const formValues = Object.fromEntries(formData.entries());

    if (!Object.values(formValues).some((value) => String(value).trim() !== "")) {
      return;
    }

    setSubmitState("loading");

    emailjs
      .sendForm("service_cdpn0y8", "template_7jcb87g", formRef.current, {
        publicKey: "g7s64zeO2nxvzPytZ",
      })
      .then(() => {
        setSubmitState("success");
        e.target.reset();
        setTimeout(() => setSubmitState("idle"), 2500);
      })
      .catch((error) => {
        console.error("FAILED...", error?.text || error);
        setSubmitState("error");
        setTimeout(() => setSubmitState("idle"), 3000);
      });
  };

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} navItems={navItems} />
      <div className="site-shell">
      <main id="top">
        <Hero />

        <motion.section
          className="trust-band"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <span>Strengths</span>
            <p>Frontend polish, backend execution, automation depth, fast product learning.</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <span>What stands out</span>
            <p>From a young age, I’ve had a passion for creating innovative solutions. Through valuing feedback and consistently improving, I’ve developed into the engineer I am today.</p>
          </motion.div>
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
          >
            <span>Hiring signal</span>
            <p>Strong fit for teams that need ownership, versatility, and momentum.</p>
          </motion.div>
        </motion.section>

        <section id="skills" className="content-section">
          <SectionHeading
            eyebrow="Skills"
            title="Technical depth with real product range"
            copy="A mix of enterprise engineering fundamentals, modern frontend execution, and the kind of AI and automation curiosity that helps teams move faster."
          />

          <motion.div
            className="skills-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {skillGroups.map(({ title, icon: Icon, items }, index) => (
              <motion.article
                key={title}
                className="panel skill-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="panel-icon">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="experience" className="content-section">
          <SectionHeading
            eyebrow="Work Experience"
            title="Built with real teams, on real products, with real constraints"
            copy="This is hands-on experience across enterprise software, automation, prototypes, and customer-facing functionality."
          />

          <motion.div
            className="timeline"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {experience.map((item, index) => (
              <motion.article
                key={`${item.company}-${item.role}`}
                className="panel timeline-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ x: 8 }}
              >
                <div className="timeline-meta">
                  <span>{item.period}</span>
                </div>
                <div className="timeline-body">
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.summary}</p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="projects" className="content-section">
          <SectionHeading
            eyebrow="Projects"
            title="Proof that I can turn ideas into a reality."
            copy="A strong portfolio should show taste, execution, and range. These projects are positioned to show all three."
          />

          <motion.div
            className="project-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                className="panel project-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.links.length > 0 && (
                  <div className="project-links">
                    {project.links.map((link) => (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {link.label} <FiExternalLink />
                      </motion.a>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="education" className="content-section education-section">
          <SectionHeading
            eyebrow="Education"
            title="Strong fundamentals, strengthened by shipping experience"
            copy="Education matters, but what really stands out is how quickly that foundation turned into real product work across internships, co-ops, and full-time engineering roles."
          />

          <motion.div
            className="education-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {education.map((item, index) => (
              <motion.article
                key={item.school}
                className="panel education-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -6 }}
              >
                <h3>{item.school}</h3>
                <h4>{item.degree}</h4>
                <p>{item.detail}</p>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section id="contact" className="content-section contact-section">
          <SectionHeading
            eyebrow="Contact"
            title="If you’re hiring, let’s connect."
            copy="I’m especially interested in roles where strong engineering, and AI curiosity can be used to pave the future."
          />

          <motion.div
            className="contact-layout"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div className="contact-cards">
              {contactDetails.map(({ icon: Icon, label, value }, index) => (
                <motion.article
                  key={label}
                  className="panel contact-card"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ x: 8 }}
                >
                  <div className="panel-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{label}</h3>
                    <p>{value}</p>
                  </div>
                </motion.article>
              ))}

              <motion.div
                className="social-row"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <motion.a
                  href="mailto:davidasherpye@gmail.com"
                  aria-label="Email David"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiMail />
                </motion.a>
                <motion.a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiGithub />
                </motion.a>
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiLinkedin />
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.form
              ref={formRef}
              className="panel contact-form"
              onSubmit={sendEmail}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="split-inputs">
                <motion.input
                  type="text"
                  name="firstname"
                  placeholder="First name"
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(110, 231, 249, 0.08)" }}
                />
                <motion.input
                  type="text"
                  name="lastname"
                  placeholder="Last name"
                  whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(110, 231, 249, 0.08)" }}
                />
              </div>
              <motion.input
                type="text"
                name="email"
                placeholder="Email"
                whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(110, 231, 249, 0.08)" }}
              />
              <motion.textarea
                name="message"
                placeholder="Tell me about the role, team, or project"
                rows={6}
                whileFocus={{ scale: 1.02, boxShadow: "0 0 0 3px rgba(110, 231, 249, 0.08)" }}
              />
              <motion.button
                className={`submit-button ${submitState}`}
                type="submit"
                disabled={submitState === "loading"}
                whileHover={{ scale: submitState !== "loading" ? 1.02 : 1 }}
                whileTap={{ scale: submitState !== "loading" ? 0.98 : 1 }}
              >
                {submitState === "loading" ? "Sending..." : submitState === "success" ? "Sent" : submitState === "error" ? "Try again" : "Send message"}
                <FiSend />
              </motion.button>
            </motion.form>
          </motion.div>
        </section>
      </main>

      <motion.footer
        className="footer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <div>
          <strong>David Pye</strong>
          <span>Built with Next.js, intentional design, and zero filler.</span>
        </div>
        <p>© {year} David Pye. All rights reserved.</p>
      </motion.footer>
      </div>
    </>
  );
}
