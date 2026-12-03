import { useEffect, useRef, useState } from 'react';
import { TOT, type Expression } from '../assets';

/*
  Karakter Tot yang berganti ekspresi:
  - Diam ................................ bangga
  - Kursor mendekat (radius 150px) ...... kaget
  - Kursor di atas karakter ............. ketawa
  - Sedang scroll ....................... ganti-ganti (mikir, bingung, kaget, muka datar, facepalm)
  - Klik / tap .......................... ekspresi lucu bergantian
  Semua gambar dimuat sekaligus dan ditumpuk, jadi pergantiannya instan tanpa kedip.
*/

const IDLE: Expression = 'bangga';
const SCROLL_SEQUENCE: Expression[] = ['mikir', 'bingung', 'kaget', 'datar', 'facepalm'];
const CLICK_SEQUENCE: Expression[] = ['nunjuk', 'tepukJidat', 'marah', 'ketawa', 'facepalm', 'bingung'];
const NEAR_DISTANCE = 150;
const SCROLL_STEP = 140; // ganti ekspresi tiap 140px scroll
const SCROLL_IDLE_MS = 900; // kembali normal setelah berhenti scroll
const CLICK_HOLD_MS = 1600;

export default function ExpressivePortrait() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<Expression | null>(null); // dari mouse
  const [scrolling, setScrolling] = useState<Expression | null>(null); // dari scroll
  const [clicked, setClicked] = useState<Expression | null>(null); // dari klik/tap
  const clickIndex = useRef(0);
  const clickTimer = useRef<number>();
  const scrollTimer = useRef<number>();

  // Mouse: dekat = kaget, di atas = ketawa
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      const dist = Math.hypot(dx, dy);
      if (dist === 0) setPointer('ketawa');
      else if (dist < NEAR_DISTANCE) setPointer('kaget');
      else setPointer(null);
    };
    const onLeaveWindow = () => setPointer(null);
    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeaveWindow);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, []);

  // Scroll: ekspresi berganti mengikuti jarak scroll, lalu kembali normal
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.2) return; // hanya saat hero masih terlihat
      const i = Math.floor(window.scrollY / SCROLL_STEP) % SCROLL_SEQUENCE.length;
      setScrolling(SCROLL_SEQUENCE[i]);
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(() => setScrolling(null), SCROLL_IDLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(scrollTimer.current);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(clickTimer.current), []);

  const onClick = () => {
    const next = CLICK_SEQUENCE[clickIndex.current % CLICK_SEQUENCE.length];
    clickIndex.current++;
    setClicked(next);
    window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => setClicked(null), CLICK_HOLD_MS);
  };

  // Prioritas: klik > scroll > mouse > diam
  const current: Expression = clicked ?? scrolling ?? pointer ?? IDLE;

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      role="img"
      aria-label="Karakter 3D Kristanto.S"
      className="relative w-full cursor-pointer select-none"
      style={{ aspectRatio: '381 / 339' }}
    >
      {(Object.keys(TOT) as Expression[]).map((key) => {
        const active = key === current;
        return (
          <img
            key={key}
            src={TOT[key]}
            alt=""
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain"
            style={{
              opacity: active ? 1 : 0,
              transform: active ? 'scale(1)' : 'scale(0.96)',
              transition: 'opacity 180ms ease-out, transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          />
        );
      })}
    </div>
  );
}
