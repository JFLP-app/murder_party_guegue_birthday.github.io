// plan.jsx — Feuille de route de l'assassin + fiche convive détaillée + corps de fiche réutilisable
const { useState: useStatePlan } = React;

// petit bloc de section pour une fiche (sur parchemin)
function FSec({ label, children, tight }) {
  return (
    <div style={{ marginBottom: tight ? 10 : 14 }}>
      <div className="label" style={{ color: 'var(--gold-deep)', marginBottom: 5 }}>{label}</div>
      {children}
    </div>
  );
}

// Corps de fiche personnage réutilisable (reveal du joueur + détail d'un convive).
// flags : showSecret / showKnows / showObjective (privé) — sinon on s'en tient au public/rumeur.
function FicheBody({ data, killer = false, showSecret, showKnows, showObjective }) {
  if (!data) return null;
  return (
    <div>
      <FSec label="Apparence" tight>
        <p className="t-body" style={{ color: 'var(--ink)', fontSize: 17, margin: 0 }}>{data.appearance}</p>
      </FSec>
      <FSec label="Traits" tight>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {data.traits.map(t => (
            <span key={t} className="t-mono" style={{ fontSize: 11, color: 'var(--ink)', border: '1px solid rgba(138,111,56,0.5)', borderRadius: 3, padding: '3px 8px' }}>{t}</span>
          ))}
        </div>
      </FSec>
      <FSec label="Liens" tight>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {data.relations.map((r, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
              <span className="t-body" style={{ color: 'var(--ink)', fontSize: 16, fontWeight: 600, flexShrink: 0 }}>{r.who}</span>
              <span style={{ color: 'var(--gold-deep)', fontSize: 11 }}>—</span>
              <span className="t-body" style={{ color: 'var(--ink-dim)', fontSize: 15, fontStyle: 'italic' }}>{r.link}</span>
            </div>
          ))}
        </div>
      </FSec>
      <FSec label={killer ? "Votre mobile" : "Mobile possible"} tight>
        <p className="t-body" style={{ color: killer ? 'var(--blood)' : 'var(--ink)', fontSize: 16, margin: 0, fontStyle: 'italic' }}>{data.motive}</p>
      </FSec>
      {showSecret && (
        <FSec label="Ce que vous cachez" tight>
          <p className="t-body" style={{ color: 'var(--ink)', fontSize: 16, margin: 0, fontStyle: 'italic' }}>{data.secret}</p>
        </FSec>
      )}
      {showKnows && (
        <FSec label="Ce que vous savez" tight>
          <ul style={{ margin: 0, paddingLeft: 16 }}>
            {data.knows.map((k, i) => (
              <li key={i} className="t-body" style={{ color: 'var(--ink)', fontSize: 16, marginBottom: 3 }}>{k}</li>
            ))}
          </ul>
        </FSec>
      )}
      {showObjective && (
        <div style={{ borderTop: '1px solid rgba(138,111,56,0.4)', paddingTop: 12, marginTop: 4 }}>
          <div className="label" style={{ color: 'var(--gold-deep)', marginBottom: 5 }}>Votre objectif</div>
          <p className="t-body" style={{ color: 'var(--ink)', fontSize: 17, margin: 0 }}>{data.objective}</p>
        </div>
      )}
    </div>
  );
}

// Enveloppe overlay (feuille montante dans le téléphone)
function Sheet({ children, onClose, accent = 'var(--gold)' }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40, display: 'flex', flexDirection: 'column' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(8,6,4,0.72)', backdropFilter: 'blur(2px)' }} />
      <div className="soft-in" style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, top: 46,
        background: 'var(--bg-2)', borderTop: `2px solid ${accent}`, borderRadius: '16px 16px 0 0',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {children}
      </div>
    </div>
  );
}

function SheetHead({ title, sub, onClose, accent = 'var(--gold)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px 12px', borderBottom: '1px solid var(--wood-edge)' }}>
      <div>
        <div className="label" style={{ color: accent }}>{sub}</div>
        <div className="t-display" style={{ color: 'var(--cream)', fontSize: 21, marginTop: 2 }}>{title}</div>
      </div>
      <button onClick={onClose} style={{ background: 'var(--wood)', border: '1px solid var(--wood-edge)', color: 'var(--cream)', borderRadius: 20, width: 34, height: 34, cursor: 'pointer', fontSize: 16 }}>✕</button>
    </div>
  );
}

