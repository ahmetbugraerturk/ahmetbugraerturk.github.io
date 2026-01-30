import React, { useState, useEffect } from 'react';
import { X, RotateCcw } from 'lucide-react';

// --- ATOM COMPONENT ---
const QuantumAtom = () => (
  <div className="relative w-10 h-10 flex items-center justify-center transform-style-3d animate-spin-slow">
    <div className="absolute w-2.5 h-2.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan] z-20"></div>
    <div className="absolute w-full h-full border-[1.5px] border-cyan-500/30 rounded-full animate-orbit-1" style={{ transform: 'rotateX(70deg) rotateY(10deg)' }}>
      <div className="absolute top-0 left-1/2 w-1.5 h-1.5 bg-cyan-300 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_5px_cyan]"></div>
    </div>
    <div className="absolute w-full h-full border-[1.5px] border-cyan-500/30 rounded-full animate-orbit-2" style={{ transform: 'rotateX(70deg) rotateY(70deg)' }}>
      <div className="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-cyan-300 rounded-full -translate-x-1/2 translate-y-1/2 shadow-[0_0_5px_cyan]"></div>
    </div>
    <div className="absolute w-full h-full border-[1.5px] border-cyan-500/30 rounded-full animate-orbit-3" style={{ transform: 'rotateX(70deg) rotateY(-50deg)' }}>
      <div className="absolute top-1/2 right-0 w-1.5 h-1.5 bg-cyan-300 rounded-full translate-x-1/2 -translate-y-1/2 shadow-[0_0_5px_cyan]"></div>
    </div>
  </div>
);

// --- GREEN SMOKE ---
const GreenSmoke = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
    <div className="absolute w-8 h-8 bg-green-500/30 rounded-full blur-md animate-smoke-1"></div>
    <div className="absolute w-10 h-10 bg-green-400/20 rounded-full blur-xl animate-smoke-2"></div>
    <div className="absolute w-5 h-5 bg-green-600/40 rounded-full blur-sm animate-smoke-3"></div>
  </div>
);

// --- SVG CAT ---
const AnimatedCatSVG = ({ isGhost }) => (
  <svg viewBox="0 0 200 200" className={`w-full h-full ${isGhost ? 'opacity-80' : ''}`} style={{ overflow: 'visible' }}>
    <defs>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <g className="cat-body" style={{ transformOrigin: 'center bottom', animation: isGhost ? 'ghost-float-inner 2s ease-in-out infinite' : 'none' }}>
      <path d="M50,200 L50,100 Q100,80 150,100 L150,200 Z" fill={isGhost ? "#ecfbfdff" : "#171717"} filter={isGhost ? "url(#glow)" : ""} />
      <g style={{ animation: 'head-bob 4s ease-in-out infinite' }}>
        <circle cx="100" cy="80" r="45" fill={isGhost ? "#ecfbfdff" : "#171717"} filter={isGhost ? "url(#glow)" : ""} />
        <path d="M65,55 L50,15 L90,35 Z" fill={isGhost ? "#ecfbfdff" : "#171717"} />
        <path d="M135,55 L150,15 L110,35 Z" fill={isGhost ? "#ecfbfdff" : "#171717"} />
        <ellipse cx="82" cy="75" rx="6" ry="8" fill={isGhost ? "#10a0b9ff" : "#fbbf24"} className="animate-pulse" />
        <ellipse cx="118" cy="75" rx="6" ry="8" fill={isGhost ? "#10a0b9ff" : "#fbbf24"} className="animate-pulse" />
        {!isGhost && (
          <>
            <circle cx="82" cy="75" r="2" fill="#000" />
            <circle cx="118" cy="75" r="2" fill="#000" />
          </>
        )}
        <path d="M95,90 L105,90 L100,98 Z" fill={isGhost ? "#a7e6f3ff" : "#fbbf24"} />
      </g>
      {!isGhost && (
        <>
          <circle cx="60" cy="130" r="12" fill="#171717" />
          <circle cx="140" cy="130" r="12" fill="#171717" />
        </>
      )}
    </g>
  </svg>
);

