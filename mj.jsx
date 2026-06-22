// mj.jsx — Console du Maître du Jeu (god-view desktop). État autoritatif simulé localement.
const { useState: useStateM } = React;

const ROLE_META = {
  killer:     { label: 'TUEUR',      color: 'var(--blood-bright)', bg: 'rgba(140,47,42,0.22)', bd: '#7a2b25' },
  accomplice: { label: 'COMPLICE',   color: '#d98a4a', bg: 'rgba(180,110,50,0.16)', bd: '#7a4a22' },
  detective:  { label: 'DÉTECTIVE',  color: '#8ea2c0', bg: 'rgba(120,140,180,0.14)', bd: '#3d4a5e' },
  medic:      { label: 'MÉDECIN',    color: '#7fae6b', bg: 'rgba(110,160,90,0.14)', bd: '#3a5230' },
  innocent:   { label: 'INNOCENT',   color: 'var(--cream-faint)', bg: 'transparent', bd: 'var(--wood-edge)' },
  me:         { label: 'INNOCENT',   color: 'var(--cream-faint)', bg: 'transparent', bd: 'var(--wood-edge)' },
};
const LOG_META = {
  kill:  { icon: '☠', color: 'var(--blood-bright)' },
  vote:  { icon: '⚖', color: 'var(--gold-bright)' },
  clue:  { icon: '✦', color: 'var(--gold)' },
  ghost: { icon: '◌', color: '#8ea2c0' },
  phase: { icon: '❖', color: 'var(--cream-dim)' },
};

function MJControl({ children, onClick, tone = 'ghost' }) {
  const tones = {
    ghost: { bg: 'var(--wood)', bd: 'var(--wood-edge)', col: 'var(--cream)' },
    gold:  { bg: 'linear-gradient(180deg,var(--gold-bright),var(--gold))', bd: 'var(--gold-deep)', col: '#1a130a' },
    blood: { bg: 'rgba(140,47,42,0.2)', bd: '#7a2b25', col: 'var(--blood-bright)' },
  }[tone];
  return (
    <button onClick={onClick} style={{
      fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase',
      background: tones.bg, border: `1px solid ${tones.bd}`, color: tones.col,
      borderRadius: 4, padding: '9px 14px', cursor: 'pointer', whiteSpace: 'nowrap',
    }}>{children}</button>
  );
}

