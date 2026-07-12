import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component.
 * variant: 'primary' | 'secondary' | 'outline'
 */
const Button = ({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
  download,
  target,
  rel,
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-blue disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-royal-blue text-white shadow-sm hover:bg-blue-700 hover:shadow-md active:scale-95',
    secondary:
      'bg-white text-navy border border-cool-gray hover:border-royal-blue hover:text-royal-blue shadow-sm active:scale-95',
    outline:
      'bg-transparent text-royal-blue border border-royal-blue hover:bg-royal-blue hover:text-white active:scale-95',
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        download={download}
        target={target}
        rel={rel}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      whileHover={!disabled ? { y: -1 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
    >
      {children}
    </motion.button>
  );
};

export default Button;