const SchrodingerCat = () => {
  const [isObserved, setIsObserved] = useState(false);
  const [catState, setCatState] = useState(null);

  // --- STATES ---
  const [isBoxVisible, setIsBoxVisible] = useState(true);
  const [showInitialBubble, setShowInitialBubble] = useState(false);
  const [initialBubbleDismissed, setInitialBubbleDismissed] = useState(false);

  // --- TIMER (1 minute) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInitialBubble(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  const observe = () => {
    setIsObserved(true);
    const outcome = Math.random() > 0.5 ? 'alive' : 'dead';
    setCatState(outcome);
  };

  const stopObserving = () => {
    setIsObserved(false);
    setTimeout(() => setCatState(null), 300);
  };

  const shouldShowBubble = isObserved || (showInitialBubble && !initialBubbleDismissed);

  // --- IF BOX HIDDEN: RESTORE BUTTON ---
  if (!isBoxVisible) {
    return (
      <button
        onClick={() => setIsBoxVisible(true)}
        className="fixed bottom-8 right-0 bg-white text-neutral-900 p-3 pl-4 rounded-l-full shadow-2xl hover:bg-neutral-100 transition-all duration-300 z-[60] group border border-neutral-200"
        title="Restore Box"
      >
        <RotateCcw size={20} className="group-hover:-rotate-180 transition-transform duration-500" />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-16 right-16 z-50 pointer-events-auto"
      style={{ perspective: '800px' }}
    >
      <style>{`
        /* ANIMATIONS */
        @keyframes orbit-1 { from { transform: rotateX(70deg) rotateY(10deg) rotateZ(0deg); } to { transform: rotateX(70deg) rotateY(10deg) rotateZ(360deg); } }
        @keyframes orbit-2 { from { transform: rotateX(70deg) rotateY(70deg) rotateZ(0deg); } to { transform: rotateX(70deg) rotateY(70deg) rotateZ(360deg); } }
        @keyframes orbit-3 { from { transform: rotateX(70deg) rotateY(-50deg) rotateZ(0deg); } to { transform: rotateX(70deg) rotateY(-50deg) rotateZ(360deg); } }
        @keyframes head-bob { 0%, 100% { transform: rotate(0deg) translateY(0); } 50% { transform: rotate(3deg) translateY(2px); } }
        @keyframes ghost-float-inner { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }

        @keyframes cat-peek-up {
          0% { transform: translate3d(0, 30px, 0) scale(0.8); opacity: 0; }
          40% { transform: translate3d(0, -25px, 15px) scale(1); opacity: 1; } 
          100% { transform: translate3d(0, -25px, 15px) scale(1); opacity: 1; } 
        }

        @keyframes ghost-rise {
          0% { transform: translate3d(0, 20px, 0) scale(0.8); opacity: 0; }
          20% { opacity: 1; transform: translate3d(0, -40px, 15px) scale(1); }
          50% { transform: translate3d(0, -80px, 30px) scale(1.1) rotate(-3deg); opacity: 0.8; }
          80% { transform: translate3d(0, -120px, 40px) scale(1.2) rotate(3deg); opacity: 0.5; }
          100% { transform: translate3d(0, -150px, 50px) scale(1.3); opacity: 0; }
        }

        @keyframes smoke-1 { 0% { opacity: 0; transform: translate3d(0,0,0) scale(0.5); } 30% { opacity: 0.6; } 100% { opacity: 0; transform: translate3d(-20px, -150px, 40px) scale(2.5); } }
        @keyframes smoke-2 { 0% { opacity: 0; transform: translate3d(0,0,0) scale(0.5); } 40% { opacity: 0.5; } 100% { opacity: 0; transform: translate3d(20px, -120px, 15px) scale(2); } }
        @keyframes smoke-3 { 0% { opacity: 0; transform: translate3d(0,0,0) scale(0.5); } 20% { opacity: 0.7; } 100% { opacity: 0; transform: translate3d(0px, -160px, 60px) scale(3); } }
      `}</style>

      {/* --- WRAPPER --- */}
      <div className="relative w-16 h-16">

        {/* --- CLOSE BOX BUTTON (Top Right) --- */}
        <button
          onClick={() => setIsBoxVisible(false)}
          className="absolute -top-6 -right-8 w-5 h-5 bg-neutral-200 hover:bg-red-500 hover:text-white text-neutral-600 rounded-full flex items-center justify-center shadow-sm transition-colors duration-200 z-[60] cursor-pointer"
          title="Hide Experiment"
        >
          <X size={12} />
        </button>

        {/* --- SPEECH BUBBLE --- */}
        <div
          className={`
            absolute bottom-full transform -translate-x-1/2 mb-6 
            px-3 py-2 bg-neutral-900 text-white text-[10px] font-mono rounded-xl rounded-br-none shadow-xl border border-neutral-700
            whitespace-nowrap z-50 transition-all duration-300
            ${isObserved ? 'right-1 -translate-y-2' : '-right-2 -translate-y-1'} 
            ${shouldShowBubble ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'}
          `}
        >
          {isObserved ? (
            catState === 'alive' ? "Observation: |alive⟩" : "Observation: |dead⟩"
          ) : (
            <div className="relative">
              {/* Bubble Close X (Top Left)*/}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setInitialBubbleDismissed(true);
                }}
                className="absolute -top-3.5 -left-3.5 bg-neutral-700 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center hover:bg-black transition-colors shadow-sm"
              >
                <X size={8} strokeWidth={3} />
              </button>

              <span>State: Ψ = a|alive⟩ + b|dead⟩</span>
            </div>
          )}
        </div>

        {/* --- HITBOX --- */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 z-50 cursor-help bg-transparent"
          onMouseEnter={observe}
          onMouseLeave={stopObserving}
        ></div>

        {/* --- 3D BOX STRUCTURE --- */}
        <div
          className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-none"
          style={{
            transformStyle: 'preserve-3d',
            transform: isObserved
              ? 'rotateX(-15deg) rotateY(-30deg) scale(1.1) translateY(15px)'
              : 'rotateX(-15deg) rotateY(-30deg) scale(1)'
          }}
        >

          {/* CONTENT */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ transform: 'translateZ(0px)' }}>
            <div className={`transition-all duration-500 absolute ${isObserved ? 'opacity-0 scale-0' : 'opacity-100 scale-100'}`}>
              <QuantumAtom />
            </div>
            {isObserved && catState === 'alive' && (
              <div className="absolute w-16 h-16" style={{ animation: 'cat-peek-up 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards' }}>
                <AnimatedCatSVG isGhost={false} />
              </div>
            )}
            {isObserved && catState === 'dead' && (
              <>
                <div className="absolute inset-0 z-20" style={{ animation: 'ghost-rise 3.5s ease-out infinite' }}><GreenSmoke /></div>
                <div className="absolute w-20 h-20 z-30" style={{ animation: 'ghost-rise 3.5s ease-out infinite' }}><AnimatedCatSVG isGhost={true} /></div>
              </>
            )}
          </div>

          {/* WALLS */}
          <div className="absolute w-16 h-16 bg-white border-[1.5px] border-neutral-900 flex flex-col items-center justify-center shadow-sm text-center p-0.5 backface-hidden" style={{ transform: 'translateZ(32px)' }}>
            <div className="bg-neutral-50 border border-neutral-200 w-full py-1 px-0.5">
              <span className="text-[7px] font-bold font-mono text-neutral-900 block leading-none tracking-tighter">SCHRÖDINGER's</span>
              <span className="text-[7px] font-medium font-mono text-neutral-500 block leading-none tracking-tight mt-0.5">CAT</span>
            </div>
          </div>
          <div className="absolute w-16 h-16 bg-neutral-200 border-[1.5px] border-neutral-400" style={{ transform: 'rotateY(180deg) translateZ(32px)' }}></div>
          <div className="absolute w-16 h-16 bg-neutral-100 border-[1.5px] border-neutral-900" style={{ transform: 'rotateY(90deg) translateZ(32px)' }}></div>
          <div className="absolute w-16 h-16 bg-neutral-300 border-[1.5px] border-neutral-400" style={{ transform: 'rotateY(-90deg) translateZ(32px)' }}></div>
          <div className="absolute w-16 h-16 bg-neutral-800" style={{ transform: 'rotateX(-90deg) translateZ(32px)' }}></div>

          {/* LIDS */}
          <div className="absolute top-0 left-0 w-8 h-16 bg-white border-[1.5px] border-neutral-900 origin-left z-20 flex items-center justify-center transition-all duration-500 ease-out" style={{ transform: isObserved ? 'translateY(-32px) rotateX(90deg) rotateY(-135deg)' : 'translateY(-32px) rotateX(90deg) rotateY(0deg)' }}>
            <div className="absolute right-0 top-0 w-px h-full bg-neutral-200"></div>
          </div>
          <div className="absolute top-0 right-0 w-8 h-16 bg-white border-[1.5px] border-neutral-900 origin-right z-20 transition-all duration-500 ease-out" style={{ transform: isObserved ? 'translateY(-32px) rotateX(90deg) rotateY(135deg)' : 'translateY(-32px) rotateX(90deg) rotateY(0deg)' }}>
            <div className="absolute left-0 top-0 w-px h-full bg-neutral-200"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SchrodingerCat;