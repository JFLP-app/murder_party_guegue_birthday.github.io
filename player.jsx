// player.jsx — Parcours JOUEUR (téléphone), du QR à l'écran de fin.
// POV : innocent = Margaux (id 1) · tueur = Bartholomé, le vrai coupable (id 4).
const { useState: useStateP } = React;

function getSteps(role) {
  return role === 'killer'
    ? ['join', 'lobby', 'reveal', 'plan', 'intro', 'round', 'murder', 'clue', 'vote', 'end']
    : ['join', 'lobby', 'reveal', 'intro', 'round', 'clue', 'death', 'vote', 'end'];
}
const STEP_LABELS = {
  join: 'Rejoindre', lobby: 'Salon', reveal: 'Ma fiche', plan: 'Feuille de route', intro: 'Le drame',
  round: 'Enquête', murder: 'Meurtre', clue: 'Indice', death: 'La mort', vote: 'Le vote', end: 'Verdict',
};

function Shell({ children, footer, scroll = true, pad = true }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingTop: 54 }}>
      <div className={scroll ? 'scroll' : ''} style={{ flex: 1, overflowY: scroll ? 'auto' : 'hidden', padding: pad ? '8px 22px 18px' : 0 }}>{children}</div>
      {footer && <div style={{ padding: '12px 22px 30px', borderTop: '1px solid rgba(61,46,29,0.5)' }}>{footer}</div>}
    </div>
  );
}

// ===================== 0. JOIN (QR) =====================
function QRBlock() {
  const n = 21, cells = [];
  for (let i = 0; i < n * n; i++) {
    const r = Math.floor(i / n), c = i % n;
    const finder = (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
    const on = finder ? (r === 0 || c === 0 || r === 6 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4))
      : (((r * 7 + c * 13 + r * c) % 3) === 0);
    cells.push(<span key={i} style={{ background: on ? '#1a130a' : 'transparent' }} />);
  }
  return (
    <div style={{ width: 188, height: 188, padding: 12, background: 'var(--parchment)', borderRadius: 4, boxShadow: '0 12px 30px rgba(0,0,0,0.5)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gridTemplateRows: `repeat(${n}, 1fr)`, width: '100%', height: '100%' }}>{cells}</div>
    </div>
  );
}

function ScreenJoin({ goNext }) {
  const [name, setName] = useStateP('');
  return (
    <Shell footer={<button className="btn" onClick={goNext} disabled={!name.trim()} style={{ opacity: name.trim() ? 1 : 0.45 }}>Franchir le portail</button>}>
      <div style={{ textAlign: 'center', paddingTop: 6 }}>
        <div className="label" style={{ marginBottom: 14 }}>Murder Party · {SCENARIO.year}</div>
        <h1 className="t-display soft-in" style={{ color: 'var(--cream)', fontSize: 38, lineHeight: 1.05, margin: '0 0 6px' }}>Le Manoir<br />de Valombre</h1>
        <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 19, fontStyle: 'italic', margin: '0 0 20px' }}>{SCENARIO.tagline}</p>
        <Ornament />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, margin: '22px 0 18px' }}>
          <QRBlock />
          <div className="label label-dim">Salon&nbsp;·&nbsp;Code&nbsp;<span style={{ color: 'var(--gold-bright)' }}>{SCENARIO.room}</span></div>
        </div>
        <div style={{ textAlign: 'left' }}>
          <div className="label label-dim" style={{ marginBottom: 8 }}>Sous quel nom dînez-vous&nbsp;?</div>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Votre pseudonyme"
            style={{ width: '100%', padding: '14px 16px', background: 'var(--bg-2)', border: '1px solid var(--wood-edge)', borderRadius: 4, color: 'var(--cream)', fontFamily: 'var(--font-body)', fontSize: 19, outline: 'none' }} />
        </div>
      </div>
    </Shell>
  );
}

