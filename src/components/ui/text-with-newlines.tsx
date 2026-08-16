'use client'

import { ReactNode } from 'react'

interface TextWithNewlinesProps {
  text: string
  className?: string
  component?: 'p' | 'div' | 'span'
}

/**
 * Composant pour afficher du texte contenant des \n (sauts de ligne)
 * Utilise `white-space: pre-line` pour préserver la mise en forme
 *
 * @example
 * <TextWithNewlines
 *   text="Ligne 1\nLigne 2\nLigne 3"
 *   className="text-lg leading-relaxed"
 * />
 */
export function TextWithNewlines({
  text,
  className = '',
  component: Component = 'p',
}: TextWithNewlinesProps) {
  return (
    <Component className={`preserve-newlines ${className}`}>
      {text}
    </Component>
  )
}

export default TextWithNewlines
