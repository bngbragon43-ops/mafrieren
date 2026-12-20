import useReveal from '../hooks/useReveal.js'

/** Apparition en fondu / glissement au scroll */
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal()
  return (
    <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} {...rest}
      className={`transition duration-700 ease-out ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${className}`}>
      {children}
    </Tag>
  )
}
