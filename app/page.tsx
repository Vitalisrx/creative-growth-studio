const productionModes = [
  {
    code: '01',
    title: 'AI-generated',
    copy: 'Rapid concepts, product visuals, voice, motion, and variations—directed by one approved brief.',
    accent: 'lime',
  },
  {
    code: '02',
    title: 'Actor-led',
    copy: 'Book on-camera talent for scripted ads with clear deliverables, usage rights, and timelines.',
    accent: 'orange',
  },
  {
    code: '03',
    title: 'Creator-native',
    copy: 'Commission platform-fluent creators to make content that feels natural in the feed.',
    accent: 'blue',
  },
  {
    code: '04',
    title: 'Influencer distribution',
    copy: 'Pair production with audience access, placement terms, approvals, and performance tracking.',
    accent: 'violet',
  },
  {
    code: '05',
    title: 'Hybrid',
    copy: 'Combine AI speed, human performance, creator taste, and paid distribution in one campaign.',
    accent: 'ink',
  },
];

const operatingSteps = [
  ['01', 'Set the outcome', 'Define the offer, audience, channels, budget, and the result the campaign should create.'],
  ['02', 'Build the brief', 'Turn scattered inputs into one production-ready strategy, concept set, and approval path.'],
  ['03', 'Choose the makers', 'Generate with AI, book talent, commission creators, place with influencers—or blend them.'],
  ['04', 'Produce with control', 'Keep scripts, versions, feedback, deliverables, rights, and payments attached to the work.'],
  ['05', 'Launch everywhere', 'Prepare each asset for its channel and move approved creative into distribution.'],
  ['06', 'Learn what to make next', 'Connect results back to the brief, then recommend the next concepts and variations.'],
];

