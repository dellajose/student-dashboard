"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Rocket,
  Code,
  Database,
} from "lucide-react";

const icons = {
  BookOpen,
  Rocket,
  Code,
  Database,
};

type CourseCardProps = {
  title: string;
  progress: number;
  iconName: string;
};

export default function CourseCard({
  title,
  progress,
  iconName,
}: CourseCardProps) {

  const Icon =
    icons[iconName as keyof typeof icons] || BookOpen;

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
        bg-zinc-900
        rounded-3xl
        p-6
        border
        border-zinc-800
        hover:border-blue-500/30
        transition-colors
        relative
        overflow-hidden
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />

      {/* Content */}
      <div className="relative">

        <div className="mb-4">
          <Icon size={28} />
        </div>

        <h3 className="font-semibold text-lg">
          {title}
        </h3>

        <div className="mt-5 h-3 bg-zinc-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="h-3 bg-blue-500 rounded-full"
          />
        </div>

        <p className="mt-3 text-zinc-400">
          {progress}% Complete
        </p>

      </div>
    </motion.article>
  );
}