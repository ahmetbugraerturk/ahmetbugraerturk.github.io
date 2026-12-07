import { useState, useEffect, useRef } from 'react';

const PX = "'Press Start 2P', monospace";

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
const GROUND_H     = 40;   // 8px green grass + 32px dirt (16×16 @ 2× integer scale)
const GAME_H       = 290;
const GROUND_Y     = GAME_H - GROUND_H; // 250 — Mario feet Y from strip top
const MARIO_W      = 32;
const MARIO_H      = 64;
const MARIO_H_DUCK = 44;   // 22px sprite × 2
const MARIO_INSET  = 4;    // horizontal hitbox inset per side
const BOX_SIZE     = 32;   // 16×16 @ 2×
// Standing Mario head = 250 - 64 = 186 → cluster bottom = 154 → 32px clearance
// Mario on cluster: head = 122 - 64 = 58 → solo bottom = 32 → 26px clearance
const BOX_Y_TOP    = 122;
const SOLO_Y       = 0;
const GRAVITY      = 0.46;
const JUMP_F       = -11.8; // apex ≈ 151px — comfortably reaches cluster (128px) & solo (122px)
const SPEED        = 4;
const CAT_W        = 36;
const CAT_H        = 38;
const GHOST_W      = 30;
const GHOST_H      = 39;

export const MARIO_FIXED_MIN_W = 1256;

// ── BLOCK POSITIONS ───────────────────────────────────────────────────────────
// Main cluster L→R: brick | coin? | brick | cat? | brick
const getBlocks = (w) => {
  const clusterW = BOX_SIZE * 5; // 160px
  let r;

  if (w >= MARIO_FIXED_MIN_W) {
    // Wide desktop: tuck cleanly into the right sky margin beside <main> (912px inner width)
    const mainRight = (w + 912) / 2;
    const rightSky = w - mainRight;
    const margin = Math.min(64, Math.max(8, Math.floor((rightSky - clusterW) / 2)));
    r = w - margin;
  } else if (w >= 768) {
    // Tablet / narrow desktop (inline stage): generous runway on left
    r = Math.min(w - 32, Math.max(clusterW + 180, Math.floor(w * 0.88)));
  } else {
    // Mobile (inline stage + NES touch bar below ground)
    const margin = w < 480 ? 14 : 24;
    r = Math.max(clusterW + 16, w - margin);
  }

  const b2 = r - BOX_SIZE * 3; // center brick of the 5-block cluster
  return {
    b1:   r - BOX_SIZE * 5,
    coin: r - BOX_SIZE * 4,
    b2,
    cat:  r - BOX_SIZE * 2,
    b3:   r - BOX_SIZE,
    solo: b2, // solo coin ? floats directly above center brick
  };
};

// ── SPRITE PATHS ──────────────────────────────────────────────────────────────
const SP = {
  walk:   '/mario-assets/mario-walk.gif',
  stand:  '/mario-assets/mario-stand.png',
  jump:   '/mario-assets/mario-jump.png',
  duck:   '/mario-assets/mario-duck.png',   // 16×22 → 32×44 at 2×
  qbox:   '/mario-assets/qblock.gif',
  hitbox: '/mario-assets/block-hit.png',
  brick:  '/mario-assets/brick.png',
  coin:   '/mario-assets/coin.gif',
  ground: '/mario-assets/ground.png',
};

// ── MARIO SPRITE (all 4 poses mounted to avoid network re-fetch / ERR_ABORTED flicker)
const MARIO_POSES = [
  { key: 'stand', src: SP.stand, h: MARIO_H },
  { key: 'walk',  src: SP.walk,  h: MARIO_H },
  { key: 'jump',  src: SP.jump,  h: MARIO_H },
  { key: 'duck',  src: SP.duck,  h: MARIO_H_DUCK },
];

const MarioSprite = ({ moving, jumping, ducking, facing }) => {
  const activeKey = jumping ? 'jump' : ducking ? 'duck' : moving ? 'walk' : 'stand';
  const flip = facing === 'left' ? 'scaleX(-1)' : 'none';
  return (
    <>
      {MARIO_POSES.map(({ key, src, h }) => (
        <img
          key={key}
          src={src}
          alt=""
          width={MARIO_W}
          height={h}
          draggable={false}
          style={{
            imageRendering: 'pixelated',
            display: activeKey === key ? 'block' : 'none',
            transform: flip,
          }}
        />
      ))}
    </>
  );
};

