'use client'

import { useEffect, useState } from 'react'

interface SplineSceneProps {
  scene: string
  className?: string
}

// Cast to any so JSX doesn't reject the custom element name
const SplineViewer = 'spline-viewer' as unknown as React.FC<{
  url: string
  style?: React.CSSProperties
}>

export function SplineScene({ scene, className }: SplineSceneProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const SCRIPT_ID = '__spline_viewer__'
    if (document.getElementById(SCRIPT_ID)) {
      setReady(true)
      return
    }
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.type = 'module'
    script.src =
      'https://unpkg.com/@splinetool/viewer@1.9.27/build/spline-viewer.js'
    script.onload = () => setReady(true)
    script.onerror = () => setReady(true)
    document.head.appendChild(script)
  }, [])

  return (
    <div className={`relative w-full h-full ${className ?? ''}`}>
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <span className="loader" />
        </div>
      )}
      {ready && (
        <SplineViewer
          url={scene}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
      )}
    </div>
  )
}
