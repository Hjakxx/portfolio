/* ==========================================================
   Section content — Harshit Manuel Hernández portfolio
   ========================================================== */

const { useEffect, useRef, useState } = React;

/* -------- HOME (home.py) — with live typing -------- */
function HomeSection({ onOpen }) {
  const fullName = "Harshit\nJakati";
  const [typed, setTyped] = useState("");

  useEffect(() => {
    // re-types every time the user opens home.py
    let i = 0;
    setTyped("");
    const id = setInterval(() => {
      i++;
      setTyped(fullName.slice(0, i));
      if (i >= fullName.length) clearInterval(id);
    }, 60);
    return () => clearInterval(id);
  }, []);

  const lines = typed.split("\n");
  const done = typed.length >= fullName.length;

  return (
    <div className="page" style={{ position: "relative", overflow: "hidden" }}>
      <ContourBackground />
      <ScanLine />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="hero-greet">
          <span className="comment"># // Hello, world! Welcome to my portfolio</span>
        </div>

        <h1 className="hero-name" style={{ display: "block" }}>
          {lines.map((l, i) => (
            <span key={i} style={{ display: "block", whiteSpace: "pre" }}>
              {l}
              {!done && i === lines.length - 1 && <span className="caret-blink"/>}
            </span>
          ))}
        </h1>

        <div className="role-chips">
          <span className="chip"><span className="d" style={{background:"var(--acc-mint)"}}></span>Computer Science</span>
          <span className="chip"><span className="d" style={{background:"var(--acc-violet)"}}></span>Artificial Intelligence</span>
          <span className="chip"><span className="d" style={{background:"var(--acc-blue)"}}></span>Engineering Undergraduate</span>
        </div>

        <p className="hero-sub">I'm a computer science undergraduate specializing in artificial intelligence at KLE Technological University. I'm interested in how algorithms work, how models learn from data, and how both fit into everyday software.</p>

        <div className="cta-row">
          <button className="btn primary" onClick={() => onOpen("projects.ipynb")}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/>
            </svg>
            Projects
          </button>
          <button className="btn" onClick={() => onOpen("about.md")}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/>
            </svg>
            About me
          </button>
          <button className="btn" onClick={() => onOpen("contact.css")}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>
            </svg>
            Contact
          </button>
        </div>

        <div style={{ marginTop: 56, fontSize: 12, color: "var(--fg-muted)", display: "grid", gridTemplateColumns: "36px 1fr", gap: 0, fontFamily: "JetBrains Mono, monospace", lineHeight: 1.8 }}>
          <Lns count={11} />
          <div>
            <span className="comment"># run me</span><br/>
            <span className="kw">from</span> portfolio <span className="kw">import</span> Harshit<br/>
            <br/>
            me <span className="op">=</span> <span className="fn">Harshit</span>(<br/>
            {"  "}<span className="id">title</span><span className="op">=</span><span className="str">"B.E. CSE (AI) student"</span>,<br/>
            {"  "}<span className="id">focus</span><span className="op">=</span>[<span className="str">"algorithms"</span>, <span className="str">"machine learning"</span>, <span className="str">"data analysis"</span>],<br/>
            {"  "}<span className="id">currently</span><span className="op">=</span><span className="str">"learning AI one commit at a time"</span>,<br/>
            {"  "}<span className="id">stack</span><span className="op">=</span>(<span className="str">"Python"</span>, <span className="str">"C++"</span>, <span className="str">"SQL"</span>, <span className="str">"Git"</span>),<br/>
            )<br/>
            me.<span className="fn">say_hi</span>()  <span className="comment"># &rarr; hello</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Lns({ count }) {
  return (
    <div style={{ color: "var(--fg-faint)", textAlign: "right", paddingRight: 16, userSelect: "none" }}>
      {Array.from({ length: count }, (_, i) => <div key={i}>{i + 1}</div>)}
    </div>
  );
}

function ScanLine() {
  return <div className="scan-line" aria-hidden="true"/>;
}

function ContourBackground() {
  return (
    <svg className="hero-contours" viewBox="0 0 520 560" aria-hidden="true">
      {Array.from({length: 16}, (_, index) => (
        <path key={index} transform={`translate(260 270) scale(${1 - index * 0.054})`}
          d="M -225 -16 C -200 -92 -95 -69 -71 -154 S 50 -228 105 -163 S 227 -109 209 -20 S 135 63 106 137 S 5 211 -72 156 S -266 93 -225 -16 Z"
          fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/* -------- ABOUT (about.md) -------- */
function AboutSection() {
  return <div className="page"><h1 className="md-h1"><span className="hash">#</span>About</h1>
<p className="md-p">Hi, <strong>Harshit here!</strong> I study Computer Science with a specialization in Artificial Intelligence at KLE Technological University in Belagavi.</p>
<h2 className="md-h2"><span className="hash">##</span>What I build</h2><p className="md-p">I build prototypes to explore what a model can learn from a dataset. I’m interested in the steps around the model, too: choosing useful inputs, checking where predictions go wrong, and making the results easy to use.</p>
<h2 className="md-h2"><span className="hash">##</span>Research</h2><p className="md-p">I’m interested in how the choice of data and evaluation method shapes a study’s conclusions. My papers explore that question in game analytics and medical image classification.</p></div>;
}

function ProjectsSection() {
  return <div className="page"><h2 style={{marginTop:0,color:"var(--fg-muted)",fontSize:11,letterSpacing:".14em"}}>projects.ipynb - selected work</h2><NbCell tag="[1]" kind="markdown"><ProjectTag color="mint">Voice automation</ProjectTag><h3>VoxMate</h3><div className="nb-sub">Silero VAD detects speech and faster-whisper transcribes it. A locally hosted Qwen3 1.7B model interprets commands to automate Windows applications, browser tasks, system operations, and file management.</div></NbCell><NbCell tag="[2]" kind="code"><div className="nb-row"><span className="tech-pill">Python</span><span className="tech-pill">PySide6</span><span className="tech-pill">faster-whisper</span><span className="tech-pill">Silero VAD</span><span className="tech-pill">Qwen3</span><span className="tech-pill">llama.cpp</span></div><p className="nb-sub">Spoken and graphical feedback, with inference running on the device.</p><ProjectLinks links={[[ "GitHub", "https://github.com/Hjakxx/Voxmate_2.0" ]]}/></NbCell>
<NbCell tag="[3]" kind="markdown"><ProjectTag color="blue">Computer vision</ProjectTag><h3>RepVision</h3><div className="nb-sub">A Raspberry Pi workout tracker uses MediaPipe and OpenCV to detect posture and count repetitions.</div></NbCell><NbCell tag="[4]" kind="code"><div className="nb-row"><span className="tech-pill">Python</span><span className="tech-pill">MediaPipe</span><span className="tech-pill">OpenCV</span><span className="tech-pill">FastAPI</span><span className="tech-pill">Firebase</span><span className="tech-pill">Raspberry Pi</span></div><p className="nb-sub">Processes movement at 30 FPS and saves workout records to Firebase.</p></NbCell>
<NbCell tag="[5]" kind="markdown"><ProjectTag color="violet">Generative AI</ProjectTag><h3>PanelCraft</h3><div className="nb-sub">A pipeline converts written stories into sequential comic panels. It extracts scenes, generates prompts, and uses the Gemini API to generate images.</div></NbCell><NbCell tag="[6]" kind="code"><div className="nb-row"><span className="tech-pill">Python</span><span className="tech-pill">spaCy</span><span className="tech-pill">Hugging Face Transformers</span><span className="tech-pill">Gemini API</span></div><p className="nb-sub">Contextual captions preserve the narrative across panels.</p></NbCell>
</div>;
}

function ProjectTag({ color, children }) {
  const map = {
    mint: "var(--acc-mint)", blue: "var(--acc-blue)", violet: "var(--acc-violet)",
    amber: "var(--acc-amber)", rose: "var(--acc-rose)",
  };
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: 10, letterSpacing: "0.12em",
      padding: "2px 8px",
      borderRadius: 4,
      color: map[color],
      border: `1px solid ${map[color]}`,
      marginBottom: 8,
      fontFamily: "JetBrains Mono, monospace",
      fontWeight: 600,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: map[color] }}/>
      {children}
    </div>
  );
}
function ProjectLinks({ links }) {
  return (
    <div style={{ marginTop: 8, display: "flex", gap: 14, flexWrap: "wrap" }}>
      {links.map(([label, url]) => (
        <a key={url} href={url} target="_blank" rel="noopener"
           style={{ color: "var(--acc-blue)", textDecoration: "underline", textDecorationColor: "var(--fg-muted)", textUnderlineOffset: 3, fontSize: 11.5 }}>
          {label} ↗
        </a>
      ))}
    </div>
  );
}

function NbCell({ tag, kind, children }) {
  return (
    <div className="nb-cell">
      <div className="nb-tag">{tag}</div>
      <div className="nb-card" data-kind={kind}>{children}</div>
    </div>
  );
}

function SkillsSection() {
  return <div className="page"><h1 className="md-h1">Tech stack</h1><div className="skills-grid stack-cards"><div className="skill-cat" data-color="rose"><h4><span className="cat-dot"/>Languages</h4><div className="skill-row">C++</div><div className="skill-row">Python</div><div className="skill-row">SQL</div></div><div className="skill-cat" data-color="mint"><h4><span className="cat-dot"/>Frameworks and libraries</h4><div className="skill-row">NumPy</div><div className="skill-row">Pandas</div><div className="skill-row">scikit-learn</div><div className="skill-row">PyTorch</div><div className="skill-row">TensorFlow</div><div className="skill-row">OpenCV</div><div className="skill-row">MediaPipe</div><div className="skill-row">spaCy</div><div className="skill-row">FastAPI</div><div className="skill-row">PySide6</div></div><div className="skill-cat" data-color="violet"><h4><span className="cat-dot"/>AI and ML</h4><div className="skill-row">Generative AI</div><div className="skill-row">Large language models</div><div className="skill-row">Hugging Face Transformers</div></div><div className="skill-cat" data-color="blue"><h4><span className="cat-dot"/>Databases and tools</h4><div className="skill-row">MySQL</div><div className="skill-row">Firebase</div><div className="skill-row">Git</div><div className="skill-row">GitHub</div><div className="skill-row">Jupyter Notebook</div><div className="skill-row">Kaggle</div><div className="skill-row">Overleaf</div></div></div></div>;
}

function ExperienceSection() {
  return <div className="page"><h1 className="md-h1">Publications</h1><RoleCard title="Exploring Patterns of Popularity: A Detailed Analysis of Games on the STEAM Platform" org="International Conference on Computational Intelligence and Data Communication" years="2026" stack={[]} paperUrl="https://www.researchgate.net/publication/408471310_Exploring_Patterns_of_Popularity_A_Detailed_Analysis_of_Popularity_of_Games_on_the_STEAM_Platform_Considering_Performance_Factors" bullets={["Published in conference proceedings"]} /><RoleCard title="Multi-Class Prediction of Lumbar Spine Degenerative Disorders Using EfficientNet-B0" org="Congress on Intelligent Machines and Algorithms" years="2026" stack={[]} bullets={["Accepted"]} /></div>;
}

function RoleCard({ title, org, years, project, stack, bullets, paperUrl }) {
  return (
    <div className="role-card">
      <h3>{title}</h3>
      <div className="org">{org}</div>
      <div className="when">{years}{project ? ` · ${project}` : ""}</div>
      <div className="nb-row" style={{ marginBottom: 4 }}>
        {stack.map(s => <span className="tech-pill" key={s}>{s}</span>)}
      </div>
      <ul>{bullets.map((b,i) => <li key={i}>{b}</li>)}</ul>
      {paperUrl && <a className="btn" href={paperUrl} target="_blank" rel="noopener">Read paper on ResearchGate ↗</a>}
    </div>
  );
}

/* -------- EDUCATION (education.yml) -------- */
function EducationSection() {
  return <div className="page"><div style={{fontFamily:"monospace",lineHeight:1.9}}><span className="kw">education:</span><div className="indent"><span className="id">degree</span>: <span className="str">"B.E. in Computer Science (Artificial Intelligence)"</span></div><div className="indent"><span className="id">institution</span>: <span className="str">"KLE Technological University"</span></div><div className="indent"><span className="id">campus</span>: <span className="str">"Dr. M. S. Sheshgiri Campus, Belagavi"</span></div><div className="indent"><span className="id">graduation</span>: <span className="str">"Expected 2027"</span></div><div className="indent"><span className="id">CGPA</span>: <span className="str">"8.39/10"</span></div><br/><span className="kw">certifications:</span><div className="indent str">- Introduction to Machine Learning — IIT Kharagpur (NPTEL)</div><div className="indent str">- Introduction to Large Language Models — Google Cloud</div><div className="indent str">- Fundamentals of Agents — Hugging Face AI Agents Course</div><div className="indent str">- DevOps Mindset: Understanding DevOps Tools — Infosys Springboard</div></div><div className="role-card"><h3>Relevant coursework</h3><p>Data structures and algorithms, operating systems, database management systems, computer networks, machine learning, and deep learning.</p></div></div>;
}

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText("harshitrjakati@email.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="page">
      <div className="contact-block">
        <div><span className="sel">.contact</span> <span className="br">{"{"}</span></div>
        <div className="css-prop"><span className="prop-k">email</span><a href="mailto:harshitrjakati@email.com" className="prop-v lnk">harshitrjakati@email.com</a><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div className="css-prop"><span className="prop-k">phone</span><span className="prop-v">"+91 82960 49439"</span><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div className="css-prop"><span className="prop-k">location</span><span className="prop-v">"Belagavi, India"</span><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div className="css-prop"><span className="prop-k">github</span><a href="https://github.com/Hjakxx" target="_blank" rel="noopener" className="prop-v lnk">github.com/Hjakxx</a><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div className="css-prop"><span className="prop-k">linkedin</span><a href="https://linkedin.com/in/harshit-jakati" target="_blank" rel="noopener" className="prop-v lnk">linkedin.com/in/harshit-jakati</a><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div className="css-prop"><span className="prop-k">discord-server</span><a className="prop-v lnk" href="https://discord.gg/qmNPMtxv4" target="_blank" rel="noopener">Join the server</a></div>
        <div className="css-prop"><span className="prop-k">discord-id</span><a className="prop-v lnk" href="https://discord.com/users/741672490409000981" target="_blank" rel="noopener">741672490409000981</a></div>
        <div className="css-prop"><span className="prop-k">status</span><span className="prop-v">"open-to-opportunities"</span><span style={{color:"var(--fg-muted)"}}>;</span></div>
        <div><span className="br">{"}"}</span></div>
      </div>

      <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <a href="mailto:harshitrjakati@email.com" className="btn primary">Send email</a>
        <a href="https://github.com/Hjakxx" target="_blank" rel="noopener" className="btn">GitHub</a>
        <a href="https://linkedin.com/in/harshit-jakati" target="_blank" rel="noopener" className="btn">LinkedIn</a>
        <button className="btn" onClick={copy}>{copied ? "✓ Copied" : "Copy email"}</button>
      </div>
    </div>
  );
}

/* -------- README -------- */
function ReadmeSection() {
  return (
    <div className="page readme">
      <h1># Hjakxx / portfolio</h1>
      <div style={{ marginBottom: 14 }}>
        <span className="badge">React</span>
        <span className="badge">VS Code theme</span>
        <span className="badge">made with care</span>
      </div>
      <p className="md-p">
        This is the source for my portfolio. It's shaped like an IDE because that's where I actually live.
        Click any file in the sidebar to "open" it. Press <kbd className="kbd-keyword">Ctrl/⌘ + K</kbd> for the
        command palette, <kbd className="kbd-keyword">Ctrl/⌘ + J</kbd> to toggle the terminal, and{" "}
        <kbd className="kbd-keyword">Ctrl/⌘ + I</kbd> to chat with my Copilot.
      </p>

      <h2 className="md-h2"><span className="hash">##</span>Structure</h2>
      <ul className="md-list">
        <li><strong>home.py</strong> — landing & quick intro</li>
        <li><strong>about.md</strong> — long-form bio</li>
        <li><strong>projects.ipynb</strong> — 3 selected projects, notebook-style</li>
        <li><strong>skills.json</strong> — what I work with day-to-day</li>
        <li><strong>publications.ts</strong> — research publications</li>
        <li><strong>education.yml</strong> — degree, certifications, coursework</li>
        <li><strong>contact.css</strong> — how to reach me</li>
      </ul>

      <h2 className="md-h2"><span className="hash">##</span>Stack</h2>
      <p className="md-p">
        React (no framework). JetBrains Mono. The portfolio assistant answers questions from my résumé.
        The terminal is fake but opinionated. Themes ship from the gear icon — try Dracula or Monokai.
      </p>


    </div>
  );
}

/* Expose to window */
Object.assign(window, {
  HomeSection, AboutSection, ProjectsSection,
  SkillsSection, ExperienceSection, EducationSection,
  ContactSection, ReadmeSection,
});