// ── ALIVE CAT (SVG pixel art, orange tabby, facing left with tail on right) ───
const AliveCat = ({ frame = 0, facing = 'left' }) => {
  const O = '#E88C00', D = '#9F5500', W = 'white', G = '#111', P = '#FF9090';
  const p = 3;
  return (
    <svg viewBox={`0 0 ${12 * p} ${13 * p}`} width={CAT_W} height={CAT_H}
      shapeRendering="crispEdges"
      style={{
        imageRendering: 'pixelated',
        display: 'block',
        transform: facing === 'right' ? 'scaleX(-1)' : 'none',
      }}>
      <rect x={p}      y={0}     width={2 * p}  height={2 * p} fill={O}/>
      <rect x={2 * p}  y={p}     width={p}      height={p}     fill={P}/>
      <rect x={8 * p}  y={0}     width={2 * p}  height={2 * p} fill={O}/>
      <rect x={9 * p}  y={p}     width={p}      height={p}     fill={P}/>
      <rect x={p}      y={2 * p} width={10 * p} height={p}     fill={O}/>
      <rect x={0}      y={3 * p} width={12 * p} height={4 * p} fill={O}/>
      <rect x={p}      y={7 * p} width={10 * p} height={p}     fill={O}/>
      {/* Eyes — both pupils aligned left */}
      <rect x={2 * p}  y={3 * p} width={2 * p}  height={2 * p} fill={W}/>
      <rect x={8 * p}  y={3 * p} width={2 * p}  height={2 * p} fill={W}/>
      <rect x={2 * p}  y={3 * p} width={p}      height={p}     fill={G}/>
      <rect x={8 * p}  y={3 * p} width={p}      height={p}     fill={G}/>
      <rect x={5 * p}  y={6 * p} width={2 * p}  height={p}     fill={P}/>
      <rect x={4 * p}  y={2 * p} width={p}      height={5 * p} fill={D} opacity="0.4"/>
      <rect x={7 * p}  y={2 * p} width={p}      height={5 * p} fill={D} opacity="0.4"/>
      <rect x={2 * p}  y={8 * p} width={8 * p}  height={4 * p} fill={O}/>
      <rect x={3 * p}  y={8 * p} width={p}      height={4 * p} fill={D} opacity="0.38"/>
      <rect x={8 * p}  y={8 * p} width={p}      height={4 * p} fill={D} opacity="0.38"/>
      <rect x={10 * p} y={8 * p} width={2 * p}  height={p}     fill={O}/>
      <rect x={11 * p} y={7 * p} width={p}      height={2 * p} fill={O}/>
      {frame === 0 ? <>
        <rect x={2 * p} y={12 * p} width={2 * p} height={p} fill={O}/>
        <rect x={8 * p} y={12 * p} width={2 * p} height={p} fill={O}/>
      </> : <>
        <rect x={2 * p} y={11 * p} width={2 * p} height={2 * p} fill={O}/>
        <rect x={5 * p} y={12 * p} width={2 * p} height={p}     fill={O}/>
        <rect x={8 * p} y={12 * p} width={2 * p} height={p}     fill={O}/>
      </>}
    </svg>
  );
};