// ===================== FEUILLE DE ROUTE DE L'ASSASSIN =====================
// Corps réutilisable (écran plein + overlay)
function PlanContent() {
  const P = KILLER_PLAN;
  const prioColor = { 'Critique': 'var(--blood-bright)', 'Haute': '#d98a4a', 'Moyenne': 'var(--gold)' };
  return (
    <div>
        {/* mobile + arme */}
        <div className="parchment" style={{ padding: '16px 18px', marginBottom: 14 }}>
          <FSec label="Votre mobile" tight>
            <p className="t-body" style={{ color: 'var(--ink)', fontSize: 17, margin: 0, fontStyle: 'italic' }}>{P.mobile}</p>
          </FSec>
          <div style={{ borderTop: '1px solid rgba(138,111,56,0.4)', paddingTop: 10 }}>
            <div className="label" style={{ color: 'var(--gold-deep)', marginBottom: 4 }}>Le poison</div>
            <p className="t-body" style={{ color: 'var(--ink)', fontSize: 15, margin: 0 }}>{P.weapon}</p>
          </div>
        </div>

        {/* cibles prioritaires */}
        <div className="label" style={{ color: 'var(--blood-bright)', marginBottom: 8 }}>Cibles prioritaires</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 16 }}>
          {P.targets.map((tg, i) => (
            <div key={tg.id} className="wood" style={{ padding: '12px 13px', borderLeft: `3px solid ${prioColor[tg.priority]}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <Crest name={tg.name} size={34} ring="#5e1f1b" />
                <div style={{ flex: 1 }}>
                  <div className="t-body" style={{ color: 'var(--cream)', fontSize: 16, fontWeight: 600 }}>{tg.name}</div>
                  <div className="t-mono" style={{ color: 'var(--cream-faint)', fontSize: 10 }}>{tg.role}</div>
                </div>
                <span className="t-mono" style={{ fontSize: 9, letterSpacing: '0.08em', color: prioColor[tg.priority], border: `1px solid ${prioColor[tg.priority]}`, borderRadius: 3, padding: '3px 7px' }}>{tg.priority.toUpperCase()}</span>
              </div>
              <p className="t-body" style={{ color: 'var(--cream)', fontSize: 15, margin: '0 0 8px' }}>{tg.why}</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 6 }}>
                <span className="t-mono" style={{ fontSize: 10, color: 'var(--gold-bright)' }}>⏱ {tg.window}</span>
              </div>
              <div style={{ display: 'flex', gap: 7, alignItems: 'flex-start', background: 'rgba(0,0,0,0.25)', borderRadius: 4, padding: '8px 10px' }}>
                <span className="t-mono" style={{ fontSize: 9, color: 'var(--cream-faint)', flexShrink: 0, marginTop: 2 }}>PLAN B</span>
                <span className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 14, fontStyle: 'italic' }}>{tg.planB}</span>
              </div>
            </div>
          ))}
        </div>

        {/* objectifs bonus */}
        <div className="label" style={{ color: 'var(--gold)', marginBottom: 8 }}>Objectifs bonus (facultatifs)</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 16 }}>
          {P.bonus.map((b, i) => (
            <div key={i} className="wood" style={{ padding: '11px 13px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--gold)', fontSize: 14, marginTop: 1 }}>✦</span>
              <div style={{ flex: 1 }}>
                <p className="t-body" style={{ color: 'var(--cream)', fontSize: 15, margin: 0 }}>{b.text}</p>
                <span className="t-mono" style={{ fontSize: 10, color: 'var(--gold-bright)' }}>{b.reward}</span>
              </div>
            </div>
          ))}
        </div>

        {/* jalons */}
        <div className="label" style={{ color: 'var(--cream-dim)', marginBottom: 8 }}>Jalons de la partie</div>
        <div style={{ position: 'relative', paddingLeft: 18 }}>
          <div style={{ position: 'absolute', left: 4, top: 4, bottom: 4, width: 1, background: 'var(--wood-edge)' }} />
          {P.beats.map((b, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: 12 }}>
              <span style={{ position: 'absolute', left: -18, top: 3, width: 9, height: 9, borderRadius: '50%', background: 'var(--gold)', border: '2px solid var(--bg-2)' }} />
              <div className="t-mono" style={{ fontSize: 10, color: 'var(--gold-bright)', letterSpacing: '0.06em' }}>{b.at}</div>
              <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 15, margin: '2px 0 0' }}>{b.text}</p>
            </div>
          ))}
        </div>
    </div>
  );
}

function KillerPlan({ onClose }) {
  return (
    <Sheet onClose={onClose} accent="var(--blood)">
      <SheetHead title="Votre feuille de route" sub="Dossier de l'assassin · confidentiel" onClose={onClose} accent="var(--blood-bright)" />
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px 26px' }}>
        <PlanContent />
      </div>
    </Sheet>
  );
}

// ===================== FICHE CONVIVE (vu par un autre joueur) =====================
function ConvictDetail({ id, onClose }) {
  const data = CHARACTERS[id];
  if (!data) { return <Sheet onClose={onClose}><SheetHead title="Convive" sub="Dossier" onClose={onClose} /></Sheet>; }
  return (
    <Sheet onClose={onClose} accent="var(--gold)">
      <SheetHead title={data.character} sub={data.role} onClose={onClose} />
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px 26px' }}>
        <div className="parchment" style={{ padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <Crest name={data.character} size={48} ring="var(--gold-deep)" />
            <div>
              <div className="t-display" style={{ color: 'var(--ink)', fontSize: 19 }}>{data.character}</div>
              <div className="label" style={{ color: 'var(--gold-deep)' }}>{data.role}</div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(138,111,56,0.4)', paddingTop: 12 }}>
            {/* public + rumeur seulement : ni secret ni savoir privé d'autrui */}
            <FicheBody data={data} />
          </div>
        </div>
        <div className="wood" style={{ padding: '11px 13px', marginTop: 12, display: 'flex', gap: 9, alignItems: 'flex-start' }}>
          <span style={{ color: 'var(--cream-faint)', fontSize: 14 }}>👁</span>
          <p className="t-body" style={{ color: 'var(--cream-dim)', fontSize: 14, margin: 0, fontStyle: 'italic' }}>
            Vous ne voyez que ce qui est public ou murmuré. Son secret et ce qu'il sait vraiment restent cachés — à vous de recouper.
          </p>
        </div>
      </div>
    </Sheet>
  );
}

Object.assign(window, { FicheBody, PlanContent, KillerPlan, ConvictDetail, Sheet, SheetHead });
