import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import sahityaLogo   from "@/imports/Sahitya_Akademi_Logo.png";
import emblemOfIndia from "@/imports/Emblem_of_India.svg";
import govtLogo      from "@/imports/government_of_india_official_logo-1.jpg";
import heroBg        from "@/imports/image-1.png";
import {
  Search, ChevronDown, BookOpen, Trophy, Calendar, Archive, Languages,
  GraduationCap, Facebook, Twitter, Youtube, Instagram, Phone, Mail,
  MapPin, ArrowRight, ZoomIn, ZoomOut, Sun, Moon, Contrast, Keyboard,
  Volume2, Accessibility, ChevronLeft, ChevronRight, Eye, Menu, X, Globe,
  Pin, Download, Bookmark, Bell, ShoppingCart, BookMarked, Building2,
  FileText, Mic, Play, Filter, SlidersHorizontal, ExternalLink,
} from "lucide-react";

// ── CSS-variable shorthands ─────────────────────────────────────────────────
const V = {
  bg:       "var(--sa-bg)",        bgSec:     "var(--sa-bg-secondary)",
  card:     "var(--sa-card)",      cardHover: "var(--sa-card-hover)",
  border:   "var(--sa-border)",    maroon:    "var(--sa-maroon)",
  maroonDk: "var(--sa-maroon-dark)", gold:    "var(--sa-gold)",
  text:     "var(--sa-text)",      textSec:   "var(--sa-text-secondary)",
  textMut:  "var(--sa-text-muted)", textDis:  "var(--sa-text-disabled)",
  navBg:    "var(--sa-nav-bg)",    navHov:    "var(--sa-nav-hover)",
  heroA:    "var(--sa-hero-start)", heroB:    "var(--sa-hero-mid)",
  heroC:    "var(--sa-hero-end)",  dkA:       "var(--sa-dark-section)",
  dkB:      "var(--sa-dark-section-end)", ftBg: "var(--sa-footer-bg)",
  ftBar:    "var(--sa-footer-bar)",
};

// ── Static data ─────────────────────────────────────────────────────────────
const BOOKS = [
  { title: "तमस",                  author: "Bhisham Sahni",    lang: "Hindi",   color: "#8B3A3A" },
  { title: "The Book of Words",    author: "Perumal Murugan",  lang: "English", color: "#3A5A8B" },
  { title: "Mitrachi Goshta",      author: "V. S. Khandekar",  lang: "Marathi", color: "#3A7A5A" },
  { title: "Kabuliwala",           author: "Rabindranath Tagore", lang: "Bengali", color: "#7A5A3A" },
  { title: "Parvaaz",              author: "Gulzar",           lang: "Urdu",    color: "#5A3A7A" },
  { title: "Aakash Ganga",         author: "Shivaram Karanth", lang: "Kannada", color: "#3A6A7A" },
];

const PUB_CATS = ["All", "New Releases", "Award Winning", "Journals", "Children's", "eBooks"];

const SALES_CARDS = [
  { label: "Buy Books Online",    Icon: ShoppingCart, desc: "Order from our official online store" },
  { label: "Find Sales Counter",  Icon: MapPin,       desc: "Locate Akademi counters near you"     },
  { label: "Download Catalogue",  Icon: Download,     desc: "Full catalogue PDF — 2025 edition"    },
  { label: "Institutional Orders",Icon: Building2,    desc: "Bulk orders for libraries & institutes" },
];

const ALL_NOTICES = [
  { cat: "Award",       date: "28 Jun 2025", title: "Sahitya Akademi Award 2026 – Nominations Open",         desc: "Nominations invited from recognised literary bodies across all 24 scheduled languages.", pinned: true,  isNew: true,  hasPdf: true  },
  { cat: "Recruitment", date: "24 Jun 2025", title: "Recruitment Notice: Programme Officer & Research Associate", desc: "Last date to apply: 31 August 2025. Walk-in interviews will be held at Headquarters.", pinned: true,  isNew: true,  hasPdf: true  },
  { cat: "Publication", date: "20 Jun 2025", title: "New Releases: 42 Books across 18 Languages",            desc: "Summer 2025 catalogue available. Includes fiction, poetry, criticism and translation.", pinned: false, isNew: true,  hasPdf: false },
  { cat: "Event",       date: "15 Jun 2025", title: "World Literary Festival, New Delhi — July 2025",        desc: "Authors, scholars and translators from 30 countries. Registration now open.",            pinned: false, isNew: false, hasPdf: false },
  { cat: "Award",       date: "10 Jun 2025", title: "Translation Prize 2025 – Shortlist Announced",          desc: "Shortlisted titles across 12 language pairs will be announced on 1 July 2025.",          pinned: false, isNew: false, hasPdf: true  },
  { cat: "Recruitment", date: "04 Jun 2025", title: "Contractual Positions: Library & IT Wing",              desc: "Applications invited for positions in the Digital Library and IT Division.",               pinned: false, isNew: false, hasPdf: true  },
];

const EVENTS = [
  { day: "12", mon: "Jul", title: "World Literary Festival",            location: "India International Centre, Delhi", type: "Festival" },
  { day: "19", mon: "Jul", title: "Poetry Reading: Voices of India",    location: "Sahitya Akademi Auditorium",        type: "Reading"  },
  { day: "25", mon: "Jul", title: "Workshop on Creative Writing",       location: "Regional Office, Mumbai",           type: "Workshop" },
  { day: "02", mon: "Aug", title: "Annual Book Launch Gala 2025",       location: "Vigyan Bhavan, New Delhi",          type: "Launch"   },
  { day: "14", mon: "Aug", title: "Independence Day Literary Reading",  location: "Sahitya Akademi, New Delhi",        type: "Special"  },
];

const AWARDS = [
  { name: "Sahitya Akademi Award",      icon: "🏆", desc: "India's highest literary honour across 24 languages.",          deadline: "30 Sep 2025" },
  { name: "Bal Sahitya Puraskar",       icon: "📚", desc: "Annual prize for outstanding literature for children.",         deadline: "15 Oct 2025" },
  { name: "Yuva Puraskar",              icon: "✨", desc: "Celebrating the finest writing by authors under 35.",           deadline: "31 Oct 2025" },
  { name: "Translation Prize",          icon: "🌐", desc: "Recognising outstanding translation bridging Indian languages.", deadline: "20 Nov 2025" },
  { name: "Sahitya Akademi Fellowship", icon: "🎖️", desc: "The most prestigious honour conferred on immortal writers.",    deadline: "Ongoing"    },
];

const STATS = [
  { value: 24,   suffix: "",  label: "Languages Supported", icon: "🌐" },
  { value: 5200, suffix: "+", label: "Publications",        icon: "📖" },
  { value: 1000, suffix: "+", label: "Literary Events",     icon: "🎭" },
  { value: 200,  suffix: "+", label: "Awards Conferred",    icon: "🏅" },
];

