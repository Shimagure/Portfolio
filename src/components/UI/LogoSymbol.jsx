import { motion, useReducedMotion } from "framer-motion";

export default function LogoSymbol() {
  const shouldReduceMotion = useReducedMotion();

  // Color variables from App.css
  const primaryAccent = "#6366f1"; // Indigo
  const secondaryAccent = "#5eead4"; // Teal

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  const ringVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  const hoverVariants = shouldReduceMotion ? {} : {
    hover: { rotate: 5, scale: 1.05 }
  };

  return (
    <motion.svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      initial="hidden"
      animate="visible"
      whileHover={shouldReduceMotion ? {} : "hover"}
      variants={containerVariants}
    >
      {/* W Symbol */}
      <motion.path
        d="M20 30 L35 70 L50 40 L65 70 L80 30"
        fill="none"
        stroke={primaryAccent}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={hoverVariants}
      />

      {/* Orbital Ring */}
      <motion.circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke={secondaryAccent}
        strokeWidth="2"
        variants={ringVariants}
      />

      {/* Small Glowing Accent on Ring */}
      <motion.circle
        cx="90"
        cy="50"
        r="4"
        fill={secondaryAccent}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      />
    </motion.svg>
  );
}
