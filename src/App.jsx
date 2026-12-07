import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Github, Linkedin, Mail, FileText, ExternalLink } from 'lucide-react';
import MarioGame from './MarioGame';
import marioAvatarImg from './assets/mario-me.jpg';
import realPhotoImg from './assets/me.jpeg';

const PX = "'Press Start 2P', monospace";
const VT = "'VT323', monospace";

// Mario palette
const C = {
  sky:    '#5C94FC',
  dark:   '#00007A',
  box:    '#000000',
  gold:   '#F8C300',
  red:    '#E52319',
  green:  '#38B764',
  white:  '#FFFEFE',
  brown:  '#6B3A00',
  border: '#F8C300',
};

// ─── COURSEWORK MODAL ────────────────────────────────────────────────────────
const CourseworkModal = ({ onClose }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(false);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/ahmetbugraerturk/Coursework/main/README.md')
      .then(r => { if (!r.ok) throw new Error(); return r.text(); })
      .then(text => {
        let p = text;
        const m = text.match(/#{1,6}\s+Courses/i);
        if (m) {
          p = text.substring(m.index);
          const after = p.substring(m[0].length);
          const end = after.match(/\n-{3,}/);
          if (end) p = p.substring(0, m[0].length + end.index);
        }
        setContent(p);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" style={{ background: C.sky }}>
      {/* Header */}
      <div className="coursework-header" style={{ background: C.dark, borderBottom: `4px solid ${C.gold}`, padding:'12px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <div style={{ fontFamily:PX, fontSize:'clamp(7px, 2.2vw, 9px)', color:C.gold, textShadow:'2px 2px 0 #000' }}>
          ★ COURSEWORK ★
        </div>
        <button onClick={onClose} style={{ fontFamily:PX, fontSize:'7px', color:'#fff', background:C.red, border:`2px solid ${C.brown}`, padding:'6px 10px', boxShadow:'3px 3px 0 0 #000', cursor:'pointer', flexShrink:0 }}>
          × CLOSE
        </button>
      </div>
      <div className="coursework-body" style={{ flex:1, overflowY:'auto', padding:'24px 32px', maxWidth:900, margin:'0 auto', width:'100%' }}>
        {loading && <div style={{ fontFamily:VT, fontSize:'22px', color:C.white }}>
          LOADING FROM GITHUB... <span style={{ animation:'cursor-blink 1s step-end infinite' }}>█</span>
        </div>}
        {error && <div style={{ fontFamily:PX, fontSize:'8px', color:C.red }}>ERROR: COULD NOT FETCH DATA</div>}
        {!loading && !error && (
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={{
            h1: (p) => <h1 style={{ fontFamily:PX, fontSize:'11px', color:C.gold, marginBottom:20, textShadow:'2px 2px 0 #000', lineHeight:2.5 }}>{p.children}</h1>,
            h2: (p) => <h2 style={{ fontFamily:PX, fontSize:'8px', color:C.white, margin:'20px 0 12px', lineHeight:2.5 }}>{p.children}</h2>,
            p:  (p) => <p  style={{ fontFamily:VT, fontSize:'20px', color:C.white, lineHeight:1.5, marginBottom:10 }}>{p.children}</p>,
            a:  (p) => <a  href={p.href} target="_blank" rel="noopener noreferrer" style={{ fontFamily:VT, fontSize:'20px', color:C.gold }}>{p.children}</a>,
            table: (p) => (
              <div style={{ overflowX:'auto', marginBottom:20, border:`3px solid ${C.gold}`, boxShadow:'4px 4px 0 #000' }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>{p.children}</table>
              </div>
            ),
            thead: (p) => <thead style={{ background:C.dark, borderBottom:`3px solid ${C.gold}` }}>{p.children}</thead>,
            tr:    (p) => <tr    style={{ borderBottom:`1px solid rgba(248,195,0,0.2)` }}>{p.children}</tr>,
            th:    (p) => <th    style={{ fontFamily:PX, fontSize:'6px', color:C.gold, padding:'10px 16px', textAlign:'left', letterSpacing:'0.08em' }}>{p.children}</th>,
            td:    (p) => <td    style={{ fontFamily:VT, fontSize:'19px', color:C.white, padding:'8px 16px', verticalAlign:'top' }}>{p.children}</td>,
          }}>
            {content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  );
};

// ─── BOX (Mario dialogue box style) ─────────────────────────────────────────
const Box = ({ children, style, className = '' }) => (
  <div className={`mario-box ${className}`} style={{
    position: 'relative', zIndex: 2,   // sits above background clouds (zIndex:1)
    background: 'rgba(0,0,80,0.92)',
    border: `4px solid ${C.gold}`,
    boxShadow: '5px 5px 0 0 #000, inset 0 0 0 2px #000022',
    padding: '20px',
    ...style,
  }}>
    {children}
  </div>
);

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
const SHead = ({ icon = '★', label }) => (
  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
    <span style={{ fontFamily:PX, fontSize:'10px', color:C.gold, textShadow:'1px 1px 0 #000' }}>{icon}</span>
    <span style={{ fontFamily:PX, fontSize:'8.5px', color:C.white, textShadow:'1px 1px 0 #000', letterSpacing:'0.06em' }}>{label}</span>
    <div style={{ flex:1, height:2, background:C.gold, opacity:0.3 }} />
  </div>
);

// ─── SOCIAL LINK ─────────────────────────────────────────────────────────────
const SLink = ({ href, icon, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer"
    style={{ display:'flex', alignItems:'center', gap:6, padding:'4px 10px', fontFamily:VT, fontSize:'18px', color:'#ddd', background:'rgba(0,0,0,0.4)', border:`2px solid rgba(248,195,0,0.3)`, boxShadow:'2px 2px 0 #000', textDecoration:'none', transition:'all 0.1s' }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = C.gold; e.currentTarget.style.color = C.gold; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(248,195,0,0.3)'; e.currentTarget.style.color = '#ddd'; }}
  >
    {icon} {label}
  </a>
);

// ─── EXPERIENCE DATA (CV primary source) ─────────────────────────────────────
const EXPERIENCE_ITEMS = [
  {
    id: 'bilgem',
    role: 'Undergraduate Researcher',
    org: 'TÜBİTAK BİLGEM, Quantum Technologies Lab',
    location: 'Gebze, Türkiye',
    period: 'Oct 2026–Present',
    active: true,
    bullets: [
      'Working on heralded single-photon sources based on SPDC using a Thorlabs SPDC810N.',
      'Proposing an experimental collision-model entanglement protocol (with QuEST Group) using heralded single photons encoded in four paths and polarization.',
    ],
  },
  {
    id: 'quest',
    role: 'Undergraduate Researcher',
    org: 'Koç University, QuEST Group',
    location: 'Istanbul, Türkiye',
    period: 'Oct 2026–Present',
    active: true,
    bullets: [
      'Working on genuine multipartite entanglement via collision models in multi-qubit quantum networks with ancilla interaction types (advised by Prof. Özgür E. Müstecaplıoğlu & Dr. Elif Yunt).',
      'Writing QuTiP and custom GPU-accelerated numerical simulations.',
    ],
  },
  {
    id: 'iui',
    role: 'Undergraduate Researcher',
    org: 'Koç University, IUI Lab',
    location: 'Istanbul, Türkiye',
    period: 'Feb 2025–Oct 2026',
    active: false,
    bullets: [
      'Conducted research on cybersickness prediction using EEG and deep learning under Prof. Metin Sezgin.',
      'Preprocessed EEG data in MATLAB/Python and designed PyTorch computer vision models on Linux Slurm HPC clusters.',
      'Coordinated a 50-participant multimodal (EEG/ECG/GSR) study to establish an open benchmark.',
      <>
        Lead author of a survey on cybersickness experimental designs (in proofreading); acknowledged for data processing and model training in an{' '}
        <a
          href="https://doi.org/10.1109/SIU66497.2025.11112301"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: C.gold,
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          IEEE SIU 2025 paper <ExternalLink size={12} />
        </a>.
      </>,
    ],
  },
  {
    id: 'turknet',
    role: 'Product Manager Intern',
    org: 'TurkNet, NOC Tools',
    location: 'Istanbul, Türkiye',
    period: 'Aug–Oct 2026',
    active: false,
    bullets: [
      'Worked on NOC fault-management tooling: IP inventory extraction, alarm integration, and SNMP / REST / SOAP querying analysis.',
    ],
  },
  {
    id: 'beko',
    role: 'Software Engineering Intern',
    org: 'Beko, R&D',
    location: 'Ankara, Türkiye',
    period: 'Jul 2026',
    active: false,
    bullets: [
      'Designed and deployed a self-hosted TTS engine on AWS and Docker to replace Amazon Polly, targeting 21 languages and 24/7 uptime.',
    ],
  },
  {
    id: 'ta',
    role: 'Undergraduate Teaching Assistant',
    org: 'Koç University, College of Engineering',
    location: 'Istanbul, Türkiye',
    period: 'Jan–Jun 2025',
    active: false,
    bullets: [
      'Assisted COMP 100 (Introduction to Computer Science) labs and practical review sessions.',
    ],
  },
];

// ─── INTERACTIVE EXPERIENCE TIMELINE ─────────────────────────────────────────
const ExperienceTimeline = ({ className = '' }) => {
  const [openIds, setOpenIds] = useState(() => new Set(['bilgem', 'quest']));
  const allOpen = openIds.size === EXPERIENCE_ITEMS.length;

  const toggle = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) setOpenIds(new Set());
    else setOpenIds(new Set(EXPERIENCE_ITEMS.map((item) => item.id)));
  };

  return (
    <Box className={className}>
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
        <span style={{ fontFamily:PX, fontSize:'10px', color:C.gold, textShadow:'1px 1px 0 #000' }}>▶</span>
        <span style={{ fontFamily:PX, fontSize:'8.5px', color:C.white, textShadow:'1px 1px 0 #000', letterSpacing:'0.06em' }}>EXPERIENCE</span>
        <div style={{ flex:1, height:2, background:C.gold, opacity:0.3 }} />
        <button
          type="button"
          onClick={toggleAll}
          style={{
            fontFamily:PX, fontSize:'6.5px', color:C.gold,
            background:'rgba(0,0,0,0.45)', border:'1px solid rgba(248,195,0,0.45)',
            padding:'5px 8px', cursor:'pointer', boxShadow:'2px 2px 0 #000',
            whiteSpace:'nowrap',
          }}
        >
          {allOpen ? '− COLLAPSE' : '+ EXPAND ALL'}
        </button>
      </div>

      <div style={{ position:'relative', paddingLeft:22 }}>
        {/* Vertical timeline rail */}
        <div style={{
          position:'absolute', left:5, top:10, bottom:14, width:2,
          background:'rgba(248,195,0,0.35)',
        }} />

        {EXPERIENCE_ITEMS.map((item, idx) => {
          const isOpen = openIds.has(item.id);
          const isLast = idx === EXPERIENCE_ITEMS.length - 1;
          return (
            <div key={item.id} style={{ position:'relative', marginBottom: isLast ? 0 : 12 }}>
              {/* Timeline stage node */}
              <div style={{
                position:'absolute', left:-22, top:8, width:12, height:12,
                background: item.active ? C.green : isOpen ? C.gold : '#000044',
                border:`2px solid ${item.active ? '#aaffcc' : C.gold}`,
                boxShadow: item.active
                  ? '0 0 8px rgba(56,183,100,0.85), 2px 2px 0 #000'
                  : '2px 2px 0 #000',
                transition:'background 0.12s',
              }} />

              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                style={{
                  width:'100%', textAlign:'left', cursor:'pointer',
                  background: isOpen ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.18)',
                  border:`2px solid ${isOpen ? 'rgba(248,195,0,0.55)' : 'rgba(248,195,0,0.18)'}`,
                  padding:'8px 10px',
                  boxShadow: isOpen ? '3px 3px 0 #000' : 'none',
                  transition:'border-color 0.12s, background 0.12s',
                }}
              >
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:8, flexWrap:'wrap' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
                    <span style={{ fontFamily:PX, fontSize:'7.5px', color:C.white, textShadow:'1px 1px 0 #000', lineHeight:1.7 }}>
                      {item.role}
                    </span>
                    {item.active && (
                      <span style={{
                        fontFamily:PX, fontSize:'5.5px', color:'#002210', background:C.green,
                        padding:'2px 5px', border:'1px solid #000',
                      }}>NOW</span>
                    )}
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginLeft:'auto' }}>
                    <span style={{ fontFamily:VT, fontSize:'17px', color:C.gold, whiteSpace:'nowrap' }}>{item.period}</span>
                    <span style={{ fontFamily:PX, fontSize:'7px', color: isOpen ? C.gold : '#88a' }}>
                      {isOpen ? '▼' : '▶'}
                    </span>
                  </div>
                </div>
                <div style={{ fontFamily:VT, fontSize:'17px', color:C.green, lineHeight:1.2, marginTop:2 }}>
                  {item.org} <span style={{ color:'#779', fontSize:'15px' }}>· {item.location}</span>
                </div>
              </button>

              {isOpen && (
                <ul style={{
                  listStyle:'none', margin:'6px 0 2px', padding:'8px 10px 6px 12px',
                  background:'rgba(0,0,30,0.45)',
                  borderLeft:`3px solid ${item.active ? C.green : C.gold}`,
                }}>
                  {item.bullets.map((b, i) => (
                    <li key={i} style={{
                      display:'flex', alignItems:'flex-start', gap:8,
                      fontFamily:VT, fontSize:'18px', color:'#ccd', lineHeight:1.35,
                      marginBottom: i === item.bullets.length - 1 ? 0 : 5,
                    }}>
                      <span style={{ color: item.active ? C.green : C.gold, fontSize:'12px', marginTop:3, flexShrink:0 }}>▪</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </Box>
  );
};

// ─── PROJECT ITEM ────────────────────────────────────────────────────────────
const ProjItem = ({ name, tags, href, bullets }) => (
  <div style={{ marginBottom:16 }}>
    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap', marginBottom:4 }}>
      <a href={href} target="_blank" rel="noopener noreferrer"
        style={{ display:'flex', alignItems:'center', gap:5, fontFamily:PX, fontSize:'7.5px', color:C.green, textShadow:'1px 1px 0 #000', textDecoration:'none', lineHeight:1.6 }}
        onMouseEnter={e => e.currentTarget.style.color = '#fff'}
        onMouseLeave={e => e.currentTarget.style.color = C.green}
      >
        {name} <ExternalLink size={11} />
      </a>
      <span style={{ fontFamily:VT, fontSize:'16px', color:'#889' }}>{tags}</span>
    </div>
    <ul style={{ listStyle:'none', margin:0, padding:0 }}>
      {bullets.map((b, i) => (
        <li key={i} style={{
          display:'flex', alignItems:'flex-start', gap:8,
          fontFamily:VT, fontSize:'18px', color:'#aac', lineHeight:1.35,
          marginBottom: i === bullets.length - 1 ? 0 : 4,
        }}>
          <span style={{ color:C.gold, fontSize:'12px', marginTop:3, flexShrink:0 }}>▪</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  </div>
);

// ─── ENGAGEMENT ITEM ─────────────────────────────────────────────────────────
const EngItem = ({ role, org, period, desc }) => (
  <div style={{ marginBottom:14 }}>
    <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'2px 8px' }}>
      <span style={{ fontFamily:VT, fontSize:'19px', color:C.white }}>■ {role}</span>
      <span style={{ fontFamily:VT, fontSize:'16px', color:C.gold, whiteSpace:'nowrap' }}>{period}</span>
    </div>
    <div style={{ fontFamily:VT, fontSize:'17px', color:C.green, paddingLeft:16 }}>{org}</div>
    {desc && <div style={{ fontFamily:VT, fontSize:'17px', color:'#aac', paddingLeft:16, lineHeight:1.35, marginTop:2 }}>{desc}</div>}
  </div>
);

// ─── SKILL GROUP ─────────────────────────────────────────────────────────────
const SkillGroup = ({ label, items }) => (
  <div style={{ marginBottom:12 }}>
    <div style={{ fontFamily:PX, fontSize:'6.5px', color:C.gold, letterSpacing:'0.08em', marginBottom:6, opacity:0.95 }}>
      {label}
    </div>
    <div>
      {items.map((s) => <Chip key={s} label={s} />)}
    </div>
  </div>
);

// ─── SKILL CHIP ──────────────────────────────────────────────────────────────
const Chip = ({ label }) => (
  <span style={{ display:'inline-block', fontFamily:VT, fontSize:'17px', color:'#ccc', background:'rgba(0,0,0,0.5)', border:`2px solid rgba(248,195,0,0.25)`, padding:'2px 8px', marginRight:6, marginBottom:6, boxShadow:'2px 2px 0 #000' }}>
    {label}
  </span>
);

// ─── SIDE DECORATIONS ────────────────────────────────────────────────────────
const CloudSVG = ({ w = 80 }) => {
  const h = Math.round(w * 0.55);
  return (
    <svg viewBox="0 0 80 44" width={w} height={h} shapeRendering="crispEdges" style={{ imageRendering:'pixelated', display:'block' }}>
      <rect x="16" y="28" width="48" height="16" fill="white" />
      <rect x="8"  y="32" width="64" height="12" fill="white" />
      <rect x="24" y="16" width="16" height="16" fill="white" />
      <rect x="16" y="20" width="32" height="12" fill="white" />
      <rect x="48" y="20" width="16" height="16" fill="white" />
      <rect x="40" y="16" width="24" height="12" fill="white" />
    </svg>
  );
};
const CoinImg = () => (
  <img src="/mario-assets/coin.gif" width="20" height="28" draggable={false}
    style={{ imageRendering:'pixelated', display:'block' }}/>
);

// ─── BACKGROUND CLOUDS (behind personal info boxes, zIndex 1 < Box zIndex 2) ─
const BackgroundClouds = () => (
  <div style={{ position:'fixed', inset:0, zIndex:1, pointerEvents:'none', overflow:'hidden' }}>
    <style>{`
      @keyframes bg-float-a{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
      @keyframes bg-float-b{0%,100%{transform:translateY(-6px)}50%{transform:translateY(6px)}}
      @media(max-width:900px){.bg-cloud{display:none!important}}
    `}</style>
    {[
      { left:'6%',   top:'12%', w:150, op:0.32, anim:'bg-float-a 7s ease-in-out infinite'           },
      { left:'18%',  top:'38%', w:120, op:0.22, anim:'bg-float-b 9s ease-in-out 1s infinite'        },
      { left:'28%',  top:'62%', w:100, op:0.18, anim:'bg-float-a 11s ease-in-out 2s infinite'       },
      { left:'48%',  top:'18%', w:130, op:0.20, anim:'bg-float-b 8s ease-in-out 0.5s infinite'      },
      { left:'52%',  top:'50%', w:110, op:0.16, anim:'bg-float-a 10s ease-in-out 3s infinite'       },
      { right:'6%',  top:'10%', w:140, op:0.30, anim:'bg-float-b 6.5s ease-in-out infinite'         },
      { right:'14%', top:'35%', w:115, op:0.20, anim:'bg-float-a 9.5s ease-in-out 1.5s infinite'   },
      { right:'22%', top:'65%', w:95,  op:0.16, anim:'bg-float-b 12s ease-in-out 2.5s infinite'    },
    ].map(({ left, right, top, w, op, anim }, i) => (
      <div key={i} className="bg-cloud"
        style={{ position:'absolute', left, right, top, opacity:op, animation:anim }}>
        <CloudSVG w={w}/>
      </div>
    ))}
  </div>
);

// ─── SIDE DECORATIONS (narrow columns, mostly clouds + single coin accent) ───
const SideDecos = () => (
  <>
    <style>{`
      @keyframes sd-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
      @keyframes sd-cloud{from{transform:translateX(0)}to{transform:translateX(-5px)}}
      @media(max-width:1240px){.side-deco{display:none!important}}
    `}</style>

    {/* LEFT SIDE — 4 clouds, 1 coin accent */}
    <div className="side-deco" style={{ position:'fixed', left:16, top:60, zIndex:5, pointerEvents:'none', display:'flex', flexDirection:'column', gap:32 }}>
      <div style={{ animation:'sd-cloud 4s ease-in-out infinite alternate' }}><CloudSVG w={88}/></div>
      <div style={{ marginLeft:12, animation:'sd-cloud 6s ease-in-out 1s infinite alternate' }}><CloudSVG w={70}/></div>
      <div style={{ animation:'sd-cloud 5s ease-in-out 2s infinite alternate' }}><CloudSVG w={80}/></div>
      <div style={{ display:'flex', gap:5, marginTop:8 }}>
        {[...Array(3)].map((_,i)=><CoinImg key={i}/>)}
      </div>
      <div style={{ animation:'sd-cloud 7s ease-in-out 1.5s infinite alternate' }}><CloudSVG w={76}/></div>
    </div>

    {/* RIGHT SIDE — 4 clouds, 1 coin accent */}
    <div className="side-deco" style={{ position:'fixed', right:16, top:50, zIndex:5, pointerEvents:'none', display:'flex', flexDirection:'column', gap:32, alignItems:'flex-end' }}>
      <div style={{ animation:'sd-cloud 5.5s ease-in-out 0.5s infinite alternate' }}><CloudSVG w={96}/></div>
      <div style={{ marginRight:10, animation:'sd-cloud 4.5s ease-in-out 1.5s infinite alternate' }}><CloudSVG w={72}/></div>
      <div style={{ display:'flex', gap:5, marginTop:8 }}>
        {[...Array(3)].map((_,i)=><CoinImg key={i}/>)}
      </div>
      <div style={{ animation:'sd-cloud 6.5s ease-in-out 2s infinite alternate' }}><CloudSVG w={84}/></div>
      <div style={{ marginRight:14, animation:'sd-cloud 5s ease-in-out 3s infinite alternate' }}><CloudSVG w={68}/></div>
    </div>
  </>
);

// ─── AVATAR COIN FLIP (intro 360deg spin on load, click spins 540deg to toggle) ─
const AvatarCoinFlip = () => {
  const [angle, setAngle] = useState(0);
  const [hopCount, setHopCount] = useState(0);
  const [hovered, setHovered] = useState(false);
  const introTimerRef = useRef(null);

  useEffect(() => {
    // Wait briefly so Mario is visible first, then do a full 360deg coin spin landing back on Mario
    introTimerRef.current = setTimeout(() => {
      setAngle(360);
      setHopCount(1);
      introTimerRef.current = null;
    }, 650);
    return () => {
      if (introTimerRef.current) clearTimeout(introTimerRef.current);
    };
  }, []);

  const handleFlip = () => {
    if (introTimerRef.current) {
      clearTimeout(introTimerRef.current);
      introTimerRef.current = null;
    }
    setAngle((a) => a + 540);
    setHopCount((h) => h + 1);
  };

  const showingRealPhoto = (angle / 180) % 2 === 1;

  const faceStyle = {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    border: `4px solid ${C.gold}`,
    boxShadow: hovered
      ? '4px 4px 0 #000, 0 0 14px rgba(248,195,0,0.7)'
      : '4px 4px 0 #000, 8px 8px 0 rgba(0,0,0,0.3)',
    background: C.sky,
    overflow: 'hidden',
    transition: 'box-shadow 0.15s ease',
  };

  return (
    <button
      type="button"
      onClick={handleFlip}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={showingRealPhoto ? 'Show Mario pixel avatar' : 'Show real photo'}
      title="Click to flip!"
      style={{
        flexShrink: 0,
        width: 100,
        height: 100,
        padding: 0,
        border: 'none',
        background: 'transparent',
        perspective: '700px',
        cursor: 'pointer',
        outline: 'none',
      }}
    >
      <style>{`
        @keyframes avatar-coin-hop-a {
          0%   { transform: translateY(0) scale(1); }
          40%  { transform: translateY(-14px) scale(1.06); }
          100% { transform: translateY(0) scale(1); }
        }
        @keyframes avatar-coin-hop-b {
          0%   { transform: translateY(0) scale(1); }
          40%  { transform: translateY(-14px) scale(1.06); }
          100% { transform: translateY(0) scale(1); }
        }
      `}</style>
      <div
        style={{
          width: '100%',
          height: '100%',
          animation:
            hopCount === 0
              ? 'none'
              : hopCount % 2 === 1
                ? 'avatar-coin-hop-a 720ms cubic-bezier(0.22, 1, 0.36, 1)'
                : 'avatar-coin-hop-b 720ms cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transformStyle: 'preserve-3d',
            transition: 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)',
            transform: `rotateY(${angle}deg)`,
          }}
        >
          {/* Front: Mario Pixel Avatar */}
          <div style={{ ...faceStyle, transform: 'rotateY(0deg)' }}>
            <img
              src={marioAvatarImg}
              alt="Ahmet Buğra Ertürk Mario pixel avatar"
              width={92}
              height={92}
              draggable={false}
              style={{ width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated', objectFit: 'cover' }}
            />
          </div>
          {/* Back: Real Photo */}
          <div style={{ ...faceStyle, transform: 'rotateY(180deg)' }}>
            <img
              src={realPhotoImg}
              alt="Ahmet Buğra Ertürk"
              width={92}
              height={92}
              draggable={false}
              style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </button>
  );
};

// ─── APP ─────────────────────────────────────────────────────────────────────
const App = () => {
  const [courseworkOpen, setCourseworkOpen] = useState(false);
  const [gameBottom, setGameBottom] = useState(0);
  const footerRef = useRef(null);

  useEffect(() => {
    const update = () => {
      if (!footerRef.current) return;
      const footerTop = footerRef.current.getBoundingClientRect().top;
      const visible = Math.max(0, window.innerHeight - footerTop);
      setGameBottom(visible);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div style={{ minHeight:'100vh', background:C.sky }}>
      <BackgroundClouds />
      {courseworkOpen && <CourseworkModal onClose={() => setCourseworkOpen(false)} />}

      {/* ── TOP MARIO BAR ─────────────────────────────────────────────────── */}
      <div className="mario-topbar" style={{ position:'relative', zIndex:10, background:C.dark, borderBottom:`4px solid ${C.gold}`, padding:'10px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
        <div style={{ fontFamily:PX, fontSize:'clamp(7px, 2vw, 9px)', color:C.gold, textShadow:'2px 2px 0 #000', whiteSpace:'nowrap' }}>
          ★ PLAYER ONE ★
        </div>
        <div style={{ fontFamily:PX, fontSize:'clamp(6.5px, 1.8vw, 8px)', color:C.white, textShadow:'1px 1px 0 #000', textAlign:'center', whiteSpace:'nowrap' }}>
          WORLD 1-1
        </div>
        <div style={{ fontFamily:PX, fontSize:'clamp(6.5px, 1.8vw, 8px)', color:C.gold, textShadow:'1px 1px 0 #000', whiteSpace:'nowrap' }}>
          ♥ ♥ ♥
        </div>
      </div>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
      <style>{`
        .portfolio-main {
          position: relative;
          z-index: 10;
          max-width: 960px;
          margin: 0 auto;
          padding: 28px 24px 200px;
        }
        .portfolio-grid {
          display: grid;
          grid-template-columns: 330px 1fr;
          gap: 20px;
          align-items: stretch;
        }
        .mario-footer {
          position: relative;
          z-index: 10;
          margin-top: 20px;
        }
        @media (max-width: 1255px) {
          .portfolio-main { padding: 24px 20px 20px; }
          .mario-footer   { margin-top: 0; }
        }
        @media (max-width: 820px) {
          .portfolio-grid { grid-template-columns: 1fr; gap: 16px; }
          .portfolio-col-left,
          .portfolio-col-right { display: contents !important; }
          .sec-education  { order: 1; }
          .sec-experience { order: 2; }
          .sec-projects   { order: 3; }
          .sec-skills     { order: 4; }
          .sec-engagement { order: 5; }
        }
        @media (max-width: 600px) {
          .mario-topbar      { padding: 10px 12px !important; }
          .portfolio-main    { padding: 14px 12px 12px; }
          .mario-box         { padding: 15px !important; }
          .header-box        { flex-direction: column-reverse !important; gap: 14px !important; }
          .header-bio        { max-width: none !important; }
          .coursework-header { padding: 10px 14px !important; }
          .coursework-body   { padding: 16px 14px !important; }
        }
      `}</style>
      <main className="portfolio-main">

        {/* HEADER BOX */}
        <Box className="header-box" style={{ marginBottom:20, display:'flex', alignItems:'flex-start', gap:20, justifyContent:'space-between' }}>
          <div style={{ flex:1, minWidth:0 }}>
            <h1 className="pixel-cursor" style={{ fontFamily:PX, fontSize:'clamp(10px, 2.8vw, 14px)', color:C.gold, textShadow:'3px 3px 0 #000', marginBottom:10, lineHeight:1.8, wordBreak:'break-word' }}>
              AHMET BUĞRA ERTÜRK
            </h1>
            <div style={{ fontFamily:PX, fontSize:'clamp(6.5px, 1.8vw, 8px)', color:C.white, textShadow:'1px 1px 0 #000', marginBottom:12, lineHeight:2 }}>
              CE + PHYSICS · KOÇ UNIVERSITY
            </div>
            <p className="header-bio" style={{ fontFamily:VT, fontSize:'19px', color:'#ccd', lineHeight:1.5, marginBottom:14, maxWidth:560 }}>
              Junior (3rd-year) Computer Engineering &amp; Physics double major at Koç University
              (GPA: 3.95/4.00, Full Merit-Based Scholarship). Working at the intersection of quantum
              information, quantum optics, artificial intelligence, and high-performance computing.
              Also interested in low-level systems software and parallel programming.
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
              <SLink href="https://github.com/ahmetbugraerturk"       icon={<Github   size={13}/>} label="GitHub"   />
              <SLink href="https://linkedin.com/in/ahmetbugraerturk/" icon={<Linkedin size={13}/>} label="LinkedIn" />
              <SLink href="mailto:aerturk23@ku.edu.tr"                icon={<Mail     size={13}/>} label="Email"    />
              <SLink href="/resume.pdf"                               icon={<FileText size={13}/>} label="Resume"   />
            </div>
          </div>
          {/* Clickable Mario coin-flip avatar (Mario pixel <-> real photo) */}
          <AvatarCoinFlip />
        </Box>

        {/* Brick divider */}
        <div style={{ height:16, background:'#C84B0C', borderTop:'3px solid #8B3100', borderBottom:'3px solid #8B3100', marginBottom:20,
          backgroundImage:`repeating-linear-gradient(90deg,#8B3100 0px,#8B3100 2px,transparent 2px,transparent 32px)` }} />

        {/* TWO COLUMNS — left wider, right narrower, equal height via flex stretch */}
        <div className="portfolio-grid">

          {/* LEFT */}
          <div className="portfolio-col-left" style={{ display:'flex', flexDirection:'column', gap:16, height:'100%' }}>

            <Box className="sec-education">
              <SHead icon="♦" label="EDUCATION" />
              <div style={{ fontFamily:VT, fontSize:'19px', color:C.white, marginBottom:2 }}>Koç University</div>
              <div style={{ fontFamily:VT, fontSize:'17px', color:'#aac', marginBottom:2 }}>BSc Computer Eng. &amp; Physics (Double Major)</div>
              <div style={{ fontFamily:VT, fontSize:'17px', color:C.green, marginBottom:2 }}>GPA: 3.95 / 4.00</div>
              <div style={{ fontFamily:VT, fontSize:'17px', color:C.gold, marginBottom:6 }}>2023 – Present</div>
              <div style={{ fontFamily:VT, fontSize:'16px', color:'#99b', marginBottom:10, lineHeight:1.4 }}>
                Tracks: AI · Computational Physics · Quantum &amp; Photonic
              </div>
              <div style={{ fontFamily:VT, fontSize:'16px', color:'#ccd', marginBottom:14, lineHeight:1.45, borderTop:'1px solid rgba(248,195,0,0.2)', paddingTop:8 }}>
                <div>· Full Merit-Based Scholarship</div>
                <div>· TÜBİTAK 2205 Undergraduate Scholar</div>
                <div>· 4 × Vehbi Koç Honor Awards</div>
                <div>· YKS 2023: Ranked 624th (Top 0.02%, Quantitative)</div>
              </div>
              <button onClick={() => setCourseworkOpen(true)}
                style={{ fontFamily:PX, fontSize:'7px', color:C.dark, background:C.gold, border:`2px solid ${C.brown}`, padding:'7px 11px', boxShadow:'3px 3px 0 #000', cursor:'pointer', display:'flex', alignItems:'center', gap:6 }}>
                ★ COURSEWORK
              </button>
            </Box>

            <Box className="sec-engagement">
              <SHead icon="♣" label="ENGAGEMENT" />
              <EngItem
                role="FRC Team Mentor & Alumni Captain"
                org="Tekno NFL (FRC Team 8242)"
                period="2019–Present"
                desc="Mentoring high schoolers on engineering design; previously led the team to the Rookie Inspiration Award (2020) as Captain."
              />
              <EngItem
                role="Academic Committee Leader"
                org="Koç University ACM Student Chapter"
                period="2025–2026"
                desc="Led academic initiatives and managed relationships with guest researchers."
              />
            </Box>

            {/* Skills stretches to fill remaining height */}
            <Box className="sec-skills" style={{ flex:1 }}>
              <SHead icon="♠" label="SKILLS" />
              <SkillGroup label="PROGRAMMING" items={['Python', 'C/C++', 'Java', 'MATLAB', 'Bash']} />
              <SkillGroup label="FRAMEWORKS & TOOLS" items={['PyTorch', 'JAX', 'Qiskit', 'QuTiP', 'OpenMP', 'CUDA', 'Linux HPC (Slurm)']} />
              <SkillGroup label="DOMAINS" items={['Quantum Computing', 'Quantum Optics', 'Experimental Design', 'Deep Learning', 'Parallel Computing']} />
              <SkillGroup label="LANGUAGES" items={['English (Professional)', 'Turkish (Native)']} />
            </Box>

          </div>

          {/* RIGHT */}
          <div className="portfolio-col-right" style={{ display:'flex', flexDirection:'column', gap:16, height:'100%' }}>

            <ExperienceTimeline className="sec-experience" />

            {/* Projects stretches to fill remaining height */}
            <Box className="sec-projects" style={{ flex:1 }}>
              <SHead icon="◆" label="PROJECTS" />
              <ProjItem
                name="Quantum NLP"
                tags="Qiskit · lambeq · PyTorch"
                href="https://github.com/ahmetbugraerturk/quantum-nlp"
                bullets={[
                  'Evaluated Quantum NLP binary classification using DisCoCat and an IQP ansatz against an LSTM baseline.',
                  'Showed quantum models avoid catastrophic interference via Hilbert space tensor structure and generalize well in low-data regimes.',
                ]}
              />
              <ProjItem
                name="Syscall Sandbox"
                tags="C · Linux · eBPF · OS"
                href="https://github.com/ahmetbugraerturk/syscall-sandbox"
                bullets={[
                  'Built a Linux sandboxing tool combining an eBPF tracepoint syscall monitor, a Linux Kernel Module process-tree tracker, and ptrace-based blocking.',
                ]}
              />
            </Box>

          </div>
        </div>

        {/* Coin divider */}
        <div style={{ display:'flex', justifyContent:'center', flexWrap:'wrap', gap:8, padding:'16px 0 0', opacity:0.6 }}>
          {Array(12).fill(0).map((_, i) => (
            <div key={i} style={{ width:16, height:16, background:C.gold, border:'2px solid #B8920B', boxShadow:'2px 2px 0 #000', imageRendering:'pixelated' }} />
          ))}
        </div>

      </main>

      {/* ── FIXED MARIO GAME ────────────────────────────────────────────── */}
      <MarioGame bottomOffset={gameBottom} paused={courseworkOpen} />

      {/* ── SIDE DECORATIONS (visible on wide screens) ─────────────────── */}
      <SideDecos />

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <div ref={footerRef} className="mario-footer" style={{
        background:C.dark, borderTop:`4px solid ${C.gold}`,
        padding:'10px 16px', textAlign:'center',
      }}>
        <span style={{ fontFamily:PX, fontSize:'clamp(6px, 1.6vw, 7px)', color:C.gold, textShadow:'1px 1px 0 #000', lineHeight:2 }}>
          © 2026 AHMET BUĞRA ERTÜRK &nbsp;·&nbsp; THANK YOU FOR PLAYING!
        </span>
      </div>
    </div>
  );
};

export default App;