// ── DEAD CAT GHOST ─────────────────────────────────────────────────────────────
const DeadGhost = () => {
  const G = '#b8f0ff', B = '#111';
  const p = 3;
  return (
    <svg viewBox={`0 0 ${10 * p} ${13 * p}`} width={GHOST_W} height={GHOST_H}
      shapeRendering="crispEdges" style={{ imageRendering: 'pixelated', display: 'block' }}>
      <rect x={0}     y={0}     width={p}      height={2 * p} fill={G}/>
      <rect x={9 * p} y={0}     width={p}      height={2 * p} fill={G}/>
      <rect x={p}     y={0}     width={8 * p}  height={p}     fill={G}/>
      <rect x={0}     y={p}     width={10 * p} height={7 * p} fill={G}/>
      <rect x={p}     y={2 * p} width={3 * p}  height={p}     fill={B}/>
      <rect x={p}     y={4 * p} width={3 * p}  height={p}     fill={B}/>
      <rect x={p}     y={3 * p} width={p}      height={p}     fill={B}/>
      <rect x={3 * p} y={3 * p} width={p}      height={p}     fill={B}/>
      <rect x={6 * p} y={2 * p} width={3 * p}  height={p}     fill={B}/>
      <rect x={6 * p} y={4 * p} width={3 * p}  height={p}     fill={B}/>
      <rect x={6 * p} y={3 * p} width={p}      height={p}     fill={B}/>
      <rect x={8 * p} y={3 * p} width={p}      height={p}     fill={B}/>
      <rect x={3 * p} y={6 * p} width={4 * p}  height={p}     fill={B}/>
      <rect x={2 * p} y={5 * p} width={p}      height={p}     fill={B}/>
      <rect x={7 * p} y={5 * p} width={p}      height={p}     fill={B}/>
      <rect x={0}     y={8 * p} width={3 * p}  height={4 * p} fill={G}/>
      <rect x={4 * p} y={8 * p} width={2 * p}  height={4 * p} fill={G}/>
      <rect x={7 * p} y={8 * p} width={3 * p}  height={4 * p} fill={G}/>
      <rect x={3 * p} y={9 * p} width={p}      height={3 * p} fill={G}/>
      <rect x={6 * p} y={9 * p} width={p}      height={3 * p} fill={G}/>
    </svg>
  );
};

// ── INTERACTIVE KEY CAP & DISPLAY ─────────────────────────────────────────────
// Symmetric 7×7 pixel arrow rotated 0/90/180/270deg so all 4 directions are 100% identical in size
const PixelArrow = ({ dir = 'up', size = 10 }) => {
  const rot = dir === 'right' ? 90 : dir === 'down' ? 180 : dir === 'left' ? 270 : 0;
  return (
    <svg
      viewBox="0 0 7 7"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{
        display: 'block',
        imageRendering: 'pixelated',
        transform: `rotate(${rot}deg)`,
        flexShrink: 0,
      }}
    >
      <rect x="3" y="0" width="1" height="1" fill="currentColor" />
      <rect x="2" y="1" width="3" height="1" fill="currentColor" />
      <rect x="1" y="2" width="5" height="1" fill="currentColor" />
      <rect x="0" y="3" width="7" height="1" fill="currentColor" />
      <rect x="2" y="4" width="3" height="3" fill="currentColor" />
    </svg>
  );
};

const KeyCap = ({ ariaLabel, dir, text, active, bind, size = 24, wide = false }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    {...bind}
    style={{
      boxSizing: 'border-box',
      width: wide ? 'auto' : size,
      minWidth: wide ? 86 : size,
      height: size,
      padding: wide ? '0 12px' : 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: wide ? 6 : 0,
      fontFamily: PX,
      fontSize: '8px',
      background: active ? '#F8C300' : 'rgba(0,0,60,0.82)',
      color: active ? '#000' : 'rgba(255,255,255,0.75)',
      border: `2px solid ${active ? '#8B5E00' : 'rgba(248,195,0,0.45)'}`,
      boxShadow: active ? '0 0 10px rgba(248,195,0,0.85)' : '2px 2px 0 #000',
      transition: 'background 0.04s, box-shadow 0.04s',
      cursor: 'pointer',
      touchAction: 'none',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      WebkitTouchCallout: 'none',
    }}
  >
    {text && <span>{text}</span>}
    {dir && <PixelArrow dir={dir} size={size >= 34 ? 14 : 9} />}
  </button>
);

