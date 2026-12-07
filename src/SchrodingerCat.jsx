import { useState, useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';

const EASE_OUT    = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.455, 0.03, 0.515, 0.955)';
const PX          = "'Press Start 2P', monospace";
const VT          = "'VT323', monospace";
const G           = { primary: '#00ff66', amber: '#ffcc00', bg2: '#061006', border: '#1a3a1a', dim: '#2d4d2d', bright: '#ccffcc', red: '#ff4444', cyan: '#00ffcc' };

// ─── PIXEL ART ALIVE CAT ─────────────────────────────────────────────────────
const AliveCat = () => (
  <svg viewBox="0 0 64 76" shapeRendering="crispEdges" style={{ imageRendering: 'pixelated', overflow: 'visible' }}>
    {/* ears */}
    <rect x="8"  y="4"  width="8"  height="8"  fill="#111" />
    <rect x="8"  y="10" width="14" height="8"  fill="#111" />
    <rect x="10" y="6"  width="6"  height="8"  fill="#cc4466" />
    <rect x="42" y="4"  width="8"  height="8"  fill="#111" />
    <rect x="42" y="10" width="14" height="8"  fill="#111" />
    <rect x="48" y="6"  width="6"  height="8"  fill="#cc4466" />
    {/* head */}
    <rect x="10" y="14" width="44" height="30" fill="#111" />
    <rect x="6"  y="18" width="8"  height="20" fill="#111" />
    <rect x="50" y="18" width="8"  height="20" fill="#111" />
    {/* eyes – green */}
    <rect x="14" y="22" width="12" height="14" fill="#00bb44" />
    <rect x="38" y="22" width="12" height="14" fill="#00bb44" />
    {/* pupils */}
    <rect x="18" y="22" width="4"  height="14" fill="#0a0a0a" />
    <rect x="42" y="22" width="4"  height="14" fill="#0a0a0a" />
    {/* shine */}
    <rect x="20" y="24" width="4"  height="4"  fill="#ffffff" />
    <rect x="44" y="24" width="4"  height="4"  fill="#ffffff" />
    {/* nose */}
    <rect x="28" y="36" width="8"  height="2"  fill="#cc4466" />
    <rect x="30" y="38" width="4"  height="4"  fill="#cc4466" />
    {/* whiskers */}
    <rect x="0"  y="30" width="12" height="2"  fill="#444" />
    <rect x="0"  y="36" width="12" height="2"  fill="#444" />
    <rect x="52" y="30" width="12" height="2"  fill="#444" />
    <rect x="52" y="36" width="12" height="2"  fill="#444" />
    {/* neck */}
    <rect x="22" y="44" width="20" height="4"  fill="#111" />
    {/* body */}
    <rect x="8"  y="48" width="48" height="24" fill="#111" />
    <rect x="4"  y="52" width="8"  height="14" fill="#111" />
    <rect x="52" y="52" width="8"  height="14" fill="#111" />
    {/* paws */}
    <rect x="8"  y="68" width="20" height="8"  fill="#111" />
    <rect x="36" y="68" width="20" height="8"  fill="#111" />
    {/* toes */}
    <rect x="12" y="72" width="2"  height="4"  fill="#1a1a1a" />
    <rect x="16" y="72" width="2"  height="4"  fill="#1a1a1a" />
    <rect x="20" y="72" width="2"  height="4"  fill="#1a1a1a" />
    <rect x="40" y="72" width="2"  height="4"  fill="#1a1a1a" />
    <rect x="44" y="72" width="2"  height="4"  fill="#1a1a1a" />
    <rect x="48" y="72" width="2"  height="4"  fill="#1a1a1a" />
    {/* tail */}
    <rect x="56" y="52" width="4"  height="16" fill="#111" />
    <rect x="54" y="60" width="6"  height="4"  fill="#111" />
    <rect x="50" y="64" width="8"  height="4"  fill="#111" />
  </svg>
);

