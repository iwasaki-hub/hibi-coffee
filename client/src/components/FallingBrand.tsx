import { useLayoutEffect, useRef } from 'react'
import Matter from 'matter-js'

const brandName = 'hibi coffee'
const distance = 30
const frames = 36

function simulateDrop() {
  const engine = Matter.Engine.create()
  const bean = Matter.Bodies.rectangle(0, -distance, 10, 10, {
    restitution: 0.32,
    frictionAir: 0,
  })
  Matter.Body.setInertia(bean, Infinity)
  const floor = Matter.Bodies.rectangle(0, 10, 100, 10, { isStatic: true })
  Matter.Composite.add(engine.world, [bean, floor])
  const heights = [-distance]
  for (let i = 1; i < frames; i++) {
    Matter.Engine.update(engine, 1000 / 60)
    heights.push(Math.min(0, bean.position.y))
  }
  heights.push(0)
  return heights
}

export default function FallingBrand() {
  const icon = useRef<SVGSVGElement>(null)

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !icon.current) return

    const animation = icon.current.animate(simulateDrop().map((y, frame) => ({
      transform: `translateY(${y}px) rotate(${y * 1.4}deg)`,
      opacity: Math.min(1, frame / 10),
    })), { duration: frames * 1000 / 60 })
    const stop = () => animation.cancel()
    motion.addEventListener('change', stop)
    return () => {
      motion.removeEventListener('change', stop)
      stop()
    }
  }, [])

  return (
    <span className="hero-brand">
      <svg ref={icon} width="22" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="8" ry="10.8" transform="rotate(35 12 12)" />
        <path d="M18 3C9 6 15 18 6 21" />
      </svg>
      <span>{brandName}</span>
    </span>
  )
}
