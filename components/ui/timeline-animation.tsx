"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function TimelineContent({ 
  children, 
  className, 
  as = "div",
  animationNum = 0,
  customVariants
}: { 
  children: ReactNode; 
  className?: string;
  as?: any;
  animationNum?: number;
  customVariants?: any;
  timelineRef?: any;
}) {
  const Component = motion(as);
  
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={customVariants}
      custom={animationNum}
      className={className}
    >
      {children}
    </Component>
  );
}