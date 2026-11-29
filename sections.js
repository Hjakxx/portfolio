(function(){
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
            if (i >= fullName.length)
                clearInterval(id);
        }, 60);
        return () => clearInterval(id);
    }, []);
    const lines = typed.split("\n");
    const done = typed.length >= fullName.length;
    return (React.createElement("div", { className: "page", style: { position: "relative", overflow: "hidden" } },
        React.createElement(ContourBackground, null),
        React.createElement(ScanLine, null),
        React.createElement("div", { style: { position: "relative", zIndex: 1 } },
            React.createElement("div", { className: "hero-greet" },
                React.createElement("span", { className: "comment" }, "# // Hello, world! Welcome to my portfolio")),
            React.createElement("h1", { className: "hero-name", style: { display: "block" } }, lines.map((l, i) => (React.createElement("span", { key: i, style: { display: "block", whiteSpace: "pre" } },
                l,
                !done && i === lines.length - 1 && React.createElement("span", { className: "caret-blink" }))))),
            React.createElement("div", { className: "role-chips" },
                React.createElement("span", { className: "chip" },
                    React.createElement("span", { className: "d", style: { background: "var(--acc-mint)" } }),
                    "Computer Science"),
                React.createElement("span", { className: "chip" },
                    React.createElement("span", { className: "d", style: { background: "var(--acc-violet)" } }),
                    "Artificial Intelligence"),
                React.createElement("span", { className: "chip" },
                    React.createElement("span", { className: "d", style: { background: "var(--acc-blue)" } }),
                    "Engineering Undergraduate")),
            React.createElement("p", { className: "hero-sub" }, "I'm a computer science undergraduate specializing in artificial intelligence at KLE Technological University. I'm interested in how algorithms work, how models learn from data, and how both fit into everyday software."),
            React.createElement("div", { className: "cta-row" },
                React.createElement("button", { className: "btn primary", onClick: () => onOpen("projects.ipynb") },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" },
                        React.createElement("path", { d: "M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" })),
                    "Projects"),
                React.createElement("button", { className: "btn", onClick: () => onOpen("about.md") },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                        React.createElement("circle", { cx: "12", cy: "8", r: "3.5" }),
                        React.createElement("path", { d: "M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" })),
                    "About me"),
                React.createElement("button", { className: "btn", onClick: () => onOpen("contact.css") },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" },
                        React.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
                        React.createElement("path", { d: "M3 7l9 6 9-6" })),
                    "Contact")),
            React.createElement("div", { style: { marginTop: 56, fontSize: 12, color: "var(--fg-muted)", display: "grid", gridTemplateColumns: "36px 1fr", gap: 0, fontFamily: "JetBrains Mono, monospace", lineHeight: 1.8 } },
                React.createElement(Lns, { count: 11 }),
                React.createElement("div", null,
                    React.createElement("span", { className: "comment" }, "# run me"),
                    React.createElement("br", null),
                    React.createElement("span", { className: "kw" }, "from"),
                    " portfolio ",
                    React.createElement("span", { className: "kw" }, "import"),
                    " Harshit",
                    React.createElement("br", null),
                    React.createElement("br", null),
                    "me ",
                    React.createElement("span", { className: "op" }, "="),
                    " ",
                    React.createElement("span", { className: "fn" }, "Harshit"),
                    "(",
                    React.createElement("br", null),
                    "  ",
                    React.createElement("span", { className: "id" }, "title"),
                    React.createElement("span", { className: "op" }, "="),
                    React.createElement("span", { className: "str" }, "\"B.E. CSE (AI) student\""),
                    ",",
                    React.createElement("br", null),
                    "  ",
                    React.createElement("span", { className: "id" }, "focus"),
                    React.createElement("span", { className: "op" }, "="),
                    "[",
                    React.createElement("span", { className: "str" }, "\"algorithms\""),
                    ", ",
                    React.createElement("span", { className: "str" }, "\"machine learning\""),
                    ", ",
                    React.createElement("span", { className: "str" }, "\"data analysis\""),
                    "],",
                    React.createElement("br", null),
                    "  ",
                    React.createElement("span", { className: "id" }, "currently"),
                    React.createElement("span", { className: "op" }, "="),
                    React.createElement("span", { className: "str" }, "\"learning AI one commit at a time\""),
                    ",",
                    React.createElement("br", null),
                    "  ",
                    React.createElement("span", { className: "id" }, "stack"),
                    React.createElement("span", { className: "op" }, "="),
                    "(",
                    React.createElement("span", { className: "str" }, "\"Python\""),
                    ", ",
                    React.createElement("span", { className: "str" }, "\"C++\""),
                    ", ",
                    React.createElement("span", { className: "str" }, "\"SQL\""),
                    ", ",
                    React.createElement("span", { className: "str" }, "\"Git\""),
                    "),",
                    React.createElement("br", null),
                    ")",
                    React.createElement("br", null),
                    "me.",
                    React.createElement("span", { className: "fn" }, "say_hi"),
                    "()  ",
                    React.createElement("span", { className: "comment" }, "# \u2192 hello"))))));
}
function Lns({ count }) {
    return (React.createElement("div", { style: { color: "var(--fg-faint)", textAlign: "right", paddingRight: 16, userSelect: "none" } }, Array.from({ length: count }, (_, i) => React.createElement("div", { key: i }, i + 1))));
}
function ScanLine() {
    return React.createElement("div", { className: "scan-line", "aria-hidden": "true" });
}
function ContourBackground() {
    return (React.createElement("svg", { className: "hero-contours", viewBox: "0 0 520 560", "aria-hidden": "true" }, Array.from({ length: 16 }, (_, index) => (React.createElement("path", { key: index, transform: `translate(260 270) scale(${1 - index * 0.054})`, d: "M -225 -16 C -200 -92 -95 -69 -71 -154 S 50 -228 105 -163 S 227 -109 209 -20 S 135 63 106 137 S 5 211 -72 156 S -266 93 -225 -16 Z", fill: "none", stroke: "currentColor", vectorEffect: "non-scaling-stroke" })))));
}
/* -------- ABOUT (about.md) -------- */
function AboutSection() {
    return React.createElement("div", { className: "page" },
        React.createElement("h1", { className: "md-h1" },
            React.createElement("span", { className: "hash" }, "#"),
            "About"),
        React.createElement("p", { className: "md-p" },
            "Hi, ",
            React.createElement("strong", null, "Harshit here!"),
            " I study Computer Science with a specialization in Artificial Intelligence at KLE Technological University in Belagavi."),
        React.createElement("h2", { className: "md-h2" },
            React.createElement("span", { className: "hash" }, "##"),
            "What I build"),
        React.createElement("p", { className: "md-p" }, "I build prototypes to explore what a model can learn from a dataset. I\u2019m interested in the steps around the model, too: choosing useful inputs, checking where predictions go wrong, and making the results easy to use."),
        React.createElement("h2", { className: "md-h2" },
            React.createElement("span", { className: "hash" }, "##"),
            "Research"),
        React.createElement("p", { className: "md-p" }, "I\u2019m interested in how the choice of data and evaluation method shapes a study\u2019s conclusions. My papers explore that question in game analytics and medical image classification."));
}
function ProjectsSection() {
    return React.createElement("div", { className: "page" },
        React.createElement("h2", { style: { marginTop: 0, color: "var(--fg-muted)", fontSize: 11, letterSpacing: ".14em" } }, "projects.ipynb - selected work"),
        React.createElement(NbCell, { tag: "[1]", kind: "markdown" },
            React.createElement(ProjectTag, { color: "mint" }, "Voice automation"),
            React.createElement("h3", null, "VoxMate"),
            React.createElement("div", { className: "nb-sub" }, "Silero VAD detects speech and faster-whisper transcribes it. A locally hosted Qwen3 1.7B model interprets commands to automate Windows applications, browser tasks, system operations, and file management.")),
        React.createElement(NbCell, { tag: "[2]", kind: "code" },
            React.createElement("div", { className: "nb-row" },
                React.createElement("span", { className: "tech-pill" }, "Python"),
                React.createElement("span", { className: "tech-pill" }, "PySide6"),
                React.createElement("span", { className: "tech-pill" }, "faster-whisper"),
                React.createElement("span", { className: "tech-pill" }, "Silero VAD"),
                React.createElement("span", { className: "tech-pill" }, "Qwen3"),
                React.createElement("span", { className: "tech-pill" }, "llama.cpp")),
            React.createElement("p", { className: "nb-sub" }, "Spoken and graphical feedback, with inference running on the device."),
            React.createElement(ProjectLinks, { links: [["GitHub", "https://github.com/Hjakxx/Voxmate_2.0"]] })),
        React.createElement(NbCell, { tag: "[3]", kind: "markdown" },
            React.createElement(ProjectTag, { color: "blue" }, "Computer vision"),
            React.createElement("h3", null, "RepVision"),
            React.createElement("div", { className: "nb-sub" }, "A Raspberry Pi workout tracker uses MediaPipe and OpenCV to detect posture and count repetitions.")),
        React.createElement(NbCell, { tag: "[4]", kind: "code" },
            React.createElement("div", { className: "nb-row" },
                React.createElement("span", { className: "tech-pill" }, "Python"),
                React.createElement("span", { className: "tech-pill" }, "MediaPipe"),
                React.createElement("span", { className: "tech-pill" }, "OpenCV"),
                React.createElement("span", { className: "tech-pill" }, "FastAPI"),
                React.createElement("span", { className: "tech-pill" }, "Firebase"),
                React.createElement("span", { className: "tech-pill" }, "Raspberry Pi")),
            React.createElement("p", { className: "nb-sub" }, "Processes movement at 30 FPS and saves workout records to Firebase.")),
        React.createElement(NbCell, { tag: "[5]", kind: "markdown" },
            React.createElement(ProjectTag, { color: "violet" }, "Generative AI"),
            React.createElement("h3", null, "PanelCraft"),
            React.createElement("div", { className: "nb-sub" }, "A pipeline converts written stories into sequential comic panels. It extracts scenes, generates prompts, and uses the Gemini API to generate images.")),
        React.createElement(NbCell, { tag: "[6]", kind: "code" },
            React.createElement("div", { className: "nb-row" },
                React.createElement("span", { className: "tech-pill" }, "Python"),
                React.createElement("span", { className: "tech-pill" }, "spaCy"),
                React.createElement("span", { className: "tech-pill" }, "Hugging Face Transformers"),
                React.createElement("span", { className: "tech-pill" }, "Gemini API")),
            React.createElement("p", { className: "nb-sub" }, "Contextual captions preserve the narrative across panels.")));
}
function ProjectTag({ color, children }) {
    const map = {
        mint: "var(--acc-mint)", blue: "var(--acc-blue)", violet: "var(--acc-violet)",
        amber: "var(--acc-amber)", rose: "var(--acc-rose)",
    };
    return (React.createElement("div", { style: {
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 10, letterSpacing: "0.12em",
            padding: "2px 8px",
            borderRadius: 4,
            color: map[color],
            border: `1px solid ${map[color]}`,
            marginBottom: 8,
            fontFamily: "JetBrains Mono, monospace",
            fontWeight: 600,
        } },
        React.createElement("span", { style: { width: 6, height: 6, borderRadius: 999, background: map[color] } }),
        children));
}
function ProjectLinks({ links }) {
    return (React.createElement("div", { style: { marginTop: 8, display: "flex", gap: 14, flexWrap: "wrap" } }, links.map(([label, url]) => (React.createElement("a", { key: url, href: url, target: "_blank", rel: "noopener", style: { color: "var(--acc-blue)", textDecoration: "underline", textDecorationColor: "var(--fg-muted)", textUnderlineOffset: 3, fontSize: 11.5 } },
        label,
        " \u2197")))));
}
function NbCell({ tag, kind, children }) {
    return (React.createElement("div", { className: "nb-cell" },
        React.createElement("div", { className: "nb-tag" }, tag),
        React.createElement("div", { className: "nb-card", "data-kind": kind }, children)));
}
function SkillsSection() {
    return React.createElement("div", { className: "page" },
        React.createElement("h1", { className: "md-h1" }, "Tech stack"),
        React.createElement("div", { className: "skills-grid stack-cards" },
            React.createElement("div", { className: "skill-cat", "data-color": "rose" },
                React.createElement("h4", null,
                    React.createElement("span", { className: "cat-dot" }),
                    "Languages"),
                React.createElement("div", { className: "skill-row" }, "C++"),
                React.createElement("div", { className: "skill-row" }, "Python"),
                React.createElement("div", { className: "skill-row" }, "SQL")),
            React.createElement("div", { className: "skill-cat", "data-color": "mint" },
                React.createElement("h4", null,
                    React.createElement("span", { className: "cat-dot" }),
                    "Frameworks and libraries"),
                React.createElement("div", { className: "skill-row" }, "NumPy"),
                React.createElement("div", { className: "skill-row" }, "Pandas"),
                React.createElement("div", { className: "skill-row" }, "scikit-learn"),
                React.createElement("div", { className: "skill-row" }, "PyTorch"),
                React.createElement("div", { className: "skill-row" }, "TensorFlow"),
                React.createElement("div", { className: "skill-row" }, "OpenCV"),
                React.createElement("div", { className: "skill-row" }, "MediaPipe"),
                React.createElement("div", { className: "skill-row" }, "spaCy"),
                React.createElement("div", { className: "skill-row" }, "FastAPI"),
                React.createElement("div", { className: "skill-row" }, "PySide6")),
            React.createElement("div", { className: "skill-cat", "data-color": "violet" },
                React.createElement("h4", null,
                    React.createElement("span", { className: "cat-dot" }),
                    "AI and ML"),
                React.createElement("div", { className: "skill-row" }, "Generative AI"),
                React.createElement("div", { className: "skill-row" }, "Large language models"),
                React.createElement("div", { className: "skill-row" }, "Hugging Face Transformers")),
            React.createElement("div", { className: "skill-cat", "data-color": "blue" },
                React.createElement("h4", null,
                    React.createElement("span", { className: "cat-dot" }),
                    "Databases and tools"),
                React.createElement("div", { className: "skill-row" }, "MySQL"),
                React.createElement("div", { className: "skill-row" }, "Firebase"),
                React.createElement("div", { className: "skill-row" }, "Git"),
                React.createElement("div", { className: "skill-row" }, "GitHub"),
                React.createElement("div", { className: "skill-row" }, "Jupyter Notebook"),
                React.createElement("div", { className: "skill-row" }, "Kaggle"),
                React.createElement("div", { className: "skill-row" }, "Overleaf"))));
}
function ExperienceSection() {
    return React.createElement("div", { className: "page" },
        React.createElement("h1", { className: "md-h1" }, "Publications"),
        React.createElement(RoleCard, { title: "Exploring Patterns of Popularity: A Detailed Analysis of Games on the STEAM Platform", org: "International Conference on Computational Intelligence and Data Communication", years: "2026", stack: [], paperUrl: "https://www.researchgate.net/publication/408471310_Exploring_Patterns_of_Popularity_A_Detailed_Analysis_of_Popularity_of_Games_on_the_STEAM_Platform_Considering_Performance_Factors", bullets: ["Published in conference proceedings"] }),
        React.createElement(RoleCard, { title: "Multi-Class Prediction of Lumbar Spine Degenerative Disorders Using EfficientNet-B0", org: "Congress on Intelligent Machines and Algorithms", years: "2026", stack: [], bullets: ["Accepted"] }));
}
function RoleCard({ title, org, years, project, stack, bullets, paperUrl }) {
    return (React.createElement("div", { className: "role-card" },
        React.createElement("h3", null, title),
        React.createElement("div", { className: "org" }, org),
        React.createElement("div", { className: "when" },
            years,
            project ? ` · ${project}` : ""),
        React.createElement("div", { className: "nb-row", style: { marginBottom: 4 } }, stack.map(s => React.createElement("span", { className: "tech-pill", key: s }, s))),
        React.createElement("ul", null, bullets.map((b, i) => React.createElement("li", { key: i }, b))),
        paperUrl && React.createElement("a", { className: "btn", href: paperUrl, target: "_blank", rel: "noopener" }, "Read paper on ResearchGate \u2197")));
}
/* -------- EDUCATION (education.yml) -------- */
function EducationSection() {
    return React.createElement("div", { className: "page" },
        React.createElement("div", { style: { fontFamily: "monospace", lineHeight: 1.9 } },
            React.createElement("span", { className: "kw" }, "education:"),
            React.createElement("div", { className: "indent" },
                React.createElement("span", { className: "id" }, "degree"),
                ": ",
                React.createElement("span", { className: "str" }, "\"B.E. in Computer Science (Artificial Intelligence)\"")),
            React.createElement("div", { className: "indent" },
                React.createElement("span", { className: "id" }, "institution"),
                ": ",
                React.createElement("span", { className: "str" }, "\"KLE Technological University\"")),
            React.createElement("div", { className: "indent" },
                React.createElement("span", { className: "id" }, "campus"),
                ": ",
                React.createElement("span", { className: "str" }, "\"Dr. M. S. Sheshgiri Campus, Belagavi\"")),
            React.createElement("div", { className: "indent" },
                React.createElement("span", { className: "id" }, "graduation"),
                ": ",
                React.createElement("span", { className: "str" }, "\"Expected 2027\"")),
            React.createElement("div", { className: "indent" },
                React.createElement("span", { className: "id" }, "CGPA"),
                ": ",
                React.createElement("span", { className: "str" }, "\"8.39/10\"")),
            React.createElement("br", null),
            React.createElement("span", { className: "kw" }, "certifications:"),
            React.createElement("div", { className: "indent str" }, "- Introduction to Machine Learning \u2014 IIT Kharagpur (NPTEL)"),
            React.createElement("div", { className: "indent str" }, "- Introduction to Large Language Models \u2014 Google Cloud"),
            React.createElement("div", { className: "indent str" }, "- Fundamentals of Agents \u2014 Hugging Face AI Agents Course"),
            React.createElement("div", { className: "indent str" }, "- DevOps Mindset: Understanding DevOps Tools \u2014 Infosys Springboard")),
        React.createElement("div", { className: "role-card" },
            React.createElement("h3", null, "Relevant coursework"),
            React.createElement("p", null, "Data structures and algorithms, operating systems, database management systems, computer networks, machine learning, and deep learning.")));
}
function ContactSection() {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard?.writeText("harshitrjakati@email.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    return (React.createElement("div", { className: "page" },
        React.createElement("div", { className: "contact-block" },
            React.createElement("div", null,
                React.createElement("span", { className: "sel" }, ".contact"),
                " ",
                React.createElement("span", { className: "br" }, "{")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "email"),
                React.createElement("a", { href: "mailto:harshitrjakati@email.com", className: "prop-v lnk" }, "harshitrjakati@email.com"),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "phone"),
                React.createElement("span", { className: "prop-v" }, "\"+91 82960 49439\""),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "location"),
                React.createElement("span", { className: "prop-v" }, "\"Belagavi, India\""),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "github"),
                React.createElement("a", { href: "https://github.com/Hjakxx", target: "_blank", rel: "noopener", className: "prop-v lnk" }, "github.com/Hjakxx"),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "linkedin"),
                React.createElement("a", { href: "https://linkedin.com/in/harshit-jakati", target: "_blank", rel: "noopener", className: "prop-v lnk" }, "linkedin.com/in/harshit-jakati"),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "discord-server"),
                React.createElement("a", { className: "prop-v lnk", href: "https://discord.gg/qmNPMtxv4", target: "_blank", rel: "noopener" }, "Join the server")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "discord-id"),
                React.createElement("a", { className: "prop-v lnk", href: "https://discord.com/users/741672490409000981", target: "_blank", rel: "noopener" }, "741672490409000981")),
            React.createElement("div", { className: "css-prop" },
                React.createElement("span", { className: "prop-k" }, "status"),
                React.createElement("span", { className: "prop-v" }, "\"open-to-opportunities\""),
                React.createElement("span", { style: { color: "var(--fg-muted)" } }, ";")),
            React.createElement("div", null,
                React.createElement("span", { className: "br" }, "}"))),
        React.createElement("div", { style: { marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" } },
            React.createElement("a", { href: "mailto:harshitrjakati@email.com", className: "btn primary" }, "Send email"),
            React.createElement("a", { href: "https://github.com/Hjakxx", target: "_blank", rel: "noopener", className: "btn" }, "GitHub"),
            React.createElement("a", { href: "https://linkedin.com/in/harshit-jakati", target: "_blank", rel: "noopener", className: "btn" }, "LinkedIn"),
            React.createElement("button", { className: "btn", onClick: copy }, copied ? "✓ Copied" : "Copy email"))));
}
/* -------- README -------- */
function ReadmeSection() {
    return (React.createElement("div", { className: "page readme" },
        React.createElement("h1", null, "# Hjakxx / portfolio"),
        React.createElement("div", { style: { marginBottom: 14 } },
            React.createElement("span", { className: "badge" }, "React"),
            React.createElement("span", { className: "badge" }, "VS Code theme"),
            React.createElement("span", { className: "badge" }, "made with care")),
        React.createElement("p", { className: "md-p" },
            "This is the source for my portfolio. It's shaped like an IDE because that's where I actually live. Click any file in the sidebar to \"open\" it. Press ",
            React.createElement("kbd", { className: "kbd-keyword" }, "Ctrl/\u2318 + K"),
            " for the command palette, ",
            React.createElement("kbd", { className: "kbd-keyword" }, "Ctrl/\u2318 + J"),
            " to toggle the terminal, and",
            " ",
            React.createElement("kbd", { className: "kbd-keyword" }, "Ctrl/\u2318 + I"),
            " to chat with my Copilot."),
        React.createElement("h2", { className: "md-h2" },
            React.createElement("span", { className: "hash" }, "##"),
            "Structure"),
        React.createElement("ul", { className: "md-list" },
            React.createElement("li", null,
                React.createElement("strong", null, "home.py"),
                " \u2014 landing & quick intro"),
            React.createElement("li", null,
                React.createElement("strong", null, "about.md"),
                " \u2014 long-form bio"),
            React.createElement("li", null,
                React.createElement("strong", null, "projects.ipynb"),
                " \u2014 3 selected projects, notebook-style"),
            React.createElement("li", null,
                React.createElement("strong", null, "skills.json"),
                " \u2014 what I work with day-to-day"),
            React.createElement("li", null,
                React.createElement("strong", null, "publications.ts"),
                " \u2014 research publications"),
            React.createElement("li", null,
                React.createElement("strong", null, "education.yml"),
                " \u2014 degree, certifications, coursework"),
            React.createElement("li", null,
                React.createElement("strong", null, "contact.css"),
                " \u2014 how to reach me")),
        React.createElement("h2", { className: "md-h2" },
            React.createElement("span", { className: "hash" }, "##"),
            "Stack"),
        React.createElement("p", { className: "md-p" }, "React (no framework). JetBrains Mono. The portfolio assistant answers questions from my r\u00E9sum\u00E9. The terminal is fake but opinionated. Themes ship from the gear icon \u2014 try Dracula or Monokai.")));
}
/* Expose to window */
Object.assign(window, {
    HomeSection, AboutSection, ProjectsSection,
    SkillsSection, ExperienceSection, EducationSection,
    ContactSection, ReadmeSection,
});

})();