const revenueLines = [
  ['Small business subscriptions', '$150M'],
  ['Agency and growth-team plans', '$48M'],
  ['Enterprise programs', '$45M'],
  ['Marketplace revenue', '$75M'],
  ['AI and editing usage', '$25M'],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Creative Growth Studio home">
          <span className="wordmark-mark" aria-hidden="true">CG</span>
          <span>Creative Growth</span>
        </a>
        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#system">The system</a>
          <a href="#modes">Production</a>
          <a href="#brand">Brand brief</a>
        </nav>
        <a className="nav-cta" href="#build">Build the first campaign</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Creative operations, rebuilt</p>
          <h1>One brief.<br /><em>Every way</em> to make it perform.</h1>
          <p className="hero-lede">
            A creative growth platform where brands can generate with AI, commission creators,
            hire talent, launch campaigns, and learn what to make next—in one connected loop.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#system">See the system <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#brand">Read the brand overview <span aria-hidden="true">→</span></a>
          </div>
          <div className="mode-line" aria-label="Supported production modes">
            <span>AI</span><i />
            <span>Actors</span><i />
            <span>Creators</span><i />
            <span>Influencers</span><i />
            <span>Hybrid</span>
          </div>
        </div>

        <div className="campaign-board" aria-label="Illustrative campaign workspace">
          <div className="board-head">
            <div>
              <span className="board-kicker">Campaign 018</span>
              <strong>Make everyday energy visible</strong>
            </div>
            <span className="live-pill"><i /> In production</span>
          </div>
          <div className="board-grid">
            <article className="concept-card concept-ai">
              <div className="concept-number">01</div>
              <div className="concept-visual visual-ai"><span>AI</span></div>
              <div className="concept-meta"><strong>Product loop</strong><span>12 variations</span></div>
            </article>
            <article className="concept-card concept-human">
              <div className="concept-number">02</div>
              <div className="concept-visual visual-human"><span>ACTOR</span></div>
              <div className="concept-meta"><strong>Founder story</strong><span>Talent matched</span></div>
            </article>
            <article className="concept-card concept-creator">
              <div className="concept-number">03</div>
              <div className="concept-visual visual-creator"><span>UGC</span></div>
              <div className="concept-meta"><strong>Creator cutdown</strong><span>3 creators</span></div>
            </article>
          </div>
          <div className="board-foot">
            <div className="learning-stack" aria-hidden="true"><span /><span /><span /></div>
            <div><small>Learning signal</small><strong>Shorter hooks are winning</strong></div>
            <span className="signal">+31%</span>
          </div>
        </div>
      </section>

      <section className="proof-bar" aria-label="Core value statement">
        <p>Strategy <span>→</span> Production <span>→</span> Distribution <span>→</span> Learning <span>→</span> Better creative</p>
      </section>

      <section className="section system-section" id="system">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow"><span /> The operating system</p>
            <h2>From objective to iteration, without stitching six tools together.</h2>
          </div>
          <p>
            The product is not another generator or talent directory. It is the connective layer
            that keeps strategy, production, rights, launch, and performance moving as one system.
          </p>
        </div>
        <div className="operating-grid">
          {operatingSteps.map(([number, title, copy]) => (
            <article className="operating-step" key={number}>
              <span className="step-number">{number}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section modes-section" id="modes">
        <div className="section-heading modes-heading">
          <p className="eyebrow light"><span /> One platform, five production paths</p>
          <h2>The format follows the idea—not the other way around.</h2>
          <p>Choose the right production route for each concept, then manage the entire mix from one campaign.</p>
        </div>
        <div className="modes-grid">
          {productionModes.map((mode) => (
            <article className={`mode-card ${mode.accent}`} key={mode.code}>
              <div className="mode-top"><span>{mode.code}</span><i aria-hidden="true" /></div>
              <h3>{mode.title}</h3>
              <p>{mode.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section marketplace-section">
        <div className="marketplace-intro">
          <p className="eyebrow"><span /> A two-sided creative marketplace</p>
          <h2>Better work starts with better terms.</h2>
          <p>
            Every collaboration begins with a defined brief and ends with an accountable delivery.
            No mystery scope. No rights buried in chat. No wondering what happens next.
          </p>
        </div>
        <div className="marketplace-panels">
          <article className="market-panel brand-panel">
            <span className="panel-label">For brands</span>
            <h3>Commission the exact work you need.</h3>
            <ul>
              <li>Compare concepts, makers, pricing, and timelines</li>
              <li>Approve scripts and versions in one place</li>
              <li>Keep usage rights and deliverables attached</li>
              <li>See what performed and recommission faster</li>
            </ul>
            <div className="panel-ticket"><span>Brief quality</span><strong>Production-ready</strong><i>96</i></div>
          </article>
          <article className="market-panel talent-panel">
            <span className="panel-label">For talent</span>
            <h3>Get matched to clear, paid opportunities.</h3>
            <ul>
              <li>See the job, usage, pay, and due date upfront</li>
              <li>Submit, revise, and deliver without chasing threads</li>
              <li>Build a performance-backed creative portfolio</li>
              <li>Receive repeat work from winning concepts</li>
            </ul>
            <div className="talent-row" aria-label="Illustrative talent matches">
              <span className="talent-avatar avatar-one">M</span>
              <span className="talent-avatar avatar-two">J</span>
              <span className="talent-avatar avatar-three">A</span>
              <span className="talent-copy"><strong>3 matched makers</strong><small>Ready for briefing</small></span>
            </div>
          </article>
        </div>
      </section>

      <section className="section intelligence-section">
        <div className="intelligence-copy">
          <p className="eyebrow"><span /> The compounding advantage</p>
          <h2>Every asset becomes a learning signal.</h2>
          <p>
            Creative decisions stop disappearing after launch. The system learns which hooks,
            formats, makers, offers, and audiences create the strongest response—and turns those
            signals into the next brief.
          </p>
          <div className="signal-list">
            <span><i>01</i> What stopped the scroll</span>
            <span><i>02</i> What earned attention</span>
            <span><i>03</i> What moved the audience</span>
            <span><i>04</i> What deserves another version</span>
          </div>
        </div>
        <div className="loop-visual" aria-label="Creative learning loop illustration">
          <div className="loop-ring ring-one" />
          <div className="loop-ring ring-two" />
          <div className="loop-center"><small>Next best</small><strong>Creative move</strong><span>↗</span></div>
          <span className="orbit-label label-brief">Brief</span>
          <span className="orbit-label label-make">Make</span>
          <span className="orbit-label label-launch">Launch</span>
          <span className="orbit-label label-learn">Learn</span>
        </div>
      </section>

      <section className="section brand-section" id="brand">
        <div className="brand-sheet">
          <div className="brand-sheet-head">
            <div><span className="wordmark-mark large" aria-hidden="true">CG</span></div>
            <div>
              <p className="sheet-label">Working brand overview / 01</p>
              <h2>Creative Growth Studio</h2>
              <p>One accountable system for making, launching, and improving creative work.</p>
            </div>
          </div>
          <div className="brand-principles">
            <article><span>Position</span><p>Creative operations and growth intelligence—not just generation, talent sourcing, or ad management.</p></article>
            <article><span>Audience</span><p>Growing brands, lean marketing teams, agencies, and enterprises that need more high-quality creative.</p></article>
            <article><span>Promise</span><p>Turn one clear objective into the right mix of creative work, then learn what deserves to scale.</p></article>
            <article><span>Personality</span><p>Clear, inventive, controlled, optimistic, and ambitious without sounding inflated.</p></article>
          </div>
          <div className="voice-block">
            <span className="sheet-label">Voice</span>
            <div className="voice-lines">
              <p>“Make more. Learn faster.”</p>
              <p>“Every format. One operating system.”</p>
              <p>“Creative production with a memory.”</p>
            </div>
            <div className="voice-rule"><strong>Say:</strong> exact, useful, confident. <strong>Avoid:</strong> “magic,” “guaranteed viral,” or “replace creators.”</div>
          </div>
          <div className="palette-row" aria-label="Brand color palette">
            <span className="swatch swatch-ink">Ink</span>
            <span className="swatch swatch-paper">Paper</span>
            <span className="swatch swatch-lime">Signal</span>
            <span className="swatch swatch-orange">Motion</span>
            <span className="swatch swatch-blue">Focus</span>
          </div>
        </div>
      </section>

      <section className="section scale-section">
        <div className="scale-copy">
          <p className="eyebrow light"><span /> Illustrative scale model</p>
          <h2>A platform-sized business, if the marketplace and learning loop compound.</h2>
          <p>
            This is a simple destination model for the pitch—not a forecast. Real pricing,
            demand, marketplace volume, margins, and valuation would need to be proven.
          </p>
          <div className="scale-total"><span>Illustrative annual net revenue</span><strong>$343M</strong></div>
        </div>
        <div className="revenue-table">
          {revenueLines.map(([label, value]) => (
            <div className="revenue-row" key={label}><span>{label}</span><strong>{value}</strong></div>
          ))}
          <div className="revenue-row total-row"><span>Illustrative value at 3× revenue</span><strong>$1.029B</strong></div>
        </div>
      </section>

      <section className="section build-section" id="build">
        <div className="build-heading">
          <p className="eyebrow"><span /> The perfectionist path</p>
          <h2>Start concierge. Earn the platform.</h2>
        </div>
        <div className="build-track">
          <article><span>Now</span><h3>Concierge studio</h3><p>Manually run briefs, production, approvals, and launches to prove the workflow and language.</p></article>
          <article><span>Next</span><h3>Curated marketplace</h3><p>Bring in trusted actors, creators, editors, and specialists with standard scopes and rights.</p></article>
          <article><span>Then</span><h3>Operating platform</h3><p>Automate the repeatable coordination while keeping important creative judgment human.</p></article>
          <article><span>Moat</span><h3>Learning network</h3><p>Use performance evidence to improve briefs, matching, production choices, and the next commission.</p></article>
        </div>
        <div className="closing-card">
          <div><span className="closing-label">Creative Growth Studio / Concept 01</span><h2>Make the whole creative machine feel like one move.</h2></div>
          <a className="button button-primary" href="mailto:hello@creativegrowth.studio?subject=Creative%20Growth%20Studio%20concept">Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top"><span className="wordmark-mark" aria-hidden="true">CG</span><span>Creative Growth</span></a>
        <p>Concept mockup · No live marketplace, payments, or campaign data.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
