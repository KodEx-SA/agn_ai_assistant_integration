import React from "react";
import { motion } from "framer-motion";

interface ChatbotIconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export const ChatbotIcon: React.FC<ChatbotIconProps> = ({
  size = 24,
  className = "",
  animated = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Robot Head */}
      <motion.rect
        x="4"
        y="6"
        width="16"
        height="14"
        rx="2"
        fill="currentColor"
        initial={{ scale: 1 }}
        animate={animated ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Antenna */}
      <motion.line
        x1="12"
        y1="2"
        x2="12"
        y2="6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ y: 0 }}
        animate={animated ? { y: [0, -2, 0] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <motion.circle
        cx="12"
        cy="2"
        r="1.5"
        fill="currentColor"
        initial={{ scale: 1 }}
        animate={animated ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      {/* Eyes */}
      <motion.circle
        cx="9"
        cy="12"
        r="1.5"
        fill="white"
        initial={{ opacity: 1 }}
        animate={animated ? { opacity: [1, 0.3, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.circle
        cx="15"
        cy="12"
        r="1.5"
        fill="white"
        initial={{ opacity: 1 }}
        animate={animated ? { opacity: [1, 0.3, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Mouth */}
      <motion.path
        d="M 9 16 Q 12 18 15 16"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={animated ? { pathLength: [0, 1, 0] } : { pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Ears/Sensors */}
      <rect
        x="3"
        y="10"
        width="2"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.7"
      />
      <rect
        x="19"
        y="10"
        width="2"
        height="4"
        rx="1"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
};

// Alternative Modern Bot Icon
export const ModernBotIcon: React.FC<ChatbotIconProps> = ({
  size = 24,
  className = "",
  animated = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Head */}
      <motion.path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
        fill="currentColor"
        initial={{ scale: 1 }}
        animate={animated ? { scale: [1, 1.05, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Face Shield */}
      <motion.path
        d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8z"
        fill="white"
        opacity="0.2"
        initial={{ opacity: 0.2 }}
        animate={animated ? { opacity: [0.2, 0.4, 0.2] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Eyes */}
      <motion.circle
        cx="9"
        cy="11"
        r="1.5"
        fill="white"
        initial={{ scaleY: 1 }}
        animate={animated ? { scaleY: [1, 0.1, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.circle
        cx="15"
        cy="11"
        r="1.5"
        fill="white"
        initial={{ scaleY: 1 }}
        animate={animated ? { scaleY: [1, 0.1, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Smile */}
      <motion.path
        d="M8 15c0 2.21 1.79 4 4 4s4-1.79 4-4"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={animated ? { pathLength: [0, 1] } : { pathLength: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />

      {/* Tech Details */}
      <circle cx="6" cy="12" r="1" fill="white" opacity="0.5" />
      <circle cx="18" cy="12" r="1" fill="white" opacity="0.5" />
      <motion.circle
        cx="12"
        cy="6"
        r="1"
        fill="white"
        initial={{ scale: 1, opacity: 0.8 }}
        animate={
          animated ? { scale: [1, 1.5, 1], opacity: [0.8, 0.3, 0.8] } : {}
        }
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  );
};

// Minimal AI Icon
export const MinimalAIIcon: React.FC<ChatbotIconProps> = ({
  size = 24,
  className = "",
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Hexagon Shape */}
      <path
        d="M12 2L19.5 6.5V17.5L12 22L4.5 17.5V6.5L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />

      {/* AI Symbol */}
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10"
        fontWeight="bold"
      >
        AI
      </text>

      {/* Corner Decorations */}
      <circle cx="12" cy="6.5" r="1" fill="currentColor" />
      <circle cx="12" cy="17.5" r="1" fill="currentColor" />
    </svg>
  );
};
