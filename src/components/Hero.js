"use client";

import Image from "next/image";
import { FiArrowRight, FiBriefcase, FiCpu } from "react-icons/fi";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-copy"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="eyebrow" variants={itemVariants}>
          Senior software engineer with AI ambition
        </motion.span>
        <motion.h1 variants={itemVariants}>
          I build reliable products and practical AI systems that ship.
        </motion.h1>
        <motion.p variants={itemVariants}>
          I’m David Pye, a senior software engineer with deep product instincts, enterprise delivery experience, and the range to move from polished frontend work to backend systems and AI-driven workflows.
        </motion.p>

        <motion.div className="hero-actions" variants={itemVariants}>
          <motion.a
            className="button primary"
            href="#projects"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Projects <FiArrowRight />
          </motion.a>
          <motion.a
            className="button secondary"
            href="/DavidPye_Resume2026.pdf"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            View Resume
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-highlights"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <strong>10+ years</strong>
            <span>internship-to-senior-track engineering experience</span>
          </motion.div>
          <motion.div variants={itemVariants}>
            <strong>Enterprise-tested</strong>
            <span>automation, tooling, and product delivery</span>
          </motion.div>
          <motion.div variants={itemVariants}>
            <strong>AI-ready</strong>
            <span>focused on modern workflows that compound output</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
      >
        <motion.div
          className="visual-card floating-card"
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          <span>Currently targeting</span>
          <strong>Senior Software Engineer & AI Engineer roles</strong>
        </motion.div>

        <motion.div
          className="portrait-frame"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
        >
          <Image src="/ProfilePic.png" alt="David Pye" fill priority className="portrait-image" />
        </motion.div>

        <motion.div
          className="visual-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="visual-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <FiBriefcase />
            <div>
              <strong>Pegasystems</strong>
              <span>RPA product engineering</span>
            </div>
          </motion.div>
          <motion.div className="visual-card" variants={itemVariants} whileHover={{ y: -4, scale: 1.02 }}>
            <FiCpu />
            <div>
              <strong>AI + Automation</strong>
              <span>Modern tooling mindset</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
