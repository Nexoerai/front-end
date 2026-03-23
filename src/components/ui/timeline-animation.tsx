"use client";
import { motion, useInView, Variant } from "framer-motion";
import React, { useRef } from "react";

interface TimelineContentProps {
  children: React.ReactNode;
  className?: string;
  animationNum?: number;
  timelineRef?: React.RefObject<HTMLElement>;
  customVariants?: {
    visible: (i: number) => any;
    hidden: any;
  };
  as?: React.ElementType;
}

export const TimelineContent = ({
  children,
  className,
  animationNum = 0,
  timelineRef,
  customVariants,
  as: Component = "div",
}: TimelineContentProps) => {
  const localRef = useRef(null);
  const isInView = useInView(timelineRef || localRef, { once: true, margin: "-100px" });

  const defaultVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  const variants = customVariants || defaultVariants;

  const MotionComponent = motion(Component as any);

  return (
    <MotionComponent
      ref={localRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      custom={animationNum}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};
