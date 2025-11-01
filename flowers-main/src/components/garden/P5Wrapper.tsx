'use client'
import { useEffect, useRef } from 'react'
import p5 from 'p5'

interface P5WrapperProps {
  sketch: (p5: any) => void
}

export default function P5Wrapper({ sketch }: P5WrapperProps) {
  const p5ContainerRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (!p5ContainerRef.current) return

    const p5Instance = new p5(sketch, p5ContainerRef.current)

    return () => {
      p5Instance.remove()
    }
  }, [sketch])

  return <div ref={p5ContainerRef} />
} 