// ===================== 1. LOBBY =====================
function ScreenLobby({ goNext, meId }) {
  const joined = PLAYERS.slice(0, 14);
  return (
    <Shell footer={
      <div style={{ textAlign: 'center' }}>
        <div className="label label-dim pulse" style={{ marginBottom: 12 }}>En attente du Maître du Jeu…</div>
        <button className="btn-ghost" onClick={goNext}>Le rideau se lève&nbsp;→</button>
      </div>
    }>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div className="label">Salon d'attente</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 26, margin: '6px 0 2px' }}>Les convives arrivent</h2>
        <div className="t-mono" style={{ color: 'var(--gold-bright)', fontSize: 14 }}>14 / 20 présents</div>
      </div>
      <GoldRule style={{ marginBottom: 14 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {joined.map((p, i) => {
          const isMe = p.id === meId;
          return (
            <div key={p.id} className="wood soft-in" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 12px', animationDelay: `${i * 30}ms`, borderColor: isMe ? 'var(--gold-deep)' : 'var(--wood-edge)' }}>
              <Crest name={isMe ? 'V V' : p.pseudo} size={34} />
              <div style={{ flex: 1 }}>
                <div className="t-body" style={{ color: 'var(--cream)', fontSize: 17, fontWeight: 600 }}>
                  {isMe ? 'Vous' : p.pseudo}
                  {isMe && <span className="label" style={{ marginLeft: 8, fontSize: 9 }}>· c'est vous</span>}
                </div>
              </div>
              <StatusDot status="alive" />
            </div>
          );
        })}
        <div style={{ display: 'flex', gap: 8, color: 'var(--cream-faint)', fontFamily: 'var(--font-mono)', fontSize: 12, padding: '6px 12px' }}>+ 6 invités franchissent encore le portail…</div>
      </div>
    </Shell>
  );
}

// ===================== 2. REVEAL (fiche enrichie + rôle secret) =====================
function ScreenReveal({ goNext, role }) {
  const [open, setOpen] = useStateP(false);
  const killer = role === 'killer';
  const me = killer ? ME_KILLER : ME_INNOCENT;

  if (!open) {
    return (
      <Shell footer={<button className="btn" onClick={() => setOpen(true)}>Découvrir mon personnage</button>}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 18 }}>
          <div className="label">Attribution secrète</div>
          <div style={{ fontSize: 46, color: 'var(--gold)' }}>✦</div>
          <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 20, fontStyle: 'italic', maxWidth: 260 }}>Le sort vous a choisi un rôle. Assurez-vous que nul ne regarde votre écran.</p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell footer={<button className="btn" onClick={goNext}>{killer ? 'Voir ma feuille de route' : 'J\'ai mémorisé mon rôle'}</button>}>
      <div className="parchment soft-in" style={{ padding: '20px 20px 22px' }}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <Crest name={me.character} size={62} ring="var(--gold-deep)" />
          <div className="label" style={{ color: 'var(--gold-deep)', marginTop: 10 }}>{me.role}</div>
          <h2 className="t-display" style={{ color: 'var(--ink)', fontSize: 28, margin: '4px 0 0' }}>{me.character}</h2>
        </div>
        <div style={{ borderTop: '1px solid rgba(138,111,56,0.4)', paddingTop: 14 }}>
          <FicheBody data={me} killer={killer} showSecret showKnows showObjective />
        </div>
      </div>

      <div className="soft-in" style={{
        marginTop: 14, padding: '16px 18px', borderRadius: 4, textAlign: 'center',
        background: killer ? 'linear-gradient(180deg, #3a1512, #260d0b)' : 'linear-gradient(180deg, var(--wood-2), var(--wood))',
        border: `1px solid ${killer ? '#7a2b25' : 'var(--wood-edge)'}`,
      }}>
        <div className="label" style={{ color: killer ? 'var(--blood-bright)' : 'var(--cream-dim)' }}>Votre rôle</div>
        <div className="t-display" style={{ fontSize: 30, color: killer ? 'var(--blood-bright)' : 'var(--gold-bright)', margin: '4px 0 6px' }}>{killer ? '☠ Le Tueur' : 'Innocent'}</div>
        <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 16, margin: 0, fontStyle: 'italic' }}>
          {killer ? "Une feuille de route vous attend : mobile, cibles, plans de repli." : "Vous n'êtes pas l'assassin — mais votre secret peut vous faire condamner. Recoupez les indices."}
        </p>
      </div>
    </Shell>
  );
}

