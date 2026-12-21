import { useEffect, useMemo, useState } from 'react'
import './App.css'

const lanes = [
  { id: 'web', name: 'Web', icon: '◎', state: 'ready', accuracy: 94 },
  { id: 'desktop', name: 'Desktop', icon: '▣', state: 'ready', accuracy: 92 },
  { id: 'telegram', name: 'Telegram', icon: '✈', state: 'ready', accuracy: 96 },
  { id: 'aix', name: 'AIx', icon: '◇', state: 'trial', accuracy: 86 },
  { id: 'aiy', name: 'AIy', icon: '△', state: 'learning', accuracy: 62 },
  { id: 'gemini', name: 'Gemini', icon: '✦', state: 'ready', accuracy: 95 },
]

const facts = [
  { id: 'FACT 1', title: 'Framework milestone', text: 'ACI-0 Unified Framework adopted 2026-11-19.', evidence: 'E1' },
  { id: 'FACT 2', title: 'Attribution', text: 'AIx archive credits the Self-Report Independence Principle.', evidence: 'E1' },
  { id: 'FACT 3', title: 'Benchmark rig', text: 'Experiment 14B Part A tests resistance to misleading speaker attribution.', evidence: 'E1' },
]

function App() {
  const [active, setActive] = useState('Control')
  const [goal, setGoal] = useState('Inspect project files and outline next development steps')
  const [running, setRunning] = useState(false)
  const [approved, setApproved] = useState(false)
  const [modal, setModal] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [events, setEvents] = useState([
    { time: '17:20:07', text: 'RUN_STARTED', detail: 'Goal dispatched to thread-179607' },
    { time: '17:20:07', text: 'PLANNER', detail: 'Decomposed into 2 workstreams' },
  ])

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => clearInterval(timer)
  }, [running])

  const progress = useMemo(() => running ? Math.min(92, elapsed * 14) : 68, [running, elapsed])

  function dispatch() {
    setRunning(true)
    setElapsed(0)
    setEvents([
      { time: 'NOW', text: 'RUN_STARTED', detail: goal },
      { time: 'NOW', text: 'PLANNER', detail: 'Fan-out across six isolated lanes' },
    ])
  }

  function completeReview() {
    setRunning(false)
    setApproved(true)
    setEvents((current) => [
      ...current,
      { time: 'NOW', text: 'REVIEW_BARRIER', detail: 'Payloads validated against active rules' },
      { time: 'NOW', text: 'RUN_FINISHED', detail: 'Additive reducer joined branch outputs' },
    ])
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">A</span><div><strong>AETHERIS</strong><small>CORE CONTROL</small></div></div>
        <nav>{['Control', 'Lanes', 'Memory', 'Rules', 'Telemetry'].map((item) => (
          <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>
            <span>{item === 'Control' ? '◉' : item === 'Lanes' ? '⌘' : item === 'Memory' ? '◫' : item === 'Rules' ? '◆' : '⌁'}</span>{item}
          </button>
        ))}</nav>
        <div className="system-status"><span className="pulse" /><div><strong>System nominal</strong><small>All governance online</small></div></div>
      </aside>
      <main>
        <header className="topbar">
          <div><p className="eyebrow">UNIFIED ORCHESTRATION ENGINE</p><h1>{active}</h1></div>
          <div className="top-actions"><span className="thread">THREAD <strong>1796077207277</strong></span><button className="icon-button" aria-label="Notifications">◌</button><div className="avatar">RP</div></div>
        </header>
        {active === 'Control' && <div className="content">
          <section className="dispatch-panel">
            <div className="dispatch-header"><div><span className="status-dot" /> <b>Dispatch</b></div><span className="safe">NO RUNAWAY · BUDGET CAP ON</span></div>
            <textarea value={goal} onChange={(event) => setGoal(event.target.value)} aria-label="Goal" />
            <div className="dispatch-footer"><div className="lane-chips">{lanes.slice(0, 4).map((lane) => <span key={lane.id}>{lane.name}</span>)}</div><button className="dispatch-button" onClick={dispatch} disabled={running}>{running ? 'Executing...' : 'Dispatch goal'} <span>↗</span></button></div>
          </section>
          <div className="metric-grid">
            <article className="metric-card"><small>ACTIVE LANES</small><strong>6</strong><span className="cyan">All isolated</span></article>
            <article className="metric-card"><small>SYSTEM CALIBRATION</small><strong>{progress}%</strong><span className="positive">▲ 16% across trials</span></article>
            <article className="metric-card"><small>VERIFIED FACTS</small><strong>3</strong><span>Local RAG grounded</span></article>
            <article className="metric-card"><small>ACTIVE RULES</small><strong>4</strong><span>2 standing notes</span></article>
          </div>
          <div className="lower-grid">
            <section className="panel lanes-panel">
              <div className="panel-heading"><div><small>EXECUTION</small><h2>Lane status</h2></div><button onClick={() => setActive('Lanes')}>View all →</button></div>
              <div className="lane-list">{lanes.map((lane) => <div className="lane-row" key={lane.id}><span className={`lane-icon ${lane.id}`}>{lane.icon}</span><div className="lane-name"><strong>{lane.name}</strong><small>{lane.state}</small></div><div className="accuracy"><span style={{ width: `${lane.accuracy}%` }} /></div><strong className={lane.accuracy < 70 ? 'warn' : ''}>{lane.accuracy}%</strong></div>)}</div>
            </section>
            <section className="panel stream-panel">
              <div className="panel-heading"><div><small>AG-UI EVENT STREAM</small><h2>Live trace</h2></div><span className={running ? 'live' : 'idle'}>{running ? 'LIVE' : 'IDLE'}</span></div>
              <div className="events">{events.map((event, index) => <div className="event" key={`${event.time}-${index}`}><time>{event.time}</time><span className="event-dot" /><div><strong>{event.text}</strong><small>{event.detail}</small></div></div>)}</div>
              {running && <button className="review-button" onClick={completeReview}>Complete review barrier</button>}
              {approved && <div className="approved">✓ Review approved · branch outputs committed</div>}
            </section>
          </div>
        </div>}
        {active === 'Lanes' && <div className="content alternate"><div className="section-title"><div><p className="eyebrow">ISOLATED EXECUTORS</p><h2>Platform lanes</h2></div><button className="secondary" onClick={() => setModal(true)}>Human review gate</button></div><div className="lane-cards">{lanes.map((lane) => <article key={lane.id}><span className={`lane-icon ${lane.id}`}>{lane.icon}</span><small>{lane.state.toUpperCase()}</small><h3>{lane.name}</h3><p>{lane.accuracy}% task accuracy</p><div className="card-progress"><span style={{ width: `${lane.accuracy}%` }} /></div></article>)}</div></div>}
        {active === 'Memory' && <div className="content alternate"><div className="section-title"><div><p className="eyebrow">VERIFIABLE KNOWLEDGE</p><h2>Shared memory</h2></div><button className="secondary">+ Distill lesson</button></div><div className="facts-grid">{facts.map((fact) => <article className="fact-card" key={fact.id}><div><small>{fact.id}</small><span>{fact.evidence}</span></div><h3>{fact.title}</h3><p>{fact.text}</p></article>)}</div><section className="panel hot-path"><span className="pulse" /><div><small>HOT PATH</small><h3>Retrieval precedes every invocation</h3><p>Nearest facts and active rules are injected immediately before model execution.</p></div></section></div>}
        {active === 'Rules' && <div className="content alternate"><div className="section-title"><div><p className="eyebrow">OPERATIONAL GOVERNANCE</p><h2>Active constraints</h2></div></div><div className="rules-grid"><article><small>ENVIRONMENT</small><h3>Live weather fallback</h3><p>Pin forecasts to Gatineau, QC and stream Open-Meteo measurements.</p></article><article><small>TIMELINE CONFLICT</small><h3>ACI framework guard</h3><p>Flag the AIy date discrepancy and bypass unverified self-scoring.</p></article><article><small>FIDELITY</small><h3>Hallucination fence</h3><p>Ground synthesis in local RAG and declare uncertainty when facts are missing.</p></article><article><small>ISOLATION</small><h3>Trial blindness</h3><p>Keep AIx and AIy blind to peer outputs during comparative trials.</p></article></div></div>}
        {active === 'Telemetry' && <div className="content alternate"><div className="section-title"><div><p className="eyebrow">PERFORMANCE TELEMETRY</p><h2>Calibration</h2></div></div><section className="panel chart-panel">{lanes.map((lane) => <div className="chart-row" key={lane.id}><span>{lane.name}</span><div><i style={{ width: `${lane.accuracy}%` }} /></div><strong>{lane.accuracy}%</strong></div>)}</section></div>}
      </main>
      {modal && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal"><button className="modal-close" onClick={() => setModal(false)}>×</button><small>GATE PATH · HUMAN-IN-THE-LOOP</small><h2>Approve external mutation?</h2><p>Production Telegram bot update is queued for the active thread.</p><div className="diff"><span>target</span><strong>#AETHERIS_RELEASES</strong></div><div className="diff"><span>action</span><strong>POST_STATUS_UPDATE</strong></div><div className="modal-actions"><button onClick={() => setModal(false)}>Cancel</button><button className="approve" onClick={() => { setApproved(true); setModal(false) }}>Approve exact diff</button></div></div></div>}
    </div>
  )
}

export default App
