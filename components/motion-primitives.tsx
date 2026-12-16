'use client';

import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import Link from 'next/link';

const viewport = { once: true, amount: 'some' as const };
const editorialEase = [0.22, 1, 0.36, 1] as const;

export function EditorialReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay, ease: editorialEase }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reduceMotion ? 0 : stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.55, ease: editorialEase },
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
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`group relative ${className ?? ''}`}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}

type TactileButtonProps = Omit<HTMLMotionProps<'button'>, 'ref' | 'children' | 'onClick'> & {
  children: React.ReactNode;
  href?: string;
  onClick?: (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => void;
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
  const reduceMotion = useReducedMotion();
  const button = (
    <motion.button
      type="button"
      className={className}
      whileHover={reduceMotion ? undefined : whileHover ?? { scale: 1.02 }}
      whileTap={reduceMotion ? undefined : whileTap ?? { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      onClick={onClick}
      {...rest}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <Link href={href} className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return button;
}

export const FadeInUp = EditorialReveal;
export const StaggerContainer = StaggerGrid;
export const StaggerItem = StaggerCard;
