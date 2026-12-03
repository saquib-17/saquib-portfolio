import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { ChevronDown, BrainCircuit } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import HeroParticleNetwork from './HeroParticleNetwork.jsx'
import FloatingGeometry from './FloatingGeometry.jsx'
import { hero } from '../data/portfolio.js'

const floatingBadges = [
  {
    id: 'braces',
    label: '{ }',
    posClass: 'top-[7%] left-[2%] sm:left-[4%]',
    accent: 'teal',
    delay: '0s',
    depth: 1.15,
  },
  {
    id: 'code-tag',
    label: '</>',
    posClass: 'top-[13%] right-[2%] sm:right-[4%]',
    accent: 'coral',
    delay: '1.1s',
    depth: 0.9,
  },
  {
    id: 'java',
    label: 'Java',
    posClass: 'top-[44%] left-[0%] sm:left-[-2%]',
    accent: 'teal',
    delay: '2.1s',
    depth: 1.25,
    hasDot: true,
  },
  {
    id: 'mern',
    label: 'MERN',
    posClass: 'top-[49%] right-[0%] sm:right-[-2%]',
    accent: 'coral',
    delay: '0.7s',
    depth: 1.05,
    hasDot: true,
  },
  {
    id: 'ai-node',
    label: 'AI',
    isNeuralNode: true,
    posClass: 'bottom-[20%] left-[4%] sm:left-[6%]',
    accent: 'teal',
    delay: '1.6s',
    depth: 1.3,
  },
]

