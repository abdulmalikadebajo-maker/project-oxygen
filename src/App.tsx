import { useState } from 'react'
import {
  Activity,
  Bell,
  ChevronRight,
  CircleGauge,
  FlaskConical,
  Leaf,
  LayoutDashboard,
  Map,
  Menu,
  Recycle,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  Wind,
  X,
  Zap,
} from 'lucide-react'
import './App.css'

type Department = {
  id: string
  name: string
  short: string
  icon: typeof Recycle
  status: string
  accent: string
  description: string
  outputs: string[]
}

const departments: Department[] = [
  {
    id: 'A',
    name: 'Waste Reception & Recovery',
    short: 'Resource Recovery',
    icon: Recycle,
    status: 'Feedstock analysis',
    accent: '#8bbd92',
    description: 'Receives, characterizes and separates biodegradable waste streams before routing material to validated processing pathways.',
    outputs: ['Sorted organics', 'Recovered fractions', 'Contamination report'],
  },
  {
    id: 'B',
    name: 'Biological Engineering',
    short: 'Biotechnology',
    icon: FlaskConical,
    status: 'Anaerobic research',
    accent: '#e6a55c',
    description: 'Evaluates anaerobic digestion, fermentation, microbial conversion and wastewater bioremediation for resource recovery.',
    outputs: ['Biogas', 'Digestate', 'Process data'],
  },
  {
    id: 'C',
    name: 'Oxygen Production',
    short: 'Algae & Photosynthesis',
    icon: Wind,
    status: 'Strain screening',
    accent: '#6bb4a7',
    description: 'Uses a separate photosynthetic pathway to cultivate microalgae and assess biomass and oxygen-gas production.',
    outputs: ['Oxygen-rich gas', 'Algal biomass', 'Quality data'],
  },
  {
    id: 'D',
    name: 'Chemical & Physical Engineering',
    short: 'Process Engineering',
    icon: CircleGauge,
    status: 'Concept design',
    accent: '#88a5c8',
    description: 'Provides process design, energy and mass balances, separation concepts, instrumentation and independent safety engineering.',
    outputs: ['Process models', 'PFDs', 'Risk controls'],
  },
  {
    id: 'E',
    name: 'OXYGEN AI',
    short: 'Intelligent Monitoring',
    icon: Activity,
    status: 'Platform prototype',
    accent: '#9b91c7',
    description: 'Unifies sensor data, reporting, predictive analytics and maintenance insights while critical safety controls remain independent.',
    outputs: ['Dashboards', 'Alerts', 'Forecasts'],
  },
]

const activity = [
  { title: 'Feedstock batch OX-2409 characterized', meta: 'Waste Reception · 8 min ago', tone: 'green' },
  { title: 'Photobioreactor light profile updated', meta: 'Oxygen Production · 23 min ago', tone: 'blue' },
  { title: 'Digester sensor variance resolved', meta: 'Biological Engineering · 41 min ago', tone: 'amber' },
  { title: 'Monthly environmental baseline recorded', meta: 'OXYGEN AI · 1 hr ago', tone: 'violet' },
]

