import './globals.css'
import { I18nProvider } from './i18n/context'
import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/app/context/CartContext'
import { Toaster } from 'react-hot-toast'
import AiChat from '@/components/ui/AiChat'
import PageLoader from '@/components/ui/PageLoader'

export const metadata = {
  title: 'Империя Пицца — Доставка и Рестораны',
  description: 'Заказывайте вкусную пиццу онлайн с доставкой или бронируйте столик.',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Империя Пицца' },
}

export const viewport = {
  themeColor: '#D32F2F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#D32F2F" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/icons/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icons/icon.svg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script src="/register-sw.js" defer/>
      </head>
      <body>
        {/* Первоначальный лоадер — исчезает как только React загрузится */}
        <div id="init-loader" style={{
          position:'fixed', inset:0, zIndex:99999,
          background:'#080808',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <div className="ip-loader"/>
          <style>{`
            .ip-loader{display:inline-grid;width:90px;aspect-ratio:1;clip-path:polygon(100% 50%,85.36% 85.36%,50% 100%,14.64% 85.36%,0% 50%,14.64% 14.64%,50% 0%,85.36% 14.64%);background:#D32F2F;animation:ip-l2 6s infinite linear}
            .ip-loader:before,.ip-loader:after{content:"";grid-area:1/1;background:#EF5350;clip-path:polygon(100% 50%,81.17% 89.09%,38.87% 98.75%,4.95% 71.69%,4.95% 28.31%,38.87% 1.25%,81.17% 10.91%);margin:10%;animation:inherit;animation-duration:10s}
            .ip-loader:after{background:#fff;clip-path:polygon(100% 50%,75% 93.3%,25% 93.3%,0% 50%,25% 6.7%,75% 6.7%);margin:20%;animation-duration:3s;animation-direction:reverse}
            @keyframes ip-l2{to{rotate:1turn}}
          `}</style>
        </div>
        <script dangerouslySetInnerHTML={{ __html: `
          (function(){
            var el = document.getElementById('init-loader');
            if (!el) return;
            // Скрываем лоадер как только DOM готов
            function hide(){ el.style.transition='opacity .4s'; el.style.opacity='0'; setTimeout(function(){ el.style.display='none'; }, 400); }
            if (document.readyState === 'complete') { hide(); }
            else { window.addEventListener('load', hide); }
          })();
        `}}/>
        <AuthProvider>
          <I18nProvider>
            <CartProvider>
              <Toaster 
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: '#1a1a1a',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)',
                  },
                  success: {
                    iconTheme: {
                      primary: '#4CAF50',
                      secondary: '#fff',
                    },
                  },
                }}
              />
              {children}
              <AiChat />
              <PageLoader />
            </CartProvider>
          </I18nProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
