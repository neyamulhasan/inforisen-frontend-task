import { motion } from 'framer-motion';
import SparkleOrnament from './SparkleOrnament';

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = 'center',
  showSparkles = true,
  className = '',
  titleClassName = '',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className={`${isCenter ? 'text-center mx-auto max-w-[780px]' : 'text-left'} ${className}`}
    >
      {showSparkles && (
        <div className={`mb-3 flex ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <SparkleOrnament />
        </div>
      )}

      {badge && (
        <div className={`mb-4 flex ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <span className="inline-block rounded-md border border-[#ff7a2a]/40 bg-[#231f20]/90 px-4 py-1.5 font-mono text-[12px] font-medium tracking-wide text-[#ff8d44]">
            {badge}
          </span>
        </div>
      )}

      <h2
        className={`font-mono text-[26px] sm:text-[32px] lg:text-[36px] font-medium leading-[1.3] tracking-[-0.015em] text-white ${titleClassName}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-white/70 ${
            isCenter ? 'mx-auto max-w-[680px]' : 'max-w-[540px]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
