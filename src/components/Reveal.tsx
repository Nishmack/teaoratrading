import { createElement, type HTMLAttributes, type Ref } from 'react'
import { useReveal } from '../hooks/useReveal'

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: keyof HTMLElementTagNameMap
}

export function Reveal({ as = 'div', className = '', children, ...rest }: RevealProps) {
  const { ref, className: revealClass } = useReveal<HTMLElement>()
  return createElement(
    as,
    {
      ...rest,
      ref: ref as Ref<HTMLElement>,
      className: `${revealClass} ${className}`.trim(),
    },
    children,
  )
}