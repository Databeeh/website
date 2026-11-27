import './style.css'
import { renderAuthPage } from './auth'

const app = document.querySelector<HTMLDivElement>('#app')!
const authMode = new URLSearchParams(window.location.search).get('auth')

if (authMode === 'signin' || authMode === 'signup') {
  renderAuthPage(app, authMode)
} else {
  app.innerHTML = `
  <header class="site-header">
    <a class="wordmark" href="#" aria-label="Orbit home">
      <span class="wordmark-icon" aria-hidden="true">✳</span> ORBIT
    </a>
    <nav aria-label="Main navigation">
      <a href="#explorer">The explorer</a>
      <a href="#field-notes">Field notes</a>
      <a href="?auth=signin">Sign in</a>
      <a href="?auth=signup">Create account</a>
    </nav>
    <a class="header-cta" href="#explorer">Start exploring <span aria-hidden="true">↗</span></a>
  </header>

  <main>
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="status-dot"></span> A FIELD GUIDE TO THE UNIVERSE</p>
        <h1 id="hero-title">Space is<br>closer than<br><span>you think.</span></h1>
        <p class="hero-description">Big ideas. Cosmic scales. A universe that suddenly makes a little more sense.</p>
        <a class="primary-button" href="#explorer">Take a look around <span aria-hidden="true">↓</span></a>
        <div class="hero-footnote"><span>01 / 03</span><span class="footnote-line"></span><span>OUR COSMIC ADDRESS</span></div>
      </div>
      <div class="cosmos-art" aria-label="Illustration of Earth and the Moon orbiting in space" role="img">
        <div class="starfield" aria-hidden="true"></div>
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="orbit orbit-three"></div>
        <div class="sun-glow"></div>
        <div class="earth">
          <div class="earth-shade"></div>
          <div class="earth-land"></div>
        </div>
        <div class="moon"><div class="moon-crater crater-one"></div><div class="moon-crater crater-two"></div><div class="moon-crater crater-three"></div></div>
        <div class="planet-label earth-label"><span>YOU ARE HERE</span><b>Earth</b></div>
        <div class="planet-label moon-label"><span>OUR NEAREST NEIGHBOR</span><b>The Moon</b></div>
        <div class="distance-note"><span class="distance-dash"></span><span>384,400 km<br><i>between us</i></span></div>
        <span class="art-caption">A LITTLE PATCH OF THE COSMOS <span>— 01</span></span>
      </div>
      <div class="hero-bottom"><span>AN UNFINISHED MAP OF EVERYTHING</span><span>SCROLL TO WANDER&nbsp; ↓</span></div>
    </section>

    <section class="intro-section" id="field-notes">
      <div class="section-marker"><span>01</span> / FIRST, THE BIG PICTURE</div>
      <div class="intro-grid">
        <h2>Not so far<br><em>out there.</em></h2>
        <div class="intro-copy">
          <p>Space isn't an empty backdrop. It's a place full of motion, strange rules, and distances that make your imagination stretch.</p>
          <p>Let's make it feel a little less impossible. Start with one idea, then follow it wherever it goes.</p>
          <a class="text-link" href="#explorer">Meet the big three <span aria-hidden="true">↘</span></a>
        </div>
      </div>
      <div class="fact-strip">
        <div class="fact"><span class="fact-index">A / OUR STAR</span><strong>8<span>m</span> 20<span>s</span></strong><p>for sunlight to reach Earth</p></div>
        <div class="fact"><span class="fact-index">B / OUR NEIGHBOR</span><strong>1.3<span>s</span></strong><p>for moonlight to reach us</p></div>
        <div class="fact"><span class="fact-index">C / OUR GALAXY</span><strong>100<span>k</span></strong><p>light-years from edge to edge</p></div>
        <div class="fact-aside">The universe is big.<br>Our curiosity is bigger. <span>✳</span></div>
      </div>
    </section>

    <section class="explorer-section" id="explorer">
      <div class="section-marker light-marker"><span>02</span> / YOUR POCKET-SIZE OBSERVATORY</div>
      <div class="explorer-heading">
        <div><p class="eyebrow light-eyebrow">PICK A COSMIC CLUE</p><h2>Three ways to<br>see the universe.</h2></div>
        <p class="explorer-aside">Some things are easier to understand when you can play with them. Go on.</p>
      </div>
      <div class="explorer-layout">
        <div class="concept-tabs" role="tablist" aria-label="Choose a space concept">
          <button class="concept-tab active" id="tab-gravity" role="tab" aria-selected="true" aria-controls="concept-panel" data-concept="gravity"><span class="tab-number">01</span><span class="tab-title">Gravity</span><span class="tab-hint">The shape of a fall</span><span class="tab-arrow">↗</span></button>
          <button class="concept-tab" id="tab-light" role="tab" aria-selected="false" aria-controls="concept-panel" data-concept="light"><span class="tab-number">02</span><span class="tab-title">Light</span><span class="tab-hint">A messenger from the past</span><span class="tab-arrow">↗</span></button>
          <button class="concept-tab" id="tab-scale" role="tab" aria-selected="false" aria-controls="concept-panel" data-concept="scale"><span class="tab-number">03</span><span class="tab-title">Scale</span><span class="tab-hint">The mind-bending distances</span><span class="tab-arrow">↗</span></button>
          <div class="tab-footnote"><span class="status-dot"></span> THREE SMALL DOORS. ENDLESS SPACE.</div>
        </div>
        <article class="concept-panel" id="concept-panel" role="tabpanel" aria-labelledby="tab-gravity">
          <div class="panel-topline"><span id="panel-category">THE INVISIBLE PULL</span><span id="panel-count">01 — 03</span></div>
          <div class="concept-visual gravity-visual" id="concept-visual" aria-hidden="true">
            <div class="visual-stars"></div>
            <div class="gravity-grid"><i></i><i></i><i></i><i></i><i></i></div>
            <div class="visual-orbit"></div><div class="visual-planet"></div><div class="visual-moon"></div>
            <div class="visual-caption">MASS BENDS THE MAP</div>
          </div>
          <div class="panel-bottom">
            <div><h3 id="concept-title">Gravity gives<br>space its curves.</h3><p id="concept-copy">Think of a bowling ball resting on a trampoline. The dip it makes is a bit like how a massive object bends the space around it—and guides everything nearby.</p></div>
            <a class="round-link" href="#concept-panel" aria-label="Explore this concept"><span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
    </section>

    <section class="closing-section">
      <span class="closing-spark" aria-hidden="true">✳</span>
      <p class="eyebrow">THERE'S ALWAYS MORE SKY</p>
      <h2>Keep looking<br><em>up.</em></h2>
      <p class="closing-copy">The best thing about the universe? There's always another question worth asking.</p>
      <a class="primary-button dark-button" href="#hero-title">Back to the beginning <span aria-hidden="true">↑</span></a>
      <div class="closing-orbit closing-orbit-one"></div><div class="closing-orbit closing-orbit-two"></div><div class="closing-planet"></div>
    </section>
  </main>

  <footer class="site-footer"><a class="wordmark footer-mark" href="#"><span class="wordmark-icon" aria-hidden="true">✳</span> ORBIT</a><span>MADE FOR THE CURIOUS, ON THIS LITTLE PLANET.</span><span>KEEP YOUR EYES ON THE SKY&nbsp; ✳</span></footer>
`

const concepts = {
  gravity: {
    category: 'THE INVISIBLE PULL',
    count: '01 — 03',
    title: 'Gravity gives<br>space its curves.',
    copy: 'Think of a bowling ball resting on a trampoline. The dip it makes is a bit like how a massive object bends the space around it—and guides everything nearby.',
    caption: 'MASS BENDS THE MAP',
  },
  light: {
    category: 'A COSMIC TIME MACHINE',
    count: '02 — 03',
    title: 'Looking out is<br>looking back.',
    copy: 'Light takes time to travel. Sunlight arrives in about eight minutes, so every glance at the night sky is a little window into the universe’s past.',
    caption: 'LIGHT BRINGS US THE PAST',
  },
  scale: {
    category: 'A VERY BIG NEIGHBORHOOD',
    count: '03 — 03',
    title: 'The universe<br>has room to roam.',
    copy: 'Our nearest star beyond the Sun is so far away that its light travels for over four years to reach us. Space makes even the closest neighbors feel distant.',
    caption: 'OUR NEIGHBORHOOD, TO SCALE*',
  },
} as const

const tabs = document.querySelectorAll<HTMLButtonElement>('.concept-tab')
const panel = document.querySelector<HTMLElement>('#concept-panel')!
const category = document.querySelector<HTMLElement>('#panel-category')!
const count = document.querySelector<HTMLElement>('#panel-count')!
const title = document.querySelector<HTMLElement>('#concept-title')!
const copy = document.querySelector<HTMLElement>('#concept-copy')!
const visual = document.querySelector<HTMLElement>('#concept-visual')!

tabs.forEach((tab) => {
  tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1

  tab.addEventListener('click', () => {
    const concept = tab.dataset.concept as keyof typeof concepts
    const details = concepts[concept]

    tabs.forEach((item) => {
      const selected = item === tab
      item.classList.toggle('active', selected)
      item.setAttribute('aria-selected', String(selected))
      item.tabIndex = selected ? 0 : -1
    })

    panel.setAttribute('aria-labelledby', tab.id)
    category.textContent = details.category
    count.textContent = details.count
    title.innerHTML = details.title
    copy.textContent = details.copy
    visual.className = `concept-visual ${concept}-visual`
    visual.querySelector<HTMLElement>('.visual-caption')!.textContent = details.caption
  })

  tab.addEventListener('keydown', (event: KeyboardEvent) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const currentIndex = Array.from(tabs).indexOf(tab)
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? tabs.length - 1
        : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
    tabs[nextIndex].focus()
    tabs[nextIndex].click()
  })
})
}
