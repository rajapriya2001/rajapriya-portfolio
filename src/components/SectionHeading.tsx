import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  chapter?: string;
  accentWord?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  chapter,
  accentWord,
}) => {
  const alignClass =
    align === 'center'
      ? 'text-center items-center mx-auto'
      : 'text-left items-start';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return <span className="text-gradient-section">{title}</span>;
    }
    const [before, after] = title.split(accentWord);
    return (
      <>
        <span className="text-[#f4f4f6]">{before}</span>
        <em className="font-serif text-[1.16em] font-normal italic tracking-normal text-indigo-300/95">
          {accentWord}
        </em>
        <span className="text-[#f4f4f6]">{after}</span>
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 flex max-w-3xl flex-col gap-4 ${alignClass}`}
    >
      <div className="flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-zinc-400">
        {chapter && <span className="text-indigo-300/90">{chapter}</span>}
        {chapter && <span className="h-px w-8 bg-white/20" />}
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold leading-[1.06] tracking-[-0.02em] text-[#f4f4f6] sm:text-5xl lg:text-[3.35rem]">
        {renderTitle()}
      </h2>

      {subtitle && (
        <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
