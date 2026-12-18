'use client'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { IconClock, IconStar, IconTruck, IconShield, IconArrow, IconBuilding, IconHistory, IconChef, IconQuote, IconPhone, IconMail, IconInstagram, IconTelegram, IconGift, IconMap } from '@/components/ui/Icons'

const POPULAR = [
  { id:1, name:'Брусничный Бум',            price:49000, rating:4.8, time:'25 мин', img:'/images/products/pizza-1.png' },
  { id:2, name:'Пицца Том Ям с цыпленком',  price:59000, rating:4.9, time:'30 мин', img:'/images/products/pizza-2.png' },
  { id:3, name:'Пицца Том Ям с креветками', price:65000, rating:4.9, time:'30 мин', img:'/images/products/pizza-3.png' },
  { id:4, name:'Четыре сыра',               price:75000, rating:4.7, time:'25 мин', img:'/images/products/pizza-4.png' },
]

/* Лёгкий хук для анимации при появлении в viewport */
function FadeIn({ children, delay = 0, style = {} }) {
  return (
    <div style={{ ...style }}>
      {children}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <Header />

      {/* ═══ HERO ═══════════════════════════════════════════════════ */}
      <section style={{ background: 'linear-gradient(180deg,#000 0%,#0a0a0a 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position:'absolute', top:'10%', right:'10%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(211,47,47,0.15) 0%,transparent 70%)', filter:'blur(80px)', pointerEvents:'none' }}/>
        <div style={{ position:'absolute', bottom:'10%', left:'5%',  width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle,rgba(255,82,82,0.1)   0%,transparent 70%)', filter:'blur(60px)', pointerEvents:'none' }}/>

        <div style={{ maxWidth:1400, margin:'0 auto', padding:'100px 20px 60px', position:'relative', zIndex:1 }}>

          {/* ── ДЕСКТОП ── */}
          <div className="pg-hero-desk">
            <div className="pg-fadein" style={{ '--d':'0s' }}>
              <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'8px 18px', borderRadius:100, marginBottom:28, background:'rgba(211,47,47,0.15)', border:'1px solid rgba(211,47,47,0.3)', fontSize:13, fontWeight:700, color:'#FF5252' }}>
                <span style={{ width:7, height:7, borderRadius:'50%', background:'#FF5252', animation:'pgpulse 2s infinite' }}/>
                Доставка за 25 минут
              </div>
              <h1 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(42px,6vw,88px)', lineHeight:1, marginBottom:24, letterSpacing:-2, color:'#fff' }}>
                Пицца как в<br/>
                <span style={{ background:'linear-gradient(135deg,#FF5252 0%,#D32F2F 50%,#B71C1C 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Италии</span>
              </h1>
              <p style={{ fontSize:17, color:'#999', lineHeight:1.7, marginBottom:36, maxWidth:480 }}>
                Настоящая итальянская пицца на тонком тесте. Доставляем горячей за 25 минут или бесплатно.
              </p>
              <div style={{ display:'flex', gap:14, flexWrap:'wrap', marginBottom:48 }}>
                <Link href="/menu" style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'16px 36px', borderRadius:14, background:'#D32F2F', color:'#fff', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:15, boxShadow:'0 8px 28px rgba(211,47,47,0.5)', textDecoration:'none' }}>
                  Смотреть меню <IconArrow size={16} color="#fff"/>
                </Link>
                <Link href="/booking" style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'16px 32px', borderRadius:14, border:'2px solid rgba(255,255,255,0.12)', color:'#f0f0f0', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:15, textDecoration:'none' }}>
                  Забронировать стол
                </Link>
              </div>
              <div style={{ display:'flex', gap:40, borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:28 }}>
                {[['15 000+','Заказов'],['8 000+','Клиентов'],['4.9','Рейтинг']].map(([v,l]) => (
                  <div key={l}>
                    <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:32, color:'#fff', lineHeight:1 }}>{v}</div>
                    <div style={{ fontSize:12, color:'#666', marginTop:5 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pg-fadein" style={{ '--d':'0.2s', position:'relative' }}>
              <div style={{ borderRadius:28, overflow:'hidden', boxShadow:'0 32px 80px rgba(0,0,0,0.8)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://image.vsem-edu-oblako.ru/upload/store/merchant5838/31edb647a9c9a8951a5bde726ea696d7.png?w=900&h=675" alt="Пицца" style={{ width:'100%', height:520, objectFit:'cover', display:'block' }}/>
              </div>
              <div className="pg-float-top" style={{ position:'absolute', top:32, right:-16, padding:'14px 20px', borderRadius:18, background:'rgba(0,0,0,0.88)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <IconClock size={22} color="#FFD700"/>
                  <div><div style={{ fontSize:11, color:'#888' }}>Доставка</div><div style={{ fontSize:16, color:'#fff', fontWeight:800, fontFamily:'Montserrat,sans-serif' }}>25 минут</div></div>
                </div>
              </div>
              <div className="pg-float-bot" style={{ position:'absolute', bottom:32, left:-16, padding:'14px 20px', borderRadius:18, background:'rgba(211,47,47,0.95)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <IconStar size={22} color="#FFD700"/>
                  <div><div style={{ fontSize:11, color:'rgba(255,255,255,0.75)' }}>Рейтинг</div><div style={{ fontSize:16, color:'#fff', fontWeight:800, fontFamily:'Montserrat,sans-serif' }}>4.9 / 5.0</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* ── МОБАЙЛ ── */}
          <div className="pg-hero-mob">
            <div style={{ width:'100%', borderRadius:20, overflow:'hidden', marginBottom:24, boxShadow:'0 16px 48px rgba(0,0,0,0.7)' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://image.vsem-edu-oblako.ru/upload/store/merchant5838/31edb647a9c9a8951a5bde726ea696d7.png?w=900&h=675" alt="Пицца" style={{ width:'100%', height:220, objectFit:'cover', display:'block' }}/>
            </div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'7px 16px', borderRadius:100, marginBottom:14, background:'rgba(211,47,47,0.15)', border:'1px solid rgba(211,47,47,0.3)', fontSize:12, fontWeight:700, color:'#FF5252' }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#FF5252', animation:'pgpulse 2s infinite' }}/>
              Доставка за 25 минут
            </div>
            <h1 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:34, lineHeight:1.05, marginBottom:14, letterSpacing:-1, color:'#fff', textAlign:'center' }}>
              Пицца как в{' '}
              <span style={{ background:'linear-gradient(135deg,#FF5252,#D32F2F)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Италии</span>
            </h1>
            <p style={{ fontSize:15, color:'#999', lineHeight:1.65, marginBottom:24, maxWidth:320, textAlign:'center' }}>
              Настоящая пицца. Горячая доставка за 25 минут или бесплатно.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12, width:'100%', maxWidth:340, marginBottom:28 }}>
              <Link href="/menu" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, padding:'16px', borderRadius:14, background:'#D32F2F', color:'#fff', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:16, boxShadow:'0 6px 20px rgba(211,47,47,0.5)', textDecoration:'none' }}>
                Смотреть меню <IconArrow size={16} color="#fff"/>
              </Link>
              <Link href="/booking" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'15px', borderRadius:14, border:'2px solid rgba(255,255,255,0.15)', color:'#f0f0f0', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:15, textDecoration:'none' }}>
                Забронировать стол
              </Link>
            </div>
            <div style={{ display:'flex', width:'100%', maxWidth:340, borderTop:'1px solid rgba(255,255,255,0.08)', paddingTop:20 }}>
              {[['15 000+','Заказов'],['8 000+','Клиентов'],['4.9','Рейтинг']].map(([v,l],i) => (
                <div key={l} style={{ flex:1, textAlign:'center', borderRight: i<2 ? '1px solid rgba(255,255,255,0.07)' : 'none' }}>
                  <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:20, color:'#fff', lineHeight:1 }}>{v}</div>
                  <div style={{ fontSize:11, color:'#666', marginTop:4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'#0a0a0a' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Почему мы</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Лучшая пицца в городе</h2>
          </div>
          <div className="pg-grid-4" style={{ gap:20 }}>
            {[
              { icon:<IconClock  size={28} color="#D32F2F"/>, title:'25 минут',           desc:'Доставим горячую пиццу за 25 минут или бесплатно' },
              { icon:<IconTruck  size={28} color="#D32F2F"/>, title:'Бесплатная доставка', desc:'При заказе от 80 000 сум доставка бесплатно' },
              { icon:<IconStar   size={28} color="#FFD700"/>, title:'Рейтинг 4.9',         desc:'Более 8000 довольных клиентов оценили нас' },
              { icon:<IconShield size={28} color="#D32F2F"/>, title:'Безопасная оплата',   desc:'Наличные, карта, QR-код — выбирайте удобный способ' },
            ].map((f,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div style={{ padding:'28px 20px', borderRadius:20, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', height:'100%' }}>
                  <div style={{ width:52, height:52, borderRadius:14, background:'rgba(211,47,47,0.1)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>{f.icon}</div>
                  <h3 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:17, color:'#fff', marginBottom:8 }}>{f.title}</h3>
                  <p style={{ color:'#888', fontSize:14, lineHeight:1.6 }}>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ POPULAR PIZZAS ══════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'linear-gradient(180deg,#0a0a0a 0%,#000 100%)' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:12, marginBottom:36 }}>
            <div>
              <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:10 }}>Хиты продаж</div>
              <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Популярные пиццы</h2>
            </div>
            <Link href="/menu" style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'12px 20px', borderRadius:12, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)', color:'#f0f0f0', fontWeight:600, fontSize:14, textDecoration:'none' }}>
              Все меню <IconArrow size={14} color="#f0f0f0"/>
            </Link>
          </div>
          <div className="m-cards-2 pg-grid-4" style={{ gap:20 }}>
            {POPULAR.map((p,i) => (
              <FadeIn key={p.id} delay={i*0.1}>
                <div style={{ background:'#111', borderRadius:20, padding:'20px 16px', position:'relative', border:'1px solid rgba(255,255,255,0.05)', height:'100%' }}>
                  <div style={{ position:'absolute', top:14, right:14, padding:'4px 10px', borderRadius:100, background:'rgba(0,0,0,0.85)', display:'flex', alignItems:'center', gap:4 }}>
                    <IconStar size={12} color="#FFD700"/><span style={{ fontSize:12, fontWeight:700, color:'#fff' }}>{p.rating}</span>
                  </div>
                  <div style={{ display:'flex', justifyContent:'center', marginBottom:14 }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.name} style={{ width:'100%', maxWidth:200, aspectRatio:'1/1', objectFit:'cover', borderRadius:'50%' }}/>
                  </div>
                  <h3 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:16, color:'#fff', marginBottom:6, lineHeight:1.3 }}>{p.name}</h3>
                  <div style={{ display:'flex', alignItems:'center', gap:4, marginBottom:12 }}>
                    <IconClock size={12} color="#888"/><span style={{ fontSize:12, color:'#888' }}>{p.time}</span>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
                    <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:17, color:'#D32F2F' }}>{p.price.toLocaleString('ru-RU')} ₸</div>
                    <Link href="/menu" style={{ padding:'9px 16px', borderRadius:100, background:'#D32F2F', color:'#fff', fontWeight:700, fontSize:13, textDecoration:'none' }}>Выбрать</Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═════════════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'#000', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 70% 50% at 50% 50%,rgba(211,47,47,0.15) 0%,transparent 70%)' }}/>
        <div style={{ maxWidth:800, margin:'0 auto', padding:'0 20px', textAlign:'center', position:'relative', zIndex:1 }}>
          <FadeIn>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(28px,5.5vw,60px)', lineHeight:1.1, color:'#fff', marginBottom:18 }}>
              Попробуйте нашу пиццу сегодня
            </h2>
            <p style={{ fontSize:16, color:'#999', lineHeight:1.7, marginBottom:32, maxWidth:480, margin:'0 auto 32px' }}>
              Закажите из меню с доставкой за 25 минут или бесплатно
            </p>
            <Link href="/menu" style={{ display:'inline-flex', alignItems:'center', gap:10, padding:'16px 36px', borderRadius:14, background:'#D32F2F', color:'#fff', fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:16, boxShadow:'0 8px 28px rgba(211,47,47,0.5)', textDecoration:'none' }}>
              Перейти в меню <IconArrow size={18} color="#fff"/>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ═══ О КОМПАНИИ ══════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'#0a0a0a' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div className="pg-grid-2" style={{ gap:52, alignItems:'center' }}>
            <FadeIn>
              <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:14 }}>О нас</div>
              <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,4vw,46px)', lineHeight:1.1, color:'#fff', marginBottom:18 }}>История Империи Пицца</h2>
              <p style={{ color:'#999', fontSize:15, lineHeight:1.8, marginBottom:14 }}>Мы начали в 2018 году с одной пиццерии — сегодня у нас 5 филиалов и тысячи довольных клиентов.</p>
              <p style={{ color:'#999', fontSize:15, lineHeight:1.8, marginBottom:14 }}>Только свежие ингредиенты, рецепты из Италии и доставка за 25 минут.</p>
              <div style={{ display:'flex', gap:24, borderTop:'1px solid rgba(255,255,255,0.07)', paddingTop:22, marginTop:8 }}>
                {[['2018','Год основания'],['5','Филиалов'],['50+','Сотрудников']].map(([v,l]) => (
                  <div key={l}>
                    <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:26, color:'#D32F2F', lineHeight:1 }}>{v}</div>
                    <div style={{ fontSize:12, color:'#666', marginTop:4 }}>{l}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div style={{ borderRadius:20, overflow:'hidden', boxShadow:'0 20px 48px rgba(0,0,0,0.6)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://img-api.yumapos.ru/image/crop/original/e591dca5-0d50-9acf-38d3-b30c7797e62d.png" alt="О нас" style={{ width:'100%', height:380, objectFit:'cover', display:'block' }}/>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ ФИЛИАЛЫ ═════════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'linear-gradient(180deg,#0a0a0a 0%,#000 100%)' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Адреса</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Наши филиалы</h2>
          </div>
          <div className="pg-grid-3" style={{ gap:20 }}>
            {[
              { name:'Центр',        address:'ул. Чуй 142',         time:'09:00–23:00', phone:'+996 555 123 456' },
              { name:'Восток-5',     address:'мкр. Восток-5, 25',   time:'09:00–23:00', phone:'+996 555 123 457' },
              { name:'Ала-Арча',     address:'ул. Ала-Арча 12',     time:'09:00–00:00', phone:'+996 555 123 458' },
              { name:'Южные ворота', address:'мкр. Южные ворота, 8', time:'09:00–23:00', phone:'+996 555 123 459' },
              { name:'Асанбай',      address:'мкр. Асанбай, 45',    time:'10:00–23:00', phone:'+996 555 123 460' },
            ].map((b,i) => (
              <FadeIn key={i} delay={i*0.07}>
                <div style={{ padding:'24px 20px', borderRadius:18, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', height:'100%' }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:'rgba(211,47,47,0.15)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><IconBuilding size={20} color="#D32F2F"/></div>
                  <h3 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:17, color:'#fff', marginBottom:10 }}>{b.name}</h3>
                  <div style={{ color:'#999', fontSize:14, marginBottom:6, display:'flex', gap:6 }}><IconMap size={14} color="#666"/>{b.address}</div>
                  <div style={{ color:'#999', fontSize:14, marginBottom:6, display:'flex', gap:6 }}><IconClock size={14} color="#666"/>{b.time}</div>
                  <div style={{ color:'#D32F2F', fontSize:14, fontWeight:600, display:'flex', gap:6 }}><IconPhone size={14} color="#D32F2F"/>{b.phone}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ КАК ГОТОВИМ ═════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'#0a0a0a' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Процесс</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Как мы готовим пиццу</h2>
          </div>
          <div className="pg-grid-4" style={{ gap:24 }}>
            {[
              { step:'01', title:'Свежее тесто',          desc:'Готовим тесто каждый день по итальянскому рецепту' },
              { step:'02', title:'Качественные продукты', desc:'Используем только свежие и проверенные ингредиенты' },
              { step:'03', title:'Печь 320°C',            desc:'Выпекаем в специальной печи при высокой температуре' },
              { step:'04', title:'Быстрая доставка',      desc:'Доставляем горячей за 25 минут в термосумке' },
            ].map((item,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:52, color:'rgba(211,47,47,0.18)', lineHeight:1, marginBottom:16 }}>{item.step}</div>
                  <h3 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:17, color:'#fff', marginBottom:10 }}>{item.title}</h3>
                  <p style={{ color:'#888', fontSize:14, lineHeight:1.6 }}>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ ОТЗЫВЫ ══════════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'linear-gradient(180deg,#0a0a0a 0%,#000 100%)' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Отзывы</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Что говорят клиенты</h2>
          </div>
          <div className="pg-grid-3" style={{ gap:20 }}>
            {[
              { name:'Азамат К.',  text:'Лучшая пицца в городе! Доставили за 20 минут, горячая и вкусная.' },
              { name:'Айгуль М.',  text:'Очень довольна! Большой выбор, адекватные цены, вежливые курьеры.' },
              { name:'Данияр Т.',  text:'Заказывал на компанию из 10 человек — все остались довольны!' },
              { name:'Нургуль А.', text:'Пепперони просто огонь! Тесто тонкое, начинки много.' },
              { name:'Бекзат С.',  text:'Быстрая доставка, всегда свежая пицца. Легко заказывать.' },
              { name:'Гулнара Ж.', text:'Заказываем каждую неделю. Дети в восторге от 4 сыров!' },
            ].map((r,i) => (
              <FadeIn key={i} delay={i*0.07}>
                <div style={{ padding:'24px', borderRadius:18, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', height:'100%' }}>
                  <div style={{ display:'flex', gap:3, marginBottom:12 }}>
                    {[1,2,3,4,5].map(j => <IconStar key={j} size={16} color="#FFD700" filled/>)}
                  </div>
                  <p style={{ color:'#ccc', fontSize:14, lineHeight:1.7, marginBottom:16 }}>"{r.text}"</p>
                  <div style={{ fontWeight:700, color:'#fff', fontSize:14 }}>{r.name}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ АКЦИИ ═══════════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'#0a0a0a' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Акции</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff' }}>Специальные предложения</h2>
          </div>
          <div className="pg-grid-2" style={{ gap:20 }}>
            {[
              { title:'2 пиццы по цене 1',   desc:'При заказе от 100 000 сум — вторая пицца в подарок', discount:'-50%', color:'#D32F2F' },
              { title:'Бесплатная доставка', desc:'При заказе от 80 000 сум доставка бесплатно',         discount:'0₸',   color:'#4CAF50' },
              { title:'Пицца дня',           desc:'Каждый день новая пицца со скидкой 30%',              discount:'-30%', color:'#FF9800' },
              { title:'День рождения',       desc:'В день рождения — скидка 25% на весь заказ',          discount:'-25%', color:'#9C27B0' },
            ].map((promo,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div style={{ padding:'32px 28px', borderRadius:20, background:`linear-gradient(135deg,${promo.color}15 0%,rgba(255,255,255,0.02) 100%)`, border:`1px solid ${promo.color}30`, position:'relative', overflow:'hidden', height:'100%' }}>
                  <div style={{ position:'absolute', top:16, right:16, padding:'8px 16px', borderRadius:100, background:promo.color, color:'#fff', fontFamily:'Montserrat,sans-serif', fontWeight:800, fontSize:15 }}>{promo.discount}</div>
                  <div style={{ width:52, height:52, borderRadius:14, background:`${promo.color}20`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:18 }}><IconGift size={26} color={promo.color}/></div>
                  <h3 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:20, color:'#fff', marginBottom:10 }}>{promo.title}</h3>
                  <p style={{ color:'#999', fontSize:14, lineHeight:1.7 }}>{promo.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ КОНТАКТЫ ════════════════════════════════════════════════ */}
      <section style={{ padding:'72px 0', background:'linear-gradient(180deg,#0a0a0a 0%,#000 100%)' }}>
        <div style={{ maxWidth:1400, margin:'0 auto', padding:'0 20px' }}>
          <div style={{ textAlign:'center', marginBottom:40 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'#D32F2F', textTransform:'uppercase', letterSpacing:3, marginBottom:12 }}>Связь</div>
            <h2 style={{ fontFamily:'Montserrat,sans-serif', fontWeight:900, fontSize:'clamp(26px,5vw,50px)', lineHeight:1.1, color:'#fff', marginBottom:12 }}>Свяжитесь с нами</h2>
          </div>
          <div className="pg-grid-3" style={{ gap:20, marginBottom:48 }}>
            {[
              { icon:<IconPhone size={26} color="#D32F2F"/>, title:'Телефон',      info:'+996 555 123 456',      link:'tel:+996555123456' },
              { icon:<IconMail  size={26} color="#D32F2F"/>, title:'Email',        info:'info@imperia-pizza.kg',  link:'mailto:info@imperia-pizza.kg' },
              { icon:<IconClock size={26} color="#D32F2F"/>, title:'Режим работы', info:'Ежедневно: 09:00–23:00', link:null },
            ].map((c,i) => (
              <FadeIn key={i} delay={i*0.1}>
                <div style={{ padding:'28px 20px', borderRadius:18, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)', textAlign:'center' }}>
                  <div style={{ width:60, height:60, borderRadius:16, background:'rgba(211,47,47,0.1)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px' }}>{c.icon}</div>
                  <div style={{ fontSize:12, color:'#999', textTransform:'uppercase', letterSpacing:1, marginBottom:8 }}>{c.title}</div>
                  {c.link
                    ? <a href={c.link} style={{ color:'#fff', fontSize:16, fontWeight:600, textDecoration:'none' }}>{c.info}</a>
                    : <div style={{ color:'#fff', fontSize:15, fontWeight:600 }}>{c.info}</div>}
                </div>
              </FadeIn>
            ))}
          </div>
          <div style={{ textAlign:'center' }}>
            <div style={{ fontFamily:'Montserrat,sans-serif', fontWeight:700, fontSize:18, color:'#fff', marginBottom:20 }}>Мы в социальных сетях</div>
            <div style={{ display:'flex', gap:16, justifyContent:'center' }}>
              {[
                { icon:<IconInstagram size={22} color="#fff"/>, link:'#',                              bg:'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' },
                { icon:<IconTelegram  size={22} color="#fff"/>, link:'https://t.me/ImperiaPizzaBot',   bg:'#0088cc' },
                { icon:<IconPhone     size={22} color="#fff"/>, link:'tel:+996555123456',              bg:'#25D366' },
              ].map((s,i) => (
                <a key={i} href={s.link} target="_blank" rel="noopener noreferrer"
                  style={{ width:52, height:52, borderRadius:14, background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes pgpulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.2)} }

        /* Плавающие бейджи на Hero */
        .pg-float-top { animation: pgfloatA 3s ease-in-out infinite; }
        .pg-float-bot { animation: pgfloatB 3s ease-in-out 1.5s infinite; }
        @keyframes pgfloatA { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes pgfloatB { 0%,100%{transform:translateY(0)} 50%{transform:translateY(10px)} }

        /* Hero — сразу видно, без анимации появления */
        .pg-fadein { opacity:1 !important; transform:none !important; transition:none !important; }

        /* Hero layouts */
        .pg-hero-desk { display:grid; grid-template-columns:1.1fr 0.9fr; gap:80px; align-items:center; }
        .pg-hero-mob  { display:none; flex-direction:column; align-items:center; }

        /* Сетки */
        .pg-grid-4 { display:grid; grid-template-columns:repeat(4,1fr); }
        .pg-grid-3 { display:grid; grid-template-columns:repeat(3,1fr); }
        .pg-grid-2 { display:grid; grid-template-columns:repeat(2,1fr); }

        @media (max-width: 768px) {
          .pg-hero-desk { display:none !important; }
          .pg-hero-mob  { display:flex !important; }

          .pg-grid-4 { grid-template-columns:repeat(2,1fr) !important; gap:14px !important; }
          .pg-grid-3 { grid-template-columns:1fr !important;           gap:14px !important; }
          .pg-grid-2 { grid-template-columns:1fr !important;           gap:14px !important; }
          .m-cards-2 { grid-template-columns:repeat(2,1fr) !important; gap:14px !important; }

          .pg-float-top, .pg-float-bot { display:none !important; }
        }
        @media (max-width: 480px) {
          .pg-grid-4 { grid-template-columns:1fr !important; }
          .m-cards-2 { grid-template-columns:1fr !important; }
        }
      `}</style>
    </>
  )
}
