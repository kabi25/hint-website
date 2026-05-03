'use client'
import { motion, useReducedMotion } from 'framer-motion'

interface WordByWordProps {
  text: string
  italic?: boolean
  startIndex?: number
  className?: string
}

export function WordByWord({ text, italic = false, startIndex = 0, className = '' }: WordByWordProps) {
  const prefersReducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (prefersReducedMotion) {
    return <span className={`${italic ? 'italic' : ''} ${className}`}>{text}</span>
  }

  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className={`${italic ? 'italic' : ''} ${className}`}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 40 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: (startIndex + i) * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}