// ===================== 3. PLAN (feuille de route — tueur) =====================
function ScreenPlan({ goNext }) {
  return (
    <Shell footer={<button className="btn btn-blood" onClick={goNext}>Mémoriser et entrer en scène</button>}>
      <div style={{ textAlign: 'center', marginBottom: 14 }}>
        <div className="label" style={{ color: 'var(--blood-bright)' }}>Dossier de l'assassin · confidentiel</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 25, margin: '6px 0 2px' }}>Votre feuille de route</h2>
        <p className="t-body" style={{ color: 'var(--cream-faint)', fontSize: 15, margin: 0, fontStyle: 'italic' }}>Un guide, pas des rails. À vous de jouer la partition.</p>
      </div>
      <PlanContent />
    </Shell>
  );
}

// ===================== 4. INTRO =====================
function ScreenIntro({ goNext }) {
  return (
    <Shell footer={<button className="btn" onClick={goNext}>L'enquête commence</button>}>
      <div style={{ textAlign: 'center', marginTop: 8 }}>
        <div className="label">Le drame</div>
        <div style={{ fontSize: 40, color: 'var(--blood)', margin: '10px 0 6px' }}>†</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 25, margin: '0 0 4px' }}>Le Comte est mort</h2>
        <Ornament size={11} />
      </div>
      <div className="parchment" style={{ padding: '18px 20px', marginTop: 18 }}>
        <p className="t-body" style={{ color: 'var(--ink)', fontSize: 19, lineHeight: 1.55, margin: 0 }}>{SCENARIO.context}</p>
      </div>
      <div className="wood" style={{ padding: '14px 16px', marginTop: 14, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <span style={{ color: 'var(--gold)', fontSize: 18 }}>⚖</span>
        <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 17, margin: 0 }}>À chaque tour, discutez, accusez, recoupez les indices. Au signal, la table vote pour démasquer l'assassin.</p>
      </div>
    </Shell>
  );
}

// ===================== 5. ROUND (enquête) — fiche convive + feuille de route en jeu =====================
function ScreenRound({ goNext, role, meId }) {
  const left = useDeadline(174, false);
  const killer = role === 'killer';
  const others = PLAYERS.filter(p => p.id !== meId && p.status !== 'dead').slice(0, 7);
  const [suspect, setSuspect] = useStateP(null);
  const [detail, setDetail] = useStateP(null);
  const [planOpen, setPlanOpen] = useStateP(false);
  const me = killer ? ME_KILLER : ME_INNOCENT;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingTop: 54 }}>
      <PhaseBar phase="Discussion ouverte" left={left} round={3} />
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px 14px' }}>
        <div className="wood" style={{ padding: '12px 14px', marginBottom: 14, borderLeft: `3px solid ${killer ? 'var(--blood)' : 'var(--gold)'}` }}>
          <div className="label" style={{ color: killer ? 'var(--blood-bright)' : 'var(--gold)' }}>{killer ? 'Votre mission' : 'Votre objectif'}</div>
          <p className="t-body" style={{ color: 'var(--cream)', fontSize: 16, margin: '5px 0 0' }}>{me.objective}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div className="label label-dim">Les convives en vie</div>
          <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 10 }}>touchez pour la fiche</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {others.map(p => {
            const known = CHARACTERS[p.id];
            return (
              <div key={p.id} className="no-tap-highlight" style={{
                display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px',
                background: suspect === p.id ? 'rgba(140,47,42,0.18)' : 'var(--wood)',
                border: `1px solid ${suspect === p.id ? 'var(--blood)' : 'var(--wood-edge)'}`, borderRadius: 5,
              }}>
                <button onClick={() => known && setDetail(p.id)} style={{ background: 'none', border: 'none', padding: 0, cursor: known ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 11, flex: 1, textAlign: 'left' }}>
                  <Crest name={p.character} size={36} />
                  <div style={{ flex: 1 }}>
                    <div className="t-body" style={{ color: 'var(--cream)', fontSize: 17, fontWeight: 600 }}>{p.character}</div>
                    <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 11 }}>{p.role} · {p.pseudo}</div>
                  </div>
                  {known && <span style={{ color: 'var(--gold-deep)', fontSize: 13 }}>›</span>}
                </button>
                <button onClick={() => setSuspect(suspect === p.id ? null : p.id)} title="Marquer suspect" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: suspect === p.id ? 'var(--blood-bright)' : 'var(--cream-faint)', padding: 4 }}>{suspect === p.id ? '◉' : '○'}</button>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ padding: '12px 18px 30px', borderTop: '1px solid rgba(61,46,29,0.5)', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {killer ? (
          <React.Fragment>
            <button className="btn-ghost" onClick={() => setPlanOpen(true)}>☰&nbsp;&nbsp;Consulter ma feuille de route</button>
            <button className="btn btn-blood" onClick={goNext}>☠&nbsp;&nbsp;Frapper dans l'ombre</button>
          </React.Fragment>
        ) : (
          <button className="btn-ghost" onClick={goNext}>Un cri retentit…&nbsp;→</button>
        )}
      </div>

      {detail && <ConvictDetail id={detail} onClose={() => setDetail(null)} />}
      {planOpen && <KillerPlan onClose={() => setPlanOpen(false)} />}
    </div>
  );
}