function MJConsole() {
  const [paused, setPaused] = useStateM(false);
  const [round, setRound] = useStateM(3);
  const [players, setPlayers] = useStateM(PLAYERS);
  const [log, setLog] = useStateM([...LOG].reverse());
  const [clueIdx, setClueIdx] = useStateM(2);
  const left = useDeadline(174, paused);

  const alive = players.filter(p => p.status === 'alive').length;
  const dead = players.filter(p => p.status === 'dead').length;
  const ghosts = players.filter(p => p.status === 'ghost').length;

  const addLog = (type, text) => {
    const t = fmt(20 * 60 + 41 + Math.floor(Math.random() * 200)).replace(':', 'h'); // pseudo-horodatage
    setLog(l => [{ t: '20h' + String(45 + l.length).slice(-2), type, text }, ...l]);
  };
  const revealClue = () => {
    if (clueIdx >= CLUES.length) return;
    addLog('clue', `Indice ${clueIdx + 1} révélé à tous les vivants`);
    setClueIdx(i => i + 1);
  };
  const eject = (id) => {
    setPlayers(ps => ps.map(p => p.id === id ? { ...p, status: 'dead' } : p));
    const p = players.find(x => x.id === id);
    addLog('phase', `${p.character} éjecté(e) par le MJ`);
  };

  return (
    <div className="manor-bg scroll" style={{
      width: '100%', height: '100%', overflowY: 'auto', color: 'var(--cream)',
      fontFamily: 'var(--font-body)',
    }}>
      {/* ===== barre supérieure ===== */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 5,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20,
        padding: '16px 28px', borderBottom: '1px solid var(--wood-edge)',
        background: 'linear-gradient(180deg, #20180f, #15100b)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 26, color: 'var(--gold)' }}>♛</div>
          <div>
            <div className="label" style={{ fontSize: 10 }}>Console du Maître du Jeu</div>
            <div className="t-display" style={{ fontSize: 22, color: 'var(--cream)', lineHeight: 1.1 }}>{SCENARIO.title}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginLeft: 8, padding: '5px 12px', border: '1px solid var(--wood-edge)', borderRadius: 20 }}>
            <span className="dot dot-alive pulse" />
            <span className="t-mono" style={{ fontSize: 11, color: 'var(--cream-dim)' }}>EN DIRECT · Salon {SCENARIO.room}</span>
          </div>
        </div>

        {/* timer + contrôles */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ textAlign: 'right' }}>
            <div className="label label-dim" style={{ fontSize: 9 }}>Tour {round} · Discussion {paused ? '· EN PAUSE' : ''}</div>
            <div className={"t-mono " + (left <= 30 && !paused ? 'pulse' : '')} style={{ fontSize: 30, color: paused ? 'var(--cream-faint)' : (left <= 30 ? 'var(--blood-bright)' : 'var(--gold-bright)'), lineHeight: 1 }}>{fmt(left)}</div>
          </div>
          <div style={{ display: 'flex', gap: 7 }}>
            <MJControl tone={paused ? 'gold' : 'ghost'} onClick={() => setPaused(p => !p)}>{paused ? '▶ Reprendre' : '⏸ Pause'}</MJControl>
            <MJControl onClick={() => setRound(r => r + 1)}>⏭ Tour suivant</MJControl>
          </div>
        </div>
      </div>

      {/* ===== statistiques rapides ===== */}
      <div style={{ display: 'flex', gap: 0, padding: '0 28px', borderBottom: '1px solid var(--wood-edge)' }}>
        {[['En vie', alive, 'var(--gold-bright)'], ['Morts', dead, 'var(--blood-bright)'], ['Fantômes', ghosts, '#8ea2c0'], ['Indices révélés', `${clueIdx} / ${CLUES.length}`, 'var(--gold)']].map(([k, v, c], i) => (
          <div key={k} style={{ flex: '0 0 auto', padding: '14px 32px 14px 0', marginRight: 28, borderRight: i < 3 ? '1px solid var(--wood-edge)' : 'none' }}>
            <div className="t-display" style={{ fontSize: 26, color: c, lineHeight: 1 }}>{v}</div>
            <div className="label label-dim" style={{ fontSize: 9, marginTop: 4 }}>{k}</div>
          </div>
        ))}
      </div>

      {/* ===== corps : convives + colonne droite ===== */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 340px', gap: 24, padding: '22px 28px 40px' }}>
        {/* god-view convives */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div className="label">God-view · les 20 convives</div>
            <div className="t-mono" style={{ fontSize: 10, color: 'var(--cream-faint)' }}>les rôles ne sont JAMAIS sérialisés vers les clients</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 }}>
            {players.map(p => {
              const meta = ROLE_META[p.gameRole];
              const dimmed = p.status === 'dead';
              return (
                <div key={p.id} className="wood" style={{
                  padding: '11px 12px', position: 'relative', opacity: dimmed ? 0.5 : 1,
                  borderColor: p.gameRole === 'killer' ? '#7a2b25' : 'var(--wood-edge)',
                  boxShadow: p.gameRole === 'killer' ? 'inset 0 0 0 1px rgba(187,74,64,0.25)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Crest name={p.character} size={36} dim={dimmed} ring={p.gameRole === 'killer' ? '#7a2b25' : 'var(--wood-edge)'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="t-body" style={{ color: 'var(--cream)', fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.character}</div>
                      <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 10, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.pseudo}</div>
                    </div>
                    <StatusDot status={p.status} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
                    <span className="t-mono" style={{
                      fontSize: 9, letterSpacing: '0.1em', padding: '3px 7px', borderRadius: 3,
                      color: meta.color, background: meta.bg, border: `1px solid ${meta.bd}`,
                    }}>{meta.label}{p.gameRole === 'me' ? ' · DÉMO' : ''}</span>
                    {p.status === 'alive' && (
                      <button onClick={() => eject(p.id)} title="Éjecter ce joueur" style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cream-faint)',
                        fontFamily: 'var(--font-mono)', fontSize: 14, padding: 2,
                      }}>⏏</button>
                    )}
                    {p.status === 'dead' && <span className="t-mono" style={{ fontSize: 9, color: 'var(--blood-bright)' }}>† MORT</span>}
                    {p.status === 'ghost' && <span className="t-mono" style={{ fontSize: 9, color: '#8ea2c0' }}>◌ FANTÔME</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* colonne droite : contrôles + timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* contrôles white-cell */}
          <div className="wood" style={{ padding: '16px' }}>
            <div className="label" style={{ marginBottom: 12 }}>Reprendre la main</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <MJControl onClick={() => setPaused(p => !p)} tone={paused ? 'gold' : 'ghost'}>{paused ? '▶ Reprendre' : '⏸ Pause'}</MJControl>
              <MJControl onClick={() => addLog('phase', 'Timer prolongé de +30 s')}>＋30 s</MJControl>
              <MJControl onClick={() => addLog('phase', 'Timer raccourci de −30 s')}>－30 s</MJControl>
              <MJControl onClick={() => setRound(r => r + 1)}>⏭ Tour</MJControl>
              <MJControl tone="gold" onClick={revealClue}>✦ Révéler indice</MJControl>
              <MJControl tone="blood" onClick={() => addLog('kill', 'Événement manuel : un cri dans la cave')}>☠ Événement</MJControl>
            </div>
            <div className="t-mono" style={{ fontSize: 10, color: 'var(--cream-faint)', marginTop: 12, lineHeight: 1.5 }}>
              Le live échoue toujours : pause, ajustement du timer, indice forcé et éjection sont à portée de main.
            </div>
          </div>

          {/* timeline */}
          <div className="wood" style={{ padding: '16px', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
            <div className="label" style={{ marginBottom: 12 }}>Journal de la soirée</div>
            <div className="scroll" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0, maxHeight: 360 }}>
              {log.map((e, i) => {
                const m = LOG_META[e.type] || LOG_META.phase;
                return (
                  <div key={i} className="soft-in" style={{ display: 'flex', gap: 11, padding: '9px 0', borderBottom: i < log.length - 1 ? '1px solid rgba(61,46,29,0.4)' : 'none' }}>
                    <span style={{ color: m.color, fontSize: 14, width: 16, textAlign: 'center', flexShrink: 0 }}>{m.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div className="t-body" style={{ color: 'var(--cream)', fontSize: 14, lineHeight: 1.35 }}>{e.text}</div>
                      <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 10, marginTop: 2 }}>{e.t}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MJConsole });
