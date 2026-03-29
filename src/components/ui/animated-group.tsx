'use client';
import { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion'; // motion/react থেকে ফ্রেমার মোশন হলে framer-motion ব্যবহার করুন
import React from 'react';
import { Slot } from '@radix-ui/react-slot';

export type PresetType =
  | 'fade' | 'slide' | 'scale' | 'blur' | 'blur-slide'
  | 'zoom' | 'flip' | 'bounce' | 'rotate' | 'swing';

export type AnimatedGroupProps = {
  children: ReactNode;
  className?: string;
  variants?: {
    container?: Variants;
    item?: Variants;
  };
  preset?: PresetType;
  as?: React.ElementType;
  asChild?: boolean; // এটি boolean হওয়া উচিত
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const presetVariants: Record<PresetType, Variants> = {
  fade: {},
  slide: { hidden: { y: 20 }, visible: { y: 0 } },
  scale: { hidden: { scale: 0.8 }, visible: { scale: 1 } },
  blur: { hidden: { filter: 'blur(4px)' }, visible: { filter: 'blur(0px)' } },
  'blur-slide': { hidden: { filter: 'blur(4px)', y: 20 }, visible: { filter: 'blur(0px)', y: 0 } },
  zoom: { hidden: { scale: 0.5 }, visible: { scale: 1, transition: { type: 'spring', stiffness: 300, damping: 20 } } },
  flip: { hidden: { rotateX: -90 }, visible: { rotateX: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } } },
  bounce: { hidden: { y: -50 }, visible: { y: 0, transition: { type: 'spring', stiffness: 400, damping: 10 } } },
  rotate: { hidden: { rotate: -180 }, visible: { rotate: 0, transition: { type: 'spring', stiffness: 200, damping: 15 } } },
  swing: { hidden: { rotate: -10 }, visible: { rotate: 0, transition: { type: 'spring', stiffness: 300, damping: 8 } } },
};

function AnimatedGroup({
  children,
  className,
  variants,
  preset,
  as = 'div',
  asChild = false,
}: AnimatedGroupProps) {
  
  // কন্টেইনার এবং আইটেম ভেরিয়েন্ট কম্বাইন করা
  const containerVariants = variants?.container || {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = variants?.item || {
    hidden: { ...(preset ? presetVariants[preset].hidden : defaultItemVariants.hidden) },
    visible: { ...(preset ? presetVariants[preset].visible : defaultItemVariants.visible) },
  };

  // ১. মেইন কন্টেইনারের জন্য মোশন কম্পোনেন্ট
  const MotionContainer = React.useMemo(
    () => motion.create(as as any),
    [as]
  );

  // ২. চাইল্ড আইটেমের জন্য মোশন কম্পোনেন্ট
  // যদি asChild true হয় তবে Slot ব্যবহার করবে (এটি আপনার কন্টেন্টকে র‍্যাপ করবে না)
  const MotionItem = React.useMemo(
    () => motion.create(asChild ? Slot : (as as any)),
    [asChild, as]
  );

  return (
    <MotionContainer
      initial='hidden'
      whileInView='visible' // সরাসরি animate='visible' এর বদলে whileInView দিলে স্ক্রলে সুন্দর দেখাবে
      viewport={{ once: true }}
      variants={containerVariants}
      className={className}
    >
      {React.Children.map(children, (child, index) => (
        <MotionItem key={index} variants={itemVariants}>
          {child}
        </MotionItem>
      ))}
    </MotionContainer>
  );
}

export { AnimatedGroup };