// ===================== 6. MURDER (tueur) — scan / code =====================
function ScreenMurder({ goNext, mechanic, meId }) {
  const targets = PLAYERS.filter(p => p.id !== meId && p.status === 'alive').slice(0, 6);
  const [target, setTarget] = useStateP(null);
  const [stage, setStage] = useStateP('pick');
  const [code, setCode] = useStateP('');
  const tgt = targets.find(p => p.id === target);

  if (stage === 'done') {
    return (
      <Shell footer={<button className="btn-ghost" onClick={goNext}>Reprendre une contenance&nbsp;→</button>}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 16 }}>
          <div style={{ fontSize: 48, color: 'var(--blood-bright)' }}>☠</div>
          <h2 className="t-display" style={{ color: 'var(--blood-bright)', fontSize: 30, margin: 0 }}>Le coup a porté</h2>
          <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 19, fontStyle: 'italic', maxWidth: 250 }}>{tgt?.character} s'effondrera dans un instant. Restez naturel — quelqu'un vous a peut-être vu.</p>
          <div className="wood" style={{ padding: '10px 14px', marginTop: 6 }}>
            <span className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 12 }}>Prochain meurtre possible dans 8:00</span>
          </div>
        </div>
      </Shell>
    );
  }

  if (stage === 'act') {
    return (
      <Shell footer={
        mechanic === 'code'
          ? <button className="btn btn-blood" onClick={() => code.length >= 4 && setStage('done')} style={{ opacity: code.length >= 4 ? 1 : 0.45 }}>Valider le meurtre</button>
          : <button className="btn btn-blood" onClick={() => setStage('done')}>Capturer la cible</button>
      }>
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div className="label" style={{ color: 'var(--blood-bright)' }}>Cible · {tgt?.character}</div>
          <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 22, margin: '6px 0 0' }}>{mechanic === 'scan' ? 'Scannez son médaillon' : 'Saisissez son code de victime'}</h2>
        </div>
        {mechanic === 'scan' ? (
          <div>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '1', borderRadius: 6, overflow: 'hidden', background: 'repeating-linear-gradient(135deg, #0d0a07, #0d0a07 14px, #120d09 14px, #120d09 28px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className="reticle" style={{ width: '64%', aspectRatio: '1', border: '2px solid var(--blood-bright)', borderRadius: 8 }} />
              <div style={{ position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center' }}>
                <span className="t-mono" style={{ color: 'var(--cream-dim)', fontSize: 12, background: 'rgba(0,0,0,0.5)', padding: '4px 10px', borderRadius: 3 }}>⚠ Approchez-vous physiquement de la cible</span>
              </div>
            </div>
            <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 16, textAlign: 'center', marginTop: 14, fontStyle: 'italic' }}>Le geste est visible de tous. Choisissez votre moment.</p>
          </div>
        ) : (
          <div>
            <div className="wood" style={{ padding: '14px 16px', marginBottom: 16 }}>
              <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 16, margin: 0 }}>Approchez {tgt?.character} et demandez-lui, à voix basse, son <b style={{ color: 'var(--cream)' }}>code de victime</b> à quatre chiffres. La cible vous le remet de la main à la main.</p>
            </div>
            <input value={code} onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" placeholder="––––"
              style={{ width: '100%', textAlign: 'center', letterSpacing: '0.5em', padding: '18px', background: 'var(--bg-2)', border: '1px solid var(--blood)', borderRadius: 5, color: 'var(--blood-bright)', fontFamily: 'var(--font-mono)', fontSize: 34, outline: 'none' }} />
          </div>
        )}
      </Shell>
    );
  }

  return (
    <Shell footer={<button className="btn btn-blood" onClick={() => target && setStage('act')} style={{ opacity: target ? 1 : 0.45 }}>Désigner cette cible</button>}>
      <div style={{ textAlign: 'center', marginBottom: 14 }}>
        <div className="label" style={{ color: 'var(--blood-bright)' }}>Dans l'ombre</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 24, margin: '6px 0 2px' }}>Qui va périr&nbsp;?</h2>
        <p className="t-body" style={{ color: 'var(--cream-faint)', fontSize: 15, margin: 0, fontStyle: 'italic' }}>Vos cibles prioritaires sont marquées d'un ✦.</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {targets.map(p => {
          const onPlan = KILLER_PLAN.targets.some(t => t.id === p.id);
          return (
            <button key={p.id} onClick={() => setTarget(p.id)} className="no-tap-highlight" style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', textAlign: 'left', cursor: 'pointer',
              background: target === p.id ? 'linear-gradient(180deg,#3a1512,#260d0b)' : 'var(--wood)',
              border: `1px solid ${target === p.id ? 'var(--blood-bright)' : 'var(--wood-edge)'}`, borderRadius: 5,
            }}>
              <Crest name={p.character} size={36} />
              <div style={{ flex: 1 }}>
                <div className="t-body" style={{ color: 'var(--cream)', fontSize: 17, fontWeight: 600 }}>{p.character}{onPlan && <span style={{ color: 'var(--gold)', marginLeft: 6 }}>✦</span>}</div>
                <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 11 }}>{p.role}</div>
              </div>
              {target === p.id && <span style={{ color: 'var(--blood-bright)', fontSize: 18 }}>☠</span>}
            </button>
          );
        })}
      </div>
    </Shell>
  );
}

