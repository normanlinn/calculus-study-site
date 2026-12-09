"use client";
import { motion } from "motion/react";
import T from "./T";

/** A chapter heading whose accent underline draws itself in when it scrolls into view. */
export default function ChapterHead({ title, note }: { title: string; note: string }) {
  return (
    <motion.h3
      className="chapter-head"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
    >
      <T en={title} /> <span><T en={note} /></span>
      <motion.i
        className="chapter-rule"
        aria-hidden
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] } } }}
      />
    </motion.h3>
  );
}
