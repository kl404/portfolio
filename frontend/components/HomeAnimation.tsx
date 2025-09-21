"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface HomeAnimationProps {
  children: ReactNode;
}

// 容器动画配置
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

// 文字动画配置
const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

// 卡片动画配置
const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function HomeAnimation({ children }: HomeAnimationProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="text-center"
    >
      {children}
    </motion.div>
  );
}

// 标题动画组件
export function AnimatedTitle({ children }: HomeAnimationProps) {
  return (
    <motion.h1
      variants={textVariants}
      className="text-6xl md:text-8xl font-playfair font-light text-gray-900 mb-6 leading-tight"
    >
      {children}
    </motion.h1>
  );
}

// 副标题动画组件
export function AnimatedSubtitle({ children }: HomeAnimationProps) {
  return (
    <motion.p
      variants={textVariants}
      className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto"
    >
      {children}
    </motion.p>
  );
}

// 分割线动画组件
export function AnimatedDivider() {
  return (
    <motion.div
      variants={{
        hidden: { width: 0, opacity: 0 },
        visible: {
          width: 96,
          opacity: 1,
          transition: { duration: 0.8, ease: "easeOut" },
        },
      }}
      className="h-px bg-gray-300 mx-auto mb-8"
    />
  );
}

// 导航卡片动画组件
export function AnimatedNavCards({ children }: HomeAnimationProps) {
  return (
    <motion.div
      variants={cardVariants}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
    >
      {children}
    </motion.div>
  );
}

// 卡片项目动画组件
interface AnimatedCardProps {
  href: string;
  title: string;
  description: string;
  linkText: string;
  delay?: number;
}

export function AnimatedCard({
  href,
  title,
  description,
  linkText,
  delay = 0,
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      whileHover={{
        y: -5,
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        href={href}
        className="group bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-all duration-300 hover:border-gray-300 block"
      >
        <div className="text-left">
          <motion.h3
            className="text-2xl font-playfair font-semibold text-gray-900 mb-3 group-hover:text-gray-700"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            {title}
          </motion.h3>
          <p className="text-gray-600 leading-relaxed">{description}</p>
          <div className="mt-6 flex items-center text-gray-400 group-hover:text-gray-600 transition-colors duration-300">
            <span className="text-sm">{linkText}</span>
            <motion.svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </motion.svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// 引言动画组件
export function AnimatedQuote({ children }: HomeAnimationProps) {
  return (
    <motion.div variants={textVariants} className="max-w-2xl mx-auto">
      <blockquote className="text-lg text-gray-500 italic font-light">
        {children}
      </blockquote>
    </motion.div>
  );
}