// ===================== 7. CLUE =====================
function ScreenClue({ goNext }) {
  const clue = CLUES[1];
  return (
    <Shell footer={<button className="btn" onClick={goNext}>Noter l'indice</button>}>
      <div style={{ textAlign: 'center', marginTop: 6, marginBottom: 16 }}>
        <div className="label">Le manoir murmure</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 24, margin: '6px 0' }}>Nouvel indice</h2>
        <Ornament size={10} />
      </div>
      <div className="parchment soft-in" style={{ padding: '22px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 10, right: 14, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold-deep)' }}>N°{clue.order} / 4</div>
        <div style={{ fontSize: 28, color: 'var(--gold-deep)', textAlign: 'center', marginBottom: 10 }}>“</div>
        <p className="t-mono" style={{ color: 'var(--ink)', fontSize: 15, lineHeight: 1.7, margin: 0, textAlign: 'center' }}>{clue.text}</p>
      </div>
      <div className="wood" style={{ padding: '12px 14px', marginTop: 14 }}>
        <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 16, margin: 0, fontStyle: 'italic' }}>Chaque indice resserre le cercle des suspects. Recoupez-le avec les fiches des convives.</p>
      </div>
    </Shell>
  );
}

// ===================== 8. DEATH + FANTÔME (innocent) =====================
function ScreenDeath({ goNext }) {
  const [ghost, setGhost] = useStateP(false);
  if (!ghost) {
    return (
      <Shell footer={<button className="btn-ghost" onClick={() => setGhost(true)}>Revenir hanter la table&nbsp;→</button>}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 18 }}>
          <div className="label" style={{ color: 'var(--blood-bright)' }}>Le couteau vous a trouvé</div>
          <div style={{ fontSize: 64, color: 'var(--blood)' }}>†</div>
          <h2 className="t-display" style={{ color: 'var(--blood-bright)', fontSize: 38, margin: 0 }}>Vous êtes morte</h2>
          <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 19, fontStyle: 'italic', maxWidth: 260 }}>On vous a retrouvée derrière les tentures du grand salon. Mais votre rôle, lui, n'est pas terminé.</p>
        </div>
      </Shell>
    );
  }
  return (
    <Shell footer={<button className="btn" onClick={goNext}>Souffler un indice puis voter</button>}>
      <div style={{ textAlign: 'center', marginTop: 10, marginBottom: 16 }}>
        <div style={{ fontSize: 46, color: '#8ea2c0', opacity: 0.85 }}>◌</div>
        <div className="label" style={{ color: '#8ea2c0' }}>Vous êtes désormais un Fantôme</div>
        <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 26, margin: '6px 0' }}>Hanter, c'est jouer</h2>
      </div>
      <div className="wood" style={{ padding: '16px', borderLeft: '3px solid #8ea2c0' }}>
        <p className="t-body" style={{ color: 'var(--cream)', fontSize: 17, margin: '0 0 12px' }}>Une fois par tour, vous pouvez souffler aux vivants un <b>indice cryptique</b>. Vous conservez votre voix au <b>vote final</b> en tant que juré.</p>
        <div className="parchment" style={{ padding: '12px 14px' }}>
          <div className="label" style={{ color: 'var(--gold-deep)', marginBottom: 4 }}>Votre murmure d'outre-tombe</div>
          <p className="t-mono" style={{ color: 'var(--ink)', fontSize: 14, margin: 0, fontStyle: 'italic' }}>« Cherchez la main qui ne tremble pas en signant. »</p>
        </div>
      </div>
    </Shell>
  );
}

