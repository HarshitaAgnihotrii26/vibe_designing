import "./App.css";
import {
  Brain,
  ArrowUpRight,
  Sparkles,
  Activity,
  Mic,
  Cpu,
  ShieldCheck,
  Play,
  HeartPulse,
  Zap,
  MoonStar,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from 'react';

function App() {
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0
      if (y > 40) document.body.classList.add('scrolled')
      else document.body.classList.remove('scrolled')

      // revolve/move background circles based on scroll position
      const dots = document.querySelector('.sparkle-dots')
      if (dots) {
        const max = Math.max(1, document.body.scrollHeight - window.innerHeight)
        const pct = Math.min(1, y / max)
        const angle = pct * 720 // up to two full rotations
        const offset = Math.round(pct * 48) // vertical parallax offset
        dots.style.transform = `rotate(${angle}deg) translateY(${offset}px)`
        dots.style.transition = 'transform 160ms linear'
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Neural canvas and custom cursor/mouse glow logic
  useEffect(() => {
    const canvas = document.querySelector('.neural-canvas')
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const nodes = []
    const NODE_COUNT = Math.max(6, Math.floor((w * h) / 120000))
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random()-0.5)*0.6, vy: (Math.random()-0.5)*0.6 })
    }

    function resize(){ w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight }
    window.addEventListener('resize', resize)

    let raf = null
    function draw(){
      ctx.clearRect(0,0,w,h)
      for(let i=0;i<nodes.length;i++){
        const a = nodes[i]
        a.x += a.vx; a.y += a.vy
        if(a.x<0||a.x>w) a.vx *= -1
        if(a.y<0||a.y>h) a.vy *= -1
        ctx.beginPath(); ctx.fillStyle = 'rgba(141,232,255,0.06)'; ctx.arc(a.x,a.y,1.8,0,Math.PI*2); ctx.fill()
        for(let j=i+1;j<nodes.length;j++){
          const b = nodes[j]
          const dx = a.x-b.x, dy = a.y-b.y
          const d = Math.sqrt(dx*dx+dy*dy)
          if(d<160){
            ctx.strokeStyle = 'rgba(141,232,255,'+ (0.09*(1 - d/160)).toFixed(2) +')'
            ctx.lineWidth = 0.8
            ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    const cursor = document.querySelector('.custom-cursor')
    const glow = document.querySelector('.mouse-glow')
    function onMove(e){
      const mouseX = e.clientX, mouseY = e.clientY
      if(cursor) cursor.style.transform = `translate3d(${mouseX-8}px,${mouseY-8}px,0)`
      if(glow) glow.style.transform = `translate3d(${mouseX-120}px,${mouseY-120}px,0)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })

    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMove) }
  }, [])
  return (
    <div className="page">
      <div className="bg-animated" aria-hidden></div>
      <div className="sparkle-dots" aria-hidden>
        {Array.from({ length: 40 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      {/* neural canvas and cursor placed at top-level to avoid clipping */}
      <canvas className="neural-canvas" />
      <div className="mouse-glow" aria-hidden></div>
      <div className="custom-cursor" aria-hidden></div>
      <div className="noise"></div>
      <div className="grid-overlay"></div>
      <div className="glow glow-left"></div>
      <div className="glow glow-right"></div>

      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo-box">
          <div className="logo-icon">
            <Brain size={26} />
          </div>
          <div>
            <h2>ECHOMIND</h2>
            <p>MENTAL PERFORMANCE OS</p>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#features" data-accent="cyan">FEATURES</a>
          <a href="#how" data-accent="violet">HOW IT WORKS</a>
          <a href="#interventions" data-accent="amber">RESET TOOLS</a>
          <a href="#results" data-accent="teal">RESULTS</a>
          <a href="#contact" data-accent="magenta">CONTACT</a>
        </nav>

        <button className="signin-btn">
          <span>GET STARTED</span>
          <div className="circle-btn">
            <ArrowUpRight size={18} />
          </div>
        </button>
      </header>

      {/* HERO */}
      <main className="hero">
        <motion.section
          className="hero-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="top-badges">
            <span>AI Cognitive Monitoring</span>
            <span>Voice + Device Intelligence</span>
          </div>

          <p className="small-title">MEET YOUR</p>

          <h1>
            BRAIN<span> RESET</span>
          </h1>

          <div className="line-tech"></div>

          <p className="edition">
            ECHOMIND • FOCUS • CREATIVITY • EMOTIONAL RESILIENCE
          </p>

          <p className="tagline">AI-powered mental performance operating system</p>

          <p className="desc">
            EchoMind detects cognitive overload using voice patterns, digital
            behavior, and daily signals — then delivers personalized
            micro-interventions to restore clarity, focus, creativity, and calm
            in real time.
          </p>

          <div className="buttons">
            <button className="gold-btn">START YOUR 7-DAY BRAIN RESET</button>
            <button className="glass-btn">
              <Play size={16} />
              WATCH DEMO
            </button>
          </div>

          <div className="feature-mini">
            <div className="mini-card">
              <Mic size={20} />
              <span>Voice Stress Signals</span>
            </div>
            <div className="mini-card">
              <Activity size={20} />
              <span>Live Cognitive Load</span>
            </div>
            <div className="mini-card">
              <Sparkles size={20} />
              <span>AI Micro-Interventions</span>
            </div>
          </div>
        </motion.section>

        {/* HERO RIGHT */}
        <motion.section
          className="hero-right"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="robot-container">
            <div className="orb orb1"></div>
            <div className="orb orb2"></div>
            <div className="ray ray1" aria-hidden></div>
            <div className="ray ray2" aria-hidden></div>
            {/* neural visuals are top-level (moved) */}

            <div className="robot-frame">
              <div className="ai-head">
                <div className="head-core"></div>
                <div className="brain-glow"></div>
                <div className="scan-ring"></div>
                <div className="pulse-wave wave1"></div>
                <div className="pulse-wave wave2"></div>
                <div className="pulse-wave wave3"></div>
              </div>

              <div className="floating-card card-1">
                <p>Live State</p>
                <h4>Cognitive Load: High</h4>
              </div>

              <div className="floating-card card-2">
                <p>Focus Recovery</p>
                <h4>82% — Improving</h4>
              </div>

              <div className="floating-card card-3">
                <p>Intervention</p>
                <h4>Ready — 90s Reset</h4>
              </div>

              <div className="particles">
                {Array.from({ length: 28 }).map((_, i) => (
                  <span key={i}></span>
                ))}
              </div>

              <motion.div
                className="floating-form"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="ff-row"><div className="dot"/> <div className="line"/></div>
                <div className="ff-row"><div className="dot"/> <div className="line small"/></div>
                <div className="ff-cta">Try a demo</div>
              </motion.div>
            {/* Custom cursor and mouse-follow glow */}
            <div className="mouse-glow" aria-hidden></div>
            <div className="custom-cursor" aria-hidden></div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* STATS */}
      <section className="stats-strip" id="features">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <Brain size={22} />
          <div>
            <h3>Focus Recovery</h3>
            <p>AI-guided resets when overload spikes</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06 }}
        >
          <HeartPulse size={22} />
          <div>
            <h3>Emotional Resilience</h3>
            <p>Micro-calming protocols for stressful moments</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <Zap size={22} />
          <div>
            <h3>Creative Clarity</h3>
            <p>Unlock flow-state and reduce mental friction</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.18 }}
        >
          <ShieldCheck size={22} />
          <div>
            <h3>Private by Design</h3>
            <p>Your personal cognitive co-pilot, securely built</p>
          </div>
        </motion.div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">HOW IT WORKS</p>
          <h2>Your mind leaves signals. EchoMind listens.</h2>
          <p>
            Our system detects subtle overload patterns and converts them into
            immediate, personalized mental performance support.
          </p>
        </motion.div>

        <div className="card-grid three">
          <motion.div
            className="info-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ translateY: -8, boxShadow: '0 20px 60px rgba(141,232,255,0.08)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <Mic className="icon-top" />
            <h3>1. Capture Signals</h3>
            <p>
              Voice tone, speaking pace, app-switching, typing rhythm, and
              digital fatigue patterns reveal your cognitive state.
            </p>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ translateY: -8, boxShadow: '0 20px 60px rgba(188,164,255,0.06)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.04 }}
          >
            <Cpu className="icon-top" />
            <h3>2. AI Understands Overload</h3>
            <p>
              EchoMind maps stress, focus drop, emotional strain, and mental
              clutter into an adaptive performance profile.
            </p>
          </motion.div>

          <motion.div
            className="info-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ translateY: -8, boxShadow: '0 20px 60px rgba(255,180,90,0.06)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            <Sparkles className="icon-top" />
            <h3>3. Reset in Real Time</h3>
            <p>
              Get instant micro-interventions: breath cues, creative prompts,
              attention resets, and emotional regulation nudges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* MICRO INTERVENTIONS */}
      <section className="section" id="interventions">
        <div className="section-head">
          <p className="section-label">RESET TOOLS</p>
          <h2>Small interventions. Big neurological impact.</h2>
          <p>
            EchoMind doesn’t interrupt your life — it gives you the exact reset
            you need, when your brain needs it most.
          </p>
        </div>

        <div className="card-grid four">
          <div className="tool-card">
            <MoonStar className="icon-top" />
            <h3>90-Second Calm Reset</h3>
            <p>Downshift stress before it becomes mental fatigue.</p>
          </div>

          <div className="tool-card">
            <Zap className="icon-top" />
            <h3>Focus Recovery Sprint</h3>
            <p>Restore attention when your brain starts scattering.</p>
          </div>

          <div className="tool-card">
            <Sparkles className="icon-top" />
            <h3>Creative Unblock Prompt</h3>
            <p>Break mental stagnation and re-enter idea flow.</p>
          </div>

          <div className="tool-card">
            <HeartPulse className="icon-top" />
            <h3>Emotion Regulation Cue</h3>
            <p>Stabilize mood during overload, conflict, or anxiety spikes.</p>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="section" id="results">
        <div className="section-head">
          <p className="section-label">WHY PEOPLE WANT THIS</p>
          <h2>Built for the high-performing mind under pressure.</h2>
          <p>
            Students, founders, creators, and professionals don’t need another
            productivity app. They need a cognitive operating system.
          </p>
        </div>

        <div className="testimonial-wrap">
          <motion.div
            className="testimonial-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h3>“It feels like my brain finally has a dashboard.”</h3>
            <p>
              EchoMind helps me catch overload before it wrecks my workday.
            </p>
          </motion.div>

          <motion.div
            className="testimonial-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.06 }}
          >
            <h3>“The micro-resets are scary accurate.”</h3>
            <p>
              It knows when I’m drifting, anxious, or mentally stuck — and it
              actually helps.
            </p>
          </motion.div>

          <motion.div
            className="testimonial-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            <h3>“This is wellness, but built like a performance system.”</h3>
            <p>
              Less burnout. Better focus. Cleaner thinking.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta" id="contact">
        <motion.div
          className="cta-box"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">READY TO RESET?</p>
          <h2>Start your 7-Day Brain Reset.</h2>
          <p>
            Train your focus, protect your creativity, and build emotional
            resilience with AI-designed cognitive support.
          </p>
          <button className="gold-btn large-btn">
            START YOUR 7-DAY BRAIN RESET
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 EchoMind • AI-powered mental performance OS</p>
      </footer>
    </div>
  );
}

export default App;