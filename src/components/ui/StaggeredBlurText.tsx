import React from 'react';
import { motion } from 'framer-motion';

interface StaggeredBlurTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delayOffset?: number;
}

export const StaggeredBlurText: React.FC<StaggeredBlurTextProps> = ({
  text,
  highlightWords = [],
  className = '',
  as: Tag = 'h1',
  delayOffset = 0.08,
}) => {
  const words = text.split(' ');

  const normalize = (w: string) =>
    w.toLowerCase().replace(/[.,!?:;"'“”]/g, '');

  const normalizedHighlights = new Set(
    highlightWords.map((hw) => normalize(hw))
  );

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.055,
              delayChildren: delayOffset,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, index) => {
          const isHighlighted = normalizedHighlights.has(normalize(word));
          return (
            <motion.span
              key={`${word}-${index}`}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 22,
                  filter: 'blur(10px)',
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
              className={`inline-block mr-[0.27em] ${
                isHighlighted ? 'text-gold-gradient' : ''
              }`}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.span>
    </Tag>
  );
};
