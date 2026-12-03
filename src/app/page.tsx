"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDown, Asterisk, Check, ChevronLeft, ChevronRight, Copy, Menu, Plus, X } from "lucide-react";
import { agency, services, testimonials } from "@/lib/content";

const links = [["About", "about"], ["Services", "services"], ["Work", "work"], ["Kind words", "testimonials"]];

function Logo({ footer = false }: { footer?: boolean }) {
  return <a className={`logo ${footer ? "logo-footer" : ""}`} href="#home" aria-label="Green Pepper home"><Image src="/green-pepper-logo.png" alt="Green Pepper" width={800} height={275} preload={!footer} /></a>;
}

function Flower({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 200 200" fill="currentColor" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="100" cy="57" rx="23" ry="55" transform={`rotate(${i * 45} 100 100)`} />)}<circle cx="100" cy="100" r="24" /></svg>;
}

function BrandArt({ small = false }: { small?: boolean }) {
  return <div className={`brand-art ${small ? "small" : ""}`} aria-label="Concept packaging for a fresh botanical brand" role="img"><div className="art-grid" /><div className="bottle bottle-back"><span>FIELD<br />NOTES</span><i>BOTANICALS / 02</i></div><div className="bottle bottle-front"><span>FIELD<br />NOTES<span className="bottle-star">✳</span></span><i>A FRESH PERSPECTIVE.<br />BOTANICALS / 01</i></div><span className="art-caption">GOOD THINGS GROW WILD.</span></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quote, setQuote] = useState(0);
  const [selectedService, setSelectedService] = useState("Branding");
  const [formStatus, setFormStatus] = useState("");
  const [brief, setBrief] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Project enquiry — ${selectedService}\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    setBrief(text);
    if (agency.email) {
      window.location.href = `mailto:${agency.email}?subject=${encodeURIComponent(`Let’s create something — ${selectedService}`)}&body=${encodeURIComponent(text)}`;
      setFormStatus("Your email app will open with your brief. Send it there to get in touch.");
    } else setFormStatus("Your brief is ready below. Email delivery will be available when the studio adds its contact address.");
  }

  async function copyBrief() {
    try { await navigator.clipboard.writeText(brief); setFormStatus("Project brief copied to your clipboard."); }
    catch { setFormStatus("Select and copy the project brief below."); }
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a className="button button-dark header-cta" href="#contact">Let’s talk <span className="button-dot" /></a>
        <button ref={menuButton} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{[...links, ["Let’s talk", "contact"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<Plus size={18} /></a>)}</nav>}
    </header>

    <main id="main" className="overflow-x-clip">
      <section className="hero section-shell" id="home">
        <div className="hero-top"><span className="eyebrow"><span className="green-dot" /> INDEPENDENT MINDS. SHARED AMBITION.</span><span className="hero-note">A creative agency.<br />With a fresh perspective.</span></div>
        <div className="hero-heading"><h1>A little spice.<br />A lot of <span className="impact">impact<svg viewBox="0 0 520 28" preserveAspectRatio="none" aria-hidden="true"><path d="M3 19 Q250 -2 510 12 M50 25 Q290 9 490 20" /></svg></span><span className="full-stop">.</span></h1><div className="hero-orbit" aria-hidden="true"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-ring ring-three" /><Flower className="orbit-flower" /><span className="orbit-label">FRESH IDEAS<br />BOLD ENERGY</span><div className="mini-spark">✳</div></div></div>
        <div className="hero-bottom"><p>We mix strategy, design, and a healthy<br className="desktop-break" /> dose of curiosity to make brands<br className="desktop-break" /> impossible to ignore.</p><a href="#work" className="button button-dark hero-cta">Explore our creative world <span className="button-dot" /></a><a href="#about" className="scroll-link"><span>GOOD THINGS<br />JUST BELOW</span><span className="scroll-circle"><ArrowDown size={21} /></span></a></div>
        <div className="hero-showcase"><div className="showcase-title"><span>FRESH THINKING, IN FULL COLOUR.</span><span>THE GREEN PEPPER WAY <Asterisk size={17} /></span></div><div className="showcase-grid"><div className="showcase-brand"><BrandArt small /><span className="showcase-tag">Identity with character</span></div><div className="showcase-type"><span>NOT MADE<br />TO BLEND IN.</span><Flower className="type-flower" /><div className="type-caption">A LITTLE DIFFERENT.<br />A LOT MORE YOU.</div></div><div className="showcase-digital"><div className="mini-browser"><div className="browser-top"><span>orbital®</span><Menu size={10} /></div><div className="browser-body"><span>Make room<br />for more.</span><div className="browser-sphere" /><i>SPACE TO THINK BIGGER.</i></div></div><span className="showcase-tag">Experiences that connect</span></div></div></div>
      </section>

      <div className="ticker" aria-hidden="true"><div>{Array.from({ length: 4 }, (_, i) => <span key={i}>FRESH IDEAS <Asterisk /> BOLD BRANDS <Asterisk /> REAL CONNECTIONS <Asterisk /></span>)}</div></div>

      <section className="about section-shell section-space" id="about"><div className="section-label reveal"><span className="label-line" /> A LITTLE ABOUT US</div><div className="about-content reveal"><h2>Good chemistry.<br />Great <span className="serif">creative.</span></h2><div className="about-copy"><p>We’re Green Pepper. A curious bunch of thinkers, makers, and slightly obsessive detail people.</p><p>We believe the best work starts with a real conversation. So we listen closely, challenge the obvious, and bring a fresh perspective to everything we create. The result? Brands with substance. Experiences with soul.</p><a className="text-link" href="#contact">Meet your next creative partner <Plus size={18} /></a></div><div className="values-row"><span><Asterisk /> Strategy before pixels</span><span><Asterisk /> Curiosity, always</span><span><Asterisk /> Made together</span></div></div></section>

      <section className="services section-shell section-space" id="services"><div className="section-intro reveal"><div><div className="section-label"><span className="label-line" /> WHAT WE BRING TO THE TABLE</div><h2>Different ingredients.<br />One <span className="serif">bold mix.</span></h2></div><p>From the big picture to the smallest detail.<br />A creative partner, wherever you need us.</p></div><div className="service-stack">{services.map((service, index) => <article className={`service-card service-${service.theme}`} key={service.theme} style={{ "--card-index": index } as CSSProperties}><div className="service-copy"><span className="service-category"><Asterisk size={20} />{service.category}</span><h3>{service.title}</h3><p>{service.description}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="service-link" href="#contact" onClick={() => setSelectedService(index === 0 ? "Branding" : index === 1 ? "Website" : "Campaign")}>Let’s make it happen <Plus size={20} /></a></div><div className="service-visual">{index === 0 ? <BrandArt /> : index === 1 ? <div className="digital-art"><div className="digital-window"><div className="digital-nav">arc studio<span>☰</span></div><h4>Spaces for<br /><em>the way you live.</em></h4><div className="arch-scene"><div className="arch" /><div className="scene-plinth" /><div className="scene-ball" /></div><div className="digital-foot">Considered design. Everyday living.<span>EST. 2026</span></div></div><span className="floating-label">THOUGHTFULLY DIGITAL.</span></div> : <div className="campaign-art"><span className="campaign-small">TURN UP THE GOOD.</span><div className="campaign-word">FEEL<br />THE<br /><i>FRESH.</i></div><Flower className="campaign-flower" /><span className="campaign-bottom">GOOD ENERGY. GREAT STORIES.</span></div>}</div></article>)}</div></section>

      <section className="work section-shell section-space" id="work"><div className="section-intro reveal"><div><div className="section-label"><span className="label-line" /> A TASTE OF OUR THINKING</div><h2>Less ordinary.<br />More <span className="serif">memorable.</span></h2></div><p>A few imagined brands. Endless possibilities.<br /><span className="muted">Selected studio concepts</span></p></div><div className="work-grid"><article className="work-card reveal"><div className="work-art work-form"><div className="form-poster"><span>form &<br /><i>feeling.</i></span><div className="form-shape" /><small>OBJECTS FOR A LIFE WELL LIVED.</small></div><div className="work-sticker">feels<br />like you.</div></div><div className="work-caption"><h3>Form & Feeling</h3><span>Brand strategy · Identity</span></div></article><article className="work-card reveal"><div className="work-art work-daily"><span className="daily-top">A DAILY DOSE OF DIFFERENT.</span><div className="can can-one"><span>daily<br /><i>good.</i></span><Flower /><small>GINGER + LIME</small></div><div className="can can-two"><span>daily<br /><i>good.</i></span><Flower /><small>BLOOD ORANGE</small></div><span className="daily-bottom">POP. SIP. REPEAT.</span></div><div className="work-caption"><h3>Daily Good</h3><span>Packaging · Art direction</span></div></article></div></section>

      <section className="clients section-shell section-space" id="clients"><div className="clients-heading reveal"><div className="section-label"><span className="label-line" /> GOOD COMPANY</div><h2>Big ambitions.<br /><span className="serif">Better together.</span></h2><p>For the starters, the growers, and the<br />brands ready for their next chapter.</p></div><div className="client-wall reveal" aria-label="Client logo placeholders"><span className="client-wordmark wordmark-one">Your brand.</span><span className="client-wordmark wordmark-two">NEXT UP®</span><span className="client-wordmark wordmark-three"><Asterisk /> Your logo</span><span className="client-wordmark wordmark-four">GOOD<br />COMPANY.</span></div><p className="placeholder-note">A space for our future collaborators. Client logos coming soon.</p></section>

      <section className="testimonials section-shell section-space" id="testimonials"><div className="quote-side"><div className="section-label"><span className="label-line" /> KIND WORDS</div><Flower className="quote-flower" /><span className="sample-label">SAMPLE TESTIMONIAL</span></div><div className="quote-content"><span className="quote-mark" aria-hidden="true">“</span><div aria-live="polite" aria-atomic="true"><blockquote key={quote}>{testimonials[quote].quote}</blockquote><div className="quote-person"><div className="person-avatar" aria-hidden="true"><Asterisk /></div><div><strong>{testimonials[quote].person}</strong><p>{testimonials[quote].role}</p></div></div></div><div className="quote-controls"><span>{String(quote + 1).padStart(2, "0")} <span className="muted">/ {String(testimonials.length).padStart(2, "0")}</span></span><div><button onClick={() => setQuote((quote - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial"><ChevronLeft /></button><button onClick={() => setQuote((quote + 1) % testimonials.length)} aria-label="Next testimonial"><ChevronRight /></button></div></div></div></section>

      <section className="contact section-shell section-space" id="contact"><div className="contact-heading reveal"><div className="section-label"><span className="label-line" /> SOMETHING GOOD STARTS HERE</div><h2>Got a spark?<br />Let’s make<br />it <span className="serif">something.</span><Asterisk className="contact-asterisk" /></h2><p>A new brand. A fresh chapter. A wild idea.<br />We’d love to hear what’s on your mind.</p><a className="text-link" href={`mailto:${agency.email}`}>{agency.email}</a></div><form className="contact-form" onSubmit={submitBrief}><fieldset><legend>I’m thinking about…</legend><div className="interest-options">{["Branding", "Website", "Campaign", "A bit of everything"].map(service => <button type="button" className={selectedService === service ? "selected" : ""} aria-pressed={selectedService === service} key={service} onClick={() => setSelectedService(service)}>{service}{selectedService === service && <Check size={14} />}</button>)}</div></fieldset><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Alex Taylor" required maxLength={100} /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@yourcompany.com" required maxLength={254} /></label></div><label>A little about your project<textarea name="message" placeholder="The idea, the ambition, the what-if…" rows={3} required maxLength={5000} /></label><div className="form-bottom"><p>Good conversations.<br />Opens your email app.</p><button className="button button-dark" type="submit">{agency.email ? "Start a conversation" : "Create project brief"}<span className="button-dot" /></button></div>{formStatus && <div className="form-result"><p role="status">{formStatus}</p>{brief && !agency.email && <><textarea aria-label="Your project brief" value={brief} readOnly rows={6} /><button type="button" className="text-link" onClick={copyBrief}><Copy size={16} /> Copy brief</button></>}</div>}</form></section>
    </main>

    <footer className="footer section-shell"><div className="footer-top"><Logo footer /><p>A fresh perspective.<br />A lasting impression.</p><a href="#home" className="back-top">Back to top <Plus size={18} /></a></div><div className="footer-wordmark" aria-hidden="true">stay <span>fresh.</span><Flower /></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Green Pepper. All good things reserved.</span><nav aria-label="Footer navigation"><a href="#about">Our studio</a><a href="#services">What we do</a><a href="#contact">Get in touch</a></nav><span>Made with a little spice <Asterisk size={16} /></span></div></footer>
  </>;
}
