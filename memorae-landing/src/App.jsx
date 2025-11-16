import { useEffect, useRef, useState } from 'react'
import './index.css'
import Hero3DEnhanced from './components/Hero3DEnhanced.jsx'
import Showcase3D from './components/Showcase3D.jsx'

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [navScrolled, setNavScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const cursorRef = useRef(null)
  const showcaseRef = useRef(null)
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const sectionsRef = useRef([])

  // Advanced scroll tracking with Intersection Observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -10% 0px',
      threshold: [0, 0.1, 0.3, 0.5, 0.7, 1]
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          const id = entry.target.id
          if (id) setActiveSection(id)
          
          // Animate stats on hero section
          if (id === 'home') {
            const stats = entry.target.querySelectorAll('.stat-number')
            stats.forEach((stat, index) => {
              setTimeout(() => {
                stat.style.animation = `numberCount 1.5s var(--ease-out-expo) forwards`
                stat.style.opacity = '1'
              }, index * 200)
            })
          }
        } else {
          // Optional: remove in-view for re-animation
          // entry.target.classList.remove('in-view')
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    // Wait for refs to be set
    const timeoutId = setTimeout(() => {
      sectionsRef.current.forEach(section => {
        if (section) observer.observe(section)
      })
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [])

  // Scroll progress and parallax with requestAnimationFrame
  useEffect(() => {
    let rafId
    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(() => {
          const scrollTop = window.pageYOffset || document.documentElement.scrollTop
          const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
          const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0
          
          setScrollProgress(progress)
          document.documentElement.style.setProperty('--scroll', progress.toString())
          document.documentElement.style.setProperty('--scroll-y', `${scrollTop}px`)
          
          setNavScrolled(scrollTop > 50)

          // Advanced Parallax effects
          if (heroRef.current) {
            const heroOffset = scrollTop * 0.3
            const heroScale = 1 + (scrollTop * 0.0001)
            heroRef.current.style.transform = `translateY(${heroOffset}px) scale(${Math.max(0.95, heroScale)})`
          }

          // Parallax for floating orbs
          const orbs = document.querySelectorAll('.floating-orb')
          orbs.forEach((orb, index) => {
            const speed = (index + 1) * 0.1
            const offset = scrollTop * speed
            orb.style.transform = `translateY(${offset}px)`
          })

          // Fade elements based on scroll
          const sections = document.querySelectorAll('.section-scroll')
          sections.forEach(section => {
            const rect = section.getBoundingClientRect()
            const windowHeight = window.innerHeight
            const elementTop = rect.top
            const elementBottom = rect.bottom
            
            if (elementTop < windowHeight && elementBottom > 0) {
              const progress = 1 - (elementTop / windowHeight)
              section.style.setProperty('--scroll-progress', Math.max(0, Math.min(1, progress)))
            }
          })

          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Advanced mouse tracking
  useEffect(() => {
    let rafId
    const handleMouseMove = (e) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        setMousePos({ x: e.clientX, y: e.clientY })
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`)
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`)
        
        if (cursorRef.current) {
          cursorRef.current.style.left = `${e.clientX}px`
          cursorRef.current.style.top = `${e.clientY}px`
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // 3D Parallax showcase
  const handleShowcaseMove = (e) => {
    if (!showcaseRef.current) return
    const rect = showcaseRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 25
    const rotateY = (centerX - x) / 25
    
    showcaseRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`
  }

  const handleShowcaseLeave = () => {
    if (showcaseRef.current) {
      showcaseRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
    }
  }

  // Advanced particle system
  useEffect(() => {
    const particlesContainer = document.querySelector('.particles')
    if (!particlesContainer) return

    const particleCount = 100
    const particles = []
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.className = 'particle'
      particle.style.left = `${Math.random() * 100}%`
      particle.style.animationDelay = `${Math.random() * 20}s`
      particle.style.animationDuration = `${15 + Math.random() * 15}s`
      particle.style.width = `${2 + Math.random() * 3}px`
      particle.style.height = particle.style.width
      particlesContainer.appendChild(particle)
      particles.push(particle)
    }

    // Interactive particle movement
    const handleMouseMove = (e) => {
      particles.forEach((particle, index) => {
        if (index % 10 === 0) {
          const rect = particle.getBoundingClientRect()
          const dx = e.clientX - (rect.left + rect.width / 2)
          const dy = e.clientY - (rect.top + rect.height / 2)
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance < 150) {
            const force = (150 - distance) / 150
            particle.style.transform = `translate(${dx * force * 0.1}px, ${dy * force * 0.1}px)`
          }
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      particles.forEach(p => p.remove())
    }
  }, [])

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="app" style={{ minHeight: '100vh', width: '100%' }}>
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" />
      
      {/* Advanced Cursor Glow */}
      <div ref={cursorRef} className="cursor-glow" />
      <div className="cursor-dot" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }} />
      
      {/* Advanced Particles Background */}
      <div className="particles" />
      
      {/* Navigation */}
      <nav className={`nav ${navScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
            <div className="logo-icon">
              <div className="logo-inner">⚡</div>
            </div>
            <span>MemoraeX</span>
          </a>
          <ul className="nav-links">
            <li><a href="#features" className={`nav-link ${activeSection === 'features' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('features') }}>Features</a></li>
            <li><a href="#showcase" className={`nav-link ${activeSection === 'showcase' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('showcase') }}>Showcase</a></li>
            <li><a href="#pricing" className={`nav-link ${activeSection === 'pricing' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}>Pricing</a></li>
            <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a></li>
          </ul>
          <a href="#cta" className="nav-cta" onClick={(e) => { e.preventDefault(); scrollToSection('cta') }}>
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section 
        id="home" 
        ref={(el) => { 
          sectionsRef.current[0] = el
          heroRef.current = el
          if (el) {
            // Add in-view class immediately for hero
            setTimeout(() => el.classList.add('in-view'), 100)
          }
        }}
        className="hero section-scroll in-view"
      >
        <div className="hero-background">
          <div className="floating-orb orb-1" />
          <div className="floating-orb orb-2" />
          <div className="floating-orb orb-3" />
          <div className="floating-orb orb-4" />
          <div className="hero-3d-wrapper">
            <Hero3DEnhanced />
          </div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge scroll-reveal">
            <span className="badge-icon">🚀</span>
            <span>Next-Gen AI Workspace</span>
          </div>
          <h1 className="hero-title scroll-reveal">
            <span className="title-line">Build Ideas at the</span>
            <span className="title-line gradient-text neon-text">Speed of Thought</span>
          </h1>
          <p className="hero-subtitle scroll-reveal">
            MemoraeX revolutionizes creative workflows by combining cutting-edge AI, intuitive design tools, 
            and seamless collaboration into one powerful canvas. Transform your ideas into reality 10x faster 
            with intelligent automation and real-time teamwork.
          </p>
          <div className="hero-buttons scroll-reveal">
            <a href="#cta" className="btn-primary magnetic" onClick={(e) => { e.preventDefault(); scrollToSection('cta') }}>
              <span>Start Free Trial</span>
              <span className="btn-shine" />
            </a>
            <a href="#showcase" className="btn-secondary magnetic" onClick={(e) => { e.preventDefault(); scrollToSection('showcase') }}>
              <span>Watch Demo</span>
            </a>
          </div>
          
          {/* Stats */}
          <div className="hero-stats scroll-reveal">
            <div className="stat-item" style={{ '--index': '0' }}>
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Creators</div>
            </div>
            <div className="stat-item" style={{ '--index': '1' }}>
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime SLA</div>
            </div>
            <div className="stat-item" style={{ '--index': '2' }}>
              <div className="stat-number">2M+</div>
              <div className="stat-label">Projects Shipped</div>
            </div>
            <div className="stat-item" style={{ '--index': '3' }}>
              <div className="stat-number">10x</div>
              <div className="stat-label">Faster Workflow</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Features Section with Scroll Animations */}
      <section 
        id="features" 
        ref={(el) => sectionsRef.current[1] = el}
        className="section section-scroll"
      >
        <div className="section-title">
          <div className="section-eyebrow scroll-reveal">✨ Powerful Features</div>
          <h2 className="section-heading scroll-reveal">Everything You Need to Create</h2>
          <p className="section-description scroll-reveal">
            Built for creators, designers, and teams who want to move fast and build amazing things. 
            Our platform combines the power of AI with intuitive design tools to help you ship products 
            faster than ever before.
          </p>
        </div>
        
        <div className="features-grid">
          {[
            { 
              icon: '🎨', 
              title: 'AI Canvas', 
              desc: 'Generate designs, content, and ideas instantly with our powerful AI engine powered by GPT-4 and DALL-E. Just describe what you want, and watch it come to life in seconds. Transform concepts into prototypes faster than ever.', 
              color: 'var(--cyber-blue)',
              highlight: '10x Faster Creation'
            },
            { 
              icon: '⚡', 
              title: 'Lightning Fast', 
              desc: 'Real-time collaboration with zero lag using WebRTC technology. Work together seamlessly with your team, no matter where they are in the world. See changes instantly with sub-100ms latency.', 
              color: 'var(--cyber-purple)',
              highlight: 'Sub-100ms Latency'
            },
            { 
              icon: '🔒', 
              title: 'Enterprise Security', 
              desc: 'Your data is encrypted end-to-end with AES-256 encryption. We never see your content, and you have full control over who can access your workspace. SOC 2 Type II certified.', 
              color: 'var(--cyber-pink)',
              highlight: 'SOC 2 Certified'
            },
            { 
              icon: '🌐', 
              title: 'Universal Access', 
              desc: 'Works flawlessly on any device, anywhere. Desktop, tablet, or mobile - your workspace follows you wherever you go. Offline mode included for uninterrupted productivity.', 
              color: 'var(--cyber-green)',
              highlight: '100% Cross-Platform'
            },
            { 
              icon: '🔧', 
              title: 'Extensible Platform', 
              desc: 'Connect with your favorite tools via our robust API. Integrate with Slack, GitHub, Figma, Notion, and 500+ other services. Build custom integrations with our developer toolkit.', 
              color: 'var(--cyber-blue)',
              highlight: '500+ Integrations'
            },
            { 
              icon: '🎯', 
              title: 'Smart Automation', 
              desc: 'Automate repetitive tasks with our visual workflow builder powered by AI. Save 20+ hours every week and focus on what matters. From simple macros to complex multi-step workflows.', 
              color: 'var(--cyber-purple)',
              highlight: 'Save 20+ Hours/Week'
            },
          ].map((feature, index) => (
            <div 
              key={index}
              className="feature-card scroll-reveal"
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div className="feature-card-inner">
                <div className="feature-icon" style={{ '--feature-color': feature.color }}>
                  {feature.icon}
                </div>
                <div className="feature-highlight">{feature.highlight}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.desc}</p>
                <div className="feature-hover-effect" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Showcase */}
      <section 
        id="showcase" 
        ref={(el) => sectionsRef.current[2] = el}
        className="showcase section section-scroll"
      >
        <div className="section-title">
          <div className="section-eyebrow scroll-reveal">🎬 See It In Action</div>
          <h2 className="section-heading scroll-reveal">Experience the Future</h2>
          <p className="section-description scroll-reveal">
            Move your mouse over the preview to see the 3D interactive experience.
          </p>
        </div>
        
        <div className="showcase-container">
          <div 
            ref={showcaseRef}
            className="showcase-card scroll-reveal"
            onMouseMove={handleShowcaseMove}
            onMouseLeave={handleShowcaseLeave}
          >
            <div className="showcase-preview">
              <div className="preview-content">
                <Showcase3D />
                <div className="preview-overlay">
                  <div className="preview-icon">✨</div>
                  <div className="preview-title">Interactive 3D Preview</div>
                  <div className="preview-subtitle">Move your mouse to interact with 3D elements</div>
                </div>
              </div>
            </div>
            <div className="showcase-info">
              <h3>Real-Time Collaboration</h3>
              <p>Experience the future of teamwork. Watch as your team members work in real-time with live cursors, 
              instant edits, and collaborative brainstorming. Built on WebRTC technology for seamless, 
              lag-free collaboration across the globe. See ideas come to life instantly, together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section 
        id="pricing" 
        ref={(el) => sectionsRef.current[3] = el}
        className="section section-scroll"
      >
        <div className="section-title">
          <div className="section-eyebrow scroll-reveal">💰 Simple Pricing</div>
          <h2 className="section-heading scroll-reveal">Choose Your Plan</h2>
          <p className="section-description scroll-reveal">
            Start free, upgrade when you're ready. No credit card required. All plans include 24/7 support 
            and regular feature updates. Cancel anytime, no questions asked.
          </p>
        </div>
        
        <div className="pricing-grid">
          {[
            { 
              name: 'Starter', 
              price: '$0', 
              period: '/mo', 
              features: [
                'Unlimited notes & documents',
                'Basic AI features (GPT-4)',
                '5GB cloud storage',
                'Community support',
                'Up to 3 team members',
                'Basic templates library'
              ], 
              featured: false 
            },
            { 
              name: 'Pro', 
              price: '$29', 
              period: '/mo', 
              features: [
                'Everything in Starter',
                'Advanced AI features (GPT-4 + DALL-E)',
                '100GB cloud storage',
                'Priority 24/7 support',
                'Unlimited team members',
                'Custom integrations & API access',
                'Advanced automation workflows',
                'Brand customization'
              ], 
              featured: true 
            },
            { 
              name: 'Enterprise', 
              price: 'Custom', 
              period: '', 
              features: [
                'Everything in Pro',
                'Unlimited cloud storage',
                'Dedicated account manager',
                'Custom on-premise deployment',
                '99.9% SLA guarantee',
                'Advanced security & compliance',
                'Custom training & onboarding',
                'White-label options'
              ], 
              featured: false 
            },
          ].map((plan, index) => (
            <div 
              key={index}
              className={`pricing-card ${plan.featured ? 'featured' : ''} scroll-reveal`}
              style={{ '--delay': `${index * 0.1}s` }}
            >
              {plan.featured && <div className="pricing-badge">POPULAR</div>}
              <h3 className="pricing-name">{plan.name}</h3>
              <div className="pricing-price">
                {plan.price}
                {plan.period && <span className="pricing-period">{plan.period}</span>}
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <button className="pricing-button magnetic">
                {plan.name === 'Enterprise' ? 'Contact Sales' : plan.featured ? 'Start Free Trial' : 'Get Started'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials" 
        ref={(el) => sectionsRef.current[4] = el}
        className="section section-scroll"
        style={{ background: 'rgba(0, 240, 255, 0.03)' }}
      >
        <div className="section-title">
          <div className="section-eyebrow scroll-reveal">💬 Trusted by Creators</div>
          <h2 className="section-heading scroll-reveal">Loved by Teams Worldwide</h2>
          <p className="section-description scroll-reveal">
            See what creators, designers, and teams are saying about MemoraeX
          </p>
        </div>
        
        <div className="testimonials-grid">
          {[
            {
              name: 'Sarah Chen',
              role: 'Product Designer at TechCorp',
              image: '👩‍💼',
              quote: 'MemoraeX transformed our design workflow. We ship products 3x faster now. The AI canvas is a game-changer for rapid prototyping.',
              rating: 5
            },
            {
              name: 'Marcus Rodriguez',
              role: 'Creative Director at StudioX',
              image: '👨‍🎨',
              quote: 'The real-time collaboration features are incredible. Our remote team feels like we\'re working in the same room. Best tool we\'ve ever used.',
              rating: 5
            },
            {
              name: 'Emily Watson',
              role: 'Founder at StartupHub',
              image: '👩‍💻',
              quote: 'As a solo founder, MemoraeX is like having a full team. The AI helps me generate ideas, design mockups, and automate tasks. Worth every penny.',
              rating: 5
            }
          ].map((testimonial, index) => (
            <div key={index} className="testimonial-card scroll-reveal" style={{ '--delay': `${index * 0.1}s` }}>
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <div className="testimonial-name">{testimonial.name}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
                <div className="testimonial-rating">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section 
        id="cta" 
        ref={(el) => sectionsRef.current[5] = el}
        className="cta-section section section-scroll"
      >
        <div className="cta-content scroll-reveal">
          <h2 className="cta-title">Ready to Transform Your Workflow?</h2>
          <p className="cta-description">
            Join 50,000+ creators, designers, and teams already using MemoraeX to build amazing things. 
            Start your free trial today and experience the future of creative collaboration. 
            No credit card required. Setup takes less than 2 minutes.
          </p>
          <div className="hero-buttons">
            <a href="#" className="btn-primary magnetic">
              <span>Start Free Trial</span>
              <span className="btn-shine" />
            </a>
            <a href="#showcase" className="btn-secondary magnetic">
              <span>Schedule Demo</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer 
        id="contact" 
        ref={(el) => sectionsRef.current[7] = el}
        className="footer"
      >
        <div className="footer-content">
          <div className="footer-section">
            <h3>MemoraeX</h3>
            <p>The future of creative collaboration. Build, design, and ship faster.</p>
            <div className="social-links">
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">GitHub</a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Product</h3>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#showcase">Showcase</a></li>
              <li><a href="#">Updates</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Company</h3>
            <ul className="footer-links">
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Legal</h3>
            <ul className="footer-links">
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Security</a></li>
              <li><a href="#">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 MemoraeX. All rights reserved. Built with ⚡ for creators.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