// ===================== 9. VOTE =====================
function ScreenVote({ goNext, role, meId }) {
  const left = useDeadline(45, false);
  const candidates = PLAYERS.filter(p => p.id !== meId && p.status === 'alive').slice(0, 6);
  const [pick, setPick] = useStateP(null);
  const [cast, setCast] = useStateP(false);

  if (cast) {
    return (
      <Shell footer={<button className="btn" onClick={goNext}>Voir le verdict</button>}>
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 14 }}>
          <div className="label">Bulletin déposé</div>
          <div style={{ fontSize: 40, color: 'var(--gold)' }}>⚖</div>
          <h2 className="t-display" style={{ color: 'var(--cream)', fontSize: 26, margin: 0 }}>La table a tranché</h2>
          <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 18, fontStyle: 'italic', maxWidth: 250 }}>Vous avez désigné <b style={{ color: 'var(--gold-bright)' }}>{candidates.find(c => c.id === pick)?.character}</b>. Le dépouillement commence.</p>
        </div>
      </Shell>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingTop: 54 }}>
      <PhaseBar phase="L'heure du vote" left={left} round={3} />
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
        <div className="parchment" style={{ padding: '12px 14px', marginBottom: 14, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ color: 'var(--blood)', fontSize: 18 }}>⚠</span>
          <p className="t-body" style={{ color: 'var(--ink)', fontSize: 16, margin: 0 }}>Accuser un innocent l'élimine du camp des enquêteurs — et <b>sert le Tueur</b>. Votez juste.</p>
        </div>
        <div className="label label-dim" style={{ marginBottom: 8 }}>{role === 'innocent' ? 'Votre voix de juré' : 'Désignez un autre que vous'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {candidates.map(p => (
            <button key={p.id} onClick={() => setPick(p.id)} className="no-tap-highlight" style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '10px 12px', textAlign: 'left', cursor: 'pointer',
              background: pick === p.id ? 'rgba(198,162,86,0.16)' : 'var(--wood)',
              border: `1px solid ${pick === p.id ? 'var(--gold)' : 'var(--wood-edge)'}`, borderRadius: 5,
            }}>
              <Crest name={p.character} size={36} />
              <div style={{ flex: 1 }}>
                <div className="t-body" style={{ color: 'var(--cream)', fontSize: 17, fontWeight: 600 }}>{p.character}</div>
                <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 11 }}>{p.role}</div>
              </div>
              <span style={{ fontSize: 18, color: pick === p.id ? 'var(--gold-bright)' : 'var(--cream-faint)' }}>{pick === p.id ? '☒' : '☐'}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: '12px 18px 30px', borderTop: '1px solid rgba(61,46,29,0.5)' }}>
        <button className="btn" onClick={() => pick && setCast(true)} style={{ opacity: pick ? 1 : 0.45 }}>Déposer mon bulletin</button>
      </div>
    </div>
  );
}

