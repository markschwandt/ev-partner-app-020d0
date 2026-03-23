import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronRight, ChevronDown, Mic, Video, Building2, ArrowRight, Check, X, Menu, XIcon, Star, Users, Globe, Clock, Send, Mail, Phone, MapPin, Zap, Shield, Award, TrendingUp, Play, ExternalLink, Sparkles, Heart } from "lucide-react";

// ─── CONSTANTS ───
const PRODUCTS = [
  "EVOLVE 30M", "EVOLVE 50M", "ELX200 Series", "ZLX-G2 Series",
  "EKX Series", "RE Series Microphones", "ND Series Microphones",
  "Dynacord L-Series", "Dynacord PowerMate"
];
const PLATFORMS = ["TikTok", "Snapchat", "Facebook", "Instagram", "Youtube", "Other"];
const PAGES = ["home", "programs", "process", "sponsorships", "apply"];

// ─── ANIMATED COUNTER ───
function AnimatedCounter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const startTime = Date.now();
        const numEnd = parseInt(end);
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * numEnd));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── FADE IN COMPONENT ───
function FadeIn({ children, delay = 0, direction = "up", className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const transforms = { up: "translateY(40px)", down: "translateY(-40px)", left: "translateX(40px)", right: "translateX(-40px)" };
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0)" : transforms[direction],
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`
    }}>
      {children}
    </div>
  );
}

// ─── HEADER ───
function Header({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "programs", label: "Programs" },
    { id: "process", label: "How It Works" },
    { id: "sponsorships", label: "Sponsorships" },
    { id: "apply", label: "Apply Now" }
  ];

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.8)",
      backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)",
      transition: "all 0.3s ease"
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }} onClick={() => { setPage("home"); window.scrollTo(0, 0); }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 34, height: 34, border: "2px solid #E20015", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#E20015", fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>EV</div>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, letterSpacing: 0.5 }}>Electro-Voice</span>
          </div>
          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.2)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 34, height: 34, border: "2px solid #0088CC", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#0088CC", fontWeight: 900, fontSize: 14 }}>D</div>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, letterSpacing: 0.5 }}>Dynacord</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setPage(item.id); window.scrollTo(0, 0); setMenuOpen(false); }}
              style={{
                background: page === item.id ? "rgba(226,0,21,0.12)" : "transparent",
                border: "none", padding: "8px 16px", borderRadius: 8,
                color: page === item.id ? "#E20015" : "rgba(255,255,255,0.7)",
                fontSize: 13, fontWeight: 600, cursor: "pointer", letterSpacing: 0.3,
                transition: "all 0.2s"
              }}>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: "#fff", cursor: "pointer" }} className="mobile-menu-btn">
          {menuOpen ? <XIcon size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div style={{ background: "rgba(0,0,0,0.98)", padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }} className="mobile-nav">
          {navItems.map(item => (
            <button key={item.id} onClick={() => { setPage(item.id); window.scrollTo(0, 0); setMenuOpen(false); }}
              style={{
                display: "block", width: "100%", textAlign: "left",
                background: page === item.id ? "rgba(226,0,21,0.12)" : "transparent",
                border: "none", padding: "14px 16px", borderRadius: 8, marginBottom: 4,
                color: page === item.id ? "#E20015" : "rgba(255,255,255,0.7)",
                fontSize: 15, fontWeight: 600, cursor: "pointer"
              }}>
              {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}

// ─── HOME PAGE ───
function HomePage({ setPage, setApplyType }) {
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(165deg, #000 0%, #0a0a0a 40%, #1a0005 70%, #0d0002 100%)",
        position: "relative", overflow: "hidden", paddingTop: 64
      }}>
        {/* Animated background elements */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, background: "radial-gradient(circle, rgba(226,0,21,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", bottom: "10%", left: "10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(0,136,204,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, background: "radial-gradient(circle, rgba(226,0,21,0.03) 0%, transparent 50%)", borderRadius: "50%" }} />
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1, textAlign: "center" }}>
          <FadeIn>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(226,0,21,0.1)", border: "1px solid rgba(226,0,21,0.2)", borderRadius: 100, padding: "8px 20px", marginBottom: 32 }}>
              <Sparkles size={14} color="#E20015" />
              <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Community · Partnerships</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 style={{ fontSize: "clamp(52px, 10vw, 120px)", fontWeight: 900, color: "#fff", lineHeight: 0.95, letterSpacing: -3, marginBottom: 32 }}>
              PARTNER<br />WITH <span style={{ color: "#E20015" }}>US</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p style={{ maxWidth: 600, margin: "0 auto 48px", fontSize: 18, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
              Whether you're a sound engineer, content creator, venue operator, or brand — we welcome partnerships that advance professional audio excellence.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => { setPage("programs"); window.scrollTo(0, 0); }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "#E20015", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, letterSpacing: 0.5, cursor: "pointer", transition: "all 0.3s" }}
                onMouseOver={e => e.target.style.background = "#B80011"} onMouseOut={e => e.target.style.background = "#E20015"}>
                EXPLORE PROGRAMS <ArrowRight size={16} />
              </button>
              <button onClick={() => { setPage("process"); window.scrollTo(0, 0); }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: "transparent", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, fontSize: 14, fontWeight: 700, letterSpacing: 0.5, cursor: "pointer", transition: "all 0.3s" }}
                onMouseOver={e => { e.target.style.borderColor = "rgba(255,255,255,0.4)"; e.target.style.color = "#fff"; }}
                onMouseOut={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; e.target.style.color = "rgba(255,255,255,0.7)"; }}>
                HOW IT WORKS <Play size={14} />
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "bounce 2s infinite" }}>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>Scroll</span>
          <ChevronDown size={16} color="rgba(255,255,255,0.3)" />
        </div>
        <style>{`@keyframes bounce { 0%, 100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(8px); } }`}</style>
      </section>

      {/* Quick Stats Bar */}
      <section style={{ background: "#111", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32, textAlign: "center" }}>
          {[
            { num: "200", suffix: "+", label: "Active Partners" },
            { num: "50", suffix: "+", label: "Countries" },
            { num: "3", suffix: "", label: "Program Tracks" },
            { num: "24", suffix: "/7", label: "Support Access" }
          ].map((s, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div>
                <div style={{ fontSize: 42, fontWeight: 900, color: "#fff", lineHeight: 1 }}><AnimatedCounter end={s.num} suffix={s.suffix} /></div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 6 }}>{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Program Previews */}
      <section style={{ background: "#fafafa", padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>Collaboration Programs</span>
              <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 800, color: "#1a1a1a", marginTop: 12, marginBottom: 16 }}>How Would You Like to Collaborate?</h2>
              <p style={{ color: "#767676", fontSize: 17, maxWidth: 550, margin: "0 auto" }}>Choose the partnership track that best fits your profile.</p>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {[
              { icon: <Mic size={28} />, cat: "Reviewers", title: "Product Reviews", desc: "Receive complimentary EV & Dynacord gear for professional review across YouTube, podcasts, trade publications, and blogs.", gradient: "linear-gradient(135deg, #1a1a1a, #2d2d2d)", type: "reviews" },
              { icon: <Video size={28} />, cat: "Creators", title: "Content Creator", desc: "Demo setups, tutorials, behind-the-scenes at events, and gear comparisons. Opportunities scale with your reach.", gradient: "linear-gradient(135deg, #0f1a2e, #1a2d4a)", type: "creator" },
              { icon: <Building2 size={28} />, cat: "Partners", title: "Venues & Brands", desc: "Partner for venue installations, co-branded events, rental house partnerships, and joint marketing.", gradient: "linear-gradient(135deg, #1a0f2e, #2d1b4a)", type: "venues" }
            ].map((card, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div style={{
                  background: "#fff", borderRadius: 16, overflow: "hidden",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.06)",
                  transition: "all 0.4s ease", cursor: "pointer"
                }}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = "0 24px 48px rgba(0,0,0,0.1)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)"; }}
                  onClick={() => { setApplyType(card.type); setPage("apply"); window.scrollTo(0, 0); }}
                >
                  <div style={{ background: card.gradient, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 72, height: 72, border: "2px solid rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.5)" }}>
                      {card.icon}
                    </div>
                  </div>
                  <div style={{ padding: 32 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#E20015" }}>{card.cat}</span>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a", margin: "10px 0 14px", lineHeight: 1.3 }}>{card.title}</h3>
                    <p style={{ fontSize: 15, color: "#767676", lineHeight: 1.65, marginBottom: 24 }}>{card.desc}</p>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#E20015", fontWeight: 700, fontSize: 13, letterSpacing: 1, textTransform: "uppercase" }}>
                      APPLY NOW <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ background: "linear-gradient(135deg, #E20015, #B80011)", padding: "80px 0", textAlign: "center" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>Ready to Partner With Us?</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.85)", marginBottom: 32 }}>We review all applications and respond within 2 weeks.</p>
            <button onClick={() => { setPage("programs"); window.scrollTo(0, 0); }}
              style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 40px", background: "#fff", color: "#E20015", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.3s" }}
              onMouseOver={e => { e.target.style.background = "#1a1a1a"; e.target.style.color = "#fff"; }}
              onMouseOut={e => { e.target.style.background = "#fff"; e.target.style.color = "#E20015"; }}>
              VIEW PROGRAMS <ChevronDown size={16} />
            </button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── PROGRAMS PAGE ───
function ProgramsPage({ setPage, setApplyType }) {
  const [activeTab, setActiveTab] = useState(0);

  const programs = [
    {
      icon: <Mic size={24} />, cat: "Reviewers", title: "Product Reviews", type: "reviews",
      desc: "Receive complimentary EV and Dynacord gear — speakers, microphones, amplifiers, and more — for professional review across YouTube, podcasts, trade publications, and blogs.",
      benefits: ["Complimentary pro audio gear", "Early access to new products", "Direct line to product team", "Co-promotion on EV channels"],
      requirements: ["Active review channel (1K+ subscribers)", "Consistent publishing schedule", "Professional audio focus", "Previous review portfolio"],
      products: ["EVOLVE 30M/50M", "ELX200 Series", "ZLX-G2 Series", "RE/ND Microphones", "Dynacord L-Series", "Dynacord PowerMate"]
    },
    {
      icon: <Video size={24} />, cat: "Creators", title: "Content Creator", type: "creator",
      desc: "Collaborate as a live sound content creator. Demo setups, tutorials, behind-the-scenes at events, and gear comparisons for your audience.",
      benefits: ["Paid content collaborations", "Gear sponsorship", "Event access & backstage passes", "Brand ambassador opportunities"],
      requirements: ["Active social media presence", "Content focused on live sound/events", "Engaged audience", "Creative portfolio"],
      products: ["Full EV & Dynacord catalog", "Custom configurations", "Event-specific setups", "Prototype access for select creators"]
    },
    {
      icon: <Building2 size={24} />, cat: "Partners", title: "Venues & Brands", type: "venues",
      desc: "Partner with EV & Dynacord for venue installations, co-branded events, rental house partnerships, and joint marketing in the live sound ecosystem.",
      benefits: ["Volume pricing & sponsorship", "Dedicated account manager", "Co-marketing campaigns", "Installation support & training"],
      requirements: ["Established business entity", "Live sound industry presence", "Marketing capabilities", "Long-term partnership commitment"],
      products: ["Enterprise solutions", "Custom installation packages", "Rental fleet programs", "White-label configurations"]
    }
  ];

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section style={{ background: "#000", padding: "80px 0 60px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>Programs</span>
            <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "#fff", marginTop: 12, lineHeight: 1.1 }}>Collaboration Programs</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, marginTop: 16 }}>Choose the partnership track that best fits your profile. Each program has its own application and review process.</p>
          </FadeIn>
        </div>
      </section>

      {/* Tab Switcher */}
      <section style={{ background: "#fafafa", padding: "80px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 64, flexWrap: "wrap" }}>
            {programs.map((p, i) => (
              <button key={i} onClick={() => setActiveTab(i)}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "14px 28px",
                  background: activeTab === i ? "#1a1a1a" : "#fff",
                  color: activeTab === i ? "#fff" : "#4a4a4a",
                  border: activeTab === i ? "none" : "1px solid #e8e8e8",
                  borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer",
                  transition: "all 0.3s"
                }}>
                {p.icon} {p.title}
              </button>
            ))}
          </div>

          {programs.map((prog, idx) => activeTab === idx && (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}
              className="programs-detail-grid">
              <FadeIn direction="right">
                <div>
                  <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>{prog.cat}</span>
                  <h2 style={{ fontSize: 36, fontWeight: 800, color: "#1a1a1a", marginTop: 8, marginBottom: 20 }}>{prog.title}</h2>
                  <p style={{ fontSize: 17, color: "#767676", lineHeight: 1.7, marginBottom: 32 }}>{prog.desc}</p>

                  <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#1a1a1a", marginBottom: 16 }}>Benefits</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
                    {prog.benefits.map((b, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 24, height: 24, background: "rgba(226,0,21,0.08)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Check size={12} color="#E20015" />
                        </div>
                        <span style={{ fontSize: 15, color: "#4a4a4a" }}>{b}</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => { setApplyType(prog.type); setPage("apply"); window.scrollTo(0, 0); }}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 32px", background: "#E20015", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.3s" }}
                    onMouseOver={e => e.target.style.background = "#B80011"} onMouseOut={e => e.target.style.background = "#E20015"}>
                    APPLY NOW <ArrowRight size={16} />
                  </button>
                </div>
              </FadeIn>

              <FadeIn direction="left">
                <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                  <div style={{ background: "#fff", borderRadius: 16, padding: 32, border: "1px solid #e8e8e8" }}>
                    <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#1a1a1a", marginBottom: 16 }}>Requirements</h3>
                    {prog.requirements.map((r, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                        <Shield size={14} color="#0088CC" />
                        <span style={{ fontSize: 14, color: "#4a4a4a" }}>{r}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: "#1a1a1a", borderRadius: 16, padding: 32, color: "#fff" }}>
                    <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#E20015", marginBottom: 16 }}>Available Products</h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {prog.products.map((p, i) => (
                        <span key={i} style={{ padding: "6px 14px", background: "rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .programs-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ─── PROCESS PAGE ───
function ProcessPage({ setPage, setApplyType }) {
  const steps = [
    { num: 1, title: "Select your partnership track", desc: "Choose Product Review, Content Creator, or Venue/Brand and click Apply.", icon: <Zap size={20} /> },
    { num: 2, title: "Complete the application", desc: "Fill out our streamlined form so we can understand your needs, audience, and goals.", icon: <Send size={20} /> },
    { num: 3, title: "Team evaluation", desc: "Our partnerships team reviews your application for alignment with the EV & Dynacord community.", icon: <Star size={20} /> },
    { num: 4, title: "Onboarding & kickoff", desc: "Approved partners get a dedicated contact, welcome kit, and gear shipped to get started.", icon: <Award size={20} /> }
  ];

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ background: "#000", padding: "80px 0 60px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>Process</span>
            <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "#fff", marginTop: 12, lineHeight: 1.1 }}>How It Works</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, marginTop: 16 }}>In just a few clicks, submit your partnership application. All applications are reviewed by our partnerships team.</p>
          </FadeIn>
        </div>
      </section>

      <section style={{ background: "#fafafa", padding: "100px 0" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div style={{ display: "flex", gap: 32, marginBottom: i < steps.length - 1 ? 48 : 0, position: "relative" }}>
                {i < steps.length - 1 && <div style={{ position: "absolute", left: 27, top: 60, bottom: -24, width: 2, background: "linear-gradient(to bottom, rgba(226,0,21,0.3), transparent)" }} />}
                <div style={{
                  width: 56, height: 56, minWidth: 56,
                  background: "linear-gradient(135deg, #E20015, #B80011)",
                  borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#fff", fontSize: 18, fontWeight: 800, position: "relative", zIndex: 1
                }}>
                  {step.num}
                </div>
                <div style={{ paddingTop: 6 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 8 }}>{step.title}</h3>
                  <p style={{ fontSize: 15, color: "#767676", lineHeight: 1.6 }}>{step.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}

          <FadeIn delay={0.6}>
            <div style={{ textAlign: "center", marginTop: 64 }}>
              <button onClick={() => { setPage("apply"); window.scrollTo(0, 0); }}
                style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 40px", background: "#E20015", color: "#fff", border: "none", borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                START YOUR APPLICATION <ArrowRight size={16} />
              </button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── SPONSORSHIPS PAGE ───
function SponsorshipsPage({ setPage }) {
  const tiers = [
    { name: "Emerging", badge: "Open", desc: "Students and early-career professionals. Receive discounted or complimentary gear plus access to EV/Dynacord training resources.", color: "#22C55E" },
    { name: "Ambassador", badge: "By Invitation", desc: "Established professionals who represent the brands at events, workshops, and on social media. Full gear support and co-marketing.", color: "#0088CC" },
    { name: "Endorsed Artist", badge: "Selective", desc: "Industry-leading professionals featured in campaigns, trade shows, and product development. Dedicated artist relations contact.", color: "#E20015" }
  ];

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ background: "#000", padding: "80px 0 60px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <span style={{ color: "#0088CC", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>Sponsorship Program</span>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: "#fff", marginTop: 12, lineHeight: 1.1 }}>Supporting the Next Generation of Sound Professionals</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, marginTop: 16 }}>We empower emerging sound engineers, DJs, and live event producers with gear, training, and community access.</p>
          </FadeIn>
        </div>
      </section>

      <section style={{ background: "#fafafa", padding: "100px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, marginBottom: 80 }}>
            {tiers.map((tier, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div style={{
                  background: "#fff", borderRadius: 16, padding: 36, border: "1px solid #e8e8e8",
                  borderTop: `4px solid ${tier.color}`, transition: "all 0.3s"
                }}
                  onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 32px rgba(0,0,0,0.08)"; }}
                  onMouseOut={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: "#1a1a1a" }}>{tier.name}</h3>
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "4px 12px", borderRadius: 100, background: `${tier.color}15`, color: tier.color }}>{tier.badge}</span>
                  </div>
                  <p style={{ fontSize: 15, color: "#767676", lineHeight: 1.65 }}>{tier.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Stats */}
          <FadeIn>
            <div style={{ background: "#1a1a1a", borderRadius: 24, padding: "56px 48px", color: "#fff" }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#E20015", marginBottom: 40, textAlign: "center" }}>Program Highlights</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 40, textAlign: "center", marginBottom: 48 }}>
                {[
                  { num: "200", suf: "+", label: "Active sponsored professionals worldwide" },
                  { num: "50", suf: "+", label: "Countries represented" },
                  { num: "3", suf: "", label: "Sponsorship tiers" },
                  { num: "24", suf: "/7", label: "Training & support access" }
                ].map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 48, fontWeight: 900, lineHeight: 1 }}><AnimatedCounter end={s.num} suffix={s.suf} /></div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 8, lineHeight: 1.4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 32, textAlign: "center" }}>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginBottom: 24 }}>Applications for the next sponsorship round open quarterly.</p>
                <button onClick={() => { setPage("apply"); window.scrollTo(0, 0); }}
                  style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 32px", border: "2px solid #E20015", background: "transparent", color: "#E20015", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", transition: "all 0.3s" }}
                  onMouseOver={e => { e.target.style.background = "#E20015"; e.target.style.color = "#fff"; }}
                  onMouseOut={e => { e.target.style.background = "transparent"; e.target.style.color = "#E20015"; }}>
                  GET NOTIFIED <Mail size={14} />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

// ─── APPLY PAGE ───
function ApplyPage({ applyType, setApplyType }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const handleCheckbox = (name, value, maxCount) => {
    setFormData(prev => {
      const current = prev[name] || [];
      if (current.includes(value)) return { ...prev, [name]: current.filter(v => v !== value) };
      if (maxCount && current.length >= maxCount) return prev;
      return { ...prev, [name]: [...current, value] };
    });
  };

  const handleSubmit = () => {
    // Basic validation
    const newErrors = {};
    if (applyType === "reviews") {
      if (!(formData.products?.length > 0)) newErrors.products = "Select at least one product";
      if (!formData.format?.length) newErrors.format = "Select review format";
      if (!formData.channels) newErrors.channels = "Required";
      if (!formData.reach) newErrors.reach = "Required";
      if (!formData.shipping_address) newErrors.shipping_address = "Required";
      if (!formData.shipping_email) newErrors.shipping_email = "Required";
    } else if (applyType === "creator") {
      if (!formData.cc_name) newErrors.cc_name = "Required";
      if (!formData.cc_dob) newErrors.cc_dob = "Required";
      if (!formData.cc_platforms?.length) newErrors.cc_platforms = "Select at least one";
      if (!formData.cc_email) newErrors.cc_email = "Required";
    } else {
      if (!formData.vb_company) newErrors.vb_company = "Required";
      if (!formData.vb_email) newErrors.vb_email = "Required";
      if (!formData.vb_address) newErrors.vb_address = "Required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => { setSubmitted(false); setFormData({}); setErrors({}); };

  const inputStyle = (name) => ({
    width: "100%", padding: "14px 0", border: "none",
    borderBottom: `2px solid ${errors[name] ? "#E20015" : "#e8e8e8"}`,
    fontSize: 15, color: "#1a1a1a", background: "transparent", outline: "none",
    fontFamily: "inherit", transition: "border-color 0.2s"
  });

  const labelStyle = { display: "block", fontSize: 14, fontWeight: 600, color: "#1a1a1a", marginBottom: 6 };

  const types = [
    { id: "reviews", label: "Product Reviews", icon: <Mic size={18} /> },
    { id: "creator", label: "Content Creator", icon: <Video size={18} /> },
    { id: "venues", label: "Venues & Brands", icon: <Building2 size={18} /> }
  ];

  if (submitted) {
    return (
      <div style={{ paddingTop: 64, minHeight: "100vh", background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", padding: 40, maxWidth: 480 }}>
          <div style={{ width: 80, height: 80, background: "rgba(226,0,21,0.08)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <Check size={36} color="#E20015" />
          </div>
          <h2 style={{ fontSize: 32, fontWeight: 800, color: "#1a1a1a", marginBottom: 12 }}>Application Submitted</h2>
          <p style={{ fontSize: 16, color: "#767676", lineHeight: 1.6, marginBottom: 32 }}>Thank you for your interest in our partnership programs. Our team will review your application and respond within 2 weeks.</p>
          <button onClick={resetForm} style={{ padding: "14px 32px", background: "#E20015", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            SUBMIT ANOTHER
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ background: "#000", padding: "80px 0 60px", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px" }}>
          <FadeIn>
            <span style={{ color: "#E20015", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>Apply</span>
            <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 800, color: "#fff", marginTop: 12, lineHeight: 1.1 }}>Partnership Application</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, marginTop: 16 }}>Select a program and fill out the form below.</p>
          </FadeIn>
        </div>
      </section>

      <section style={{ background: "#fafafa", padding: "60px 0 100px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 24px" }}>
          {/* Type Selector */}
          <div style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap", justifyContent: "center" }}>
            {types.map(t => (
              <button key={t.id} onClick={() => { setApplyType(t.id); setFormData({}); setErrors({}); }}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "14px 24px",
                  background: applyType === t.id ? "#1a1a1a" : "#fff",
                  color: applyType === t.id ? "#fff" : "#4a4a4a",
                  border: applyType === t.id ? "none" : "1px solid #e8e8e8",
                  borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.3s"
                }}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Form Container */}
          <div style={{ background: "#fff", borderRadius: 20, padding: "40px 40px", border: "1px solid #e8e8e8", boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>

            {/* ── PRODUCT REVIEWS FORM ── */}
            {applyType === "reviews" && (
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: "#1a1a1a", marginBottom: 8 }}>Product Reviews</h2>
                <p style={{ fontSize: 14, color: "#767676", marginBottom: 32 }}>Receive complimentary gear for professional review.</p>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Which products to review? <span style={{ color: "#E20015" }}>*</span> <span style={{ fontSize: 12, color: "#b0b0b0", fontWeight: 400 }}>(max 2)</span></label>
                  {errors.products && <span style={{ fontSize: 12, color: "#E20015" }}>{errors.products}</span>}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    {PRODUCTS.map(p => (
                      <label key={p} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="checkbox" checked={(formData.products || []).includes(p)} onChange={() => handleCheckbox("products", p, 2)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {p}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Review format <span style={{ color: "#E20015" }}>*</span></label>
                  {errors.format && <span style={{ fontSize: 12, color: "#E20015" }}>{errors.format}</span>}
                  <div style={{ display: "flex", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
                    {["Podcast", "Written", "Video"].map(f => (
                      <label key={f} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="checkbox" checked={(formData.format || []).includes(f)} onChange={() => handleCheckbox("format", f)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {f}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Publishing channels <span style={{ color: "#E20015" }}>*</span></label>
                  <textarea value={formData.channels || ""} onChange={e => handleChange("channels", e.target.value)} placeholder="Links to your channels, comma separated" style={{ ...inputStyle("channels"), minHeight: 80, resize: "vertical", borderBottom: "none", border: `2px solid ${errors.channels ? "#E20015" : "#e8e8e8"}`, borderRadius: 10, padding: 16, marginTop: 4 }} />
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Average monthly reach <span style={{ color: "#E20015" }}>*</span></label>
                  <input value={formData.reach || ""} onChange={e => handleChange("reach", e.target.value)} style={inputStyle("reach")} placeholder="e.g. 50,000 views/month" />
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Turnaround time <span style={{ color: "#E20015" }}>*</span></label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    {["1 week", "1-2 weeks", "2-3 weeks", "More than 3 weeks"].map(t => (
                      <label key={t} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="radio" name="turnaround" checked={formData.turnaround === t} onChange={() => handleChange("turnaround", t)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {t}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ background: "#fafafa", borderRadius: 12, padding: 24, marginBottom: 28 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#E20015", marginBottom: 20 }}>Shipping Information</h3>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Address <span style={{ color: "#E20015" }}>*</span></label><input value={formData.shipping_address || ""} onChange={e => handleChange("shipping_address", e.target.value)} style={inputStyle("shipping_address")} /></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }} className="form-row-responsive">
                    <div><label style={labelStyle}>City</label><input value={formData.shipping_city || ""} onChange={e => handleChange("shipping_city", e.target.value)} style={inputStyle()} /></div>
                    <div><label style={labelStyle}>State/Province</label><input value={formData.shipping_state || ""} onChange={e => handleChange("shipping_state", e.target.value)} style={inputStyle()} /></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }} className="form-row-responsive">
                    <div><label style={labelStyle}>Zip/Post Code</label><input value={formData.shipping_zip || ""} onChange={e => handleChange("shipping_zip", e.target.value)} style={inputStyle()} /></div>
                    <div><label style={labelStyle}>Country</label><input value={formData.shipping_country || ""} onChange={e => handleChange("shipping_country", e.target.value)} style={inputStyle()} /></div>
                  </div>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Full Name</label><input value={formData.shipping_name || ""} onChange={e => handleChange("shipping_name", e.target.value)} style={inputStyle()} /></div>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Phone</label><input value={formData.shipping_phone || ""} onChange={e => handleChange("shipping_phone", e.target.value)} style={inputStyle()} /></div>
                  <div><label style={labelStyle}>Email <span style={{ color: "#E20015" }}>*</span></label><input type="email" value={formData.shipping_email || ""} onChange={e => handleChange("shipping_email", e.target.value)} style={inputStyle("shipping_email")} /></div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Additional info</label>
                  <textarea value={formData.additional || ""} onChange={e => handleChange("additional", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} />
                </div>
              </div>
            )}

            {/* ── CONTENT CREATOR FORM ── */}
            {applyType === "creator" && (
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: "#1a1a1a", marginBottom: 8 }}>Content Creator</h2>
                <p style={{ fontSize: 14, color: "#767676", marginBottom: 32 }}>Collaborate as a live sound content creator.</p>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Your name <span style={{ color: "#E20015" }}>*</span></label><input value={formData.cc_name || ""} onChange={e => handleChange("cc_name", e.target.value)} style={inputStyle("cc_name")} /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Date of birth <span style={{ color: "#E20015" }}>*</span></label><input value={formData.cc_dob || ""} onChange={e => handleChange("cc_dob", e.target.value)} style={inputStyle("cc_dob")} placeholder="DD-MM-YYYY" /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Country</label><input value={formData.cc_country || ""} onChange={e => handleChange("cc_country", e.target.value)} style={inputStyle()} /></div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Where do you post content? <span style={{ color: "#E20015" }}>*</span></label>
                  {errors.cc_platforms && <span style={{ fontSize: 12, color: "#E20015" }}>{errors.cc_platforms}</span>}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                    {PLATFORMS.map(p => (
                      <label key={p} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="checkbox" checked={(formData.cc_platforms || []).includes(p)} onChange={() => handleCheckbox("cc_platforms", p)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {p}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Links to primary channels</label><textarea value={formData.cc_links || ""} onChange={e => handleChange("cc_links", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} placeholder="Comma-separated links" /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Monthly combined reach</label><input value={formData.cc_reach || ""} onChange={e => handleChange("cc_reach", e.target.value)} style={inputStyle()} /></div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Products you'd like to create content with <span style={{ color: "#E20015" }}>*</span></label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    {PRODUCTS.map(p => (
                      <label key={p} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="checkbox" checked={(formData.cc_products || []).includes(p)} onChange={() => handleCheckbox("cc_products", p)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {p}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Content vision <span style={{ color: "#E20015" }}>*</span></label><textarea value={formData.cc_vision || ""} onChange={e => handleChange("cc_vision", e.target.value)} style={{ ...inputStyle(), minHeight: 100, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} placeholder="Describe the content you envision creating" /></div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Budget expectations <span style={{ color: "#E20015" }}>*</span></label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    {["Under $500", "$500-$1,000", "$1,000-$2,500", "$2,500-$5,000", "$5,000+"].map(b => (
                      <label key={b} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="radio" name="cc_budget" checked={formData.cc_budget === b} onChange={() => handleChange("cc_budget", b)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {b}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Turnaround <span style={{ color: "#E20015" }}>*</span></label>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    {["Less than 1 week", "1-2 weeks", "3 weeks+"].map(t => (
                      <label key={t} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: "#4a4a4a" }}>
                        <input type="radio" name="cc_turnaround" checked={formData.cc_turnaround === t} onChange={() => handleChange("cc_turnaround", t)} style={{ accentColor: "#E20015", width: 18, height: 18 }} /> {t}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Email <span style={{ color: "#E20015" }}>*</span></label><input type="email" value={formData.cc_email || ""} onChange={e => handleChange("cc_email", e.target.value)} style={inputStyle("cc_email")} /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Anything else?</label><textarea value={formData.cc_additional || ""} onChange={e => handleChange("cc_additional", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} /></div>
              </div>
            )}

            {/* ── VENUES & BRANDS FORM ── */}
            {applyType === "venues" && (
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: "#1a1a1a", marginBottom: 8 }}>Venues & Brands</h2>
                <p style={{ fontSize: 14, color: "#767676", marginBottom: 32 }}>Apply for sponsored equipment for your venue, events, or production company.</p>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Company name <span style={{ color: "#E20015" }}>*</span></label><input value={formData.vb_company || ""} onChange={e => handleChange("vb_company", e.target.value)} style={inputStyle("vb_company")} /></div>

                <div style={{ background: "#fafafa", borderRadius: 12, padding: 24, marginBottom: 28 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#0088CC", marginBottom: 20 }}>HQ Office Address</h3>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Address <span style={{ color: "#E20015" }}>*</span></label><input value={formData.vb_address || ""} onChange={e => handleChange("vb_address", e.target.value)} style={inputStyle("vb_address")} /></div>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Address line 2</label><input value={formData.vb_address2 || ""} onChange={e => handleChange("vb_address2", e.target.value)} style={inputStyle()} /></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }} className="form-row-responsive">
                    <div><label style={labelStyle}>City</label><input value={formData.vb_city || ""} onChange={e => handleChange("vb_city", e.target.value)} style={inputStyle()} /></div>
                    <div><label style={labelStyle}>State/Province</label><input value={formData.vb_state || ""} onChange={e => handleChange("vb_state", e.target.value)} style={inputStyle()} /></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="form-row-responsive">
                    <div><label style={labelStyle}>Zip/Post Code</label><input value={formData.vb_zip || ""} onChange={e => handleChange("vb_zip", e.target.value)} style={inputStyle()} /></div>
                    <div><label style={labelStyle}>Country</label><input value={formData.vb_country || ""} onChange={e => handleChange("vb_country", e.target.value)} style={inputStyle()} /></div>
                  </div>
                </div>

                <div style={{ background: "#fafafa", borderRadius: 12, padding: 24, marginBottom: 28 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "#0088CC", marginBottom: 20 }}>Personal Details</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }} className="form-row-responsive">
                    <div><label style={labelStyle}>First name <span style={{ color: "#E20015" }}>*</span></label><input value={formData.vb_first || ""} onChange={e => handleChange("vb_first", e.target.value)} style={inputStyle()} /></div>
                    <div><label style={labelStyle}>Last name</label><input value={formData.vb_last || ""} onChange={e => handleChange("vb_last", e.target.value)} style={inputStyle()} /></div>
                  </div>
                  <div><label style={labelStyle}>Email <span style={{ color: "#E20015" }}>*</span></label><input type="email" value={formData.vb_email || ""} onChange={e => handleChange("vb_email", e.target.value)} style={inputStyle("vb_email")} /></div>
                </div>

                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Position within company <span style={{ color: "#E20015" }}>*</span></label><input value={formData.vb_position || ""} onChange={e => handleChange("vb_position", e.target.value)} style={inputStyle()} placeholder="e.g. Marketing Manager" /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Product quantities needed <span style={{ color: "#E20015" }}>*</span></label><textarea value={formData.vb_quantities || ""} onChange={e => handleChange("vb_quantities", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} placeholder="e.g. 3x EVOLVE 50M, 2x RE420" /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>How will EV & Dynacord products make a difference? <span style={{ color: "#E20015" }}>*</span></label><textarea value={formData.vb_diff || ""} onChange={e => handleChange("vb_diff", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} /></div>
                <div style={{ marginBottom: 28 }}><label style={labelStyle}>Deliverables you can offer <span style={{ color: "#E20015" }}>*</span></label><textarea value={formData.vb_deliverables || ""} onChange={e => handleChange("vb_deliverables", e.target.value)} style={{ ...inputStyle(), minHeight: 80, resize: "vertical", border: "2px solid #e8e8e8", borderRadius: 10, padding: 16, marginTop: 4 }} placeholder="e.g. social media content, internal promotion" /></div>
              </div>
            )}

            {/* Submit */}
            <div style={{ display: "flex", gap: 12, paddingTop: 24, borderTop: "1px solid #e8e8e8" }}>
              <button onClick={() => { setFormData({}); setErrors({}); }}
                style={{ flex: 1, padding: "16px 24px", background: "#f5f5f5", color: "#4a4a4a", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}>
                CLEAR
              </button>
              <button onClick={handleSubmit}
                style={{ flex: 2, padding: "16px 24px", background: "#E20015", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}
                onMouseOver={e => e.currentTarget.style.background = "#B80011"} onMouseOut={e => e.currentTarget.style.background = "#E20015"}>
                SUBMIT APPLICATION <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 600px) { .form-row-responsive { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

// ─── FOOTER ───
function Footer({ setPage }) {
  return (
    <footer style={{ background: "#000", color: "#b0b0b0", padding: "80px 0 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48, marginBottom: 60 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 30, height: 30, border: "2px solid #E20015", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", color: "#E20015", fontWeight: 900, fontSize: 11 }}>EV</div>
              <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.15)" }} />
              <div style={{ width: 30, height: 30, border: "2px solid #0088CC", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#0088CC", fontWeight: 900, fontSize: 12 }}>D</div>
            </div>
            <p style={{ fontSize: 13, color: "#767676", lineHeight: 1.7, maxWidth: 260 }}>Professional audio solutions for live sound, installation, and portable applications. A Bosch brand since 1927.</p>
          </div>
          {[
            { title: "Products", items: ["Loudspeakers", "Microphones", "Amplifiers", "Mixers", "Accessories"] },
            { title: "Community", items: ["Partner With Us", "Sponsorships", "Artists", "Case Studies", "Events"] },
            { title: "Support", items: ["Training", "Downloads", "Knowledge Base", "Contact Us", "Where to Buy"] }
          ].map((col, i) => (
            <div key={i}>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#fff", marginBottom: 20 }}>{col.title}</h4>
              {col.items.map((item, j) => (
                <div key={j} style={{ marginBottom: 10 }}>
                  <a href="#" onClick={e => e.preventDefault()} style={{ fontSize: 13, color: "#767676", transition: "color 0.2s" }}
                    onMouseOver={e => e.target.style.color = "#fff"} onMouseOut={e => e.target.style.color = "#767676"}>
                    {item}
                  </a>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 12, color: "#4a4a4a" }}>&copy; 2026 Electro-Voice & Dynacord. A Bosch Brand.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Cookie Policy", "Terms", "Imprint"].map((link, i) => (
              <a key={i} href="#" onClick={e => e.preventDefault()} style={{ fontSize: 12, color: "#4a4a4a", transition: "color 0.2s" }}
                onMouseOver={e => e.target.style.color = "#fff"} onMouseOut={e => e.target.style.color = "#4a4a4a"}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── MAIN APP ───
export default function App() {
  const [page, setPage] = useState("home");
  const [applyType, setApplyType] = useState("reviews");

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", color: "#1a1a1a", background: "#fff", WebkitFontSmoothing: "antialiased" }}>
      <Header page={page} setPage={setPage} />

      {page === "home" && <HomePage setPage={setPage} setApplyType={setApplyType} />}
      {page === "programs" && <ProgramsPage setPage={setPage} setApplyType={setApplyType} />}
      {page === "process" && <ProcessPage setPage={setPage} setApplyType={setApplyType} />}
      {page === "sponsorships" && <SponsorshipsPage setPage={setPage} />}
      {page === "apply" && <ApplyPage applyType={applyType} setApplyType={setApplyType} />}

      <Footer setPage={setPage} />

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { line-height: 1.6; }
        a { text-decoration: none; color: inherit; }
        input:focus, textarea:focus { border-bottom-color: #E20015 !important; outline: none; }
        button:hover { opacity: 0.95; }
        ::selection { background: rgba(226,0,21,0.15); }
      `}</style>
    </div>
  );
}