// ─── PIXEL ART GHOST CAT ─────────────────────────────────────────────────────
const GhostCat = () => (
  <svg viewBox="0 0 64 82" shapeRendering="crispEdges" style={{ imageRendering: 'pixelated', overflow: 'visible' }}>
    <defs>
      <filter id="pg" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.5" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    {/* ghost body — stacked rects for pixelated roundness */}
    <rect x="16" y="4"  width="32" height="4"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="10" y="8"  width="44" height="4"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="6"  y="12" width="52" height="48" fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    {/* cat ears */}
    <rect x="6"  y="6"  width="8"  height="10" fill="#c0eeff" opacity="0.9"  filter="url(#pg)" />
    <rect x="8"  y="2"  width="6"  height="8"  fill="#c0eeff" opacity="0.9"  filter="url(#pg)" />
    <rect x="50" y="6"  width="8"  height="10" fill="#c0eeff" opacity="0.9"  filter="url(#pg)" />
    <rect x="50" y="2"  width="6"  height="8"  fill="#c0eeff" opacity="0.9"  filter="url(#pg)" />
    {/* inner ears */}
    <rect x="10" y="6"  width="4"  height="6"  fill="#88d8f0" opacity="0.5" />
    <rect x="50" y="6"  width="4"  height="6"  fill="#88d8f0" opacity="0.5" />
    {/* wavy hem — pixel bumps */}
    <rect x="6"  y="58" width="10" height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="24" y="58" width="16" height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="48" y="58" width="10" height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="6"  y="62" width="6"  height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="28" y="62" width="8"  height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="50" y="62" width="8"  height="8"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="14" y="60" width="10" height="4"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    <rect x="40" y="60" width="10" height="4"  fill="#c0eeff" opacity="0.92" filter="url(#pg)" />
    {/* eyes – glowing cyan */}
    <rect x="14" y="28" width="14" height="16" fill="#00d4ff" opacity="0.95" />
    <rect x="36" y="28" width="14" height="16" fill="#00d4ff" opacity="0.95" />
    <rect x="18" y="30" width="6"  height="12" fill="#001a22" />
    <rect x="40" y="30" width="6"  height="12" fill="#001a22" />
    {/* ghostly smile */}
    <rect x="22" y="50" width="4"  height="4"  fill="#88d8f0" opacity="0.7" />
    <rect x="26" y="54" width="12" height="4"  fill="#88d8f0" opacity="0.7" />
    <rect x="38" y="50" width="4"  height="4"  fill="#88d8f0" opacity="0.7" />
  </svg>
);

// ─── PIXEL ATOM ───────────────────────────────────────────────────────────────
const PixelAtom = () => (
  <div className="relative flex items-center justify-center w-12 h-12">
    {/* nucleus — bright pixel */}
    <div
      className="absolute w-3 h-3 z-10"
      style={{
        background: '#00ff66',
        boxShadow: '0 0 0 2px #09090f, 0 0 8px 4px rgba(0,255,102,0.7), 0 0 20px 8px rgba(0,212,255,0.3)',
        imageRendering: 'pixelated',
      }}
    />
    {/* orbit squares (pixels on rings) */}
    {[
      { angle: 0,   r: 20, style: { animation: `px-orbit-a 2.5s linear infinite` } },
      { angle: 120, r: 20, style: { animation: `px-orbit-b 3.5s linear infinite` } },
      { angle: 240, r: 20, style: { animation: `px-orbit-c 4.5s linear infinite` } },
    ].map(({ style }, i) => (
      <div
        key={i}
        className="absolute w-2 h-2"
        style={{
          background: '#00ff66',
          boxShadow: '0 0 4px 2px rgba(0,255,102,0.8)',
          imageRendering: 'pixelated',
          ...style,
        }}
      />
    ))}
    {/* ring hints — dashed via background */}
    {[20, 20, 20].map((r, i) => (
      <div
        key={i}
        className="absolute rounded-full"
        style={{
          width: r * 2, height: r * 2,
          border: '1px dashed rgba(0,255,102,0.15)',
          transform: `rotate(${i * 60}deg)`,
        }}
      />
    ))}
  </div>
);

// ─── PIXEL SMOKE ──────────────────────────────────────────────────────────────
const PixelSmoke = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
    {[
      { size: 8, color: '#00ff88', anim: 'px-smoke-a', delay: '0s'    },
      { size: 6, color: '#00bb66', anim: 'px-smoke-b', delay: '0.5s'  },
      { size: 8, color: '#00ff88', anim: 'px-smoke-c', delay: '1s'    },
      { size: 4, color: '#00dd77', anim: 'px-smoke-a', delay: '1.5s'  },
    ].map(({ size, color, anim, delay }, i) => (
      <div
        key={i}
        className="absolute"
        style={{
          width: size, height: size,
          background: color,
          opacity: 0.7,
          imageRendering: 'pixelated',
          left: `calc(50% + ${[-8, 6, -2, 10][i]}px)`,
          animation: `${anim} 3s ease-out ${delay} infinite`,
        }}
      />
    ))}
  </div>
);

