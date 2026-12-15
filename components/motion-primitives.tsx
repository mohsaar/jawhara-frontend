'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';

const viewport = { once: true, amount: 0.15 } as const;

const FAST_EASE = [0.22, 1, 0.36, 1] as const;

export function FadeInUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.22, delay, ease: FAST_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.2, ease: FAST_EASE },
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