const NAV_ITEMS = [
  { label: "Home",                 children: [] },
  { label: "About",                children: ["History", "Vision & Mission", "Organisation", "Fellows", "Annual Reports"] },
  { label: "Literature",           children: ["24 Languages", "Literary Activities", "Translation Programme", "Oral Literature"] },
  { label: "Publications",         children: ["Books", "Journals", "Magazines", "eBooks", "Order Online"] },
  { label: "Awards & Fellowships", children: ["Sahitya Akademi Award", "Bal Sahitya Puraskar", "Yuva Puraskar", "Fellowships"] },
  { label: "Events",               children: [] },
  { label: "Library & Archive",    children: [] },
  { label: "Media Centre",         children: [] },
  { label: "Contact",              children: [] },
];

const TICKER_ITEMS = [
  "📢 Sahitya Akademi Award 2026 — nominations open, deadline 30 September 2025",
  "📚 42 new books released across 18 languages — summer 2025 catalogue now available",
  "🎭 World Literary Festival — 12–14 July 2025, India International Centre, New Delhi",
  "📰 Recruitment 2025–26: Programme Officer and Research Associate — apply by 31 August",
  "🌐 Translation Prize shortlist announced — 12 language pairs, result on 1 July 2025",
];

const CAT_COLORS: Record<string, string> = {
  Award: "#A6283A", Publication: "#1a5276", Event: "#1a6b3a", Recruitment: "#7A5A1A",
};

// ── Micro-components ────────────────────────────────────────────────────────
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const go  = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || go.current) return;
      go.current = true;
      const step = Math.ceil(target / (1800 / 16));
      let cur = 0;
      const t = setInterval(() => { cur = Math.min(cur + step, target); setN(cur); if (cur >= target) clearInterval(t); }, 16);
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

function HoverCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [h, setH] = useState(false);
  return (
    <div className={`rounded-xl border transition-all duration-250 ${className}`}
      style={{ background: h ? V.cardHover : V.card, borderColor: h ? V.maroon : V.border,
        transform: h ? "translateY(-2px)" : undefined, boxShadow: h ? "0 8px 24px rgba(0,0,0,0.1)" : undefined, ...style }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}>
      {children}
    </div>
  );
}

function SectionHeading({ id, children, cta }: { id?: string; children: React.ReactNode; cta?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 id={id} className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: V.maroon }}>{children}</h2>
        <div className="w-12 h-0.5 mt-2" style={{ background: V.gold }}/>
      </div>
      {cta}
    </div>
  );
}

function ViewAll({ href = "#", label = "View All" }: { href?: string; label?: string }) {
  return (
    <a href={href} className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all" style={{ color: V.maroon }}>
      {label} <ArrowRight size={14}/>
    </a>
  );
}

