"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  delay?: number;
}

export function BentoCard({ 
  children, 
  className, 
  title, 
  subtitle, 
  icon,
  delay = 0 
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "glass-card p-6 rounded-2xl flex flex-col relative overflow-hidden group hover:border-accent-neon/30 transition-colors",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          {title && <h3 className="text-xl font-semibold text-white/90 tracking-tight">{title}</h3>}
          {subtitle && <p className="text-sm text-white/50">{subtitle}</p>}
        </div>
        {icon && <div className="text-accent-neon opacity-80 group-hover:opacity-100 transition-opacity">{icon}</div>}
      </div>
      <div className="flex-1 flex flex-col justify-end">
        {children}
      </div>
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-accent-neon neon-glow" />
      </div>
    </motion.div>
  );
}