function App() {
  const [activeView, setActiveView] = useState('Overview')
  const [selectedDepartment, setSelectedDepartment] = useState(departments[0])
  const [mobileNav, setMobileNav] = useState(false)

  const navItems = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Departments', icon: Map },
    { label: 'OXYGEN AI', icon: Activity },
    { label: 'Research', icon: FlaskConical },
    { label: 'Safety', icon: ShieldCheck },
  ]

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Leaf size={22} strokeWidth={2.2} /></div>
          <div>
            <strong>PROJECT OXYGEN</strong>
            <span>Industrial Research</span>
          </div>
          <button className="icon-button close-nav" onClick={() => setMobileNav(false)} aria-label="Close navigation">
            <X size={18} />
          </button>
        </div>

        <nav>
          <span className="nav-label">Workspace</span>
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={activeView === label ? 'nav-item active' : 'nav-item'}
              onClick={() => {
                setActiveView(label)
                setMobileNav(false)
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="status-line"><span className="status-dot" /> All systems concept-stage</div>
          <button className="profile">
            <div className="avatar">OA</div>
            <div><strong>Oxygen Admin</strong><span>Research workspace</span></div>
            <Settings size={16} />
          </button>
        </div>
      </aside>

      {mobileNav && <button className="nav-backdrop" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}

      <main>
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMobileNav(true)} aria-label="Open navigation">
            <Menu size={20} />
          </button>
          <div className="breadcrumb">
            <span>Workspace</span><ChevronRight size={14} /><strong>{activeView}</strong>
          </div>
          <div className="header-actions">
            <label className="search-box">
              <Search size={16} />
              <input placeholder="Search workspace" aria-label="Search workspace" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification" aria-label="Notifications"><Bell size={18} /><span /></button>
          </div>
        </header>

        <div className="content">
          <section className="page-heading">
            <div>
              <span className="eyebrow">NATIONAL DEVELOPMENT CONCEPT · NIGERIA</span>
              <h1>{activeView}</h1>
            </div>
            <div className="heading-actions">
              <button className="secondary-button"><Map size={16} /> Facility view</button>
              <button className="primary-button"><FlaskConical size={16} /> New research record</button>
            </div>
          </section>

          {activeView === 'Overview' && (
            <>
              <section className="hero-card">
                <div className="hero-copy">
                  <div className="phase-chip"><span /> Phase 1 · Research & validation</div>
                  <h2>Turning waste into resources.<br /><em>Engineering a cleaner future.</em></h2>
                  <p>A multidisciplinary industrial concept for waste recovery, biological conversion and independently validated photosynthetic oxygen research.</p>
                  <button className="text-button">View development roadmap <ChevronRight size={15} /></button>
                </div>
                <div className="hero-visual" aria-label="Connected system diagram">
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                  <div className="core"><Leaf size={30} /><span>O₂</span></div>
                  <div className="orbit-node node-a"><Recycle size={18} /></div>
                  <div className="orbit-node node-b"><FlaskConical size={18} /></div>
                  <div className="orbit-node node-c"><Wind size={18} /></div>
                  <div className="orbit-node node-d"><Activity size={18} /></div>
                </div>
              </section>

              <section className="metrics-grid">
                <article className="metric-card">
                  <div className="metric-top"><span>Current phase</span><div className="metric-icon green"><TrendingUp size={17} /></div></div>
                  <strong>1 of 5</strong>
                  <p>Research & validation</p>
                  <div className="progress"><span style={{ width: '20%' }} /></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top"><span>Departments</span><div className="metric-icon blue"><Users size={17} /></div></div>
                  <strong>5</strong>
                  <p>Interconnected disciplines</p>
                  <div className="mini-tags"><span>A–E</span><span>Integrated</span></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top"><span>Research focus</span><div className="metric-icon amber"><Zap size={17} /></div></div>
                  <strong>8</strong>
                  <p>Validated pathways</p>
                  <div className="mini-tags"><span>Waste</span><span>Biology</span><span>O₂</span></div>
                </article>
                <article className="metric-card">
                  <div className="metric-top"><span>Safety status</span><div className="metric-icon violet"><ShieldCheck size={17} /></div></div>
                  <strong>Framework</strong>
                  <p>Independent controls required</p>
                  <div className="safety-note"><span /> Concept only</div>
                </article>
              </section>

              <section className="main-grid">
                <article className="panel department-panel">
                  <div className="panel-heading">
                    <div><span className="section-kicker">System architecture</span><h3>Departments</h3></div>
                    <button className="text-button" onClick={() => setActiveView('Departments')}>View all <ChevronRight size={15} /></button>
                  </div>
                  <div className="department-list">
                    {departments.map((department) => {
                      const Icon = department.icon
                      return (
                        <button
                          key={department.id}
                          className={selectedDepartment.id === department.id ? 'department-row selected' : 'department-row'}
                          onClick={() => setSelectedDepartment(department)}
                        >
                          <div className="department-icon" style={{ background: `${department.accent}18`, color: department.accent }}>
                            <Icon size={18} />
                          </div>
                          <div className="department-name">
                            <strong>{department.name}</strong>
                            <span>Department {department.id}</span>
                          </div>
                          <span className="department-status">{department.status}</span>
                          <ChevronRight size={16} />
                        </button>
                      )
                    })}
                  </div>
                </article>

                <article className="panel detail-panel">
                  <div className="panel-heading">
                    <div><span className="section-kicker">Department {selectedDepartment.id}</span><h3>{selectedDepartment.short}</h3></div>
                    <div className="live-chip"><span /> Research</div>
                  </div>
                  <p className="detail-description">{selectedDepartment.description}</p>
                  <span className="detail-label">Expected outputs</span>
                  <div className="output-grid">
                    {selectedDepartment.outputs.map((output) => <div key={output}>{output}</div>)}
                  </div>
                  <div className="detail-footer">
                    <span>Validation status</span>
                    <strong>Preliminary concept</strong>
                  </div>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel pathway-panel">
                  <div className="panel-heading">
                    <div><span className="section-kicker">Concept flow</span><h3>Independent process pathways</h3></div>
                  </div>
                  <div className="pathway">
                    <div className="pathway-step"><Recycle size={19} /><strong>Waste streams</strong><span>Characterize</span></div>
                    <ChevronRight className="path-arrow" size={17} />
                    <div className="pathway-step"><FlaskConical size={19} /><strong>Biological conversion</strong><span>Digest / ferment</span></div>
                    <ChevronRight className="path-arrow" size={17} />
                    <div className="pathway-step"><Leaf size={19} /><strong>Resource recovery</strong><span>Separate / treat</span></div>
                  </div>
                  <div className="pathway oxygen-pathway">
                    <div className="pathway-step oxygen"><Wind size={19} /><strong>Light + CO₂ + water</strong><span>Photosynthesis</span></div>
                    <ChevronRight className="path-arrow" size={17} />
                    <div className="pathway-step oxygen"><Wind size={19} /><strong>Algae cultivation</strong><span>Assess O₂-rich gas</span></div>
                    <ChevronRight className="path-arrow" size={17} />
                    <div className="pathway-step oxygen"><ShieldCheck size={19} /><strong>Quality verification</strong><span>Purify / certify</span></div>
                  </div>
                </article>

                <article className="panel activity-panel">
                  <div className="panel-heading">
                    <div><span className="section-kicker">Workspace</span><h3>Recent activity</h3></div>
                  </div>
                  <div className="activity-list">
                    {activity.map((item) => (
                      <div className="activity-row" key={item.title}>
                        <span className={`activity-dot ${item.tone}`} />
                        <div><strong>{item.title}</strong><span>{item.meta}</span></div>
                      </div>
                    ))}
                  </div>
                </article>
              </section>
            </>
          )}

          {activeView !== 'Overview' && (
            <section className="placeholder-panel panel">
              <div className="placeholder-icon">
                {activeView === 'Safety' ? <ShieldCheck size={28} /> : <LayoutDashboard size={28} />}
              </div>
              <h2>{activeView} workspace</h2>
              <p>This interface is prepared for the Project Oxygen development programme. Detailed models, records and approvals can be added as evidence is validated.</p>
              <button className="primary-button" onClick={() => setActiveView('Overview')}>Return to overview</button>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
