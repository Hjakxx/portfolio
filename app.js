(function(){
/* ==========================================================
   App shell — Harshit portfolio v3
   - VS Code default theme + 8 themes
   - resizable sidebar
   - activity bar panels (files / search / git / extensions)
   - terminal panels (Terminal / Problems / Output / Debug)
   - quote ticker
   ========================================================== */
const { useState, useEffect, useRef, useMemo, useCallback } = React;
/* -------- File registry -------- */
const FILES = [
    { id: "home.py", label: "home.py", icon: "py", group: "src", render: () => React.createElement(HomeSection, { onOpen: (f) => window.__openFile?.(f) }) },
    { id: "about.md", label: "about.md", icon: "md", group: "src", render: () => React.createElement(AboutSection, null) },
    { id: "projects.ipynb", label: "projects.ipynb", icon: "nb", group: "src", render: () => React.createElement(ProjectsSection, null) },
    { id: "skills.json", label: "skills.json", icon: "json", group: "data", render: () => React.createElement(SkillsSection, null) },
    { id: "publications.ts", label: "publications.ts", icon: "ts", group: "src", render: () => React.createElement(ExperienceSection, null) },
    { id: "education.yml", label: "education.yml", icon: "yml", group: "data", render: () => React.createElement(EducationSection, null) },
    { id: "contact.css", label: "contact.css", icon: "css", group: "src", render: () => React.createElement(ContactSection, null) },
    { id: "README.md", label: "README.md", icon: "md", group: "root", render: () => React.createElement(ReadmeSection, null) },
    { id: "resume.pdf", label: "Harshit_Resume.pdf", icon: "pdf", group: "root", external: true },
];
const isMobileVP = () => typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;
/* -------- File icons -------- */
function FileIcon({ kind, size = 14 }) {
    const s = size;
    const common = { width: s, height: s };
    switch (kind) {
        case "py":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "6", rx: "2", fill: "var(--acc-blue)" }),
                React.createElement("rect", { x: "2", y: "8", width: "12", height: "6", rx: "2", fill: "var(--acc-amber)" }),
                React.createElement("circle", { cx: "5", cy: "5", r: "1", fill: "var(--bg-deep)" }),
                React.createElement("circle", { cx: "11", cy: "11", r: "1", fill: "var(--bg-deep)" })));
        case "md":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "1.5", y: "3.5", width: "13", height: "9", rx: "1.5", fill: "none", stroke: "var(--acc-blue)" }),
                React.createElement("path", { d: "M3.5 10V6L5.5 9 7.5 6V10M9.5 6V10M9.5 10L11 8.5M9.5 10L12.5 7", stroke: "var(--acc-blue)", strokeWidth: "1", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" })));
        case "nb":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "var(--acc-amber)", opacity: "0.18" }),
                React.createElement("path", { d: "M5 6h6M5 9h6M5 12h3", stroke: "var(--acc-amber)", strokeWidth: "1.4", strokeLinecap: "round" }),
                React.createElement("circle", { cx: "3.5", cy: "6", r: "0.6", fill: "var(--acc-amber)" }),
                React.createElement("circle", { cx: "3.5", cy: "9", r: "0.6", fill: "var(--acc-amber)" }),
                React.createElement("circle", { cx: "3.5", cy: "12", r: "0.6", fill: "var(--acc-amber)" })));
        case "json":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("path", { d: "M5 3C3 3 3 5 3 6.5 3 8 2 8 2 8s1 0 1 1.5C3 11 3 13 5 13", stroke: "var(--acc-mint)", fill: "none", strokeWidth: "1.3" }),
                React.createElement("path", { d: "M11 3c2 0 2 2 2 3.5C13 8 14 8 14 8s-1 0-1 1.5c0 1.5 0 3.5-2 3.5", stroke: "var(--acc-mint)", fill: "none", strokeWidth: "1.3" })));
        case "ts":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "var(--acc-blue)", opacity: "0.2" }),
                React.createElement("text", { x: "3", y: "11", fontFamily: "JetBrains Mono", fontSize: "6", fill: "var(--acc-blue)", fontWeight: "700" }, "TS")));
        case "yml":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "var(--acc-amber)", opacity: "0.2" }),
                React.createElement("text", { x: "2.5", y: "11", fontFamily: "JetBrains Mono", fontSize: "5", fill: "var(--acc-amber)", fontWeight: "700" }, "YML")));
        case "css":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "var(--acc-rose)", opacity: "0.2" }),
                React.createElement("text", { x: "3", y: "11", fontFamily: "JetBrains Mono", fontSize: "5", fill: "var(--acc-rose)", fontWeight: "700" }, "CSS")));
        case "pdf":
            return (React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2.5", y: "1.5", width: "11", height: "13", rx: "1.5", fill: "var(--acc-rose)", opacity: "0.18", stroke: "var(--acc-rose)" }),
                React.createElement("text", { x: "3.5", y: "11", fontFamily: "JetBrains Mono", fontSize: "5", fill: "var(--acc-rose)", fontWeight: "700" }, "PDF")));
        default:
            return React.createElement("svg", { ...common, viewBox: "0 0 16 16" },
                React.createElement("rect", { x: "2", y: "2", width: "12", height: "12", rx: "2", fill: "var(--fg-muted)", opacity: "0.2" }));
    }
}
/* -------- Activity bar icons -------- */
function ABIcon({ kind, active }) {
    const c = active ? "currentColor" : "currentColor";
    if (kind === "files")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" })));
    if (kind === "search")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinecap: "round" },
            React.createElement("circle", { cx: "11", cy: "11", r: "6" }),
            React.createElement("path", { d: "M20 20l-4-4" })));
    if (kind === "git")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinecap: "round" },
            React.createElement("circle", { cx: "7", cy: "6", r: "2" }),
            React.createElement("circle", { cx: "7", cy: "18", r: "2" }),
            React.createElement("circle", { cx: "17", cy: "12", r: "2" }),
            React.createElement("path", { d: "M7 8v8M7 12h6M9 12a4 4 0 0 1 4-4" })));
    if (kind === "pkg")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round" },
            React.createElement("path", { d: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" }),
            React.createElement("path", { d: "M4 7.5L12 12l8-4.5M12 12v9" })));
    if (kind === "spark")
        return React.createElement(CopilotMark, null);
    if (kind === "gear")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinejoin: "round" },
            React.createElement("circle", { cx: "12", cy: "12", r: "3" }),
            React.createElement("path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" })));
    if (kind === "account")
        return (React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", stroke: c, strokeWidth: "1.6", strokeLinecap: "round" },
            React.createElement("circle", { cx: "12", cy: "9", r: "3.5" }),
            React.createElement("path", { d: "M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" })));
    return null;
}
/* ===================================================================== */
/* Themes registry */
const THEMES = [
    { id: "vscode", label: "Default Dark+", swatch: ["#1e1e1e", "#007acc", "#4fc1ff"] },
    { id: "midnight", label: "Tokyo Night", swatch: ["#1a1b26", "#7aa2f7", "#bb9af7"] },
    { id: "onedark", label: "One Dark Pro", swatch: ["#282c34", "#61afef", "#c678dd"] },
    { id: "dracula", label: "Dracula", swatch: ["#282a36", "#bd93f9", "#ff79c6"] },
    { id: "monokai", label: "Monokai", swatch: ["#272822", "#f92672", "#a6e22e"] },
    { id: "github-dark", label: "GitHub Dark", swatch: ["#0d1117", "#58a6ff", "#d2a8ff"] },
    { id: "pinewood", label: "Gruvbox", swatch: ["#282828", "#fabd2f", "#fe8019"] },
    { id: "paper", label: "Paper Mono", swatch: ["#f6f2e7", "#6b3fa0", "#2a5599"] },
];
/* Quotes for the ticker */
const QUOTES = [
    ["Premature optimization is the root of all evil.", "Donald Knuth"],
    ["The best way to predict the future is to invent it.", "Alan Kay"],
    ["Talk is cheap. Show me the code.", "Linus Torvalds"],
    ["Machines take me by surprise with great frequency.", "Alan Turing"],
    ["Artificial intelligence is the new electricity.", "Andrew Ng"],
    ["Code is like humor. When you have to explain it, it's bad.", "Cory House"],
    ["Any sufficiently advanced technology is indistinguishable from magic.", "Arthur C. Clarke"],
    ["There are only two hard things: cache invalidation and naming things.", "Phil Karlton"],
    ["Programs must be written for people to read.", "Harold Abelson"],
    ["Simplicity is prerequisite for reliability.", "Edsger W. Dijkstra"],
    ["Stay hungry. Stay foolish.", "Steve Jobs"],
    ["Innovation distinguishes between a leader and a follower.", "Steve Jobs"],
    ["Design is not just what it looks like. Design is how it works.", "Steve Jobs"],
    ["When something is important enough, you do it even if the odds are not in your favor.", "Elon Musk"],
    ["The first step is to establish that something is possible; then probability will occur.", "Elon Musk"],
    ["The advance of technology is based on making it fit in so you don't really even notice it.", "Bill Gates"],
    ["Your most unhappy customers are your greatest source of learning.", "Bill Gates"],
    ["Software is a great combination between artistry and engineering.", "Bill Gates"],
    ["First, solve the problem. Then, write the code.", "John Johnson"],
    ["Computers are useless. They can only give you answers.", "Pablo Picasso"],
    ["Any fool can write code that a computer can understand.", "Martin Fowler"],
    ["Make it work, make it right, make it fast.", "Kent Beck"],
    ["The function of good software is to make the complex appear to be simple.", "Grady Booch"],
    ["The best error message is the one that never shows up.", "Thomas Fuchs"],
    ["Move fast and break things.", "Mark Zuckerberg"],
    ["By far the greatest danger of AI is that people conclude too early that they understand it.", "Eliezer Yudkowsky"],
    ["The real problem is not whether machines think but whether men do.", "B.F. Skinner"],
    ["It's not a bug, it's an undocumented feature.", "Anonymous"],
];
/* ===================================================================== */
function App() {
    const [activeFile, setActiveFile] = useState("home.py");
    const [openTabs, setOpenTabs] = useState(["home.py", "about.md", "projects.ipynb", "skills.json"]);
    const [isMobile, setIsMobile] = useState(isMobileVP);
    const [sidebarOpen, setSidebarOpen] = useState(() => !isMobileVP());
    const [sidebarWidth, setSidebarWidth] = useState(260);
    const [activityBarVisible, setActivityBarVisible] = useState(true);
    const [copilotOpen, setCopilotOpen] = useState(false);
    const [terminalOpen, setTerminalOpen] = useState(() => !isMobileVP());
    const [terminalTab, setTerminalTab] = useState("terminal");
    const [terminalHeight, setTerminalHeight] = useState(220);
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(null);
    const [theme, setTheme] = useState("midnight");
    const [activityTab, setActivityTab] = useState("files");
    const [searchQ, setSearchQ] = useState("");
    const [collapsedGroups, setCollapsedGroups] = useState({});
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);
    useEffect(() => {
        document.documentElement.style.setProperty("--sidebar-w", sidebarWidth + "px");
    }, [sidebarWidth]);
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 768px)");
        const onChange = (e) => setIsMobile(e.matches);
        if (mq.addEventListener)
            mq.addEventListener("change", onChange);
        else
            mq.addListener(onChange);
        return () => {
            if (mq.removeEventListener)
                mq.removeEventListener("change", onChange);
            else
                mq.removeListener(onChange);
        };
    }, []);
    useEffect(() => {
        window.__openFile = (id) => openFile(id);
        window.__toggleSidebar = () => setSidebarOpen(s => !s);
        window.__toggleTerminal = () => setTerminalOpen(t => !t);
        window.__openPalette = () => setPaletteOpen(true);
        window.__toggleFullscreen = async () => {
            const el = document.documentElement;
            try {
                const isFs = document.fullscreenElement || document.webkitFullscreenElement;
                if (!isFs) {
                    const req = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
                    if (req)
                        await req.call(el);
                }
                else {
                    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
                    if (exit)
                        await exit.call(document);
                }
            }
            catch (e) {
                // iframe preview blocks fullscreen — open in new tab as fallback
                try {
                    window.top.location.href = window.location.href;
                }
                catch (_) {
                    window.open(window.location.href, "_blank");
                }
            }
        };
        return () => {
            delete window.__openFile;
            delete window.__toggleSidebar;
            delete window.__toggleFullscreen;
            delete window.__toggleTerminal;
            delete window.__openPalette;
        };
    });
    const openFile = useCallback((id) => {
        const f = FILES.find(x => x.id === id);
        if (!f)
            return;
        if (f.external) {
            window.open("Harshit_Resume.pdf", "_blank", "noopener");
            return;
        }
        setActiveFile(id);
        setOpenTabs(t => t.includes(id) ? t : [...t, id]);
        setPaletteOpen(false);
        setSettingsOpen(false);
        setMenuOpen(null);
        if (isMobileVP()) {
            setSidebarOpen(false);
            setCopilotOpen(false);
        }
    }, []);
    const handleCopilotToggle = () => {
        setCopilotOpen(c => !c);
        if (isMobileVP())
            setSidebarOpen(false);
    };
    const closeTab = (id, e) => {
        e?.stopPropagation();
        setOpenTabs(t => {
            const next = t.filter(x => x !== id);
            if (id === activeFile && next.length)
                setActiveFile(next[next.length - 1]);
            if (!next.length)
                setActiveFile(null);
            return next;
        });
    };
    useEffect(() => {
        const handler = (e) => {
            const mod = e.metaKey || e.ctrlKey;
            if (mod && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setPaletteOpen(p => !p);
            }
            else if (mod && e.key.toLowerCase() === "p") {
                e.preventDefault();
                setPaletteOpen(true);
            }
            else if (mod && e.key.toLowerCase() === "b") {
                e.preventDefault();
                setSidebarOpen(s => !s);
            }
            else if (mod && e.key.toLowerCase() === "j") {
                e.preventDefault();
                setTerminalOpen(t => !t);
            }
            else if (mod && e.key.toLowerCase() === "i") {
                e.preventDefault();
                handleCopilotToggle();
            }
            else if (mod && e.key.toLowerCase() === ",") {
                e.preventDefault();
                setSettingsOpen(s => !s);
            }
            else if (e.key === "F11") {
                e.preventDefault();
                window.__toggleFullscreen?.();
            }
            else if (e.key === "Escape") {
                setPaletteOpen(false);
                setSettingsOpen(false);
                setMenuOpen(null);
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);
    const activeFileObj = FILES.find(f => f.id === activeFile);
    const fileTypeLabel = useMemo(() => {
        if (!activeFileObj)
            return "—";
        return {
            py: "Python", md: "Markdown", nb: "Jupyter", json: "JSON",
            ts: "TypeScript", css: "CSS", pdf: "PDF", yml: "YAML",
        }[activeFileObj.icon] || "Text";
    }, [activeFileObj]);
    const toggleGroup = (g, force) => {
        if (g === "__set_src")
            return setCollapsedGroups(c => ({ ...c, src: force }));
        if (g === "__set_data")
            return setCollapsedGroups(c => ({ ...c, data: force }));
        if (g === "__set_root")
            return setCollapsedGroups(c => ({ ...c, root: force }));
        setCollapsedGroups(c => ({ ...c, [g]: !c[g] }));
    };
    /* Sidebar resize — collapses below threshold */
    const startResize = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const onMove = (ev) => {
            ev.preventDefault();
            const newW = ev.clientX - 48;
            if (newW < 140) {
                setSidebarOpen(false);
            }
            else {
                if (!sidebarOpen)
                    setSidebarOpen(true);
                setSidebarWidth(Math.min(500, Math.max(180, newW)));
            }
        };
        const onUp = () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            document.body.style.userSelect = "";
            document.body.classList.remove("resizing-ew");
        };
        document.body.style.userSelect = "none";
        document.body.classList.add("resizing-ew");
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    };
    return (React.createElement("div", { className: "app" },
        React.createElement(TitleBar, null),
        React.createElement(MenuBar, { openFile: openFile, toggleSidebar: () => setSidebarOpen(s => !s), toggleTerminal: () => setTerminalOpen(t => !t), toggleCopilot: handleCopilotToggle, openPalette: () => setPaletteOpen(true), openSettings: () => setSettingsOpen(true), openTabs: openTabs, closeTab: closeTab, menuOpen: menuOpen, setMenuOpen: setMenuOpen }),
        React.createElement("div", { className: "body", "data-sidebar": sidebarOpen, "data-copilot": copilotOpen, "data-activity": activityBarVisible },
            isMobile && sidebarOpen && (React.createElement("div", { className: "mobile-backdrop", onClick: () => setSidebarOpen(false) })),
            activityBarVisible && (React.createElement(ActivityBar, { activity: activityTab, setActivity: (k) => {
                    if (isMobile && activityTab === k && sidebarOpen) {
                        setSidebarOpen(false);
                    }
                    else {
                        setActivityTab(k);
                        setSidebarOpen(true);
                        if (isMobile)
                            setCopilotOpen(false);
                    }
                }, onSettings: () => setSettingsOpen(true), onCopilot: handleCopilotToggle, copilotOpen: copilotOpen, onHide: () => setActivityBarVisible(false) })),
            !activityBarVisible && (React.createElement("button", { className: "activity-restore", title: "Show activity bar", onClick: () => setActivityBarVisible(true) },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                    React.createElement("path", { d: "M9 6l6 6-6 6" })))),
            sidebarOpen && (React.createElement(Sidebar, { activeFile: activeFile, openFile: openFile, onCopilot: handleCopilotToggle, activityTab: activityTab, collapsedGroups: collapsedGroups, toggleGroup: toggleGroup, searchQ: searchQ, setSearchQ: setSearchQ })),
            sidebarOpen && React.createElement("div", { className: "resize-handle", onMouseDown: startResize }),
            React.createElement(Editor, { openTabs: openTabs, activeFile: activeFile, setActiveFile: setActiveFile, closeTab: closeTab, terminalOpen: terminalOpen, setTerminalOpen: setTerminalOpen, terminalTab: terminalTab, setTerminalTab: setTerminalTab, terminalHeight: terminalHeight, setTerminalHeight: setTerminalHeight, openFile: openFile, activeFileObj: activeFileObj, setTheme: setTheme }),
            copilotOpen && (React.createElement(CopilotPanel, { onClose: () => setCopilotOpen(false) }))),
        React.createElement(Ticker, null),
        React.createElement(StatusBar, { fileType: fileTypeLabel, theme: theme, onThemeClick: () => setSettingsOpen(true), copilotOpen: copilotOpen }),
        paletteOpen && (React.createElement(CommandPalette, { onClose: () => setPaletteOpen(false), openFile: openFile, toggleTerminal: () => setTerminalOpen(t => !t), toggleSidebar: () => setSidebarOpen(s => !s), toggleCopilot: handleCopilotToggle, setTheme: setTheme })),
        settingsOpen && (React.createElement(SettingsPanel, { theme: theme, setTheme: setTheme, onClose: () => setSettingsOpen(false) }))));
}
/* -------- TitleBar -------- */
function TitleBar() {
    return (React.createElement("div", { className: "titlebar" },
        React.createElement("div", { className: "traffic" },
            React.createElement("span", { className: "dot red", title: "Close" }),
            React.createElement("span", { className: "dot yellow", title: "Minimize" }),
            React.createElement("span", { className: "dot green", title: "Zoom" })),
        React.createElement("div", { className: "titlebar-center" },
            React.createElement("svg", { viewBox: "0 0 24 24", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", style: { color: "var(--fg-muted)" } },
                React.createElement("circle", { cx: "7", cy: "6", r: "2" }),
                React.createElement("circle", { cx: "7", cy: "18", r: "2" }),
                React.createElement("circle", { cx: "17", cy: "12", r: "2" }),
                React.createElement("path", { d: "M7 8v8M7 12h6M9 12a4 4 0 0 1 4-4" })),
            React.createElement("span", null,
                React.createElement("span", { className: "branch-mark" }, "Hjakxx"),
                " \u00B7 portfolio"),
            React.createElement("span", { className: "kbd-hint" }, "\u2318K")),
        React.createElement("div", { className: "titlebar-right" },
            React.createElement("button", { className: "tb-icon-btn", title: "Toggle sidebar (\u2318B)", onClick: () => window.__toggleSidebar?.() },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round" },
                    React.createElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "2" }),
                    React.createElement("line", { x1: "9", y1: "4", x2: "9", y2: "20" }))),
            React.createElement("button", { className: "tb-icon-btn", title: "Toggle fullscreen (F11)", onClick: () => window.__toggleFullscreen?.() },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round" },
                    React.createElement("path", { d: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" }))),
            React.createElement("span", { className: "live-dot" }),
            React.createElement("span", null, "v3.0 \u00B7 live"))));
}
/* -------- MenuBar -------- */
function MenuBar({ openFile, toggleSidebar, toggleTerminal, toggleCopilot, openPalette, openSettings, openTabs, closeTab, menuOpen, setMenuOpen }) {
    const menus = {
        "File": [
            { label: "New tab", kbd: "⌘T" },
            { label: "Open file…", kbd: "⌘P", action: openPalette },
            { label: "Close tab", kbd: "⌘W", action: () => activeClose(openTabs, closeTab) },
            { type: "divider" },
            { type: "section", label: "Open recent" },
            { label: "home.py", action: () => openFile("home.py") },
            { label: "projects.ipynb", action: () => openFile("projects.ipynb") },
            { label: "publications.ts", action: () => openFile("publications.ts") },
            { type: "divider" },
            { label: "Download CV", action: () => openFile("resume.pdf") },
        ],
        "Edit": [
            { label: "Undo", kbd: "⌘Z" }, { label: "Redo", kbd: "⌘⇧Z" },
            { type: "divider" }, { label: "Cut", kbd: "⌘X" }, { label: "Copy", kbd: "⌘C" }, { label: "Paste", kbd: "⌘V" },
            { type: "divider" }, { label: "Find", kbd: "⌘F" },
        ],
        "View": [
            { label: "Toggle sidebar", kbd: "⌘B", action: toggleSidebar },
            { label: "Toggle terminal", kbd: "⌘J", action: toggleTerminal },
            { label: "Toggle Copilot", kbd: "⌘I", action: toggleCopilot },
            { label: "Toggle fullscreen", kbd: "F11", action: () => window.__toggleFullscreen?.() },
            { type: "divider" },
            { label: "Settings", kbd: "⌘,", action: openSettings },
        ],
        "Go": [
            { label: "Go to file", kbd: "⌘P", action: openPalette },
            { label: "Command palette", kbd: "⌘K", action: openPalette },
            { type: "divider" },
            { label: "Go to home.py", action: () => openFile("home.py") },
            { label: "Go to README.md", action: () => openFile("README.md") },
        ],
        "Help": [
            { label: "Keyboard shortcuts", action: openPalette },
            { label: "About this site", action: () => openFile("README.md") },
            { label: "GitHub ↗", action: () => window.open("https://github.com/Hjakxx", "_blank", "noopener") },
        ],
        "Copilot": [
            { label: "Open Copilot panel", kbd: "⌘I", action: toggleCopilot },
            { label: "Ask about Harshit", action: () => { toggleCopilot(); setTimeout(() => window.__copilotAsk?.("Tell me about Harshit"), 80); } },
            { label: "Ask about projects", action: () => { toggleCopilot(); setTimeout(() => window.__copilotAsk?.("What projects has Harshit built?"), 80); } },
            { label: "Ask about publications", action: () => { toggleCopilot(); setTimeout(() => window.__copilotAsk?.("Tell me about his publications"), 80); } },
        ],
    };
    return (React.createElement("div", { className: "menubar", onMouseLeave: () => setMenuOpen(null) }, Object.keys(menus).map(name => (React.createElement("div", { key: name, className: "menu-item", "data-open": menuOpen === name, onClick: () => setMenuOpen(menuOpen === name ? null : name), onMouseEnter: () => menuOpen && setMenuOpen(name) },
        name,
        menuOpen === name && (React.createElement("div", { className: "menu-dropdown", onClick: (e) => e.stopPropagation() }, menus[name].map((row, i) => {
            if (row.type === "divider")
                return React.createElement("div", { key: i, className: "menu-divider" });
            if (row.type === "section")
                return React.createElement("div", { key: i, className: "menu-section" }, row.label);
            return (React.createElement("div", { key: i, className: "menu-row", onClick: () => { row.action?.(); setMenuOpen(null); } },
                React.createElement("span", null, row.label),
                row.kbd && React.createElement("span", { className: "kbd" }, row.kbd)));
        }))))))));
}
function activeClose(openTabs, closeTab) {
    const last = openTabs[openTabs.length - 1];
    if (last)
        closeTab(last);
}
/* -------- ActivityBar -------- */
function ActivityBar({ activity, setActivity, onSettings, onCopilot, copilotOpen }) {
    return (React.createElement("div", { className: "activity" },
        React.createElement("button", { className: `ab-btn ${activity === "files" ? "active" : ""}`, title: "Explorer", onClick: () => setActivity("files") },
            React.createElement(ABIcon, { kind: "files", active: activity === "files" })),
        React.createElement("button", { className: `ab-btn ${activity === "search" ? "active" : ""}`, title: "Search", onClick: () => setActivity("search") },
            React.createElement(ABIcon, { kind: "search", active: activity === "search" })),
        React.createElement("button", { className: `ab-btn ${activity === "git" ? "active" : ""}`, title: "Source Control", onClick: () => setActivity("git") },
            React.createElement(ABIcon, { kind: "git", active: activity === "git" })),
        React.createElement("button", { className: `ab-btn ${activity === "pkg" ? "active" : ""}`, title: "Extensions", onClick: () => setActivity("pkg") },
            React.createElement(ABIcon, { kind: "pkg", active: activity === "pkg" })),
        React.createElement("button", { className: `ab-btn ${copilotOpen ? "active" : ""}`, title: "Copilot (\u2318I)", onClick: onCopilot },
            React.createElement(ABIcon, { kind: "spark", active: copilotOpen })),
        React.createElement("div", { className: "spacer" }),
        React.createElement("button", { className: "ab-btn", title: "Account", onClick: () => window.open("https://github.com/Hjakxx", "_blank", "noopener") },
            React.createElement(ABIcon, { kind: "account", active: false })),
        React.createElement("button", { className: "ab-btn", title: "Settings (\u2318,)", onClick: onSettings },
            React.createElement(ABIcon, { kind: "gear", active: false }))));
}
/* -------- Sidebar -------- */
function Sidebar({ activeFile, openFile, onCopilot, activityTab, collapsedGroups, toggleGroup, searchQ, setSearchQ }) {
    if (activityTab === "search")
        return React.createElement(SearchPane, { openFile: openFile, searchQ: searchQ, setSearchQ: setSearchQ });
    if (activityTab === "git")
        return React.createElement(GitPane, { openFile: openFile });
    if (activityTab === "pkg")
        return React.createElement(ExtensionsPane, null);
    // default: files
    const allCollapsed = collapsedGroups.src && collapsedGroups.data && collapsedGroups.root;
    const toggleAll = () => {
        const next = !allCollapsed;
        toggleGroup("__set_src", next);
        toggleGroup("__set_data", next);
        toggleGroup("__set_root", next);
    };
    return (React.createElement("aside", { className: "sidebar" },
        React.createElement("div", { className: "sidebar-header" },
            React.createElement("div", { className: "title-row" },
                React.createElement("span", null, "Explorer")),
            React.createElement("div", { className: "actions" },
                React.createElement("span", { className: "icon-btn", title: "New file" },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                        React.createElement("path", { d: "M12 5v14M5 12h14" }))),
                React.createElement("span", { className: "icon-btn", title: allCollapsed ? "Expand all" : "Collapse all", onClick: toggleAll },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "12", height: "12", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }, allCollapsed
                        ? React.createElement("path", { d: "M6 9l6 6 6-6" })
                        : React.createElement("path", { d: "M6 15l6-6 6 6" }))))),
        React.createElement("div", { className: "sidebar-tree" },
            React.createElement("div", { className: `tree-group root-group ${allCollapsed ? "collapsed" : ""}`, onClick: toggleAll },
                React.createElement("span", { className: "chev" }, "\u25BE"),
                " HJAKXX-PORTFOLIO"),
            React.createElement(TreeGroup, { label: "src", collapsed: collapsedGroups.src, onToggle: () => toggleGroup("src") }, FILES.filter(f => f.group === "src").map(f => (React.createElement(FileRow, { key: f.id, f: f, active: activeFile === f.id, onClick: () => openFile(f.id) })))),
            React.createElement(TreeGroup, { label: "data", collapsed: collapsedGroups.data, onToggle: () => toggleGroup("data") }, FILES.filter(f => f.group === "data").map(f => (React.createElement(FileRow, { key: f.id, f: f, active: activeFile === f.id, onClick: () => openFile(f.id) })))),
            React.createElement(TreeGroup, { label: "root", collapsed: collapsedGroups.root, onToggle: () => toggleGroup("root") }, FILES.filter(f => f.group === "root").map(f => (React.createElement(FileRow, { key: f.id, f: f, active: activeFile === f.id, onClick: () => openFile(f.id) }))))),
        React.createElement("div", { className: "copilot-launcher", onClick: onCopilot },
            React.createElement("span", { className: "sparkle" },
                React.createElement(CopilotMark, { size: 15 })),
            React.createElement("div", null,
                React.createElement("div", null, "Harshit's Copilot"),
                React.createElement("div", { style: { color: "var(--fg-muted)", fontSize: 10 } }, "Ask anything")),
            React.createElement("span", { className: "meta" }, "AI"))));
}
function TreeGroup({ label, collapsed, onToggle, children }) {
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: `tree-group ${collapsed ? "collapsed" : ""}`, onClick: onToggle },
            React.createElement("span", { className: "chev" }, "\u25BE"),
            " ",
            label),
        !collapsed && children));
}
function FileRow({ f, active, onClick }) {
    // mock git status
    const mod = (f.id === "projects.ipynb" || f.id === "skills.json") ? "M" : null;
    return (React.createElement("div", { className: `file-row ${active ? "active" : ""}`, onClick: onClick },
        React.createElement(FileIcon, { kind: f.icon }),
        React.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", color: mod ? "var(--acc-amber)" : "inherit" } }, f.label),
        mod && React.createElement("span", { className: "git-mark" }, mod)));
}
/* -------- Search Pane -------- */
const SEARCHABLE = [
    {
        "file": "home.py",
        "text": "Harshit Jakati Computer Science Artificial Intelligence Engineering Undergraduate"
    },
    {
        "file": "about.md",
        "text": "Computer Science student KLE Belagavi voice vision"
    },
    {
        "file": "projects.ipynb",
        "text": "VoxMate Silero VAD detects speech and faster-whisper transcribes it. A locally hosted Qwen3 1.7B model interprets commands to automate Windows applications, browser tasks, system operations, and file management. Python PySide6 faster-whisper Silero VAD Qwen3 llama.cpp RepVision A Raspberry Pi workout tracker uses MediaPipe and OpenCV to detect posture and count repetitions. Python MediaPipe OpenCV FastAPI Firebase Raspberry Pi PanelCraft A pipeline converts written stories into sequential comic panels. It extracts scenes, generates prompts, and uses the Gemini API to generate images. Python spaCy Hugging Face Transformers Gemini API"
    },
    {
        "file": "skills.json",
        "text": "C++, Python, SQL NumPy, Pandas, scikit-learn, PyTorch, TensorFlow, OpenCV, MediaPipe, spaCy, FastAPI, PySide6 Generative AI, Large language models, Hugging Face Transformers MySQL, Firebase, Git, GitHub, Jupyter Notebook, Kaggle, Overleaf"
    },
    {
        "file": "publications.ts",
        "text": "Exploring Patterns of Popularity: A Detailed Analysis of Games on the STEAM Platform Multi-Class Prediction of Lumbar Spine Degenerative Disorders Using EfficientNet-B0"
    },
    {
        "file": "education.yml",
        "text": "KLE Technological University Belagavi CGPA 8.39 expected 2027 NPTEL Google Cloud Hugging Face Infosys"
    },
    {
        "file": "contact.css",
        "text": "harshitrjakati@email.com github.com/Hjakxx linkedin.com/in/harshit-jakati discord.gg/qmNPMtxv4 741672490409000981"
    },
    {
        "file": "README.md",
        "text": "portfolio IDE terminal Copilot themes settings"
    }
];
function SearchPane({ openFile, searchQ, setSearchQ }) {
    const results = useMemo(() => {
        const q = searchQ.trim();
        if (!q)
            return [];
        const re = new RegExp(escapeRegex(q), "gi");
        return SEARCHABLE.map(s => {
            const matches = [];
            let m;
            const local = new RegExp(escapeRegex(q), "gi");
            while ((m = local.exec(s.text)) && matches.length < 4) {
                const start = Math.max(0, m.index - 24);
                const end = Math.min(s.text.length, m.index + q.length + 28);
                matches.push((start > 0 ? "…" : "") + s.text.slice(start, end) + (end < s.text.length ? "…" : ""));
            }
            return { file: s.file, matches };
        }).filter(r => r.matches.length);
    }, [searchQ]);
    return (React.createElement("aside", { className: "sidebar" },
        React.createElement("div", { className: "sidebar-header" },
            React.createElement("div", { className: "title-row" },
                React.createElement("span", null, "Search"))),
        React.createElement("div", { className: "search-pane" },
            React.createElement("div", { className: "search-input" },
                React.createElement("span", { className: "sp-ico", "aria-hidden": "true" },
                    React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                        React.createElement("circle", { cx: "11", cy: "11", r: "6" }),
                        React.createElement("path", { d: "M20 20l-4-4" }))),
                React.createElement("input", { autoFocus: true, placeholder: "Search\u2026", value: searchQ, onChange: e => setSearchQ(e.target.value) }),
                searchQ && React.createElement("span", { onClick: () => setSearchQ(""), className: "sp-clear", title: "Clear" }, "\u00D7")),
            React.createElement("div", { className: "search-results" },
                searchQ && !results.length && (React.createElement("div", { className: "empty-state" },
                    "No results for \"",
                    searchQ,
                    "\"")),
                !searchQ && (React.createElement("div", { className: "empty-state" }, "Type to search across all files.")),
                results.map(r => (React.createElement("div", { className: "search-file-group", key: r.file },
                    React.createElement("div", { className: "file-head", onClick: () => openFile(r.file) },
                        React.createElement(FileIcon, { kind: FILES.find(f => f.id === r.file)?.icon }),
                        React.createElement("span", null, r.file),
                        React.createElement("span", { className: "count" }, r.matches.length)),
                    r.matches.map((m, i) => (React.createElement("div", { key: i, className: "search-snippet", onClick: () => openFile(r.file), dangerouslySetInnerHTML: { __html: highlight(m, searchQ) } }))))))))));
}
function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function highlight(s, q) {
    if (!q.trim())
        return s;
    const re = new RegExp("(" + escapeRegex(q) + ")", "gi");
    return s.replace(/[<>&]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c])).replace(re, "<mark>$1</mark>");
}
/* -------- Git Pane -------- */
function GitPane({ openFile }) {
    return (React.createElement("aside", { className: "sidebar" },
        React.createElement("div", { className: "sidebar-header" },
            React.createElement("div", { className: "title-row" }, "Source Control")),
        React.createElement("div", { className: "workbench-pane" },
            React.createElement("h3", null, "Repository map"),
            React.createElement("a", { className: "repo-root", href: "https://github.com/Hjakxx", target: "_blank", rel: "noopener" }, "Hjakxx on GitHub \u2197"),
            React.createElement("div", { className: "repo-branch" },
                React.createElement("a", { href: "https://github.com/Hjakxx/Voxmate_2.0", target: "_blank", rel: "noopener" }, "Voxmate_2.0 \u2197"),
                React.createElement("p", null, "Windows voice assistant"),
                React.createElement("button", { onClick: () => openFile("projects.ipynb") }, "Open project notes \u2192")))));
}
const extensionGroups = [
    ["Languages", [
            ["Py", "Python", "Machine learning and automation"],
            ["C++", "C++", "Algorithms and data structures"],
            ["SQL", "SQL", "Relational queries and analysis"],
        ]],
    ["Libraries & frameworks", [
            ["Np", "NumPy", "Arrays and numerical operations"],
            ["Pd", "Pandas", "Tabular data preparation"],
            ["sk", "scikit-learn", "Model training and evaluation"],
            ["Pt", "PyTorch", "Neural network experiments"],
            ["TF", "TensorFlow", "Deep learning models"],
            ["CV", "OpenCV", "Image and video processing"],
            ["Mp", "MediaPipe", "Pose and landmark tracking"],
            ["sp", "spaCy", "Natural language processing"],
            ["Fa", "FastAPI", "Python API services"],
            ["Qt", "PySide6", "Desktop interfaces"],
            ["HF", "Hugging Face Transformers", "Pretrained language models"],
        ]],
    ["Databases & tools", [
            ["My", "MySQL", "Relational data storage"],
            ["Fb", "Firebase", "Application data services"],
            ["Gt", "Git", "Version control"],
            ["GH", "GitHub", "Source repositories"],
            ["Ju", "Jupyter Notebook", "Interactive experiments"],
            ["Kg", "Kaggle", "Datasets and notebooks"],
            ["OL", "Overleaf", "Research writing in LaTeX"],
        ]],
];
function ExtensionsPane() {
    const [query, setQuery] = useState("");
    const term = query.trim().toLowerCase();
    const groups = extensionGroups.map(([name, items]) => [
        name, items.filter(([, title, description]) => [name, title, description].some(value => value.toLowerCase().includes(term)))
    ]).filter(([, items]) => items.length);
    return (React.createElement("aside", { className: "sidebar" },
        React.createElement("div", { className: "sidebar-header" },
            React.createElement("div", { className: "title-row" }, "Extensions")),
        React.createElement("div", { className: "tool-catalog" },
            React.createElement("input", { type: "search", "aria-label": "Search extensions", placeholder: "Search extensions", value: query, onChange: event => setQuery(event.target.value) }),
            groups.map(([name, items]) => (React.createElement("details", { key: name, open: true },
                React.createElement("summary", null,
                    name,
                    React.createElement("span", null, items.length)),
                items.map(([symbol, title, description]) => (React.createElement("div", { className: "catalog-entry", key: title },
                    React.createElement("b", { "aria-hidden": "true" }, symbol),
                    React.createElement("div", null,
                        React.createElement("strong", null, title),
                        React.createElement("small", null, description)))))))),
            !groups.length && React.createElement("p", { role: "status" }, "No matching extensions."))));
}
/* -------- Editor -------- */
function Editor({ openTabs, activeFile, setActiveFile, closeTab, terminalOpen, setTerminalOpen, terminalTab, setTerminalTab, terminalHeight, setTerminalHeight, openFile, activeFileObj, setTheme }) {
    return (React.createElement("main", { className: "editor", "data-terminal": terminalOpen, style: { gridTemplateRows: `36px auto 1fr ${terminalOpen ? terminalHeight : 0}px` } },
        React.createElement("div", { className: "tab-bar" },
            openTabs.map(id => {
                const f = FILES.find(x => x.id === id);
                if (!f)
                    return null;
                return (React.createElement("div", { key: id, className: `tab ${activeFile === id ? "active" : ""}`, onClick: () => setActiveFile(id) },
                    React.createElement(FileIcon, { kind: f.icon }),
                    React.createElement("span", null, f.label),
                    React.createElement("button", { className: "close", onClick: (e) => closeTab(id, e) }, "\u00D7")));
            }),
            React.createElement("div", { style: { flex: 1 } })),
        React.createElement("div", { className: "breadcrumbs" }, activeFileObj ? (React.createElement(React.Fragment, null,
            React.createElement("span", { className: "crumb" }, "Hjakxx-portfolio"),
            React.createElement("span", { className: "crumb" }, activeFileObj.group === "root" ? "." : activeFileObj.group),
            React.createElement("span", { className: "crumb" }, activeFileObj.label))) : React.createElement("span", { className: "crumb" }, "no file open")),
        React.createElement("div", { className: "editor-content" }, activeFileObj ? activeFileObj.render() : (React.createElement("div", { style: { padding: 64, color: "var(--fg-muted)", textAlign: "center" } },
            "No file open. Press ",
            React.createElement("kbd", { className: "kbd-keyword" }, "\u2318P"),
            " to open one."))),
        terminalOpen && (React.createElement(TerminalPanel, { onClose: () => setTerminalOpen(false), openFile: openFile, terminalTab: terminalTab, setTerminalTab: setTerminalTab, setTheme: setTheme, terminalHeight: terminalHeight, setTerminalHeight: setTerminalHeight }))));
}
/* -------- Ticker (type then erase) -------- */
function Ticker() {
    const [qi, setQi] = useState(0);
    const [typed, setTyped] = useState("");
    const [phase, setPhase] = useState("type"); // type | hold | erase
    useEffect(() => {
        const [text] = QUOTES[qi];
        let id;
        if (phase === "type") {
            let i = typed.length;
            id = setInterval(() => {
                i++;
                setTyped(text.slice(0, i));
                if (i >= text.length) {
                    clearInterval(id);
                    setPhase("hold");
                }
            }, 32);
        }
        else if (phase === "hold") {
            id = setTimeout(() => setPhase("erase"), 2400);
        }
        else if (phase === "erase") {
            let i = typed.length;
            id = setInterval(() => {
                i--;
                setTyped(text.slice(0, Math.max(0, i)));
                if (i <= 0) {
                    clearInterval(id);
                    setQi(q => (q + 1) % QUOTES.length);
                    setPhase("type");
                }
            }, 18);
        }
        return () => { clearInterval(id); clearTimeout(id); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phase, qi]);
    const [, attr] = QUOTES[qi];
    return (React.createElement("div", { className: "ticker" },
        React.createElement("span", { className: "label" }, "QUOTE"),
        React.createElement("span", { className: "quote-text" },
            typed,
            React.createElement("span", { className: "blink-caret" })),
        React.createElement("span", { className: "quote-attr" }, phase !== "erase" && typed.length > 0 ? `— ${attr}` : "")));
}
/* -------- StatusBar -------- */
function StatusBar({ fileType, theme, onThemeClick, copilotOpen }) {
    const themeLabel = THEMES.find(t => t.id === theme)?.label || "Theme";
    const now = useClock();
    return (React.createElement("div", { className: "statusbar" },
        React.createElement("div", { className: "sb-item accent-block", onClick: () => window.open("https://github.com/Hjakxx", "_blank", "noopener") }, "\u2387 main"),
        React.createElement("div", { className: "sb-item" }, "\u21911 \u21930"),
        React.createElement("div", { className: "sb-item" }, "\u26A0 0  \u2717 0"),
        React.createElement("div", { className: "sb-item", style: { color: "inherit", opacity: 0.85 } }, "Hjakxx's portfolio"),
        React.createElement("div", { className: "spacer" }),
        React.createElement("div", { className: "sb-item" }, copilotOpen ? "✦ Copilot · on" : "✦ Copilot"),
        React.createElement("div", { className: "sb-item" }, fileType),
        React.createElement("div", { className: "sb-item" }, "UTF-8"),
        React.createElement("div", { className: "sb-item" }, "LF"),
        React.createElement("div", { className: "sb-item", onClick: onThemeClick }, themeLabel),
        React.createElement("div", { className: "sb-item", style: { paddingRight: 12 } }, now)));
}
function useClock() {
    const [t, setT] = useState(() => fmtClock(new Date()));
    useEffect(() => {
        const id = setInterval(() => setT(fmtClock(new Date())), 30 * 1000);
        return () => clearInterval(id);
    }, []);
    return t;
}
function fmtClock(d) {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}
/* -------- Terminal Panel (with tabs) -------- */
function TerminalPanel({ onClose, openFile, terminalTab, setTerminalTab, setTheme, terminalHeight, setTerminalHeight }) {
    const handleRef = useRef(null);
    useEffect(() => {
        const handle = handleRef.current;
        if (!handle)
            return;
        const onDown = (e) => {
            e.preventDefault();
            e.stopPropagation();
            const startY = e.clientY;
            const startH = terminalHeight;
            const onMove = (ev) => {
                ev.preventDefault();
                const delta = startY - ev.clientY;
                const newH = startH + delta;
                if (newH < 60) {
                    onClose();
                    cleanup();
                }
                else {
                    setTerminalHeight(Math.max(80, Math.min(window.innerHeight - 160, newH)));
                }
            };
            const cleanup = () => {
                window.removeEventListener("mousemove", onMove);
                window.removeEventListener("mouseup", onUp);
                document.body.style.userSelect = "";
                document.body.classList.remove("resizing-ns");
            };
            const onUp = () => cleanup();
            document.body.style.userSelect = "none";
            document.body.classList.add("resizing-ns");
            window.addEventListener("mousemove", onMove);
            window.addEventListener("mouseup", onUp);
        };
        handle.addEventListener("mousedown", onDown);
        return () => handle.removeEventListener("mousedown", onDown);
    }, [terminalHeight, onClose, setTerminalHeight]);
    return (React.createElement("div", { className: "terminal" },
        React.createElement("div", { className: "terminal-resize", ref: handleRef, title: "Drag to resize" },
            React.createElement("span", { className: "grip-dot" }),
            React.createElement("span", { className: "grip-dot" }),
            React.createElement("span", { className: "grip-dot" })),
        React.createElement("div", { className: "terminal-tabs" },
            React.createElement("div", { className: `tt ${terminalTab === "terminal" ? "active" : ""}`, onClick: () => setTerminalTab("terminal") }, "Terminal"),
            React.createElement("div", { className: `tt ${terminalTab === "problems" ? "active" : ""}`, onClick: () => setTerminalTab("problems") },
                "Problems ",
                React.createElement("span", { className: "badge" }, "4")),
            React.createElement("div", { className: `tt ${terminalTab === "output" ? "active" : ""}`, onClick: () => setTerminalTab("output") }, "Output"),
            React.createElement("div", { className: `tt ${terminalTab === "debug" ? "active" : ""}`, onClick: () => setTerminalTab("debug") }, "Debug Console"),
            React.createElement("button", { className: "close-x", onClick: onClose, title: "Close panel" }, "\u00D7")),
        terminalTab === "terminal" && React.createElement(Terminal, { openFile: openFile, setTheme: setTheme }),
        terminalTab === "problems" && React.createElement(ProblemsPane, { openFile: openFile }),
        terminalTab === "output" && React.createElement(OutputPane, null),
        terminalTab === "debug" && React.createElement(DebugPane, null)));
}
function Terminal({ openFile, setTheme }) {
    const [lines, setLines] = useState(() => initialLines());
    const [input, setInput] = useState("");
    const [history, setHistory] = useState([]);
    const [histIdx, setHistIdx] = useState(-1);
    const [cwd, setCwd] = useState("~");
    const bodyRef = useRef(null);
    const inputRef = useRef(null);
    useEffect(() => {
        window.__clearTerminal = () => setLines(initialLines());
        return () => { delete window.__clearTerminal; };
    }, []);
    useEffect(() => {
        bodyRef.current?.scrollTo({ top: 1e9 });
    }, [lines]);
    function append(content) {
        setLines(l => [...l, ...(Array.isArray(content) ? content : [content])]);
    }
    function runCommand(raw) {
        const cmd = raw.trim();
        setHistory(h => [...h, cmd]);
        setHistIdx(-1);
        append({ kind: "prompt", cwd, text: cmd });
        if (!cmd)
            return;
        const lower = cmd.toLowerCase();
        if (lower === "sudo hire me") {
            append([
                { kind: "text", text: "[sudo] authorizing recruiter privileges…", color: "ok" },
                { kind: "text", text: "✓ Permission granted. Redirecting to contact…", color: "ok" },
            ]);
            openFile("contact.css");
            return;
        }
        const [base, ...args] = cmd.split(/\s+/);
        switch (base) {
            case "help":
                append([
                    { kind: "help", text: "COMMANDS" },
                    { kind: "help-row", left: "ls", right: "list files" },
                    { kind: "help-row", left: "open <f>", right: "open file in editor" },
                    { kind: "help-row", left: "whoami", right: "short bio" },
                    { kind: "help-row", left: "contact", right: "contact info" },
                    { kind: "help-row", left: "resume", right: "download CV" },
                    { kind: "help-row", left: "github", right: "open my GitHub" },
                    { kind: "help-row", left: "theme <n>", right: "switch color theme" },
                    { kind: "help-row", left: "copilot", right: "✦ open AI assistant" },
                    { kind: "help-row", left: "clear", right: "clear terminal" },
                    { kind: "text", text: "" },
                    { kind: "text", text: "hidden gems: joke · coffee · sudo hire me", color: "text-muted" },
                ]);
                break;
            case "ls":
                append({ kind: "text", text: FILES.map(f => f.label).join("   "), color: "ok" });
                break;
            case "pwd":
                append({ kind: "text", text: "/home/Hjakxx/portfolio" });
                break;
            case "whoami":
                append([
                    { kind: "text", text: "Harshit Jakati | Computer Science (AI)" },
                    { kind: "text", text: "B.E. CSE (AI) @ KLE Technological University | Expected 2027" },
                ]);
                break;
            case "cat":
            case "open": {
                const target = args[0];
                const f = FILES.find(x => x.id === target);
                if (!f) {
                    append({ kind: "text", text: `${base}: ${target || "<file>"} not found`, color: "err" });
                    break;
                }
                openFile(target);
                append({ kind: "text", text: `→ opened ${target}`, color: "ok" });
                break;
            }
            case "skills":
                openFile("skills.json");
                append({ kind: "text", text: "→ opening skills.json", color: "ok" });
                break;
            case "experience":
                openFile("publications.ts");
                append({ kind: "text", text: "→ opening publications.ts", color: "ok" });
                break;
            case "contact":
                openFile("contact.css");
                append({ kind: "text", text: "harshitrjakati@email.com · github.com/Hjakxx", color: "ok" });
                break;
            case "github":
                window.open("https://github.com/Hjakxx", "_blank", "noopener");
                append({ kind: "text", text: "→ github.com/Hjakxx", color: "ok" });
                break;
            case "resume":
            case "cv":
                window.open("Harshit_Resume.pdf", "_blank", "noopener");
                append({ kind: "text", text: "[cv] opening Harshit_Resume.pdf", color: "ok" });
                break;
            case "theme": {
                const t = args[0];
                const ok = THEMES.map(x => x.id);
                if (!ok.includes(t)) {
                    append({ kind: "text", text: `theme: choose one of: ${ok.join(", ")}`, color: "err" });
                    break;
                }
                setTheme(t);
                append({ kind: "text", text: `✓ theme → ${t}`, color: "ok" });
                break;
            }
            case "copilot":
                append({ kind: "text", text: "✦ opening Copilot panel…", color: "ok" });
                window.__toggleCopilot?.();
                break;
            case "joke": {
                const jokes = [
                    "Why do ML engineers love nature? Because of all the trees and random forests.",
                    "There are only 10 types of people: those who understand binary and those who don't.",
                    "My code doesn't have bugs. It develops random unsupervised features.",
                    "How many prompts does it take to change a lightbulb? Just one — but it has to be very specific.",
                    "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
                ];
                append({ kind: "text", text: "› " + jokes[Math.floor(Math.random() * jokes.length)], color: "acc" });
                break;
            }
            case "coffee":
                append({ kind: "text", text: "[coffee] brewing... fueling the ML pipeline", color: "ok" });
                break;
            case "clear":
                setLines([]);
                break;
            case "exit":
                window.__closeTerminal?.();
                break;
            case "echo":
                append({ kind: "text", text: args.join(" ") });
                break;
            case "cd":
                if (!args[0] || args[0] === "~")
                    setCwd("~");
                else if (args[0] === "..")
                    setCwd("~");
                else
                    setCwd(`~/${args[0]}`);
                break;
            case "date":
                append({ kind: "text", text: new Date().toString() });
                break;
            case "sudo":
                append({ kind: "text", text: "nice try.", color: "err" });
                break;
            case "rm":
                append({ kind: "text", text: "denied: this portfolio is immutable.", color: "err" });
                break;
            default:
                append({ kind: "text", text: `${base}: command not found — try 'help'`, color: "err" });
        }
    }
    const onKey = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            runCommand(input);
            setInput("");
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (!history.length)
                return;
            const next = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1);
            setHistIdx(next);
            setInput(history[next]);
        }
        else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (histIdx === -1)
                return;
            const next = histIdx + 1;
            if (next >= history.length) {
                setHistIdx(-1);
                setInput("");
            }
            else {
                setHistIdx(next);
                setInput(history[next]);
            }
        }
    };
    return (React.createElement("div", { className: "terminal-body", ref: bodyRef, onClick: () => inputRef.current?.focus() },
        lines.map((l, i) => React.createElement(TermLine, { key: i, line: l, cwd: cwd })),
        React.createElement("div", { className: "term-line term-input-row" },
            React.createElement(Prompt, { cwd: cwd }),
            React.createElement("div", { className: "term-input-wrap" },
                React.createElement("input", { ref: inputRef, className: "term-input", autoFocus: true, value: input, onChange: (e) => setInput(e.target.value), onKeyDown: onKey, spellCheck: "false" }),
                React.createElement("span", { className: "term-block-cursor", "aria-hidden": "true", style: { left: `${input.length}ch` } })))));
}
function initialLines() {
    return [
        { kind: "text", text: "Welcome! Type 'help' to see available commands.", color: "ok" },
        { kind: "text", text: "" },
    ];
}
function Prompt({ cwd }) {
    return (React.createElement("span", { className: "term-line" },
        React.createElement("span", { className: "prompt-user" }, "Hjakxx"),
        React.createElement("span", { className: "prompt-arrow" }, "@"),
        React.createElement("span", { className: "prompt-host" }, "portfolio"),
        React.createElement("span", { className: "prompt-arrow" }, ":"),
        React.createElement("span", { className: "prompt-path" }, cwd),
        React.createElement("span", { className: "prompt-arrow" }, "$ ")));
}
function TermLine({ line, cwd }) {
    if (line.kind === "prompt") {
        return (React.createElement("div", { className: "term-line" },
            React.createElement(Prompt, { cwd: cwd }),
            React.createElement("span", { className: "cmd" }, line.text)));
    }
    if (line.kind === "help") {
        return React.createElement("div", { className: "term-help-head" }, line.text);
    }
    if (line.kind === "help-row") {
        return (React.createElement("div", { className: "term-help-row" },
            React.createElement("span", { className: "hk" }, line.left),
            React.createElement("span", { className: "hd" }, line.right)));
    }
    const cls = line.color === "text-muted" ? "" : (line.color || "");
    const style = line.color === "text-muted" ? { color: "var(--fg-muted)" } : undefined;
    return (React.createElement("div", { className: `term-line ${cls}`, style: style }, line.text || "\u00a0"));
}
/* -------- Problems / Output / Debug -------- */
const PROBLEMS = [
    { sev: "info", text: "Tip: press ⌘K for the command palette.", where: "README.md", pos: "L4:14" },
    { sev: "info", text: "Hint: try `theme dracula` in the terminal.", where: "skills.json", pos: "L1:1" },
    { sev: "warn", text: "Explore the three project notebooks.", where: "projects.ipynb", pos: "L42:8" },
    { sev: "warn", text: "Coffee level critically low.", where: "kitchen.yaml", pos: "L1:1" },
];
function ProblemsPane({ openFile }) {
    return (React.createElement("div", { className: "panel-list" }, PROBLEMS.map((p, i) => (React.createElement("div", { key: i, className: "problem-row", onClick: () => {
            const f = FILES.find(x => x.id === p.where);
            if (f)
                openFile(p.where);
        } },
        React.createElement("span", { className: `sev ${p.sev}` }, p.sev === "warn" ? "▲" : p.sev === "err" ? "✗" : "ⓘ"),
        React.createElement("span", null, p.text),
        React.createElement("span", { className: "where" }, p.where),
        React.createElement("span", { className: "pos" }, p.pos))))));
}
function OutputPane() {
    const [extra, setExtra] = useState([]);
    useEffect(() => {
        const id = setInterval(() => {
            const msgs = [
                "Heartbeat ok",
                "Indexing skills.json (cache hit)",
                "Background: refreshing about.md",
                "No file changes",
                "Watcher: idle",
            ];
            setExtra(e => [...e.slice(-12), {
                    stamp: new Date().toLocaleTimeString(),
                    tag: "info",
                    text: msgs[Math.floor(Math.random() * msgs.length)],
                }]);
        }, 6000);
        return () => clearInterval(id);
    }, []);
    const initial = [
        { tag: "info", text: "Loaded portfolio v3.0", stamp: "11:14:02" },
        { tag: "info", text: "Mounting React tree…", stamp: "11:14:02" },
        { tag: "ok", text: "Mount complete (1438 ms)", stamp: "11:14:03" },
        { tag: "info", text: "Default theme: Tokyo Night", stamp: "11:14:03" },
        { tag: "ok", text: "Copilot ready", stamp: "11:14:04" },
    ];
    return (React.createElement("div", { className: "panel-list" }, [...initial, ...extra].map((l, i) => (React.createElement("div", { key: i, className: "output-line" },
        React.createElement("span", { className: "stamp" }, l.stamp),
        React.createElement("span", { className: `tag-${l.tag}` },
            "[",
            l.tag,
            "]"),
        " ",
        React.createElement("span", null, l.text))))));
}
function DebugPane() {
    return (React.createElement("div", { className: "panel-list" },
        React.createElement("div", { className: "output-line" },
            React.createElement("span", { className: "tag-info" }, "[debug]"),
            " No debug session running."),
        React.createElement("div", { className: "output-line" },
            "\u25B8 Tip: run ",
            React.createElement("span", { className: "tag-ok" }, "node portfolio.js"),
            " from the terminal (it'll ignore you politely)."),
        React.createElement("div", { className: "output-line" },
            React.createElement("span", { className: "stamp" }, new Date().toLocaleTimeString()),
            " ",
            React.createElement("span", { className: "tag-info" }, "[info]"),
            " idle")));
}
function CopilotMark({ size = 18 }) {
    return React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinejoin: "round", strokeLinecap: "round" },
        React.createElement("path", { d: "M4 4.5h16v12H10l-5 4v-4H4z" }),
        React.createElement("path", { d: "m8 8 2.5 2.5L8 13m5-.5h3.5" }));
}
/* -------- Copilot Panel — Harshit's Copilot -------- */
const TOKEN_KEY = "harshit-copilot-tokens";
const TOKEN_MAX = 3;
function loadTokens() {
    const v = parseInt(localStorage.getItem(TOKEN_KEY) ?? "", 10);
    return Number.isFinite(v) && v >= 0 && v <= TOKEN_MAX ? v : TOKEN_MAX;
}
function CopilotPanel({ onClose }) {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [thinking, setThinking] = useState(false);
    const [tokens, setTokens] = useState(loadTokens);
    const [gameOpen, setGameOpen] = useState(false);
    const scrollRef = useRef(null);
    useEffect(() => { localStorage.setItem(TOKEN_KEY, String(tokens)); }, [tokens]);
    useEffect(() => {
        window.__copilotAsk = (q) => send(q);
        window.__toggleCopilot = () => onClose();
        window.__closeTerminal = () => { };
        return () => { delete window.__copilotAsk; delete window.__toggleCopilot; };
    });
    useEffect(() => {
        scrollRef.current?.scrollTo({ top: 1e9, behavior: "smooth" });
    }, [messages, thinking]);
    const send = async (raw) => {
        const text = (raw ?? input).trim();
        if (!text || thinking)
            return;
        if (tokens <= 0) {
            setGameOpen(true);
            return;
        }
        setTokens(t => t - 1);
        setInput("");
        setMessages(m => [...m, { role: "user", content: text }]);
        setThinking(true);
        const replies = [
            [/voxmate/i, "VoxMate uses faster-whisper and a local Qwen3 1.7B model to automate Windows tasks."],
            [/repvision/i, "RepVision tracks posture and counts repetitions at 30 FPS on a Raspberry Pi."],
            [/panelcraft/i, "PanelCraft uses scene extraction, image generation and captions to turn stories into comics."],
            [/project|built/i, "Open projects.ipynb for VoxMate, RepVision and PanelCraft. Ask about any one by name."],
            [/research|paper|publication/i, "Harshit's Steam game popularity paper was published in 2026. His EfficientNet-B0 lumbar spine classification paper was accepted at the Congress on Intelligent Machines and Algorithms."],
            [/contact|email|reach/i, "Email harshitrjakati@email.com or open contact.css for LinkedIn and GitHub."],
            [/skill|stack|language/i, "Harshit works with Python, C++, SQL, PyTorch, OpenCV and FastAPI. See skills.json for the full list."],
            [/harshit|about|education|study|degree/i, "Harshit studies Computer Science (AI) at KLE Technological University in Belagavi. He expects to graduate in 2027 and has a CGPA of 8.39/10."]
        ];
        const answer = replies.find(([pattern]) => pattern.test(text))?.[1] || "I can answer questions about Harshit's projects, skills, education, papers and contact details.";
        setMessages(m => [...m, { role: "assistant", content: answer }]);
        setThinking(false);
    };
    const quick = [
        "Tell me about Harshit",
        "What projects has he built?",
        "Tell me about his publications",
        "What's his tech stack?",
        "How can I contact Harshit?",
        "Where does he study?",
    ];
    return (React.createElement("aside", { className: "copilot" },
        React.createElement("div", { className: "copilot-header" },
            React.createElement("div", { className: "title" },
                React.createElement("span", { className: "spark-ico" },
                    React.createElement(CopilotMark, { size: 15 })),
                React.createElement("span", null, "Harshit's Copilot")),
            React.createElement("div", { className: "spacer" }),
            React.createElement("button", { className: "icon-btn", title: "New chat", onClick: () => setMessages([]) },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                    React.createElement("path", { d: "M12 5v14M5 12h14" }))),
            React.createElement("button", { className: "icon-btn", title: "Close", onClick: onClose },
                React.createElement("svg", { viewBox: "0 0 24 24", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" },
                    React.createElement("path", { d: "M6 6l12 12M18 6L6 18" })))),
        React.createElement("div", { className: "copilot-context" },
            React.createElement("span", null, "Workspace"),
            React.createElement("span", { className: "pill" },
                React.createElement("span", { className: "dot" }),
                " portfolio \u00B7 Hjakxx")),
        gameOpen ? (React.createElement(DinoGameView, { tokensMax: TOKEN_MAX, onWin: () => { setTokens(TOKEN_MAX); setGameOpen(false); }, onSkip: () => setGameOpen(false) })) : (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "copilot-body", ref: scrollRef }, messages.length === 0 ? (React.createElement("div", { className: "copilot-empty" },
                React.createElement("div", { className: "copilot-emblem" },
                    React.createElement(CopilotMark, { size: 32 })),
                React.createElement("h3", null, "Explore Harshit\u2019s portfolio"),
                React.createElement("p", null, "Ask me anything about Harshit's projects, skills, experience, or achievements. I only answer about Harshit \u2014 that's the deal."),
                React.createElement("div", { className: "copilot-quick" }, quick.map(q => (React.createElement("button", { key: q, className: "q", onClick: () => send(q) }, q)))))) : (React.createElement("div", { className: "msg-list" }, messages.map((m, i) => (React.createElement("div", { key: i, className: `msg ${m.role}` },
                React.createElement("div", { className: "avatar" }, m.role === "user" ? (React.createElement("svg", { viewBox: "0 0 24 24", width: "13", height: "13", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" },
                    React.createElement("circle", { cx: "12", cy: "9", r: "3.2" }),
                    React.createElement("path", { d: "M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" }))) : React.createElement(CopilotMark, { size: 14 })),
                React.createElement("div", { className: "bubble" },
                    m.content,
                    m.streaming && !m.content && (React.createElement("span", { className: "typing-dots" },
                        React.createElement("span", null),
                        React.createElement("span", null),
                        React.createElement("span", null))),
                    m.streaming && m.content && React.createElement("span", { className: "stream-caret" })))))))),
            React.createElement("div", { className: "copilot-input" },
                tokens > 0 ? (React.createElement("div", { className: "row" },
                    React.createElement("textarea", { placeholder: "Ask about Harshit's projects, experience, skills\u2026", value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                send();
                            }
                        }, rows: 2 }),
                    React.createElement("div", { className: "bottom" },
                        React.createElement("span", { className: "quota" }, thinking ? "thinking…" : `${tokens} free message${tokens === 1 ? "" : "s"} left`),
                        React.createElement("button", { className: "send", disabled: !input.trim() || thinking, onClick: () => send(), title: "Send" }, "\u25B8")))) : (React.createElement("button", { className: "quota-exhausted", onClick: () => setGameOpen(true) },
                    React.createElement("span", { className: "qe-tag" }, "quota"),
                    React.createElement("span", { className: "qe-text" }, "Free tier exhausted. Run a quick task to unlock more \u2192"),
                    React.createElement("span", { className: "qe-arrow" }, "\u203A"))),
                React.createElement("div", { className: "disclaimer" }, "AI can be wrong \u2014 for anything important, contact me directly."))))));
}
/* -------- Command Palette -------- */
function CommandPalette({ onClose, openFile, toggleTerminal, toggleSidebar, toggleCopilot, setTheme }) {
    const [q, setQ] = useState("");
    const [idx, setIdx] = useState(0);
    const commands = useMemo(() => [
        { type: "action", id: "copilot", label: "Open Harshit's Copilot", icon: "spark", kbd: "⌘I",
            action: () => { toggleCopilot(); onClose(); }, section: "Actions" },
        { type: "action", id: "term", label: "Toggle terminal", icon: "term", kbd: "⌘J",
            action: () => { toggleTerminal(); onClose(); }, section: "Actions" },
        { type: "action", id: "side", label: "Toggle sidebar", icon: "side", kbd: "⌘B",
            action: () => { toggleSidebar(); onClose(); }, section: "Actions" },
        { type: "action", id: "resume", label: "Download CV (PDF)", icon: "pdf",
            action: () => { openFile("resume.pdf"); onClose(); }, section: "Actions" },
        ...THEMES.map(t => ({
            type: "theme", id: "theme-" + t.id, label: "Theme: " + t.label, icon: "swatch", swatch: t.swatch,
            section: "Themes",
            action: () => { setTheme(t.id); onClose(); },
        })),
        ...FILES.filter(f => !f.external).map(f => ({
            type: "file", id: f.id, label: f.label, icon: f.icon, section: "Files",
            meta: f.group === "root" ? "./" : `${f.group}/`,
            action: () => openFile(f.id),
        })),
    ], [openFile, toggleCopilot, toggleTerminal, toggleSidebar, onClose, setTheme]);
    const filtered = useMemo(() => {
        if (!q.trim())
            return commands;
        const s = q.toLowerCase();
        return commands.filter(c => c.label.toLowerCase().includes(s));
    }, [q, commands]);
    useEffect(() => { setIdx(0); }, [q]);
    const onKey = (e) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setIdx(i => Math.min(filtered.length - 1, i + 1));
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setIdx(i => Math.max(0, i - 1));
        }
        else if (e.key === "Enter") {
            e.preventDefault();
            filtered[idx]?.action();
        }
    };
    const sections = useMemo(() => {
        const map = new Map();
        filtered.forEach(c => {
            if (!map.has(c.section))
                map.set(c.section, []);
            map.get(c.section).push(c);
        });
        return [...map.entries()];
    }, [filtered]);
    let cursor = 0;
    return (React.createElement("div", { className: "cmdp-backdrop", onClick: onClose },
        React.createElement("div", { className: "cmdp", onClick: (e) => e.stopPropagation() },
            React.createElement("div", { className: "cmdp-input" },
                React.createElement("span", { className: "arr" }, "\u203A"),
                React.createElement("input", { autoFocus: true, value: q, onChange: (e) => setQ(e.target.value), onKeyDown: onKey, placeholder: "Go to file or run command\u2026" }),
                React.createElement("span", { className: "esc" }, "esc")),
            React.createElement("div", { className: "cmdp-list" },
                sections.length === 0 && (React.createElement("div", { style: { padding: 24, color: "var(--fg-muted)", textAlign: "center", fontSize: 12 } },
                    "No matches for \"",
                    q,
                    "\"")),
                sections.map(([title, rows]) => (React.createElement(React.Fragment, { key: title },
                    React.createElement("div", { className: "cmdp-section" }, title),
                    rows.map(c => {
                        const i = cursor++;
                        const sel = i === idx;
                        return (React.createElement("div", { key: c.id, className: `cmdp-row ${sel ? "selected" : ""}`, onMouseEnter: () => setIdx(i), onClick: () => c.action() },
                            c.icon === "spark" ? (React.createElement("span", { className: "row-ico", style: { color: "var(--accent)" } }, "\u2726")) : c.icon === "term" ? (React.createElement("span", { className: "row-ico", style: { color: "var(--fg-muted)" } }, "\u203A_")) : c.icon === "side" ? (React.createElement("span", { className: "row-ico", style: { color: "var(--fg-muted)" } }, "\u25AD")) : c.icon === "swatch" ? (React.createElement("span", { className: "row-ico", style: { display: "flex", gap: 1.5 } }, c.swatch.map((col, i) => (React.createElement("span", { key: i, style: { width: 5, height: 12, background: col, borderRadius: 1, border: "1px solid rgba(255,255,255,.06)" } }))))) : (React.createElement("span", { className: "row-ico" },
                                React.createElement(FileIcon, { kind: c.icon }))),
                            React.createElement("span", null, c.label),
                            React.createElement("span", { className: "row-meta" }, c.kbd || c.meta || "")));
                    }))))),
            React.createElement("div", { className: "cmdp-footer" },
                React.createElement("span", null, "\u2191\u2193 navigate"),
                React.createElement("span", null, "\u21B5 open"),
                React.createElement("span", null, "esc close"),
                React.createElement("span", { className: "right" }, "tip: try \"theme\"")))));
}
/* -------- Settings panel -------- */
function SettingsPanel({ theme, setTheme, onClose }) {
    return (React.createElement("div", { className: "cmdp-backdrop", onClick: onClose },
        React.createElement("div", { className: "cmdp", style: { maxWidth: 500 }, onClick: (e) => e.stopPropagation() },
            React.createElement("div", { className: "cmdp-input" },
                React.createElement("span", { className: "arr", style: { color: "var(--accent)" } }, "\u2699"),
                React.createElement("span", { style: { flex: 1, fontSize: 14 } }, "Settings"),
                React.createElement("span", { className: "esc", onClick: onClose, style: { cursor: "pointer" } }, "esc")),
            React.createElement("div", { style: { padding: "8px 0 12px", maxHeight: "70vh", overflow: "auto" } },
                React.createElement("div", { className: "cmdp-section" },
                    "Color theme \u2014 ",
                    THEMES.length,
                    " available"),
                THEMES.map(t => (React.createElement("div", { key: t.id, className: `cmdp-row ${theme === t.id ? "selected" : ""}`, onClick: () => setTheme(t.id) },
                    React.createElement("span", { className: "row-ico", style: { display: "flex", gap: 1.5 } }, t.swatch.map((c, i) => (React.createElement("span", { key: i, style: { width: 5, height: 12, background: c, borderRadius: 1, border: "1px solid rgba(255,255,255,.06)" } })))),
                    React.createElement("span", null, t.label),
                    React.createElement("span", { className: "row-meta" }, theme === t.id ? "✓ current" : t.id)))),
                React.createElement("div", { className: "cmdp-section" }, "Keyboard shortcuts \u00B7 click to run"),
                [
                    ["Go to file", "⌘P", () => { onClose(); setTimeout(() => window.__openPalette?.(), 50); }],
                    ["Command palette", "⌘K", () => { onClose(); setTimeout(() => window.__openPalette?.(), 50); }],
                    ["Toggle terminal", "⌘J", () => { onClose(); setTimeout(() => window.__toggleTerminal?.(), 50); }],
                    ["Toggle Copilot", "⌘I", () => { onClose(); setTimeout(() => window.__toggleCopilot?.(), 50); }],
                    ["Toggle sidebar", "⌘B", () => { onClose(); setTimeout(() => window.__toggleSidebar?.(), 50); }],
                    ["Toggle fullscreen", "F11", () => { onClose(); setTimeout(() => window.__toggleFullscreen?.(), 50); }],
                    ["Download CV", "—", () => { onClose(); setTimeout(() => window.__openFile?.("resume.pdf"), 50); }],
                ].map(([l, k, action]) => (React.createElement("div", { key: l, className: "cmdp-row", onClick: action },
                    React.createElement("span", { className: "row-ico", style: { color: "var(--accent)" } }, "\u203A"),
                    React.createElement("span", null, l),
                    React.createElement("span", { className: "row-meta" }, k))))))));
}
/* -------- Dino Game View — inline in Copilot panel, IDE styled -------- */
function DinoGameView({ tokensMax = 3, target = 200, onWin, onSkip }) {
    const canvasRef = useRef(null);
    const phaseRef = useRef("idle"); // idle | playing | gameover | won
    const [, force] = useState(0);
    const tick = () => force(x => (x + 1) % 1e9);
    const scoreRef = useRef(0);
    const gameRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const W = canvas.width = canvas.clientWidth * dpr;
        const H = canvas.height = canvas.clientHeight * dpr;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = false;
        const GROUND = H - 14 * dpr;
        const fresh = () => ({
            dino: { x: 22 * dpr, y: GROUND, vy: 0, w: 16 * dpr, h: 18 * dpr },
            obstacles: [],
            speed: 1.6 * dpr, // slower start — ramps up over time
            spawnT: 50, // first obstacle further away
            t: 0,
        });
        gameRef.current = fresh();
        scoreRef.current = 0;
        // read theme accent from CSS variables, so the game uses the active palette
        const getAccent = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#7aa2f7";
        const getAcc2 = () => getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim() || "#bb9af7";
        const getFg = () => getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#e6e6e6";
        const jump = () => {
            const p = phaseRef.current;
            if (p === "idle" || p === "gameover") {
                gameRef.current = fresh();
                scoreRef.current = 0;
                phaseRef.current = "playing";
                tick();
                return;
            }
            if (p === "playing") {
                const g = gameRef.current;
                if (g.dino.y >= GROUND - 0.5)
                    g.dino.vy = -10 * dpr;
            }
        };
        const onKey = (e) => {
            // only act on the spacebar/up when canvas area is focused / panel hovered
            const inPanel = document.activeElement?.closest?.(".copilot");
            if ((e.code === "Space" || e.code === "ArrowUp") && inPanel !== null && phaseRef.current !== "won") {
                // skip if user is typing
                const ae = document.activeElement;
                if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA"))
                    return;
                e.preventDefault();
                jump();
            }
        };
        const onCanvasClick = () => jump();
        window.addEventListener("keydown", onKey);
        canvas.addEventListener("click", onCanvasClick);
        canvas.addEventListener("touchstart", (e) => { e.preventDefault(); jump(); }, { passive: false });
        let raf;
        const loop = () => {
            const g = gameRef.current;
            if (phaseRef.current === "playing") {
                g.t++;
                g.dino.vy += 0.5 * dpr;
                g.dino.y += g.dino.vy;
                if (g.dino.y > GROUND) {
                    g.dino.y = GROUND;
                    g.dino.vy = 0;
                }
                g.spawnT--;
                if (g.spawnT <= 0) {
                    const variant = Math.random() < 0.35 ? "tall" : "short";
                    const h = (variant === "tall" ? 18 : 12) * dpr + Math.random() * 4 * dpr;
                    const w = (6 + Math.random() * 4) * dpr;
                    g.obstacles.push({ x: W + 10, w, h });
                    // gap widens at slow speeds, tightens as we accelerate
                    const base = Math.max(36, 110 - Math.floor(g.speed * 8));
                    g.spawnT = base + Math.random() * 50;
                }
                g.obstacles.forEach(o => o.x -= g.speed);
                g.obstacles = g.obstacles.filter(o => o.x + o.w > -2);
                const pad = 3 * dpr;
                const dr = { x: g.dino.x + pad, y: g.dino.y - g.dino.h + pad, w: g.dino.w - 2 * pad, h: g.dino.h - pad };
                for (const o of g.obstacles) {
                    const or = { x: o.x, y: GROUND - o.h, w: o.w, h: o.h };
                    if (dr.x < or.x + or.w && dr.x + dr.w > or.x &&
                        dr.y < or.y + or.h && dr.y + dr.h > or.y) {
                        phaseRef.current = "gameover";
                        tick();
                        break;
                    }
                }
                if (g.t % 3 === 0) {
                    scoreRef.current++;
                    if (scoreRef.current >= target) {
                        phaseRef.current = "won";
                        tick();
                        setTimeout(() => onWin?.(), 1400);
                    }
                    else {
                        tick();
                    }
                }
                // non-linear difficulty: gentle warm-up, then accelerates
                const targetSpeed = Math.min(6.5 * dpr, 1.6 * dpr + Math.sqrt(g.t) * 0.16 * dpr);
                g.speed += (targetSpeed - g.speed) * 0.02;
            }
            drawDinoScene(ctx, W, H, GROUND, g, dpr, { accent: getAccent(), accent2: getAcc2(), fg: getFg() });
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("keydown", onKey);
            canvas.removeEventListener("click", onCanvasClick);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const pad5 = (n) => String(n).padStart(5, "0");
    const phase = phaseRef.current;
    const score = scoreRef.current;
    return (React.createElement("div", { className: "dino-pane" },
        React.createElement("div", { className: "dino-top" },
            React.createElement("span", { className: "dino-kicker" }, "// quota refill"),
            React.createElement("h3", { className: "dino-h" }, "Beat the runner"),
            React.createElement("p", { className: "dino-info" },
                "Reach ",
                React.createElement("code", null,
                    target,
                    " pts"),
                " to unlock ",
                React.createElement("code", null,
                    "+",
                    tokensMax),
                " messages.")),
        React.createElement("div", { className: "dino-canvas-wrap" },
            React.createElement("canvas", { ref: canvasRef, className: "dino-canvas" }),
            phase === "idle" && (React.createElement("div", { className: "dino-overlay" },
                React.createElement("div", { className: "dino-go" }, "press space to start"))),
            phase === "gameover" && (React.createElement("div", { className: "dino-overlay" },
                React.createElement("div", { className: "dino-go err" }, "game over"),
                React.createElement("div", { className: "dino-retry" },
                    "space to retry \u00B7 score ",
                    pad5(score)))),
            phase === "won" && (React.createElement("div", { className: "dino-overlay won" },
                React.createElement("div", { className: "dino-go ok" },
                    "unlocked +",
                    tokensMax)))),
        React.createElement("div", { className: "dino-stats" },
            React.createElement("span", { className: "val" }, pad5(score)),
            React.createElement("div", { className: "bar" },
                React.createElement("div", { className: "bar-fill", style: { width: Math.min(100, (score / target) * 100) + "%" } })),
            React.createElement("span", { className: "val target" }, pad5(target))),
        React.createElement("div", { className: "dino-actions" },
            React.createElement("button", { className: "dino-play", onClick: () => canvasRef.current?.click() },
                React.createElement("span", { className: "dp-icon" }, phase === "idle" ? "▶" :
                    phase === "gameover" ? "↻" :
                        phase === "won" ? "✓" : "·"),
                React.createElement("span", { className: "dp-label" }, phase === "idle" ? "start game" :
                    phase === "gameover" ? "try again" :
                        phase === "won" ? "unlocked" : "running")),
            React.createElement("a", { className: "dino-gh", href: "https://github.com/Hjakxx", target: "_blank", rel: "noopener" },
                React.createElement("span", { className: "dgh-prompt" }, "$"),
                React.createElement("span", { className: "dgh-cmd" },
                    React.createElement("span", { className: "dgh-bin" }, "gh"),
                    " follow ",
                    React.createElement("span", { className: "dgh-arg" }, "@Hjakxx")),
                React.createElement("span", { className: "dgh-arrow" }, "\u2197")),
            React.createElement("button", { className: "dino-skip-btn", onClick: onSkip }, "\u2190 back to chat"))));
}
function drawDinoScene(ctx, W, H, GROUND, g, dpr, theme) {
    const { accent, accent2, fg } = theme;
    // bg — uses bg-deep look but slightly darker
    ctx.fillStyle = "#0a0d14";
    ctx.fillRect(0, 0, W, H);
    // grid (subtle, VS Code minimap vibe)
    ctx.strokeStyle = "rgba(255,255,255,0.025)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    const step = 20 * dpr;
    for (let x = 0; x < W; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
    }
    for (let y = 0; y < H; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
    }
    ctx.stroke();
    // distant dots ("stars" but subtler)
    ctx.fillStyle = `rgba(255,255,255,0.12)`;
    for (let i = 0; i < 16; i++) {
        const sx = ((i * 53 + Math.floor((g?.t || 0) * 0.2)) % W);
        const sy = (i * 13 + 5) % (GROUND - 24 * dpr);
        ctx.fillRect(sx, sy, dpr, dpr);
    }
    // ground line — theme accent
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(0, GROUND + 1 * dpr, W, dpr);
    ctx.globalAlpha = 1;
    // glow line under ground (very subtle)
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.12;
    ctx.fillRect(0, GROUND + 1 * dpr, W, 4 * dpr);
    ctx.globalAlpha = 1;
    if (g)
        drawDino(ctx, g.dino.x, g.dino.y, g.dino.w, g.dino.h, dpr, g.t, g.dino.vy, fg);
    if (g)
        g.obstacles.forEach(o => drawCactus(ctx, o.x, GROUND - o.h, o.w, o.h, dpr, accent2 || accent));
}
function drawDino(ctx, x, y, w, h, dpr, t, vy, color) {
    ctx.fillStyle = color || "#e6e6e6";
    const p = dpr;
    ctx.fillRect(x, y - h + 4 * p, w - 2 * p, h - 8 * p);
    ctx.fillRect(x + w - 6 * p, y - h, 8 * p, 6 * p);
    ctx.fillRect(x - 2 * p, y - h + 6 * p, 3 * p, 3 * p);
    const running = vy === 0;
    const phase = Math.floor(t / 5) % 2;
    if (running && phase === 0) {
        ctx.fillRect(x + 2 * p, y - 4 * p, 3 * p, 4 * p);
        ctx.fillRect(x + w - 6 * p, y - 2 * p, 3 * p, 2 * p);
    }
    else if (running) {
        ctx.fillRect(x + 2 * p, y - 2 * p, 3 * p, 2 * p);
        ctx.fillRect(x + w - 6 * p, y - 4 * p, 3 * p, 4 * p);
    }
    else {
        ctx.fillRect(x + 2 * p, y - 3 * p, 3 * p, 3 * p);
        ctx.fillRect(x + w - 6 * p, y - 3 * p, 3 * p, 3 * p);
    }
    ctx.fillStyle = "#0a0d14";
    ctx.fillRect(x + w - 2 * p, y - h + 2 * p, p, p);
}
function drawCactus(ctx, x, y, w, h, dpr, color) {
    ctx.fillStyle = color || "#bb9af7";
    const p = dpr;
    ctx.fillRect(x + Math.floor(w * 0.35), y, Math.max(p, Math.floor(w * 0.3)), h);
    ctx.fillRect(x, y + Math.floor(h * 0.4), Math.floor(w * 0.5), p * 2);
    ctx.fillRect(x + Math.floor(w * 0.5), y + Math.floor(h * 0.25), Math.floor(w * 0.5), p * 2);
    ctx.fillRect(x, y + Math.floor(h * 0.25), p * 2, Math.floor(h * 0.2));
    ctx.fillRect(x + w - p * 2, y + Math.floor(h * 0.1), p * 2, Math.floor(h * 0.2));
}
function MouseTrail() {
    const ringRef = useRef(null);
    const dotRef = useRef(null);
    useEffect(() => {
        const ring = ringRef.current;
        const dot = dotRef.current;
        if (!ring || !dot)
            return;
        let raf = 0;
        let rx = -100, ry = -100, dx = -100, dy = -100, tx = -100, ty = -100;
        const onMove = (e) => {
            tx = e.clientX;
            ty = e.clientY;
            ring.classList.remove("hidden");
            dot.classList.remove("hidden");
            const onInteractive = !!e.target?.closest?.("a, button, .btn, .file-row, .tab, .tt, .menu-item, .menu-row, .cmdp-row, .copilot-quick .q, .ab-btn, .sb-item, .copilot-launcher, .icon-btn, .ext-row, .git-row, .activity-restore, .chip, .traffic .dot, .tb-icon-btn");
            ring.classList.toggle("hover", onInteractive);
            dot.classList.toggle("hover", onInteractive);
        };
        const onLeave = () => { ring.classList.add("hidden"); dot.classList.add("hidden"); };
        const loop = () => {
            // ring lags behind for a clear "delay" feel
            rx += (tx - rx) * 0.09;
            ry += (ty - ry) * 0.09;
            // dot is the precise pointer — nearly instant
            dx += (tx - dx) * 0.55;
            dy += (ty - dy) * 0.55;
            ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
            dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        window.addEventListener("mousemove", onMove);
        document.addEventListener("mouseleave", onLeave);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("mousemove", onMove);
            document.removeEventListener("mouseleave", onLeave);
        };
    }, []);
    return (React.createElement(React.Fragment, null,
        React.createElement("div", { className: "mouse-trail hidden", ref: ringRef, "aria-hidden": "true" }),
        React.createElement("div", { className: "mouse-dot hidden", ref: dotRef, "aria-hidden": "true" })));
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(React.Fragment, null,
    React.createElement(App, null),
    React.createElement(MouseTrail, null)));

})();