export default function Hero() {
  const { isLight } = useTheme()
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  // Normalized mouse coordinates (-0.5 to 0.5) for smooth reverse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 })
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 })

  // Layered parallax shifts (reverse direction for floating badges, subtle depth for rings)
  const badgeShiftX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const badgeShiftY = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const ringShiftX = useTransform(smoothX, [-0.5, 0.5], [6, -6])
  const ringShiftY = useTransform(smoothY, [-0.5, 0.5], [5, -5])
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3])
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3])

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const titles = hero.typewriterTitles

  useEffect(() => {
    const text = titles[currentIndex]
    let timeoutId

    if (currentText.length < text.length) {
      timeoutId = setTimeout(() => {
        setCurrentText(text.slice(0, currentText.length + 1))
      }, 85)
    } else {
      timeoutId = setTimeout(() => {
        setCurrentText('')
        setCurrentIndex((prev) => (prev + 1) % titles.length)
      }, 2200)
    }

    return () => clearTimeout(timeoutId)
  }, [currentText, currentIndex, titles])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-14 text-center md:text-left"
      style={{ background: 'var(--gradient-hero)' }}
    >
      {/* Interactive Particle Network behind content */}
      <HeroParticleNetwork />

      {/* Ambient Layered Glows for Depth */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[280px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[260px] bg-secondary/10 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-[1140px] w-full mx-auto px-4 sm:px-6 md:px-12 lg:px-14 xl:px-6">
        <div className="grid md:grid-cols-2 gap-6 lg:gap-10 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="text-center md:text-left z-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="text-primary font-mono text-[11px] sm:text-xs mb-1.5 tracking-widest font-semibold"
            >
              {hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="text-hero font-bold text-foreground mb-1 tracking-tight"
            >
              {hero.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-xs sm:text-[13px] font-mono text-cyan/90 font-medium tracking-wide mb-2"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="text-hero-sub font-mono font-medium text-foreground/80 mb-3.5 min-h-[32px] flex items-center justify-center md:justify-start"
            >
              <span className="text-primary font-bold mr-1.5">&gt;</span>
              <span className="text-foreground font-semibold">{currentText}</span>
              <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="max-w-lg mx-auto md:mx-0"
            >
              <p className="text-[13px] sm:text-[14px] leading-relaxed text-foreground/80">
                {hero.description}
              </p>
            </motion.div>

            {/* Premium Refined Glow Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.24 }}
              className="relative z-10 flex flex-col sm:flex-row gap-3 sm:gap-3.5 justify-center md:justify-start mt-5 sm:mt-7 max-w-xs sm:max-w-none mx-auto md:mx-0 w-full"
            >
              <button
                onClick={() => scrollTo('projects')}
                className="btn-primary-glow btn-shimmer min-h-[44px] flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto"
              >
                <span>VIEW MY WORK</span>
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="btn-secondary-glow btn-shimmer min-h-[44px] flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto"
              >
                <span>GET IN TOUCH</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Seamless Cutout Portrait + Layered Animated Developer Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="flex items-center justify-center relative mt-4 md:mt-0"
            style={{ perspective: '1000px' }}
          >
            {/* Dedicated Portrait Stage Container */}
            <div className="relative w-full max-w-[270px] sm:max-w-[330px] md:max-w-[370px] lg:max-w-[420px] mx-auto flex items-center justify-center">
              {/* Layer 1: Ambient Breathing Glow Orbs Behind Shoulders (Teal & Coral-Pink) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none flex items-center justify-center z-0"
              >
                {/* Left/Upper-Right Teal Orb (#64ffda / #2dd4bf) */}
                <div
                  className="animate-hero-orb-teal absolute top-[18%] left-[6%] w-[170px] h-[170px] sm:w-[230px] sm:h-[230px] rounded-full blur-3xl"
                  style={{
                    background: isLight
                      ? 'radial-gradient(circle, rgba(20, 184, 166, 0.24) 0%, rgba(45, 212, 191, 0.08) 55%, transparent 75%)'
                      : 'radial-gradient(circle, rgba(100, 255, 218, 0.24) 0%, rgba(45, 212, 191, 0.1) 55%, transparent 75%)',
                  }}
                />
                {/* Right Shoulder Coral-Pink Orb (#f43f5e / #e11d48) */}
                <div
                  className="animate-hero-orb-coral absolute bottom-[22%] right-[6%] w-[160px] h-[160px] sm:w-[215px] sm:h-[215px] rounded-full blur-3xl"
                  style={{
                    background: isLight
                      ? 'radial-gradient(circle, rgba(244, 63, 94, 0.18) 0%, rgba(225, 29, 72, 0.06) 55%, transparent 75%)'
                      : 'radial-gradient(circle, rgba(244, 63, 94, 0.2) 0%, rgba(225, 29, 72, 0.08) 55%, transparent 75%)',
                  }}
                />
              </div>

              {/* Layer 2: Counter-Rotating Tech Orbit Rings */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: ringShiftX, y: ringShiftY }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center z-[1]"
              >
                <div className="relative w-[248px] h-[248px] sm:w-[320px] sm:h-[320px] lg:w-[390px] lg:h-[390px]">
                  {/* Outer Slow Counter-Clockwise Ring (45s) */}
                  <svg
                    viewBox="0 0 400 400"
                    className="w-full h-full animate-orbit-ccw"
                    fill="none"
                  >
                    <circle
                      cx="200"
                      cy="200"
                      r="192"
                      stroke={isLight ? 'rgba(22, 166, 173, 0.22)' : 'rgba(100, 255, 218, 0.18)'}
                      strokeWidth="1.25"
                      strokeDasharray="3 10"
                    />
                    <circle
                      cx="200"
                      cy="8"
                      r="3"
                      fill={isLight ? 'rgba(22, 166, 173, 0.55)' : 'rgba(100, 255, 218, 0.65)'}
                    />
                    <circle
                      cx="392"
                      cy="200"
                      r="2.5"
                      fill={isLight ? 'rgba(225, 29, 72, 0.45)' : 'rgba(244, 63, 94, 0.55)'}
                    />
                  </svg>

                  {/* Inner Clockwise Dashed Ring (30s) */}
                  <svg
                    viewBox="0 0 320 320"
                    className="absolute inset-[11%] w-[78%] h-[78%] animate-orbit-cw"
                    fill="none"
                  >
                    <circle
                      cx="160"
                      cy="160"
                      r="152"
                      stroke={isLight ? 'rgba(225, 29, 72, 0.18)' : 'rgba(244, 63, 94, 0.18)'}
                      strokeWidth="1.25"
                      strokeDasharray="8 12"
                    />
                    <circle
                      cx="160"
                      cy="8"
                      r="2.5"
                      fill={isLight ? 'rgba(225, 29, 72, 0.5)' : 'rgba(244, 63, 94, 0.6)'}
                    />
                    <circle
                      cx="160"
                      cy="312"
                      r="2.5"
                      fill={isLight ? 'rgba(22, 166, 173, 0.5)' : 'rgba(45, 212, 191, 0.6)'}
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Layer 2.5: Existing Subtle Floating Geometry Accent */}
              <FloatingGeometry variant="hero" />

              {/* Layer 3: Transparent Cutout Portrait with Bottom Linear Fade & Subtle Tilt */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX: portraitRotateX, rotateY: portraitRotateY }
                }
                className="relative z-10 w-full max-w-[250px] sm:max-w-[310px] md:max-w-[350px] lg:max-w-[395px] mx-auto"
              >
                <img
                  src="/images/mohammed-saquib-ansari-hero.png"
                  alt="Mohammed Saquib Ansari - MCA Student & Aspiring Software Developer"
                  title="Mohammed Saquib Ansari"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
                  }}
                  className="w-full h-auto block object-contain select-none pointer-events-none"
                />
              </motion.div>

              {/* Layer 4: Glassmorphic Floating Developer Badges with Staggered Bob & Reverse Parallax */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: badgeShiftX, y: badgeShiftY }}
                className="absolute inset-0 pointer-events-none z-20"
              >
                {floatingBadges.map((badge) => {
                  const isTeal = badge.accent === 'teal'
                  const badgeStyleClass = isLight
                    ? isTeal
                      ? 'bg-white/85 text-slate-800 border-teal-500/30 shadow-[0_8px_20px_rgba(15,23,42,0.08)]'
                      : 'bg-white/85 text-slate-800 border-rose-500/30 shadow-[0_8px_20px_rgba(15,23,42,0.08)]'
                    : isTeal
                      ? 'bg-[#0b1b29]/85 text-[#64ffda] border-[#2dd4bf]/30 shadow-[0_8px_24px_rgba(0,0,0,0.38)]'
                      : 'bg-[#0b1b29]/85 text-[#fb7185] border-[#f43f5e]/30 shadow-[0_8px_24px_rgba(0,0,0,0.38)]'

                  return (
                    <div key={badge.id} className={`absolute ${badge.posClass}`}>
                      <div
                        className={`animate-badge-bob inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full backdrop-blur-md border font-mono text-[10px] sm:text-[11px] font-semibold tracking-wide ${badgeStyleClass}`}
                        style={{ animationDelay: badge.delay }}
                      >
                        {badge.hasDot && (
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isTeal ? 'bg-[#2dd4bf]' : 'bg-[#f43f5e]'
                            }`}
                          />
                        )}
                        {badge.isNeuralNode && (
                          <BrainCircuit className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                        )}
                        <span>{badge.label}</span>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator matching reference */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => scrollTo('about')}
          className="flex flex-col items-center space-y-0.5 animate-float cursor-pointer text-primary focus:outline-none group"
          aria-label="Scroll to About section"
        >
          <span className="text-primary font-mono text-xs tracking-widest uppercase font-bold">
            SCROLL
          </span>
          <ChevronDown className="w-5 h-5 text-primary transition-transform group-hover:translate-y-1" />
        </button>
      </div>
    </section>
  )
}