// ─── MAIN ─────────────────────────────────────────────────────────────────────
const SchrodingerCat = () => {
  const [observed,   setObserved]   = useState(false);
  const [catState,   setCatState]   = useState(null);
  const [visible,    setVisible]    = useState(true);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleDone, setBubbleDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowBubble(true), 60000);
    return () => clearTimeout(t);
  }, []);

  const observe = () => {
    setObserved(true);
    if (!catState) setCatState(Math.random() > 0.5 ? 'alive' : 'dead');
  };
  const unobserve = () => {
    setObserved(false);
    setTimeout(() => setCatState(null), 400);
  };

  const showSpeech = observed || (showBubble && !bubbleDone);

  if (!visible) return (
    <button
      onClick={() => setVisible(true)}
      className="fixed bottom-8 right-0 z-50 flex items-center justify-center p-3 pl-4"
      style={{
        background: G.bg2,
        border: `2px solid ${G.border}`,
        borderRight: 'none',
        boxShadow: '-4px 4px 0 0 rgba(0,0,0,0.7)',
        color: G.dim,
      }}
      title="Restore"
    >
      <RotateCcw size={15} />
    </button>
  );

  return (
    <div className="fixed bottom-12 right-12 z-50" style={{ perspective: '1000px' }}>
      <style>{`
        @keyframes px-orbit-a {
          0%   { transform: translate(0px, -20px); }
          25%  { transform: translate(20px, 0px); }
          50%  { transform: translate(0px, 20px); }
          75%  { transform: translate(-20px, 0px); }
          100% { transform: translate(0px, -20px); }
        }
        @keyframes px-orbit-b {
          0%   { transform: translate(17px, 10px); }
          25%  { transform: translate(-10px, 17px); }
          50%  { transform: translate(-17px, -10px); }
          75%  { transform: translate(10px, -17px); }
          100% { transform: translate(17px, 10px); }
        }
        @keyframes px-orbit-c {
          0%   { transform: translate(-17px, 10px); }
          25%  { transform: translate(10px, 17px); }
          50%  { transform: translate(17px, -10px); }
          75%  { transform: translate(-10px, -17px); }
          100% { transform: translate(-17px, 10px); }
        }
        @keyframes cat-pixel-in {
          0%   { transform: translate3d(0, 48px, 4px) scale(0.6); opacity: 0; }
          60%  { transform: translate3d(0, -38px, 18px) scale(1.04); opacity: 1; }
          80%  { transform: translate3d(0, -32px, 16px) scale(0.98); }
          100% { transform: translate3d(0, -35px, 17px) scale(1); }
        }
        @keyframes ghost-pixel-rise {
          0%   { transform: translate3d(0, 28px, 4px) scale(0.7); opacity: 0; }
          20%  { opacity: 0.9; transform: translate3d(0, -28px, 14px) scale(1); }
          55%  { transform: translate3d(0, -72px, 22px) scale(1.05); opacity: 0.7; }
          80%  { transform: translate3d(0,-108px, 30px) scale(1.1);  opacity: 0.3; }
          100% { transform: translate3d(0,-132px, 36px) scale(1.15); opacity: 0; }
        }
        @keyframes atom-pulse {
          0%,100% { opacity: 0.85; }
          50%     { opacity: 0.55; }
        }
        @keyframes px-smoke-a {
          0%   { opacity:0; transform: translate(0px, 0px) scale(1); }
          30%  { opacity:0.7; }
          100% { opacity:0; transform: translate(-10px, -60px) scale(2); }
        }
        @keyframes px-smoke-b {
          0%   { opacity:0; transform: translate(0px, 0px) scale(1); }
          35%  { opacity:0.6; }
          100% { opacity:0; transform: translate(12px, -50px) scale(1.8); }
        }
        @keyframes px-smoke-c {
          0%   { opacity:0; transform: translate(0px, 0px) scale(1); }
          20%  { opacity:0.8; }
          100% { opacity:0; transform: translate(2px, -68px) scale(2.5); }
        }
        @keyframes bubble-pixel-in {
          from { opacity:0; transform: scaleY(0.8) translateY(4px); }
          to   { opacity:1; transform: scaleY(1)   translateY(0); }
        }
      `}</style>

      <div className="relative w-24 h-24">

        {/* ── CLOSE ──────────────────────────────────────────────────────── */}
        <button
          onClick={() => setVisible(false)}
          className="absolute -top-6 -right-8 z-[60] flex items-center justify-center w-5 h-5 cursor-pointer transition-colors duration-100"
          style={{ background: G.bg2, border: `2px solid ${G.border}`, color: G.dim }}
          onMouseEnter={e => { e.currentTarget.style.background = G.red;  e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = G.bg2;  e.currentTarget.style.color = G.dim; }}
          title="Hide"
        >
          <X size={10} strokeWidth={2.5} />
        </button>

        {/* ── SPEECH BUBBLE — top-left of box ───────────────────────────── */}
        {showSpeech && (
          <div
            key={observed ? 'obs' : 'idle'}
            className="absolute z-50 whitespace-nowrap"
            style={{
              right: '100%',
              top: '-8px',
              marginRight: '14px',
              padding: '12px 16px',
              fontFamily: PX,
              fontSize: '9px',
              lineHeight: 2.2,
              color: G.bright,
              background: G.bg2,
              border: `2px solid ${G.border}`,
              boxShadow: `4px 4px 0 0 rgba(0,0,0,0.9)`,
              animation: `bubble-pixel-in 150ms ${EASE_OUT} both`,
            }}
          >
            {/* right-pointing pixel arrow */}
            <div style={{ position:'absolute', right:'-9px', top:'16px', width:0, height:0, borderTop:'7px solid transparent', borderBottom:'7px solid transparent', borderLeft:`8px solid ${G.border}` }} />
            <div style={{ position:'absolute', right:'-6px', top:'17px', width:0, height:0, borderTop:'6px solid transparent', borderBottom:'6px solid transparent', borderLeft:`7px solid ${G.bg2}` }} />

            {observed ? (
              catState === 'alive'
                ? <span>■ <span style={{ color: G.primary }}>|alive⟩</span></span>
                : <span>■ <span style={{ color: G.amber   }}>|dead⟩</span></span>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setBubbleDone(true)}
                  className="absolute -top-3.5 -left-3.5 w-4 h-4 flex items-center justify-center"
                  style={{ background: G.dim, color: G.bright, border: `1px solid ${G.border}` }}
                >
                  <X size={8} strokeWidth={3} />
                </button>
                <span style={{ color: G.primary }}>Ψ</span>{' '}={' '}
                a<span style={{ color: G.primary }}>|■⟩</span>{' + '}
                b<span style={{ color: G.amber }}>|○⟩</span>
              </div>
            )}
          </div>
        )}

        {/* ── HITBOX ─────────────────────────────────────────────────────── */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 z-50 cursor-crosshair"
          onMouseEnter={observe}
          onMouseLeave={unobserve}
        />

        {/* ── 3D BOX ─────────────────────────────────────────────────────── */}
        <div
          className="w-full h-full pointer-events-none"
          style={{
            transformStyle: 'preserve-3d',
            transition: `transform 550ms ${EASE_OUT}`,
            transform: observed
              ? 'rotateX(-20deg) rotateY(-36deg) scale(1.14) translateY(8px)'
              : 'rotateX(-20deg) rotateY(-36deg) scale(1)',
          }}
        >

          {/* ── CONTENT INSIDE ─────────────────────────────────────────── */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'translateZ(2px)' }}>

            {/* Atom */}
            <div className="absolute" style={{
              opacity: observed ? 0 : 1,
              transform: observed ? 'scale(0.88)' : 'scale(1)',
              filter: observed ? 'blur(2px)' : 'blur(0)',
              transition: `opacity 220ms ${EASE_OUT}, transform 220ms ${EASE_OUT}, filter 220ms ${EASE_OUT}`,
              animation: !observed ? `atom-pulse 2.5s ${EASE_IN_OUT} infinite` : 'none',
            }}>
              <PixelAtom />
            </div>

            {/* Alive cat */}
            {observed && catState === 'alive' && (
              <div className="absolute w-24 h-24"
                style={{ animation: `cat-pixel-in 500ms cubic-bezier(0.34,1.56,0.64,1) forwards` }}>
                <AliveCat />
              </div>
            )}

            {/* Ghost cat */}
            {observed && catState === 'dead' && (
              <>
                <div className="absolute inset-0 z-20"
                  style={{ animation: `ghost-pixel-rise 3.8s ${EASE_OUT} infinite` }}>
                  <PixelSmoke />
                </div>
                <div className="absolute w-28 h-28 z-30"
                  style={{ animation: `ghost-pixel-rise 3.8s ${EASE_OUT} infinite` }}>
                  <GhostCat />
                </div>
              </>
            )}
          </div>

          {/* ── BOX FACES ──────────────────────────────────────────────── */}

          {/* FRONT — pixel art wooden crate */}
          <div
            className="absolute w-24 h-24 flex flex-col items-center justify-center"
            style={{
              transform: 'translateZ(48px)',
              background: '#4a3520',
              border: '2px solid #2a1808',
              backgroundImage: [
                'repeating-linear-gradient(0deg, transparent 0px, transparent 14px, rgba(0,0,0,0.25) 14px, rgba(0,0,0,0.25) 16px)',
                'repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(0,0,0,0.25) 14px, rgba(0,0,0,0.25) 16px)',
              ].join(', '),
            }}
          >
            {/* tape strip top */}
            <div className="absolute top-0 left-0 right-0 h-2"
              style={{ background: 'rgba(255,240,160,0.45)', borderBottom: '1px solid rgba(200,160,60,0.3)' }} />
            {/* label */}
            <div className="flex flex-col items-center gap-0.5 px-1 py-1"
              style={{ background: '#1e1208', border: '1px solid #3a2010', width: '80%' }}>
              <span style={{ fontFamily: PX, fontSize: '5px', color: '#d4a060', letterSpacing: '0.05em', lineHeight: 1.6 }}>
                SCHRÖDINGER'S
              </span>
              <div style={{ width: '100%', height: '1px', background: '#3a2010' }} />
              <span style={{ fontFamily: PX, fontSize: '5px', color: '#d4a060', letterSpacing: '0.12em', lineHeight: 1.6 }}>
                C A T
              </span>
            </div>
            {/* hazard pixel */}
            <span className="absolute bottom-1.5 right-2" style={{ fontSize: '8px', opacity: 0.35 }}>⚛</span>
          </div>

          {/* BACK */}
          <div className="absolute w-24 h-24" style={{
            transform: 'rotateY(180deg) translateZ(48px)',
            background: '#2a1808', border: '2px solid #1a0e04',
          }} />

          {/* LEFT */}
          <div className="absolute w-24 h-24" style={{
            transform: 'rotateY(90deg) translateZ(48px)',
            background: '#3a2810',
            border: '2px solid #2a1808',
            backgroundImage: 'repeating-linear-gradient(0deg, transparent 0px, transparent 14px, rgba(0,0,0,0.2) 14px, rgba(0,0,0,0.2) 16px)',
          }} />

          {/* RIGHT */}
          <div className="absolute w-24 h-24" style={{
            transform: 'rotateY(-90deg) translateZ(48px)',
            background: '#221508', border: '2px solid #1a0e04',
          }} />

          {/* BOTTOM */}
          <div className="absolute w-24 h-24" style={{
            transform: 'rotateX(-90deg) translateZ(48px)',
            background: '#120a04', border: '2px solid #0a0602',
          }} />

          {/* ── LIDS ─────────────────────────────────────────────────── */}
          <div
            className="absolute top-0 left-0 w-12 h-24 origin-left z-20"
            style={{
              transition: `transform 480ms ${EASE_OUT}`,
              transform: observed
                ? 'translateY(-48px) rotateX(90deg) rotateY(-148deg)'
                : 'translateY(-48px) rotateX(90deg) rotateY(0deg)',
              background: '#5a4028',
              border: '2px solid #3a2810',
              backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(0,0,0,0.2) 14px, rgba(0,0,0,0.2) 16px)',
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-2"
              style={{ background: 'rgba(255,240,160,0.4)', borderTop: '1px solid rgba(200,160,60,0.3)' }} />
            <div className="absolute right-0 inset-y-0 w-px" style={{ background: '#3a2810' }} />
          </div>

          <div
            className="absolute top-0 right-0 w-12 h-24 origin-right z-20"
            style={{
              transition: `transform 480ms ${EASE_OUT}`,
              transitionDelay: observed ? '40ms' : '0ms',
              transform: observed
                ? 'translateY(-48px) rotateX(90deg) rotateY(148deg)'
                : 'translateY(-48px) rotateX(90deg) rotateY(0deg)',
              background: '#523a22',
              border: '2px solid #3a2810',
              backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(0,0,0,0.2) 14px, rgba(0,0,0,0.2) 16px)',
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 h-2"
              style={{ background: 'rgba(255,240,160,0.4)', borderTop: '1px solid rgba(200,160,60,0.3)' }} />
            <div className="absolute left-0 inset-y-0 w-px" style={{ background: '#3a2810' }} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SchrodingerCat;
