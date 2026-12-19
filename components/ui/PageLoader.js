'use client'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function PageLoader() {
  const [visible, setVisible] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Показываем лоадер при смене маршрута
    setVisible(true)
    const t = setTimeout(() => setVisible(false), 600)
    return () => clearTimeout(t)
  }, [pathname])

  if (!visible) return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(8,8,8,0.85)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div className="ip-loader"/>

      <style>{`
        .ip-loader {
          display: inline-grid;
          width: 90px;
          aspect-ratio: 1;
          clip-path: polygon(100% 50%,85.36% 85.36%,50% 100%,14.64% 85.36%,0% 50%,14.64% 14.64%,50% 0%,85.36% 14.64%);
          background: #D32F2F;
          animation: ip-l2 6s infinite linear;
        }
        .ip-loader:before,
        .ip-loader:after {
          content: "";
          grid-area: 1/1;
          background: #EF5350;
          clip-path: polygon(100% 50%,81.17% 89.09%,38.87% 98.75%,4.95% 71.69%,4.95% 28.31%,38.87% 1.25%,81.17% 10.91%);
          margin: 10%;
          animation: inherit;
          animation-duration: 10s;
        }
        .ip-loader:after {
          background: #fff;
          clip-path: polygon(100% 50%,75% 93.3%,25% 93.3%,0% 50%,25% 6.7%,75% 6.7%);
          margin: 20%;
          animation-duration: 3s;
          animation-direction: reverse;
        }
        @keyframes ip-l2 { to { rotate: 1turn } }
      `}</style>
    </div>
  )
}
