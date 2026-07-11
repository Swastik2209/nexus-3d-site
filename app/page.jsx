"use client"
import { useState, useEffect, useRef } from "react"

// Simple 3D floating animation component
function FloatingOrb({ color, size, x, y, delay }) {
  return (
    <div style={{
      position: 'absolute',
      left: `${x}%`, top: `${y}%`,
      width: size, height: size,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${color}40, transparent 70%)`,
      filter: 'blur(40px)',
      animation: `float ${6 + delay}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      pointerEvents: 'none',
    }} />
  )
}

// Animated counter
function AnimatedNumber({ target, suffix = "" }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const step = target / 60
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 30)
    return () => clearInterval(timer)
  }, [target])
  return <span>{count}{suffix}</span>
}

// Particle background
function ParticleBackground() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    const particles = Array.from({length: 50}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.1,
    }))
    
    let animId
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`
        ctx.fill()
      })
      // Draw lines between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - dist/150)})`
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(animId)
  }, [])
  return <canvas ref={canvasRef} style={{position:'fixed',inset:0,zIndex:0,pointerEvents:'none'}} />
}

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState(null)
  
  const products = [
    { name: "NEXUS CRM", price: "$2K-$10K/mo", desc: "AI-powered customer relationship management. Replaces Salesforce.", icon: "📊", color: "#3b82f6", features: ["AI Lead Scoring", "Smart Pipeline", "Auto Outreach", "Analytics Dashboard"] },
    { name: "NEXUS AUTOMATE", price: "$1K-$5K/mo", desc: "Workflow automation that connects all your tools. Replaces Zapier.", icon: "⚡", color: "#8b5cf6", features: ["500+ Integrations", "AI Workflows", "Real-time Monitoring", "Custom Triggers"] },
    { name: "NEXUS INTEL", price: "$2K-$15K/mo", desc: "Business intelligence with AI. Ask questions, get charts instantly.", icon: "🧠", color: "#06b6d4", features: ["Ask in English", "AI Charts", "200+ Data Sources", "Predictive Analytics"] },
    { name: "NEXUS COMPLIANCE", price: "$3K-$20K/mo", desc: "AI legal and compliance. Reads contracts, flags risks.", icon: "⚖️", color: "#f59e0b", features: ["Contract Review", "Risk Flagging", "Auto Reports", "Audit Trail"] },
    { name: "NEXUS VOICE", price: "$1K-$5K/mo", desc: "AI call center. Handles calls, qualifies leads, books appointments.", icon: "📞", color: "#10b981", features: ["24/7 Calls", "Lead Qualification", "Appointment Booking", "Call Analytics"] },
    { name: "LeadPilot", price: "$499-$1,499/mo", desc: "AI lead generation for real estate. Finds, scores, and contacts leads.", icon: "🏠", color: "#ef4444", features: ["8+ Lead Sources", "AI Scoring", "SMS Automation", "Analytics"] },
  ]

  return (
    <div style={{minHeight:'100vh',position:'relative'}}>
      <ParticleBackground />
      
      {/* Hero */}
      <section className="hero-gradient" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',zIndex:1}}>
        <FloatingOrb color="#3b82f6" size="400px" x={10} y={20} delay={0} />
        <FloatingOrb color="#a855f7" size="300px" x={70} y={60} delay={2} />
        <FloatingOrb color="#eab308" size="250px" x={80} y={10} delay={4} />
        
        <div style={{textAlign:'center',padding:'0 20px',maxWidth:'900px'}}>
          <div style={{display:'inline-block',padding:'8px 20px',borderRadius:'20px',background:'rgba(59,130,246,0.1)',border:'1px solid rgba(59,130,246,0.2)',marginBottom:'24px',fontSize:'14px',color:'#60a5fa'}}>
            🚀 NEXUS AI — Enterprise Solutions
          </div>
          <h1 style={{fontSize:'clamp(2.5rem,6vw,5rem)',fontWeight:800,lineHeight:1.05,marginBottom:'24px'}}>
            Build the Future with{' '}
            <span className="gradient-text">AI-Powered</span>{' '}
            Enterprise Tools
          </h1>
          <p style={{fontSize:'1.2rem',color:'rgba(255,255,255,0.5)',maxWidth:'600px',margin:'0 auto 40px'}}>
            6 enterprise AI products. $2K-$20K/month per client. Target: $1M ARR.
          </p>
          <div style={{display:'flex',gap:'16px',justifyContent:'center',flexWrap:'wrap'}}>
            <a href="#products" className="btn-glow">Explore Products</a>
            <a href="#contact" className="btn-glow" style={{background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',boxShadow:'none'}}>Contact Sales</a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{padding:'80px 20px',textAlign:'center',position:'relative',zIndex:1,borderTop:'1px solid rgba(255,255,255,0.05)',borderBottom:'1px solid rgba(255,255,255,0.05)'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'40px',maxWidth:'1000px',margin:'0 auto'}}>
          {[
            { num: 6, suffix: "", label: "Enterprise Products" },
            { num: 500, suffix: "+", label: "Integrations" },
            { num: 99, suffix: "%", label: "Uptime SLA" },
            { num: 24, suffix: "/7", label: "AI Support" },
          ].map(s => (
            <div key={s.label}>
              <div style={{fontSize:'3rem',fontWeight:800}} className="gradient-text"><AnimatedNumber target={s.num} suffix={s.suffix} /></div>
              <div style={{color:'rgba(255,255,255,0.4)',fontSize:'0.9rem',marginTop:'8px'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" style={{padding:'100px 20px',position:'relative',zIndex:1}}>
        <div style={{textAlign:'center',marginBottom:'60px'}}>
          <h2 style={{fontSize:'clamp(2rem,4vw,3rem)',fontWeight:700,marginBottom:'16px'}}>Enterprise AI Products</h2>
          <p style={{color:'rgba(255,255,255,0.4)',fontSize:'1.1rem'}}>Built for scale. Priced for value.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(350px,1fr))',gap:'24px',maxWidth:'1200px',margin:'0 auto'}}>
          {products.map((p, i) => (
            <div key={p.name} className="card-3d" 
              onMouseEnter={() => setHoveredCard(i)} 
              onMouseLeave={() => setHoveredCard(null)}>
              <div style={{fontSize:'2.5rem',marginBottom:'16px'}}>{p.icon}</div>
              <h3 style={{fontSize:'1.4rem',fontWeight:700,marginBottom:'8px'}}>{p.name}</h3>
              <div style={{color:p.color,fontWeight:700,fontSize:'1.1rem',marginBottom:'12px'}}>{p.price}</div>
              <p style={{color:'rgba(255,255,255,0.5)',fontSize:'0.9rem',marginBottom:'20px'}}>{p.desc}</p>
              <ul style={{listStyle:'none',marginBottom:'24px'}}>
                {p.features.map(f => (
                  <li key={f} style={{padding:'4px 0',fontSize:'0.85rem',color:'rgba(255,255,255,0.6)'}}>
                    <span style={{color:p.color,marginRight:'8px'}}>✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="#contact" style={{display:'block',textAlign:'center',padding:'12px',background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'12px',color:'white',textDecoration:'none',fontSize:'0.9rem',fontWeight:600,transition:'all 0.3s'}}>
                Get Started →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ROI Section */}
      <section style={{padding:'100px 20px',position:'relative',zIndex:1,background:'rgba(59,130,246,0.03)'}}>
        <div style={{textAlign:'center',marginBottom:'60px'}}>
          <h2 style={{fontSize:'clamp(2rem,4vw,3rem)',fontWeight:700,marginBottom:'16px'}}>The ROI Speaks</h2>
          <p style={{color:'rgba(255,255,255,0.4)',fontSize:'1.1rem'}}>One client pays for itself 10x over</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:'24px',maxWidth:'1000px',margin:'0 auto'}}>
          {[
            { num: "$5,000", label: "Your Monthly Cost", color: "#3b82f6" },
            { num: "$50,000+", label: "One Closed Deal", color: "#10b981" },
            { num: "10x", label: "Return on Investment", color: "#a855f7" },
          ].map(s => (
            <div key={s.label} className="card-3d" style={{textAlign:'center'}}>
              <div style={{fontSize:'2.5rem',fontWeight:800,color:s.color}}>{s.num}</div>
              <div style={{color:'rgba(255,255,255,0.4)',marginTop:'8px'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{padding:'100px 20px',textAlign:'center',position:'relative',zIndex:1}}>
        <h2 style={{fontSize:'clamp(2rem,4vw,3rem)',fontWeight:700,marginBottom:'16px'}}>Ready to Scale?</h2>
        <p style={{color:'rgba(255,255,255,0.4)',fontSize:'1.1rem',marginBottom:'40px'}}>Join enterprises already using NEXUS AI.</p>
        <a href="https://t.me/AutoMarketing2209Bot" className="btn-glow" style={{fontSize:'18px',padding:'18px 48px'}}>
          Contact Us on Telegram →
        </a>
      </section>

      {/* Footer */}
      <footer style={{borderTop:'1px solid rgba(255,255,255,0.05)',padding:'40px 20px',textAlign:'center',color:'rgba(255,255,255,0.3)',fontSize:'0.8rem',position:'relative',zIndex:1}}>
        NEXUS AI © 2026 — Built by Swastik Mishra
      </footer>
    </div>
  )
}
