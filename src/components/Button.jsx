import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  icon: Icon,
  iconPosition = 'left',
  href,
  onClick,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3 text-[14px] font-semibold transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a2a] focus-visible:ring-offset-2 focus-visible:ring-offset-black';

  const variantClasses =
    variant === 'primary'
      ? 'btn-primary-gradient text-white'
      : 'btn-outline-warm text-[#ff8e47] hover:text-white';

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -1, scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        className={`${baseClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -1, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}
