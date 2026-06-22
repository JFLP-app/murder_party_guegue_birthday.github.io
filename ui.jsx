// ui.jsx — petits composants partagés (thème manoir)
const { useState, useEffect, useRef } = React;

function Ornament({ size = 13, color = 'var(--gold)' }) {
  // séparateur ornemental simple : ◆ — ◆
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color }}>
      <span style={{ fontSize: size }}>◆</span>
      <span style={{ width: 40, height: 1, background: 'currentColor', opacity: 0.5 }} />
      <span style={{ fontSize: size - 4, opacity: 0.7 }}>◆</span>
      <span style={{ width: 40, height: 1, background: 'currentColor', opacity: 0.5 }} />
      <span style={{ fontSize: size }}>◆</span>
    </div>
  );
}

function GoldRule({ style }) { return <div className="rule-gold" style={style} />; }

function StatusDot({ status }) {
  const cls = status === 'dead' ? 'dot-dead' : status === 'ghost' ? 'dot-ghost' : 'dot-alive';
  return <span className={"dot " + cls} />;
}

// pastille initiales pour un convive
function Crest({ name, size = 40, dim = false, ring = 'var(--wood-edge)' }) {
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'radial-gradient(circle at 35% 30%, #3a2c1d, #1c150d)',
      border: `1px solid ${ring}`,
      color: dim ? 'var(--cream-faint)' : 'var(--gold-bright)',
      fontFamily: 'var(--font-display)', fontSize: size * 0.36,
      letterSpacing: '0.02em',
    }}>{initials}</div>
  );
}

// minuterie à deadline — recalcule seule, comme côté serveur
function useDeadline(seconds, paused) {
  const [left, setLeft] = useState(seconds);
  const deadline = useRef(Date.now() + seconds * 1000);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((deadline.current - Date.now()) / 1000));
      setLeft(l);
    }, 250);
    return () => clearInterval(id);
  }, [paused]);
  // si on met en pause, on fige; à la reprise on prolonge la deadline
  useEffect(() => {
    if (paused) deadline.current = Date.now() + left * 1000;
  }, [paused]);
  return left;
}

function fmt(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

// barre de phase commune en haut des écrans de jeu joueur
function PhaseBar({ phase, left, round }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 18px', borderBottom: '1px solid var(--wood-edge)',
      background: 'linear-gradient(180deg, rgba(38,29,20,0.9), rgba(21,16,11,0.6))',
    }}>
      <div>
        <div className="label" style={{ fontSize: 9, letterSpacing: '0.22em' }}>Tour {round}</div>
        <div className="t-display" style={{ color: 'var(--cream)', fontSize: 16, marginTop: 2 }}>{phase}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div className="label label-dim" style={{ fontSize: 9 }}>Temps restant</div>
        <div className={"t-mono " + (left <= 30 ? 'pulse' : '')} style={{
          fontSize: 22, color: left <= 30 ? 'var(--blood-bright)' : 'var(--gold-bright)', marginTop: 1,
        }}>{fmt(left)}</div>
      </div>
    </div>
  );
}

Object.assign(window, { Ornament, GoldRule, StatusDot, Crest, useDeadline, fmt, PhaseBar });