function Ticker() {
  return (
    <div className="overflow-hidden rounded-lg py-2 px-3 flex items-center gap-3 mt-4"
      style={{ background: `color-mix(in srgb, var(--sa-maroon) 6%, transparent)`, border: `1px solid ${V.border}` }}>
      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded flex-shrink-0 text-white" style={{ background: V.maroon }}>
        Updates
      </span>
      <div className="overflow-hidden flex-1">
        <div className="flex gap-12 whitespace-nowrap" style={{ animation: "ticker 32s linear infinite" }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="text-xs flex-shrink-0" style={{ color: V.textSec }}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function BookCover({ color, title }: { color: string; title: string }) {
  return (
    <div className="w-full aspect-[2/3] rounded-lg overflow-hidden flex flex-col justify-end pb-2.5 shadow-md"
      style={{ background: `linear-gradient(160deg, ${color}ee, ${color}77)` }}>
      <p className="text-white text-[11px] font-semibold px-2 text-center leading-tight drop-shadow"
        style={{ fontFamily: "'Playfair Display', serif" }}>{title}</p>
    </div>
  );
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark,          setDark]          = useState(false);
  const [contrast,      setContrast]      = useState(false);
  const [fontSize,      setFontSize]      = useState(16);
  const [lang,          setLang]          = useState<"en"|"hi">("en");
  const [mobileOpen,    setMobileOpen]    = useState(false);
  const [activeNav,     setActiveNav]     = useState<string|null>(null);
  const [heroSlide,     setHeroSlide]     = useState(0);
  const [pubCat,        setPubCat]        = useState("All");
  const [noticeFilter,  setNoticeFilter]  = useState("All");
  const [bookmarked,    setBookmarked]    = useState<Set<number>>(new Set());
  const [showA11y,      setShowA11y]      = useState(true);
  const [mediaTab,      setMediaTab]      = useState("Photos");

  useEffect(() => { document.documentElement.classList.toggle("dark", dark); },    [dark]);
  useEffect(() => { document.documentElement.style.fontSize = `${fontSize}px`; }, [fontSize]);
  useEffect(() => { document.documentElement.style.filter = contrast ? "contrast(1.5)" : ""; }, [contrast]);

  const toggleBookmark = (i: number) => setBookmarked(p => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; });

  const heroSlides = [
    { headline: lang === "en" ? "Celebrating India's Literary Heritage" : "भारत की साहित्यिक विरासत का उत्सव",
      sub: lang === "en" ? "Across 24 Languages Since 1954" : "1954 से 24 भाषाओं में",
      body: "Sahitya Akademi, India's National Academy of Letters, nurtures literary excellence, fosters translation, and connects the vibrant tapestry of Indian literature." },
    { headline: "Honouring Excellence in Indian Writing", sub: "Sahitya Akademi Awards & Fellowships",
      body: "Since its founding, the Akademi has recognised India's finest literary voices through prestigious award programmes spanning all 24 scheduled languages." },
    { headline: "Bridging Worlds Through Translation", sub: "A Living Literary Dialogue",
      body: "Our translation programmes bring masterworks of regional literature to new readers across languages, cultures, and generations." },
  ];

  const filteredNotices = noticeFilter === "All" ? ALL_NOTICES : ALL_NOTICES.filter(n => n.cat === noticeFilter);

  // ── render ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: V.bg, color: V.text, minHeight: "100vh" }}>
      <style>{`
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
      `}</style>

      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[999] focus:px-4 focus:py-2 focus:rounded focus:font-semibold focus:text-white"
        style={{ background: V.maroon }}>Skip to Main Content</a>

      {/* ═══ UTILITY BAR ════════════════════════════════════════════════════ */}
      <div className="sticky top-0 z-50 w-full" style={{ background: "#1a3a6b", color: "#fff", minHeight: 52 }}>
        <div className="max-w-[1440px] mx-auto flex items-stretch px-4">

          {/* Left */}
          <div className="flex items-center gap-3 py-2 pr-4 flex-shrink-0"
            style={{ borderRight: "1px solid rgba(255,255,255,0.15)" }}>
            {/* Official GoI logo */}
            <ImageWithFallback src={govtLogo} alt="Government of India Emblem"
              className="w-9 h-9 object-contain flex-shrink-0"
              style={{ filter: "brightness(0) invert(1)" }}/>
            <div className="hidden sm:block leading-tight">
              <div className="font-bold text-[12px] text-white">भारत सरकार / Govt. of India</div>
              <div className="text-[10px] text-white/70">Ministry of Culture</div>
            </div>
            <div className="hidden lg:block w-px self-stretch mx-1" style={{ background: "rgba(255,255,255,0.2)" }}/>
            <div className="hidden lg:flex items-center gap-2">
              <ImageWithFallback src={sahityaLogo} alt="Sahitya Akademi"
                className="w-7 h-7 object-contain flex-shrink-0"
                style={{ filter: "brightness(0) invert(1)" }}/>
              <span className="hidden xl:block text-[11px] font-semibold text-white/90">Sahitya Akademi</span>
            </div>
            <div className="hidden xl:block w-px self-stretch mx-1" style={{ background: "rgba(255,255,255,0.2)" }}/>
            <div className="hidden xl:flex items-center gap-1.5 px-2 py-1 rounded"
              style={{ background: "rgba(201,161,74,0.18)", border: "1px solid rgba(201,161,74,0.35)" }}>
              <span style={{ fontSize: 13 }}>🇮🇳</span>
              <div className="leading-tight">
                <div className="text-[9px] font-bold" style={{ color: "#C9A14A" }}>Azadi Ka Amrit</div>
                <div className="text-[9px] text-white/60">Mahotsav</div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 ml-auto flex-shrink-0 text-[11px]">
            <a href="#main-content" className="hidden xl:block text-white/50 hover:text-white underline underline-offset-2 text-[10px]">
              Skip to Main Content
            </a>
            <span className="hidden xl:block text-white/20">|</span>
            <button className="hidden lg:flex items-center gap-1 hover:text-yellow-300 transition-colors" aria-label="Screen Reader Access">
              <Volume2 size={12}/><span className="hidden xl:inline">Screen Reader</span>
            </button>
            <span className="hidden lg:block text-white/20">|</span>
            <div className="flex items-center" role="group" aria-label="Font size controls">
              {[["A−",()=>setFontSize(f=>Math.max(12,f-2)),"Decrease font"],["A",()=>setFontSize(16),"Reset font"],["A+",()=>setFontSize(f=>Math.min(22,f+2)),"Increase font"]]
                .map(([l,a,t])=>(
                <button key={l as string} onClick={a as ()=>void} title={t as string}
                  className="hover:text-yellow-300 w-6 h-6 flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                  style={{ fontWeight: l === "A" ? 700 : 400 }}>{l}</button>
              ))}
            </div>
            <span className="hidden lg:block text-white/20">|</span>
            <button onClick={()=>setDark(d=>!d)} className="hidden sm:flex items-center gap-1 hover:text-yellow-300 transition-colors"
              aria-label={dark?"Light Mode":"Dark Mode"} aria-pressed={dark}>
              {dark ? <Sun size={12}/> : <Moon size={12}/>}
              <span className="hidden xl:inline">{dark?"Light":"Dark"}</span>
            </button>
            <span className="hidden lg:block text-white/20">|</span>
            <button onClick={()=>setLang(l=>l==="en"?"hi":"en")}
              className="flex items-center gap-1 hover:text-yellow-300 transition-colors" aria-label="Toggle language">
              <Globe size={12}/><span className="hidden sm:inline">{lang==="en"?"EN | हिं":"हिं | EN"}</span>
            </button>
            <span className="hidden lg:block text-white/20">|</span>
            <button className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded text-[10px] font-bold hover:opacity-90 transition-colors"
              style={{ background: "#C9A14A", color: "#1a1a1a" }}>Login</button>
          </div>
        </div>
      </div>

      {/* ═══ HEADER ══════════════════════════════════════════════════════════ */}
      <header className="sticky top-[52px] z-40 w-full shadow-sm" style={{ background: V.card, borderBottom: `1px solid ${V.border}` }}>
        <div className="max-w-[1440px] mx-auto px-4 h-[84px] flex items-center gap-5">
          <div className="flex items-center gap-3 flex-shrink-0">
            <ImageWithFallback src={sahityaLogo} alt="Sahitya Akademi Logo" className="w-14 h-14 object-contain"/>
            <div>
              <div className="text-xl font-bold leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: V.maroon }}>
                {lang==="en"?"Sahitya Akademi":"साहित्य अकादेमी"}
              </div>
              <div className="text-[11px] leading-tight" style={{ color: V.textMut }}>
                {lang==="en"?"National Academy of Letters, India":"भारत की राष्ट्रीय साहित्य अकादमी"}
              </div>
              <div className="text-[10px]" style={{ color: V.textDis }}>Est. 1954 · Autonomous body under Ministry of Culture</div>
            </div>
          </div>
          <div className="flex-1 max-w-lg mx-auto hidden md:block">
            <div className="relative">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: V.textMut }}/>
              <input type="search" placeholder="Search books, authors, awards, journals, events…"
                className="w-full pl-10 pr-4 py-2.5 rounded-full border text-sm outline-none transition-all"
                style={{ borderColor: V.border, background: V.bgSec, color: V.text }}
                onFocus={e=>{(e.target as HTMLInputElement).style.borderColor="var(--sa-maroon)"}}
                onBlur={e=>{(e.target as HTMLInputElement).style.borderColor="var(--sa-border)"}}
                aria-label="Search Sahitya Akademi"/>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 ml-auto">
            <div className="hidden lg:flex items-center gap-1">
              {[{I:Facebook,l:"Facebook"},{I:Twitter,l:"Twitter"},{I:Youtube,l:"YouTube"},{I:Instagram,l:"Instagram"}].map(({I,l})=>(
                <a key={l} href="#" aria-label={l}
                  className="w-7 h-7 flex items-center justify-center rounded-full transition-colors"
                  style={{ color: V.maroon }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background=`color-mix(in srgb, var(--sa-maroon) 10%, transparent)`}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent"}}>
                  <I size={14}/>
                </a>
              ))}
            </div>
            <a href="#contact" className="hidden lg:flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full border transition-colors"
              style={{ borderColor: V.maroon, color: V.maroon }}
              onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background=`color-mix(in srgb, var(--sa-maroon) 8%, transparent)`}}
              onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent"}}>
              <Phone size={13}/> Contact
            </a>
            <button className="lg:hidden" onClick={()=>setMobileOpen(o=>!o)} aria-label="Toggle menu" style={{ color: V.maroon }}>
              {mobileOpen?<X size={22}/>:<Menu size={22}/>}
            </button>
          </div>
        </div>
      </header>

      {/* ═══ NAV ════════════════════════════════════════════════════════════ */}
      <nav className="sticky top-[136px] z-30 hidden lg:block" style={{ background: V.navBg }} aria-label="Primary navigation">
        <div className="max-w-[1440px] mx-auto px-4 flex items-center">
          {NAV_ITEMS.map(item=>(
            <div key={item.label} className="relative"
              onMouseEnter={()=>setActiveNav(item.label)} onMouseLeave={()=>setActiveNav(null)}>
              <button className="flex items-center gap-1 px-4 py-3 text-[13px] font-medium text-white/90 transition-colors whitespace-nowrap"
                style={{ background: activeNav===item.label?"var(--sa-nav-hover)":"transparent" }}
                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="var(--sa-nav-hover)"}}
                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background=activeNav===item.label?"var(--sa-nav-hover)":"transparent"}}
                aria-expanded={activeNav===item.label} aria-haspopup={item.children.length>0}>
                {item.label}{item.children.length>0&&<ChevronDown size={12}/>}
              </button>
              {item.children.length>0&&activeNav===item.label&&(
                <div className="absolute left-0 top-full min-w-[200px] rounded-b-lg shadow-xl py-2 z-50"
                  style={{ background: V.card, border: `1px solid ${V.border}` }}>
                  {item.children.map(c=>(
                    <a key={c} href="#" className="block px-4 py-2 text-[13px] transition-colors" style={{ color: V.text }}
                      onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background="var(--sa-bg-secondary)";(e.currentTarget as HTMLElement).style.color="var(--sa-maroon)"}}
                      onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent";(e.currentTarget as HTMLElement).style.color="var(--sa-text)"}}>
                      {c}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {mobileOpen&&(
        <div className="lg:hidden fixed inset-0 z-[45] overflow-y-auto p-4 pt-60" style={{ background: V.bg }}>
          {NAV_ITEMS.map(item=>(
            <div key={item.label} className="border-b" style={{ borderColor: V.border }}>
              <button className="w-full text-left py-3 px-2 font-medium flex justify-between items-center"
                style={{ color: V.maroon }} onClick={()=>setActiveNav(activeNav===item.label?null:item.label)}>
                {item.label}{item.children.length>0&&<ChevronDown size={14} className={activeNav===item.label?"rotate-180":""}/>}
              </button>
              {activeNav===item.label&&item.children.map(c=>(
                <a key={c} href="#" className="block py-2 px-6 text-sm" style={{ color: V.textMut }}>{c}</a>
              ))}
            </div>
          ))}
        </div>
      )}

      <main id="main-content" tabIndex={-1}>

        {/* ═══ HERO ════════════════════════════════════════════════════════ */}
        <section className="w-full relative overflow-hidden" aria-label="Hero banner" style={{ minHeight: 500 }}>
          <div className="absolute inset-0">
            <ImageWithFallback src={heroBg} alt="" aria-hidden="true" className="w-full h-full object-cover object-center"/>
          </div>
          <div className="absolute inset-0" style={{
            background:`linear-gradient(105deg,var(--sa-hero-start) 0%,var(--sa-hero-mid) 38%,color-mix(in srgb,var(--sa-hero-start) 60%,transparent) 58%,color-mix(in srgb,var(--sa-hero-end) 22%,transparent) 78%,transparent 100%)`
          }}/>
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
            <svg width="100%" height="100%"><defs><pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1.5" fill="var(--sa-gold)"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#dots)"/></svg>
          </div>
          <div className="max-w-[1440px] mx-auto px-4 py-16 md:py-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-5"
                  style={{ background:"rgba(201,161,74,0.15)", color:V.gold, border:"1px solid rgba(201,161,74,0.3)" }}>
                  ✦ India's National Academy of Letters
                </div>
                <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4"
                  style={{ fontFamily:"'Playfair Display',serif" }}>{heroSlides[heroSlide].headline}</h1>
                <p className="text-lg font-semibold mb-4" style={{ color:V.gold }}>{heroSlides[heroSlide].sub}</p>
                <p className="text-white/75 text-base leading-relaxed mb-8 max-w-lg">{heroSlides[heroSlide].body}</p>
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm hover:scale-105 transition-all shadow-lg"
                    style={{ background:V.gold, color:"#1a1a1a" }}><BookOpen size={16}/> Explore Publications</button>
                  <button className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm hover:bg-white/10 transition-all border"
                    style={{ borderColor:"rgba(255,255,255,0.4)", color:"#fff" }}><Calendar size={16}/> Upcoming Events</button>
                </div>
                <div className="flex items-center gap-3 mt-10">
                  {heroSlides.map((_,i)=>(
                    <button key={i} onClick={()=>setHeroSlide(i)} className="rounded-full transition-all"
                      style={{ width:i===heroSlide?28:8, height:8, background:i===heroSlide?"var(--sa-gold)":"rgba(255,255,255,0.3)" }}
                      aria-label={`Slide ${i+1}`}/>
                  ))}
                  <div className="flex gap-2 ml-4">
                    {[ChevronLeft,ChevronRight].map((Icon,d)=>(
                      <button key={d} onClick={()=>setHeroSlide(i=>(i+(d?1:-1)+heroSlides.length)%heroSlides.length)}
                        className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                        aria-label={d?"Next slide":"Previous slide"}><Icon size={14}/></button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden lg:flex items-end justify-end">
                <div className="rounded-2xl p-6 shadow-2xl max-w-sm"
                  style={{ background:"rgba(122,31,36,0.72)", border:"1px solid rgba(201,161,74,0.45)", backdropFilter:"blur(8px)" }}>
                  <div className="text-4xl mb-3" style={{ color:V.gold, fontFamily:"'Playfair Display',serif", lineHeight:1 }}>"</div>
                  <p className="text-white/90 text-sm leading-relaxed italic mb-4" style={{ fontFamily:"'Playfair Display',serif" }}>
                    साहित्य समाज का दर्पण है। जो साहित्य से विमुख है, वह जीवन से विमुख है।
                  </p>
                  <p className="text-xs font-semibold" style={{ color:V.gold }}>— Indian Literary Wisdom</p>
                  <div className="mt-4 pt-4 flex items-center gap-2" style={{ borderTop:"1px solid rgba(201,161,74,0.3)" }}>
                    <div className="w-8 h-0.5" style={{ background:V.gold }}/><span className="text-[11px] text-white/60 uppercase tracking-widest">Since 1954</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ ANNOUNCEMENTS + EVENTS (60 / 40) ══════════════════════════════ */}
        <section className="py-12" style={{ background: V.bgSec }} aria-label="Announcements and Events">
          <div className="max-w-[1440px] mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

              {/* LEFT 60% — notification dashboard */}
              <div className="lg:col-span-3">
                <SectionHeading id="ann-h" cta={<ViewAll/>}>Latest Announcements</SectionHeading>

                {/* Category filters */}
                <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter notifications">
                  {["All","Award","Publication","Event","Recruitment"].map(f=>(
                    <button key={f} onClick={()=>setNoticeFilter(f)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full border transition-all"
                      style={{
                        background: noticeFilter===f ? V.maroon : "transparent",
                        color:      noticeFilter===f ? "#fff"   : V.maroon,
                        borderColor: V.maroon,
                      }}
                      aria-pressed={noticeFilter===f}>{f}</button>
                  ))}
                </div>

                {/* Notification list */}
                <div className="space-y-2.5">
                  {filteredNotices.map((n, i)=>(
                    <HoverCard key={i} className="p-4">
                      <div className="flex items-start gap-3">
                        {/* Left meta */}
                        <div className="flex-shrink-0 text-center w-11">
                          <div className="text-xs font-bold" style={{ color: V.maroon }}>
                            {n.date.split(" ")[0]}
                          </div>
                          <div className="text-[10px]" style={{ color: V.textMut }}>
                            {n.date.split(" ").slice(1).join(" ")}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                              style={{ background: CAT_COLORS[n.cat] || V.maroon }}>{n.cat}</span>
                            {n.isNew && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white"
                                style={{ background: "#1a6b3a" }}>NEW</span>
                            )}
                            {n.pinned && (
                              <span className="flex items-center gap-0.5 text-[10px] font-semibold" style={{ color: V.gold }}>
                                <Pin size={9}/> Pinned
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: V.text }}>{n.title}</p>
                          <p className="text-xs mt-0.5 leading-relaxed line-clamp-2" style={{ color: V.textMut }}>{n.desc}</p>

                          {/* Actions */}
                          <div className="flex items-center gap-3 mt-2.5">
                            <a href="#" className="text-xs font-semibold flex items-center gap-0.5 hover:gap-1.5 transition-all"
                              style={{ color: V.maroon }}>
                              View Details <ArrowRight size={11}/>
                            </a>
                            {n.hasPdf && (
                              <button className="text-xs flex items-center gap-0.5 transition-colors hover:opacity-80"
                                style={{ color: V.textMut }}>
                                <Download size={11}/> PDF
                              </button>
                            )}
                            <button onClick={()=>toggleBookmark(i)}
                              className="text-xs flex items-center gap-0.5 transition-colors hover:opacity-80 ml-auto"
                              style={{ color: bookmarked.has(i) ? V.gold : V.textMut }}
                              aria-label={bookmarked.has(i)?"Remove bookmark":"Bookmark"} aria-pressed={bookmarked.has(i)}>
                              <Bookmark size={11} fill={bookmarked.has(i)?"currentColor":"none"}/>
                            </button>
                          </div>
                        </div>
                      </div>
                    </HoverCard>
                  ))}
                </div>
                <Ticker/>
              </div>

              {/* RIGHT 40% — upcoming events */}
              <div className="lg:col-span-2">
                <SectionHeading id="events-h" cta={<ViewAll/>}>Upcoming Events</SectionHeading>
                <div className="space-y-3">
                  {EVENTS.map((ev,i)=>(
                    <HoverCard key={i} className="flex gap-3.5 p-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center text-white shadow-sm"
                        style={{ background: V.maroon }}>
                        <span className="text-lg font-bold leading-none">{ev.day}</span>
                        <span className="text-[9px] font-semibold opacity-85">{ev.mon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                          style={{ background:`color-mix(in srgb, var(--sa-gold) 18%, transparent)`, color:V.gold }}>
                          {ev.type}
                        </span>
                        <h3 className="font-semibold text-sm mt-1 leading-snug" style={{ color: V.text }}>{ev.title}</h3>
                        <p className="text-xs mt-0.5 flex items-center gap-1" style={{ color: V.textMut }}>
                          <MapPin size={9}/>{ev.location}
                        </p>
                        <button className="mt-2 text-[11px] font-semibold px-3 py-1 rounded-full border transition-colors"
                          style={{ borderColor:V.maroon, color:V.maroon }}
                          onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background=`color-mix(in srgb,var(--sa-maroon) 8%,transparent)`}}
                          onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent"}}>
                          Register
                        </button>
                      </div>
                    </HoverCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ QUICK ACCESS ════════════════════════════════════════════════ */}
        <section className="py-10 max-w-[1440px] mx-auto px-4" aria-labelledby="quick-h">
          <h2 id="quick-h" className="text-center text-sm font-semibold uppercase tracking-widest mb-7" style={{ color: V.gold }}>I want to…</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[{label:"Explore Books",Icon:BookOpen},{label:"Awards",Icon:Trophy},{label:"Events",Icon:Calendar},
              {label:"Library & Archive",Icon:Archive},{label:"Translation",Icon:Languages},{label:"For Students",Icon:GraduationCap}]
              .map(({label,Icon})=>{
                const [h,setH]=useState(false);
                return(
                  <a key={label} href="#"
                    className="flex flex-col items-center gap-3 p-5 rounded-xl border transition-all duration-250 focus:outline-none"
                    style={{ background:h?V.cardHover:V.card, borderColor:h?V.maroon:V.border, color:V.text,
                      transform:h?"translateY(-4px)":undefined, boxShadow:h?"0 8px 24px rgba(0,0,0,0.1)":undefined }}
                    onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}>
                    <div className="w-11 h-11 rounded-full flex items-center justify-center"
                      style={{ background:`color-mix(in srgb,var(--sa-maroon) ${h?15:8}%,transparent)` }}>
                      <Icon size={20} style={{ color: V.maroon }}/>
                    </div>
                    <span className="text-sm font-medium text-center leading-tight">{label}</span>
                  </a>
                );
              })}
          </div>
        </section>

        {/* ═══ FEATURED PUBLICATIONS + BOOK SALES — exact 50/50 ══════════════ */}
        <section className="py-14" style={{ background: V.bgSec }} aria-label="Publications and Book Sales">
          <div className="max-w-[1440px] mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border" style={{ borderColor: V.border }}>

              {/* LEFT — Featured Publications */}
              <div className="p-8" style={{ background: V.card, borderRight: `1px solid ${V.border}` }}>
                <SectionHeading id="pub-h">Featured Publications</SectionHeading>

                {/* Category chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {PUB_CATS.map(c=>(
                    <button key={c} onClick={()=>setPubCat(c)}
                      className="text-xs font-semibold px-3 py-1 rounded-full border transition-all"
                      style={{ background:pubCat===c?V.maroon:"transparent", color:pubCat===c?"#fff":V.maroon, borderColor:V.maroon }}
                      aria-pressed={pubCat===c}>{c}</button>
                  ))}
                </div>

                {/* Three book cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {BOOKS.slice(0,3).map((book,i)=>(
                    <article key={i} className="group flex flex-col gap-2">
                      <div className="relative overflow-hidden rounded-lg shadow-md transition-transform duration-250 group-hover:-translate-y-1">
                        <BookCover color={book.color} title={book.title}/>
                      </div>
                      <div>
                        <p className="text-xs font-semibold leading-tight truncate" style={{ color: V.text }}>{book.title}</p>
                        <p className="text-[11px] truncate" style={{ color: V.textMut }}>{book.author}</p>
                        <p className="text-[11px] font-medium" style={{ color: V.gold }}>{book.lang}</p>
                        <a href="#" className="mt-1.5 text-[11px] font-semibold flex items-center gap-0.5 hover:gap-1.5 transition-all"
                          style={{ color: V.maroon }}>View Details <ArrowRight size={10}/></a>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[{v:"5,200+",l:"Books"},{v:"24",l:"Languages"},{v:"1954",l:"Since"}].map(s=>(
                    <div key={s.l} className="text-center p-3 rounded-lg" style={{ background: V.bgSec }}>
                      <div className="text-lg font-bold" style={{ fontFamily:"'Playfair Display',serif", color: V.maroon }}>{s.v}</div>
                      <div className="text-[11px]" style={{ color: V.textMut }}>{s.l}</div>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold text-white transition-colors hover:opacity-90"
                    style={{ background: V.maroon }}>
                    <BookOpen size={15}/> View Catalogue
                  </a>
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-semibold border transition-colors"
                    style={{ borderColor: V.maroon, color: V.maroon }}
                    onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background=`color-mix(in srgb,var(--sa-maroon) 8%,transparent)`}}
                    onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent"}}>
                    <ExternalLink size={15}/> Complete Publications
                  </a>
                </div>
              </div>

              {/* RIGHT — Book Sales & Catalogue */}
              <div className="p-8" style={{ background: V.card }}>
                <SectionHeading id="sales-h">Book Sales &amp; Catalogue</SectionHeading>

                {/* 2×2 grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {SALES_CARDS.map(({label,Icon,desc})=>{
                    const [h,setH]=useState(false);
                    return(
                      <a key={label} href="#"
                        className="flex flex-col gap-3 p-5 rounded-xl border transition-all duration-250"
                        style={{ background:h?V.cardHover:V.bgSec, borderColor:h?V.maroon:V.border,
                          transform:h?"translateY(-2px)":undefined, boxShadow:h?"0 6px 20px rgba(0,0,0,0.09)":undefined }}
                        onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ background:`color-mix(in srgb,var(--sa-maroon) 10%,transparent)` }}>
                          <Icon size={20} style={{ color: V.maroon }}/>
                        </div>
                        <div>
                          <p className="text-sm font-semibold leading-tight" style={{ color: V.text }}>{label}</p>
                          <p className="text-xs mt-0.5 leading-relaxed" style={{ color: V.textMut }}>{desc}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Spacer to align button with left column */}
                <div className="flex-1"/>

                {/* Full-width CTA */}
                <a href="#"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold text-white transition-all hover:opacity-90 hover:shadow-lg"
                  style={{ background:`linear-gradient(90deg, var(--sa-maroon), var(--sa-maroon-dark))` }}>
                  <ShoppingCart size={16}/> Explore Sales Portal
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ AWARDS — full-width ════════════════════════════════════════════ */}
        <section className="py-14 max-w-[1440px] mx-auto px-4" aria-labelledby="awards-h">
          <SectionHeading id="awards-h" cta={<ViewAll label="View All Awards"/>}>Awards &amp; Fellowships</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AWARDS.map((award,i)=>{
              const [h,setH]=useState(false);
              return(
                <div key={i} className="rounded-2xl border p-5 flex flex-col gap-3 transition-all duration-250 cursor-pointer"
                  style={{ background:h?V.cardHover:V.card, borderColor:h?V.gold:V.border,
                    transform:h?"translateY(-3px)":undefined, boxShadow:h?"0 10px 30px rgba(0,0,0,0.1)":undefined,
                    borderTopWidth:3, borderTopColor:h?V.gold:V.maroon }}
                  onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}>
                  <div className="text-3xl">{award.icon}</div>
                  <h3 className="font-bold text-sm leading-snug" style={{ fontFamily:"'Playfair Display',serif", color: V.maroon }}>{award.name}</h3>
                  <p className="text-xs leading-relaxed flex-1" style={{ color: V.textMut }}>{award.desc}</p>
                  <div className="pt-3 flex flex-col gap-2" style={{ borderTop:`1px solid ${V.border}` }}>
                    <p className="text-[11px] font-semibold"
                      style={{ color: award.deadline==="Ongoing"?"#1a6b3a":V.gold }}>
                      {award.deadline==="Ongoing"?"● Ongoing":`Deadline: ${award.deadline}`}
                    </p>
                    <a href="#" className="text-[11px] font-semibold flex items-center gap-0.5 hover:gap-1.5 transition-all" style={{ color: V.maroon }}>
                      Nominate <ArrowRight size={11}/>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ DIGITAL LIBRARY — two-column redesign ══════════════════════════ */}
        <section className="py-14" style={{ background: V.bgSec }} aria-labelledby="lib-h">
          <div className="max-w-[1440px] mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

              {/* LEFT — heading, desc, illustration, advanced search */}
              <div className="flex flex-col gap-6">
                <div>
                  <h2 id="lib-h" className="text-2xl md:text-3xl font-bold"
                    style={{ fontFamily:"'Playfair Display',serif", color: V.maroon }}>
                    Digital Library &amp; Archive
                  </h2>
                  <div className="w-14 h-0.5 mt-2.5 mb-4" style={{ background: V.gold }}/>
                  <p className="text-sm leading-relaxed" style={{ color: V.textMut }}>
                    Explore one of India's richest digital repositories of literary heritage — spanning rare manuscripts,
                    acclaimed journals, academic research, and thousands of digitised books across all 24 scheduled languages.
                    A living archive of India's literary soul, accessible to all.
                  </p>
                </div>

                {/* Illustration panel */}
                <div className="rounded-2xl overflow-hidden relative" style={{ height: 220, background:`linear-gradient(135deg, var(--sa-hero-start), var(--sa-hero-mid))` }}>
                  <div className="absolute inset-0 opacity-10">
                    <svg width="100%" height="100%"><defs><pattern id="grid2" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.8"/></pattern></defs>
                      <rect width="100%" height="100%" fill="url(#grid2)"/></svg>
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="text-5xl">📚</div>
                    <p className="text-white font-bold text-lg" style={{ fontFamily:"'Playfair Display',serif" }}>
                      2,00,000+ Resources
                    </p>
                    <p className="text-white/70 text-xs">Books · Manuscripts · Journals · Research Papers</p>
                  </div>
                </div>

                <a href="#"
                  className="self-start flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border transition-all hover:shadow-md"
                  style={{ borderColor: V.maroon, color: V.maroon }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.background=`color-mix(in srgb,var(--sa-maroon) 8%,transparent)`}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.background="transparent"}}>
                  <SlidersHorizontal size={15}/> Advanced Search
                </a>
              </div>

              {/* RIGHT — search, stats, cards, chips */}
              <div className="flex flex-col gap-5">

                {/* Search bar */}
                <div className="relative">
                  <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: V.textMut }}/>
                  <input type="search" placeholder="Search books, authors, manuscripts, journals…"
                    className="w-full pl-12 pr-32 py-3.5 rounded-full border text-sm outline-none transition-all"
                    style={{ borderColor: V.maroon, background: V.card, color: V.text }}
                    aria-label="Search digital library"/>
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-full text-sm font-semibold text-white transition-colors hover:opacity-90"
                    style={{ background: V.maroon }}>Search</button>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-4 gap-2">
                  {[{v:"2 Lakh+",l:"Resources"},{v:"24",l:"Languages"},{v:"1988",l:"Since"},{v:"3",l:"Libraries"}].map(s=>(
                    <div key={s.l} className="text-center p-3 rounded-xl border" style={{ background: V.card, borderColor: V.border }}>
                      <div className="text-base font-bold" style={{ fontFamily:"'Playfair Display',serif", color: V.maroon }}>{s.v}</div>
                      <div className="text-[10px] mt-0.5" style={{ color: V.textMut }}>{s.l}</div>
                    </div>
                  ))}
                </div>

                {/* Four action cards 2×2 */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label:"WebOPAC",        Icon:Search,     desc:"Search our online public access catalogue" },
                    { label:"Digital Library", Icon:BookMarked, desc:"Access digitised books and manuscripts"    },
                    { label:"Membership",      Icon:FileText,   desc:"Register as a library member"             },
                    { label:"Recommend a Book",Icon:Bell,       desc:"Suggest a title for acquisition"          },
                  ].map(({label,Icon,desc})=>{
                    const [h,setH]=useState(false);
                    return(
                      <a key={label} href="#"
                        className="flex items-start gap-3 p-4 rounded-xl border transition-all duration-250"
                        style={{ background:h?V.cardHover:V.card, borderColor:h?V.maroon:V.border,
                          transform:h?"translateY(-2px)":undefined }}
                        onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}>
                        <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
                          style={{ background:`color-mix(in srgb,var(--sa-maroon) 10%,transparent)` }}>
                          <Icon size={16} style={{ color: V.maroon }}/>
                        </div>
                        <div>
                          <p className="text-xs font-semibold" style={{ color: V.text }}>{label}</p>
                          <p className="text-[10px] mt-0.5 leading-relaxed" style={{ color: V.textMut }}>{desc}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>

                {/* Filter chips */}
                <div>
                  <p className="text-[11px] font-semibold mb-2 flex items-center gap-1" style={{ color: V.textMut }}>
                    <Filter size={11}/> Browse by type
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Books","Authors","Journals","Archives","Research Papers","Languages"].map(f=>(
                      <button key={f} className="px-3 py-1 rounded-full border text-xs font-medium transition-all"
                        style={{ borderColor: V.border, color: V.textSec }}
                        onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor="var(--sa-maroon)";(e.currentTarget as HTMLElement).style.color="var(--sa-maroon)"}}
                        onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor="var(--sa-border)";(e.currentTarget as HTMLElement).style.color="var(--sa-text-secondary)"}}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ MEDIA GALLERY ══════════════════════════════════════════════════ */}
        <section className="py-14 max-w-[1440px] mx-auto px-4" aria-labelledby="media-h">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 id="media-h" className="text-2xl font-bold" style={{ fontFamily:"'Playfair Display',serif", color: V.maroon }}>Media Gallery</h2>
              <div className="w-12 h-0.5 mt-2" style={{ background: V.gold }}/>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {["Photos","Videos","Podcasts"].map(t=>(
                  <button key={t} onClick={()=>setMediaTab(t)}
                    className="text-sm font-medium px-4 py-1.5 rounded-full border transition-all"
                    style={{ background:mediaTab===t?V.maroon:"transparent", color:mediaTab===t?"#fff":V.maroon, borderColor:V.maroon }}
                    aria-pressed={mediaTab===t}>{t}</button>
                ))}
              </div>
              <ViewAll label="View Gallery"/>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[130px]">
            {[
              {l:"Sahitya Utsav 2025 — Inaugural",       t:"Festival",   c:"#5A2D2D", r:"col-span-2 row-span-2"},
              {l:"Sahitya Akademi Award Ceremony",        t:"Award",      c:"#2D3A5A", r:""},
              {l:"Young Authors Workshop",                t:"Workshop",   c:"#2D5A3A", r:""},
              {l:"International Book Fair",               t:"Launch",     c:"#5A4A2D", r:"row-span-2"},
              {l:"Tagore Jayanti Cultural Evening",       t:"Cultural",   c:"#3A2D5A", r:""},
              {l:"Translation Conclave",                  t:"Conference", c:"#2D5A4A", r:""},
              {l:"In Conversation with Gulzar",           t:"Author Talk",c:"#5A3A2D", r:"col-span-2"},
              {l:"Regional Language Conference, Chennai", t:"Conference", c:"#2D4A5A", r:""},
              {l:"Manuscript Exhibition",                 t:"Exhibition", c:"#4A5A2D", r:""},
            ].map((item,i)=>{
              const [h,setH]=useState(false);
              return(
                <div key={i} className={`${item.r} rounded-xl overflow-hidden relative cursor-pointer`}
                  style={{ background: item.c }}
                  onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}>
                  <div className="absolute inset-0 transition-all duration-300"
                    style={{ background:h?"rgba(0,0,0,0.55)":"rgba(0,0,0,0.28)", transform:h?"scale(1.04)":"scale(1)" }}/>
                  <div className="absolute inset-0 flex flex-col justify-end p-3">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded self-start text-white mb-1"
                      style={{ background:"rgba(201,161,74,0.7)" }}>{item.t}</span>
                    <p className="text-white text-xs font-semibold leading-snug">{item.l}</p>
                    {h&&(
                      <div className="flex items-center gap-1 mt-1.5">
                        {mediaTab==="Videos"?<><Play size={11} className="text-white"/><span className="text-white text-[10px]">Watch</span></>
                          :mediaTab==="Podcasts"?<><Mic size={11} className="text-white"/><span className="text-white text-[10px]">Listen</span></>
                          :<><Eye size={11} className="text-white"/><span className="text-white text-[10px]">View Gallery</span></>}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ IMPACT STATS ════════════════════════════════════════════════ */}
        <section className="py-20 relative overflow-hidden" aria-labelledby="stats-h"
          style={{ background:`linear-gradient(135deg, ${V.dkA} 0%, ${V.dkB} 100%)` }}>
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
            <svg width="100%" height="100%"><pattern id="grid3" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/></pattern>
              <rect width="100%" height="100%" fill="url(#grid3)"/></svg>
          </div>
          <div className="max-w-[1440px] mx-auto px-4 relative z-10">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: V.gold }}>Our Reach</p>
              <h2 id="stats-h" className="text-3xl md:text-4xl font-bold text-white"
                style={{ fontFamily:"'Playfair Display',serif" }}>Impact at a Glance</h2>
              <div className="w-16 h-0.5 mx-auto mt-3" style={{ background: V.gold }}/>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              {STATS.map((s,i)=>(
                <div key={i} className="text-center group">
                  <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl shadow-lg transition-transform group-hover:scale-110"
                    style={{ background:"rgba(201,161,74,0.15)", border:"1px solid rgba(201,161,74,0.3)" }}>{s.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold mb-2"
                    style={{ color:V.gold, fontFamily:"'Playfair Display',serif" }}>
                    <Counter target={s.value} suffix={s.suffix}/>
                  </div>
                  <div className="text-white/65 text-sm font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ═══ FOOTER — 5 columns ══════════════════════════════════════════════ */}
      <footer id="contact" style={{ background: V.ftBg, color:"rgba(255,255,255,0.7)" }} aria-label="Site footer">
        <div className="max-w-[1440px] mx-auto px-4 pt-14 pb-10">

          {/* Brand row */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10 pb-8"
            style={{ borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-center gap-5">
              {/* Official GoI emblem */}
              <ImageWithFallback src={govtLogo} alt="Government of India"
                className="w-12 h-12 object-contain flex-shrink-0"
                style={{ filter:"brightness(0) invert(1)" }}/>
              <div className="w-px self-stretch" style={{ background:"rgba(255,255,255,0.15)" }}/>
              {/* Sahitya Akademi logo */}
              <ImageWithFallback src={sahityaLogo} alt="Sahitya Akademi Logo"
                className="w-12 h-12 object-contain flex-shrink-0"
                style={{ filter:"brightness(0) invert(1)" }}/>
              <div>
                <div className="text-xl font-bold text-white" style={{ fontFamily:"'Playfair Display',serif" }}>
                  Sahitya Akademi
                </div>
                <div className="text-xs text-white/50">National Academy of Letters, India · Est. 1954</div>
                <div className="text-[10px] text-white/35 mt-0.5">Autonomous body under Ministry of Culture, Govt. of India</div>
              </div>
            </div>
            <div className="md:ml-auto flex items-center gap-3 flex-wrap">
              {[{I:Facebook,l:"Facebook"},{I:Twitter,l:"Twitter"},{I:Youtube,l:"YouTube"},{I:Instagram,l:"Instagram"}].map(({I,l})=>(
                <a key={l} href="#" aria-label={l}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                  style={{ border:"1px solid rgba(255,255,255,0.15)" }}>
                  <I size={15}/>
                </a>
              ))}
            </div>
          </div>

          {/* 5-column grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">
            {[
              { heading:"Organisation", links:["About Us","History","Vision & Mission","Organisation Structure","Annual Reports","Governing Board"] },
              { heading:"Quick Links",  links:["Publications","Awards & Fellowships","Events Calendar","Media Centre","Library & Archive","eBooks"] },
              { heading:"Resources",    links:["Digital Library","Online Catalogue","WebOPAC","Manuscripts","Research Papers","Download Catalogue"] },
              { heading:"Support",      links:["Accessibility Statement","Screen Reader Access","Help Desk","Contact Us","Feedback","Sitemap"] },
              { heading:"Legal",        links:["Privacy Policy","Terms of Use","Copyright Policy","Disclaimer","Hyperlinking Policy","RTI"] },
            ].map(col=>(
              <div key={col.heading}>
                <h3 className="font-bold mb-4 text-sm text-white" style={{ fontFamily:"'Playfair Display',serif" }}>{col.heading}</h3>
                <ul className="space-y-2.5">
                  {col.links.map(link=>(
                    <li key={link}>
                      <a href="#" className="text-xs flex items-center gap-1.5 transition-colors hover:text-white">
                        <ArrowRight size={9} className="opacity-40 flex-shrink-0"/>{link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact + gov credits */}
          <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
            style={{ borderTop:"1px solid rgba(255,255,255,0.08)" }}>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2">
                <MapPin size={13} className="flex-shrink-0 mt-0.5" style={{ color:V.gold }}/>
                Rabindra Bhavan, 35 Firozeshah Road, New Delhi – 110 001
              </p>
              <p className="flex items-center gap-2"><Mail size={13} style={{ color:V.gold }}/>secy@sahitya-akademi.gov.in</p>
              <p className="flex items-center gap-2"><Phone size={13} style={{ color:V.gold }}/>+91-11-23386626 / 23387126</p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1.5 text-[11px] text-white/40">
              <p>Content owned &amp; maintained by <span className="text-white/60 font-medium">Sahitya Akademi</span></p>
              <p>Website designed &amp; hosted by <span className="text-white/60 font-medium">National Informatics Centre (NIC)</span></p>
              <p>Last updated: <span className="text-white/60">01 July 2025</span></p>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="py-3 text-center text-[11px]" style={{ background: V.ftBar, color:"rgba(255,255,255,0.65)" }}>
          © 2025 Sahitya Akademi, Government of India. All Rights Reserved. &nbsp;|&nbsp;
          <a href="#" className="hover:text-white underline">Privacy Policy</a>&nbsp;|&nbsp;
          <a href="#" className="hover:text-white underline">Copyright Policy</a>&nbsp;|&nbsp;
          <a href="#" className="hover:text-white underline">Disclaimer</a>&nbsp;|&nbsp;
          <a href="#" className="hover:text-white underline">Website Policies</a>
        </div>
      </footer>

      {/* ═══ FLOATING ACCESSIBILITY TOOLBAR ════════════════════════════════ */}
      {showA11y && (
        <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2"
          aria-label="Accessibility toolbar" role="toolbar">
          {[
            {Icon:Accessibility, label:"Accessibility Options", action:()=>{}},
            {Icon:Volume2,       label:"Read Aloud",            action:()=>{}},
            {Icon:ZoomIn,        label:"Increase Font",         action:()=>setFontSize(f=>Math.min(22,f+2))},
            {Icon:ZoomOut,       label:"Decrease Font",         action:()=>setFontSize(f=>Math.max(12,f-2))},
            {Icon:Contrast,      label:"High Contrast",         action:()=>setContrast(c=>!c)},
            {Icon:dark?Sun:Moon, label:dark?"Light Mode":"Dark Mode", action:()=>setDark(d=>!d)},
            {Icon:Keyboard,      label:"Keyboard Navigation",   action:()=>{}},
          ].map(({Icon,label,action})=>(
            <div key={label} className="group relative">
              <button onClick={action}
                className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-lg transition-all hover:scale-110"
                style={{ background:V.maroon, border:`2px solid ${V.gold}` }} aria-label={label}>
                <Icon size={15}/>
              </button>
              <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-1 rounded text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background:V.text, color:V.bg }} role="tooltip">{label}</span>
            </div>
          ))}
          <button onClick={()=>setShowA11y(false)}
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
            style={{ background:V.textMut, color:V.bg }} aria-label="Hide accessibility toolbar">
            <X size={13}/>
          </button>
        </div>
      )}
      {!showA11y && (
        <button onClick={()=>setShowA11y(true)}
          className="fixed right-4 bottom-20 z-40 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all"
          style={{ background:V.maroon, border:`2px solid ${V.gold}` }} aria-label="Show accessibility toolbar">
          <Accessibility size={17}/>
        </button>
      )}
      <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}
        className="fixed right-4 bottom-6 z-40 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all"
        style={{ background:V.maroon }} aria-label="Back to top">
        <ChevronLeft size={18} className="-rotate-90"/>
      </button>
    </div>
  );
}
