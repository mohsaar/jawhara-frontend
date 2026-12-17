'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';

const defaultViewport = { once: true, amount: 'some' } as const;

const FAST_EASE = [0.22, 1, 0.36, 1] as const;

export function FadeInUp({
  children,
  delay = 0,
  distance = 20,
  duration = 0.22,
  className,
  viewport: viewportOptions,
}: {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  className?: string;
  viewport?: HTMLMotionProps<'div'>['viewport'];
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOptions ?? defaultViewport}
      transition={{ duration, delay, ease: FAST_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.08,
  viewport: viewportOptions,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  viewport?: HTMLMotionProps<'div'>['viewport'];
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOptions ?? defaultViewport}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  distance = 16,
  duration = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: distance },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: FAST_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={`group relative ${className ?? ''}`}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
    >
      {children}
    </motion.div>
  );
}

type TactileButtonProps = Omit<HTMLMotionProps<'button'>, 'ref'> & {
  href?: string;
};

export function TactileButton({
  children,
  className,
  href,
  onClick,
  whileHover,
  whileTap,
  ...rest
}: TactileButtonProps) {
  const inner = (
    <motion.button
      type="button"
      className={className}
      whileHover={whileHover ?? { scale: 1.02 }}
      whileTap={whileTap ?? { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
  if (href) {
    return (
      <Link href={href} className="inline-block">
        {inner}
      </Link>
    );
  }
  return inner;
}

