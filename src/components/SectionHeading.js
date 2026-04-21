"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function SectionHeading({ eyebrow, title, copy }) {
  return (
    <motion.div
      className="section-heading"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.span variants={itemVariants}>{eyebrow}</motion.span>
      <motion.h2 variants={itemVariants}>{title}</motion.h2>
      <motion.p variants={itemVariants}>{copy}</motion.p>
    </motion.div>
  );
}