// ===================== 10. END =====================
function ScreenEnd({ role, restart }) {
  const killer = role === 'killer';
  const title = killer ? 'Démasqué' : 'Justice est faite';
  const verdict = PLAYERS.find(p => p.gameRole === 'killer');
  return (
    <Shell footer={<button className="btn-ghost" onClick={restart}>Rejouer la soirée&nbsp;↺</button>}>
      <div style={{ textAlign: 'center', marginTop: 14 }}>
        <div className="label" style={{ color: killer ? 'var(--blood-bright)' : 'var(--gold)' }}>{killer ? 'Le couperet tombe' : 'Verdict de la table'}</div>
        <div style={{ fontSize: 48, color: killer ? 'var(--blood)' : 'var(--gold)', margin: '10px 0 4px' }}>{killer ? '⚰' : '⚖'}</div>
        <h1 className="t-display" style={{ color: 'var(--cream)', fontSize: 40, margin: '0 0 4px' }}>{title}</h1>
        <Ornament size={11} />
      </div>
      <div className="parchment soft-in" style={{ padding: '20px', marginTop: 18, textAlign: 'center' }}>
        <div className="label" style={{ color: 'var(--gold-deep)' }}>{killer ? "L'assassin, c'était vous" : "L'assassin était"}</div>
        <Crest name={verdict.character} size={56} ring="var(--gold-deep)" />
        <h2 className="t-display" style={{ color: 'var(--ink)', fontSize: 26, margin: '8px 0 2px' }}>{verdict.character}</h2>
        <div className="t-mono" style={{ color: 'var(--ink-dim)', fontSize: 12, marginBottom: 12 }}>{verdict.role} · {verdict.pseudo}</div>
        <div style={{ borderTop: '1px solid rgba(138,111,56,0.4)', paddingTop: 12 }}>
          <p className="t-body" style={{ color: 'var(--ink)', fontSize: 18, margin: 0, fontStyle: 'italic' }}>
            {killer
              ? "Le testament vous a trahi. La table a recoupé l'aconit, les gants et le mobile, et lu votre nom. Vous tombez à l'aube."
              : "L'aconit, les gants, le testament : trois indices, une seule main. Le Notaire est confondu. Les convives survivants l'emportent."}
          </p>
        </div>
      </div>
      <div className="wood" style={{ padding: '12px 16px', marginTop: 14, display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
        {[['Tours', '3'], ['Victimes', '4'], ['Survivants', '15']].map(([k, v]) => (
          <div key={k}>
            <div className="t-display" style={{ color: 'var(--gold-bright)', fontSize: 24 }}>{v}</div>
            <div className="label label-dim" style={{ fontSize: 9 }}>{k}</div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

// ===================== routeur joueur =====================
function PlayerApp({ stepKey, role, mechanic, goNext, restart }) {
  const meId = role === 'killer' ? ME_KILLER.meId : ME_INNOCENT.meId;
  const map = {
    join: ScreenJoin, lobby: ScreenLobby, reveal: ScreenReveal, plan: ScreenPlan, intro: ScreenIntro,
    round: ScreenRound, murder: ScreenMurder, clue: ScreenClue, death: ScreenDeath, vote: ScreenVote, end: ScreenEnd,
  };
  const C = map[stepKey] || ScreenJoin;
  return (
    <div className="manor-bg" style={{ height: '100%', color: 'var(--cream)', position: 'relative' }}>
      <C goNext={goNext} role={role} mechanic={mechanic} restart={restart} meId={meId} />
    </div>
  );
}

Object.assign(window, { PlayerApp, getSteps, STEP_LABELS });