const KeyDisplay = ({ keys, bindKey }) => {
  const up    = !!(keys?.ArrowUp    || keys?.w || keys?.W || keys?.[' ']);
  const left  = !!(keys?.ArrowLeft  || keys?.a || keys?.A);
  const down  = !!(keys?.ArrowDown  || keys?.s || keys?.S);
  const right = !!(keys?.ArrowRight || keys?.d || keys?.D);
  return (
    <div style={{
      position: 'absolute', left: 24, top: GROUND_Y - 58, zIndex: 55, pointerEvents: 'auto',
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
        <KeyCap ariaLabel="Jump" dir="up" active={up} bind={bindKey('ArrowUp')} />
      </div>
      <div style={{ display: 'flex', gap: 2 }}>
        <KeyCap ariaLabel="Move left"  dir="left"  active={left}  bind={bindKey('ArrowLeft')} />
        <KeyCap ariaLabel="Duck"       dir="down"  active={down}  bind={bindKey('ArrowDown')} />
        <KeyCap ariaLabel="Move right" dir="right" active={right} bind={bindKey('ArrowRight')} />
      </div>
    </div>
  );
};

// Retro NES-style touch controller bar rendered below the ground on mobile (< 768px)
const MobileTouchControls = ({ keys, bindKey }) => {
  const up    = !!(keys?.ArrowUp    || keys?.w || keys?.W || keys?.[' ']);
  const left  = !!(keys?.ArrowLeft  || keys?.a || keys?.A);
  const down  = !!(keys?.ArrowDown  || keys?.s || keys?.S);
  const right = !!(keys?.ArrowRight || keys?.d || keys?.D);
  return (
    <div style={{
      background: '#000055',
      borderTop: '3px solid #F8C300',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      touchAction: 'none',
      userSelect: 'none',
    }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <KeyCap ariaLabel="Move left"  dir="left"  active={left}  bind={bindKey('ArrowLeft')}  size={40} />
        <KeyCap ariaLabel="Duck"       dir="down"  active={down}  bind={bindKey('ArrowDown')}  size={40} />
        <KeyCap ariaLabel="Move right" dir="right" active={right} bind={bindKey('ArrowRight')} size={40} />
      </div>
      <KeyCap ariaLabel="Jump" text="JUMP" dir="up" active={up} bind={bindKey('ArrowUp')} size={40} wide />
    </div>
  );
};

// ── COIN POP ──────────────────────────────────────────────────────────────────
const CoinPop = ({ x, y, age }) => (
  <div style={{
    position: 'absolute', left: x, top: y - age * 2.5,
    zIndex: 57, opacity: Math.max(0, 1 - age / 28), pointerEvents: 'none',
  }}>
    <img src={SP.coin} alt="" width="20" height="28"
      style={{ imageRendering: 'pixelated', display: 'block' }} draggable={false} />
  </div>
);

// ── BLOCK COMPONENT ───────────────────────────────────────────────────────────
const Block = ({ x, y = BOX_Y_TOP, offset = 0, src }) => (
  <div style={{ position: 'absolute', left: x, top: y + offset, zIndex: 52, pointerEvents: 'none' }}>
    <img src={src} alt="" width={BOX_SIZE} height={BOX_SIZE} draggable={false}
      style={{ imageRendering: 'pixelated', display: 'block' }} />
  </div>
);

// ── HELPERS ───────────────────────────────────────────────────────────────────
const bounceOffset = (t) => (t > 0 ? Math.round(Math.sin((t / 18) * Math.PI) * -12) : 0);

// ── MAIN ─────────────────────────────────────────────────────────────────────
const MarioGame = ({ bottomOffset = 0, paused = false }) => {
  const initialW = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const [gameW, setGameW] = useState(initialW);
  const gameWRef  = useRef(gameW);
  const pausedRef = useRef(paused);

  useEffect(() => {
    // Preload all block/coin/ground sprites so rapid hits never trigger aborted fetches or flicker
    Object.values(SP).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const upd = () => {
      gameWRef.current = window.innerWidth;
      setGameW(window.innerWidth);
    };
    window.addEventListener('resize', upd);
    return () => window.removeEventListener('resize', upd);
  }, []);

  const startX = initialW < 768 ? 24 : 136;

  const gRef = useRef({
    x: startX, y: GROUND_Y, vx: 0, vy: 0,
    onGround: true, facing: 'right', moving: false, jumping: false, ducking: false,
    keys: {}, nextCoinId: 1,
    brickBounce:    [0, 0, 0],
    coinBounce:     0,
    coinHit:        false,
    catBounce:      0,
    catHit:         false,
    catResetTimer:  0,
    soloCoinBounce: 0,
    soloCoinHit:    false,
    cat: null, coins: [],
  });

  useEffect(() => {
    pausedRef.current = paused;
    if (paused) gRef.current.keys = {};
  }, [paused]);

  const [ds, setDs] = useState({
    x: startX, y: GROUND_Y, moving: false, jumping: false, ducking: false, facing: 'right',
    brickBounce: [0, 0, 0],
    coinBounce: 0, coinHit: false,
    catBounce: 0, catHit: false,
    soloCoinBounce: 0, soloCoinHit: false,
    cat: null, coins: [], keys: {},
  });

  const bindKey = (key) => ({
    onPointerDown: (e) => {
      e.preventDefault();
      if (pausedRef.current) return;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      gRef.current.keys[key] = true;
    },
    onPointerUp: (e) => {
      e.preventDefault();
      delete gRef.current.keys[key];
    },
    onPointerCancel: () => {
      delete gRef.current.keys[key];
    },
    onLostPointerCapture: () => {
      delete gRef.current.keys[key];
    },
  });

  useEffect(() => {
    const g = gRef.current;

    const isInteractiveFocus = () => {
      const tag = document.activeElement?.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const onKeyDown = (e) => {
      if (pausedRef.current || isInteractiveFocus()) return;
      g.keys[e.key] = true;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
      } else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON' && document.activeElement?.tagName !== 'A') {
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => {
      delete g.keys[e.key];
    };
    const onBlur = () => {
      g.keys = {};
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);

    let raf;
    let lastTime = performance.now();

    const loop = (now) => {
      // Normalize delta time to 60fps so 120Hz/144Hz monitors run at the exact same speed
      const dt = Math.min(Math.max((now - lastTime) / (1000 / 60), 0.25), 2.5);
      lastTime = now;

      const w = gameWRef.current;
      const blk = getBlocks(w);
      const allBlocks = [
        { id: 'b1',   x: blk.b1,   y: BOX_Y_TOP },
        { id: 'coin', x: blk.coin, y: BOX_Y_TOP },
        { id: 'b2',   x: blk.b2,   y: BOX_Y_TOP },
        { id: 'cat',  x: blk.cat,  y: BOX_Y_TOP },
        { id: 'b3',   x: blk.b3,   y: BOX_Y_TOP },
        { id: 'solo', x: blk.solo, y: SOLO_Y    },
      ];

      // ── Input
      const kUp    = !!(g.keys.ArrowUp    || g.keys.w || g.keys.W || g.keys[' ']);
      const kLeft  = !!(g.keys.ArrowLeft  || g.keys.a || g.keys.A);
      const kDown  = !!(g.keys.ArrowDown  || g.keys.s || g.keys.S);
      const kRight = !!(g.keys.ArrowRight || g.keys.d || g.keys.D);

      g.ducking = !!(kDown && g.onGround);
      if (g.ducking) {
        g.vx *= Math.pow(0.6, dt);
      } else if (kLeft && !kRight) {
        g.vx = -SPEED;
        g.facing = 'left';
      } else if (kRight && !kLeft) {
        g.vx = SPEED;
        g.facing = 'right';
      } else {
        g.vx *= Math.pow(0.72, dt);
      }
      if (Math.abs(g.vx) < 0.05) g.vx = 0;

      if (kUp && g.onGround && !g.ducking) {
        g.vy = JUMP_F;
        g.onGround = false;
        g.jumping = true;
      }
      g.moving = Math.abs(g.vx) > 0.3 && g.onGround && !g.ducking;

      const marioH = g.ducking ? MARIO_H_DUCK : MARIO_H;

      // ── Horizontal movement & side collisions
      g.x += g.vx * dt;
      g.x = Math.max(0, Math.min(w - MARIO_W, g.x));

      const marioTopX = g.y - marioH;
      for (const b of allBlocks) {
        if (marioTopX + 4 < b.y + BOX_SIZE && g.y - 4 > b.y) {
          const mL = g.x + MARIO_INSET;
          const mR = g.x + MARIO_W - MARIO_INSET;
          if (mR > b.x && mL < b.x + BOX_SIZE) {
            if (g.vx > 0) {
              g.x = b.x - (MARIO_W - MARIO_INSET);
              g.vx = 0;
            } else if (g.vx < 0) {
              g.x = b.x + BOX_SIZE - MARIO_INSET;
              g.vx = 0;
            }
          }
        }
      }

      // ── Vertical movement & platform / ceiling collisions
      const prevY   = g.y;
      const prevTop = prevY - marioH;
      g.vy += GRAVITY * dt;
      g.y  += g.vy * dt;
      g.onGround = false;

      const mL = g.x + MARIO_INSET;
      const mR = g.x + MARIO_W - MARIO_INSET;

      // Landing on blocks (downward)
      if (g.vy >= 0) {
        for (const b of allBlocks) {
          if (
            mR > b.x + 1 && mL < b.x + BOX_SIZE - 1 &&
            prevY <= b.y + 2 && g.y >= b.y
          ) {
            g.y = b.y;
            g.vy = 0;
            g.onGround = true;
            g.jumping = false;
            break;
          }
        }
      }

      // Landing on ground
      if (g.y >= GROUND_Y) {
        g.y = GROUND_Y;
        g.vy = 0;
        g.onGround = true;
        g.jumping = false;
      }

      // Head bonk against blocks (upward)
      if (g.vy < 0) {
        const curTop = g.y - marioH;
        const marioCenterX = g.x + MARIO_W / 2;
        const hitCandidates = allBlocks.filter(
          (b) =>
            mR > b.x && mL < b.x + BOX_SIZE &&
            prevTop >= b.y + BOX_SIZE - 2 && curTop < b.y + BOX_SIZE
        );

        if (hitCandidates.length > 0) {
          // Pick the block closest to Mario's horizontal center (authentic Mario behavior)
          hitCandidates.sort(
            (a, b) =>
              Math.abs(a.x + BOX_SIZE / 2 - marioCenterX) -
              Math.abs(b.x + BOX_SIZE / 2 - marioCenterX)
          );
          const hit = hitCandidates[0];

          if (hit.id === 'b1') g.brickBounce[0] = 18;
          if (hit.id === 'b2') g.brickBounce[1] = 18;
          if (hit.id === 'b3') g.brickBounce[2] = 18;

          if (hit.id === 'coin' && !g.coinHit) {
            g.coinHit = true;
            g.coinBounce = 18;
            g.coins.push({ id: g.nextCoinId++, x: blk.coin + BOX_SIZE / 2 - 10, y: BOX_Y_TOP - 28, age: 0 });
          }

          if (hit.id === 'solo' && !g.soloCoinHit) {
            g.soloCoinHit = true;
            g.soloCoinBounce = 18;
            g.coins.push({ id: g.nextCoinId++, x: blk.solo + BOX_SIZE / 2 - 10, y: SOLO_Y - 28, age: 0 });
          }

          if (hit.id === 'cat' && !g.catHit) {
            g.catHit = true;
            g.catBounce = 18;
            g.catResetTimer = 0;
            // Wave function collapses 50/50 on observation!
            const alive = Math.random() < 0.5;
            const spawnX = blk.cat + (BOX_SIZE - (alive ? CAT_W : GHOST_W)) / 2;
            g.cat = {
              alive,
              phase: 'emerging',
              x: spawnX,
              baseX: spawnX,
              y: BOX_Y_TOP,
              vx: alive ? -1.8 : 0,
              vy: 0,
              frame: 0,
              age: 0,
              floatAge: 0,
            };
          }

          // Solid ceiling bounce
          g.y  = hit.y + BOX_SIZE + marioH;
          g.vy = 1.5;
        }
      }

      // Show airborne pose whenever Mario walks off a platform
      if (!g.onGround) {
        g.jumping = true;
      }

      // ── Bounce timers decay
      g.brickBounce    = g.brickBounce.map((t) => Math.max(0, t - dt));
      g.coinBounce     = Math.max(0, g.coinBounce - dt);
      g.catBounce      = Math.max(0, g.catBounce - dt);
      g.soloCoinBounce = Math.max(0, g.soloCoinBounce - dt);

      // ── Schrödinger's Cat update
      if (g.cat && g.cat.phase !== 'gone') {
        const c = g.cat;
        c.age += dt;

        if (c.phase === 'emerging') {
          const targetY = c.alive ? BOX_Y_TOP - CAT_H : BOX_Y_TOP - GHOST_H - 4;
          c.y -= 1.6 * dt;
          if (c.y <= targetY) {
            c.y = targetY;
            c.phase = c.alive ? 'walking_top' : 'floating';
          }
        } else if (c.alive) {
          c.frame = Math.floor(c.age / 7) % 2;

          if (c.phase === 'walking_top') {
            c.x += c.vx * dt;
            c.y = BOX_Y_TOP - CAT_H;
            // Walk left across b2 → coin → b1, then drop cleanly off the left edge of b1
            if (c.x + CAT_W - 6 < blk.b1) {
              c.phase = 'falling';
              c.vy = 0;
            }
          } else if (c.phase === 'falling') {
            c.x += c.vx * dt;
            c.vy += 0.36 * dt;
            c.y += c.vy * dt;
            if (c.y + CAT_H >= GROUND_Y) {
              c.y = GROUND_Y - CAT_H;
              c.vy = 0;
              c.phase = 'walking';
            }
          } else if (c.phase === 'walking') {
            c.x += c.vx * dt;
            c.y = GROUND_Y - CAT_H;
            if (c.x < -CAT_W - 40 || c.x > w + 40) {
              c.phase = 'gone';
            }
          }
        } else {
          // Dead ghost: gently floats upward with a sinusoidal drift and fades away
          c.floatAge += dt;
          c.y -= 0.6 * dt;
          c.x = c.baseX + Math.sin(c.floatAge * 0.08) * 18;
          if (c.floatAge > 170) {
            c.phase = 'gone';
          }
        }
      } else if (g.catHit && (!g.cat || g.cat.phase === 'gone')) {
        // Once unobserved again, Schrödinger's box returns to superposition so you can re-test it!
        g.catResetTimer += dt;
        if (g.catResetTimer >= 75) {
          g.catHit = false;
          g.cat = null;
          g.catResetTimer = 0;
        }
      }

      // ── Coins decay
      g.coins = g.coins
        .map((c) => ({ ...c, age: c.age + dt }))
        .filter((c) => c.age < 30);

      setDs({
        x: g.x, y: g.y,
        moving: g.moving, jumping: g.jumping, ducking: g.ducking, facing: g.facing,
        brickBounce: [...g.brickBounce],
        coinBounce: g.coinBounce, coinHit: g.coinHit,
        catBounce: g.catBounce, catHit: g.catHit,
        soloCoinBounce: g.soloCoinBounce, soloCoinHit: g.soloCoinHit,
        cat: g.cat ? { ...g.cat } : null,
        coins: [...g.coins],
        keys: { ...g.keys },
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  const blk = getBlocks(gameW);
  const isFixed  = gameW >= MARIO_FIXED_MIN_W;
  const isMobile = gameW < 768;

  const cat = ds.cat;
  const catOpacity =
    cat && !cat.alive
      ? cat.phase === 'emerging'
        ? 0.9
        : Math.max(0, 1 - cat.floatAge / 170)
      : 1;
  const catClipBottom =
    cat && cat.phase === 'emerging'
      ? Math.max(0, cat.y + (cat.alive ? CAT_H : GHOST_H) - BOX_Y_TOP)
      : 0;
  const showCatLabel =
    cat &&
    cat.phase !== 'gone' &&
    cat.phase !== 'emerging';

  const stageStyle = isFixed
    ? {
        position: 'fixed',
        bottom: bottomOffset,
        left: 0,
        right: 0,
        height: GAME_H,
        zIndex: 200,
        overflow: 'visible',
        pointerEvents: 'none',
      }
    : {
        position: 'relative',
        width: '100%',
        height: GAME_H,
        zIndex: 20,
        overflowX: 'clip',
        overflowY: 'visible',
        paddingTop: 32,
        boxSizing: 'content-box',
      };

  const stageContent = (
    <div style={{
      position: 'relative',
      width: '100%',
      height: GAME_H,
      overflow: 'visible',
    }}>
      {/* ── BLOCKS ── */}
      {/* Brick 1 */}
      <Block x={blk.b1}   offset={bounceOffset(ds.brickBounce[0])} src={SP.brick} />
      {/* Coin ? */}
      <Block x={blk.coin} offset={bounceOffset(ds.coinBounce)}     src={ds.coinHit ? SP.hitbox : SP.qbox} />
      {/* Brick 2 */}
      <Block x={blk.b2}   offset={bounceOffset(ds.brickBounce[1])} src={SP.brick} />
      {/* Cat ? (Schrödinger's Box) */}
      <Block x={blk.cat}  offset={bounceOffset(ds.catBounce)}      src={ds.catHit ? SP.hitbox : SP.qbox} />
      {/* Brick 3 */}
      <Block x={blk.b3}   offset={bounceOffset(ds.brickBounce[2])} src={SP.brick} />

      {/* Solo coin ? block — directly above center brick */}
      <Block x={blk.solo} y={SOLO_Y} offset={bounceOffset(ds.soloCoinBounce)}
        src={ds.soloCoinHit ? SP.hitbox : SP.qbox} />

      {/* Schrödinger's Cat ? label — centered directly under the cat ? block with exact top pointer */}
      {!ds.catHit && (
        <div style={{
          position: 'absolute',
          left: blk.cat + BOX_SIZE / 2,
          top: BOX_Y_TOP + BOX_SIZE + 3,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 52,
          animation: 'label-pulse 2.2s ease-in-out infinite',
        }}>
          <div style={{
            width: 0, height: 0,
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderBottom: '5px solid #F8C300',
          }} />
          <div style={{
            fontFamily: PX, fontSize: '5.5px', lineHeight: 1.6,
            color: '#FFE880',
            background: 'rgba(0, 0, 60, 0.85)',
            border: '1px solid rgba(248, 195, 0, 0.75)',
            boxShadow: '2px 2px 0 #000',
            padding: '3px 6px',
            textAlign: 'center',
            textShadow: '1px 1px 0 #000',
            whiteSpace: 'nowrap',
          }}>
            SCHRÖDINGER&apos;S<br />CAT
          </div>
        </div>
      )}

      {/* ── COIN POPS ── */}
      {ds.coins.map((c) => <CoinPop key={c.id} x={c.x} y={c.y} age={c.age} />)}

      {/* ── CAT / GHOST ── */}
      {cat && cat.phase !== 'gone' && (
        <div style={{
          position: 'absolute',
          left: cat.x,
          top: cat.y,
          zIndex: cat.phase === 'emerging' ? 51 : 53,
          opacity: catOpacity,
          clipPath: catClipBottom > 0 ? `inset(0 0 ${catClipBottom}px 0)` : 'none',
          filter: !cat.alive ? 'drop-shadow(0 0 8px rgba(140,220,255,0.9))' : 'none',
        }}>
          {cat.alive ? <AliveCat frame={cat.frame} facing={cat.vx < 0 ? 'left' : 'right'} /> : <DeadGhost />}
        </div>
      )}
      {showCatLabel && (
        <div style={{
          position: 'absolute',
          left: cat.x + (cat.alive ? CAT_W : GHOST_W) / 2,
          top: cat.y - 22,
          transform: 'translateX(-50%)',
          zIndex: 56,
          opacity: catOpacity,
          fontFamily: PX, fontSize: '6px',
          color: cat.alive ? '#00ff66' : '#ff7777',
          background: 'rgba(0, 0, 50, 0.82)',
          border: `1px solid ${cat.alive ? '#00ff66' : '#ff7777'}`,
          boxShadow: '2px 2px 0 #000',
          padding: '2px 5px',
          textShadow: '1px 1px 0 #000',
          whiteSpace: 'nowrap',
        }}>
          {cat.alive ? '|ALIVE⟩' : '|DEAD⟩'}
        </div>
      )}

      {/* ── MARIO ── */}
      <div style={{
        position: 'absolute',
        left: ds.x,
        top: ds.y - (ds.ducking ? MARIO_H_DUCK : MARIO_H),
        zIndex: 54,
      }}>
        <MarioSprite moving={ds.moving} jumping={ds.jumping} ducking={ds.ducking} facing={ds.facing} />
      </div>

      {/* ── GROUND ── */}
      {/* Green grass strip */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: GROUND_Y, height: 8,
        background: '#3CBB5F', borderTop: '2px solid #6CE08A', zIndex: 50,
      }} />
      {/* Tiled dirt (32×32 = 2× integer pixel scale of 16×16 ground.png) */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: GROUND_Y + 8, height: 32,
        backgroundImage: `url('${SP.ground}')`,
        backgroundRepeat: 'repeat-x',
        backgroundSize: '32px 32px',
        imageRendering: 'pixelated',
        zIndex: 50,
      }} />

      {/* ── DESKTOP / TABLET ARROW KEYS (interactive on click/touch too) ── */}
      {!isMobile && <KeyDisplay keys={ds.keys} bindKey={bindKey} />}
    </div>
  );

  return (
    <>
      <style>{`
        @keyframes label-pulse { 0%,100%{opacity:0.95} 50%{opacity:0.4} }
      `}</style>

      {isFixed ? (
        <div style={stageStyle}>{stageContent}</div>
      ) : (
        <div style={{ position: 'relative', zIndex: 20, width: '100%' }}>
          <div style={stageStyle}>{stageContent}</div>
          {isMobile && <MobileTouchControls keys={ds.keys} bindKey={bindKey} />}
        </div>
      )}
    </>
  );
};

export default MarioGame;
