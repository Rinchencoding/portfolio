import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const SectionHeading = ({ kicker, title, description, align = "center" }) => {
  const isCentered = align === "center";

  return (
    <motion.header
      className={isCentered ? "text-center" : "text-left"}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={fadeUp}
    >
      <div
        className={`font-mono flex items-center gap-3 text-xs uppercase tracking-[0.5em] text-gray-500 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#8245ec]" />
        {kicker}
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#35c3ff]" />
      </div>
      <h2 className="text-gradient-aurora font-display mt-4 text-3xl font-semibold uppercase tracking-[0.3em] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 text-gray-400 ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
    </motion.header>
  );
};

SectionHeading.propTypes = {
  kicker: PropTypes.node.isRequired,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  align: PropTypes.oneOf(["center", "left"]),
};

export default SectionHeading;
