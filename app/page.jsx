import Hero from "../components/Hero";
import ScrollEffects from "../components/ScrollEffects";
import BeyondCode from "../components/BeyondCode";

export default function Page() {
  return (
    <>
      <span className="crop tl" /><span className="crop tr" />
      <span className="crop bl" /><span className="crop br" />

      <nav id="nav">
        <div className="nav-in">
          <a className="brand" href="#top"><b />Aditi Mantri</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#art">Art</a>
            <a href="#stack">Stack</a>
            <a href="#beyond">Beyond</a>
            <a href="#track">Trajectory</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <Hero />

      <main>
        <section id="about" className="reveal">
          <div className="wrap">
            <div className="sec-head"><h2>About</h2><span className="idx">FIG. A</span></div>
            <div className="about">
              <div>
                <p className="lead">
                  I&apos;m a <b>software engineer</b> with 6+ years across the full stack, and a
                  habit of treating the interface as something to be <em>drawn</em>, not just wired up.
                </p>
                <p>
                  My day-to-day is React, TypeScript, and Node — building and owning features end to
                  end. A master&apos;s in cybersecurity means I build secure by default: OAuth 2.0,
                  RBAC, secure code review, and OWASP-aligned APIs are part of how I think, not a bolt-on.
                </p>
                <p>
                  Lately I work alongside AI tooling (Cursor, Claude, MCP) to move faster while keeping
                  a human eye on the security of both human- and machine-written code. And the generative
                  piece up top? It&apos;s ~120 lines of hand-written JavaScript — a flow field, drawn stroke
                  by stroke, with a deliberate riso-style color offset. That&apos;s the whole thesis:
                  engineering precision, artistic result.
                </p>
              </div>
              <div className="about-side">
                <div className="row"><span>Focus</span><span>Full-stack · AppSec</span></div>
                <div className="row"><span>Core</span><span>React · TS · Node</span></div>
                <div className="row"><span>Degree</span><span>MSc Cybersecurity</span></div>
                <div className="row"><span>Base</span><span>Dallas, TX</span></div>
                <div className="row"><span>Status</span><span>Open to roles</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="reveal">
          <div className="wrap">
            <div className="sec-head"><h2>Selected work</h2><span className="idx">FIG. B</span></div>
            <div className="plates">
              <article className="plate">
                <div className="pn">PLATE 01</div>
                <div className="kind">Full-stack · Platform</div>
                <h3>JKYog 2.0</h3>
                <p>
                  A secure full-stack platform for a wellness nonprofit — feature work across a
                  Next.js/React front end and a Supabase/PostgreSQL backend, with OAuth 2.0,
                  role-based access control, and signed Stripe payment flows.
                </p>
                <div className="tags">
                  <span className="tag">Next.js</span><span className="tag">TypeScript</span>
                  <span className="tag">Supabase</span><span className="tag">OAuth 2.0</span>
                  <span className="tag">Stripe</span>
                </div>
              </article>
              <article className="plate">
                <div className="pn">PLATE 02</div>
                <div className="kind">Generative · This page</div>
                <h3>Plotter Field</h3>
                <p>
                  The hero artwork: a seeded flow field rendered as ink streamlines in vanilla JS,
                  with two faint offset passes that mimic risograph misregistration. Deterministic
                  from a seed — the same number always draws the same picture.
                </p>
                <div className="tags">
                  <span className="tag">Canvas</span><span className="tag">Value noise</span>
                  <span className="tag">Vanilla JS</span>
                </div>
              </article>
              <article className="plate">
                <div className="pn">PLATE 03</div>
                <div className="kind">Mobile · Accessibility</div>
                <h3>Navigate Assistant</h3>
                <p>
                  A real-time object-detection Android app for visually impaired pedestrians —
                  sensor-driven guidance and secure data handling, built to make street crossings safer.
                </p>
                <div className="tags">
                  <span className="tag">Java</span><span className="tag">Android</span>
                  <span className="tag">Object detection</span>
                </div>
              </article>
              <article className="plate">
                <div className="pn">PLATE 04</div>
                <div className="kind">Security · Research</div>
                <h3>Malware Reverse-Engineering</h3>
                <p>
                  Reverse-engineered a Windows binary in an isolated lab using IDA Pro and YARA,
                  documented its behavior and indicators of compromise, and published the findings
                  as an IEEE paper.
                </p>
                <div className="tags">
                  <span className="tag">IDA Pro</span><span className="tag">YARA</span>
                  <span className="tag">IEEE paper</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="art" className="art reveal" aria-labelledby="art-heading">
          <div className="wrap">
            <div className="sec-head"><h2 id="art-heading">Art practice</h2><span className="idx">FIG. C</span></div>
            <div className="art-intro">
              <p>
                A small, evolving archive for sketches, generative pieces, and experiments outside
                the product work. New pieces will live here as the collection grows.
              </p>
              <span className="eyebrow">Studio archive / coming into view</span>
            </div>
            <div className="art-grid" aria-label="Artwork collection placeholder">
              <article className="art-card art-card-featured">
                <span className="art-card-index">01 / Featured piece</span>
                <div className="art-card-placeholder art-field" aria-hidden="true"><span /></div>
                <div className="art-card-caption"><h3>Next piece</h3><p>Generative art, sketch, or mixed media</p></div>
              </article>
              <article className="art-card">
                <span className="art-card-index">02 / Archive</span>
                <div className="art-card-placeholder art-lines" aria-hidden="true"><span /><span /><span /></div>
                <div className="art-card-caption"><h3>In progress</h3><p>Reserved for a future study</p></div>
              </article>
              <article className="art-card">
                <span className="art-card-index">03 / Archive</span>
                <div className="art-card-placeholder art-dots" aria-hidden="true"><span /><span /><span /><span /><span /></div>
                <div className="art-card-caption"><h3>In progress</h3><p>Reserved for a future study</p></div>
              </article>
            </div>
          </div>
        </section>

        <BeyondCode />

        <section id="stack" className="reveal">
          <div className="wrap">
            <div className="sec-head"><h2>Stack</h2><span className="idx">FIG. E</span></div>
            <div className="stack">
              <div className="grp"><h4>Frontend</h4><ul><li>React</li><li>Next.js</li><li>TypeScript</li><li>HTML5 &amp; CSS3</li><li>Canvas / SVG</li></ul></div>
              <div className="grp"><h4>Backend</h4><ul><li>Node.js</li><li>NestJS</li><li>Python</li><li>PHP</li><li>REST APIs</li></ul></div>
              <div className="grp"><h4>Data</h4><ul><li>PostgreSQL</li><li>Supabase</li><li>MySQL</li><li>MongoDB</li></ul></div>
              <div className="grp"><h4>Security</h4><ul><li>OWASP Top 10</li><li>OAuth 2.0 / JWT</li><li>RBAC</li><li>Secure code review</li><li>Threat modeling</li></ul></div>
              <div className="grp"><h4>AI &amp; craft</h4><ul><li>Cursor · Claude</li><li>MCP integration</li><li>Prompt engineering</li><li>Generative design</li></ul></div>
            </div>
          </div>
        </section>

        <section id="track" className="reveal">
          <div className="wrap">
            <div className="sec-head"><h2>Trajectory</h2><span className="idx">FIG. F</span></div>
            <div className="track">
              <div className="stop now">
                <div className="yr">2024 — PRESENT</div>
                <h3>JKYog <span className="role">· Software Engineer</span></h3>
                <p>Owning secure full-stack features with React, Node, and TypeScript; AI-assisted delivery, OAuth/RBAC on Supabase, and signed Stripe payment flows.</p>
              </div>
              <div className="stop">
                <div className="yr">2023 — 2024</div>
                <h3>George Mason University <span className="role">· MSc &amp; Graduate TA</span></h3>
                <p>Master&apos;s in Information Systems (Cybersecurity), GPA 3.8. Taught 80+ students per semester in system design and core security concepts.</p>
              </div>
              <div className="stop">
                <div className="yr">2018 — 2022</div>
                <h3>Qtech Software <span className="role">· Software Developer</span></h3>
                <p>Built and maintained full-stack apps and REST APIs (PHP, AngularJS, React, MySQL) supporting 50,000+ monthly transactions, including 3D-Secure payment gateways.</p>
              </div>
              <div className="stop">
                <div className="yr">2017 — 2018</div>
                <h3>Keyline Solutions <span className="role">· Software Developer</span></h3>
                <p>Built scalable C#/ASP.NET MVC applications with secure input validation, and authored system architecture and API documentation.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact reveal">
          <div className="wrap">
            <div className="eyebrow" style={{ marginBottom: "22px" }}>FIG. G — Let&apos;s build something</div>
            <h2><a href="mailto:aditimantri0912@gmail.com">Say hello →</a></h2>
            <div className="links">
              <a href="mailto:aditimantri0912@gmail.com">aditimantri0912@gmail.com</a>
              <a href="https://linkedin.com/in/aditimantri95" target="_blank" rel="noopener noreferrer">linkedin.com/in/aditimantri95</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span suppressHydrationWarning>© {new Date().getFullYear()} Aditi Mantri</span>
        <span>Drawn with code — no templates were harmed.</span>
      </footer>

      <ScrollEffects />
    </>
  );
}
