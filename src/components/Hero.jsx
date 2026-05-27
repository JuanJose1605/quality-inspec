import { motion } from 'framer-motion';
import { CheckCircle, ChevronDown, ArrowRight, Play } from 'lucide-react';

const badges = [
  'Más de 9 años de experiencia',
  'Calidad certificada',
  'Personal especializado',
  'Cobertura nacional',
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero-bg relative min-h-screen flex items-center justify-center overflow-hidden"
     
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full border border-white/5"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-white/5"
        />
        <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-secondary rounded-full opacity-60" />
        <div className="absolute top-3/4 left-1/3 w-1 h-1 bg-secondary rounded-full opacity-40" />
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-white rounded-full opacity-30" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(255,255,255,.5) 25%, rgba(255,255,255,.5) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.5) 75%, rgba(255,255,255,.5) 76%, transparent 77%), linear-gradient(90deg, transparent 24%, rgba(255,255,255,.5) 25%, rgba(255,255,255,.5) 26%, transparent 27%, transparent 74%, rgba(255,255,255,.5) 75%, rgba(255,255,255,.5) 76%, transparent 77%)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="flex items-center gap-2 mb-6">
              <div className="w-8 h-0.5 bg-secondary" />
              <span className="text-secondary text-sm font-semibold tracking-widest uppercase">
                Sector Hidrocarburos & Industrial
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-heading font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
            >
              Soluciones especializadas en{' '}
              <span className="text-secondary">inspección industrial</span>{' '}
              y aseguramiento de calidad
            </motion.h1>

            <motion.p
              variants={item}
              className="text-white/80 text-lg leading-relaxed mb-8 font-body"
            >
              Brindamos servicios especializados de inspección, ensayos no destructivos y control de calidad para el sector hidrocarburos e industrial con los más altos estándares internacionales.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={() => document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary flex items-center gap-2"
              >
                Conocer servicios <ArrowRight size={18} />
              </button>
              <button
                onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline flex items-center gap-2"
              >
                Contáctanos
              </button>
            </motion.div>

            {/* Badges */}
            <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-secondary flex-shrink-0" />
                  <span className="text-white/85 text-sm font-body">{badge}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Stats cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {[
              { num: '+1000', label: 'Proyectos', sub: 'realizados' },
              { num: '+50', label: 'Clientes', sub: 'activos' },
              { num: '+9', label: 'Años', sub: 'de experiencia' },
              { num: '100%', label: 'Compromiso', sub: 'con la calidad' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
              >
                <div className="text-3xl font-heading font-bold text-secondary mb-1">{stat.num}</div>
                <div className="text-white font-semibold text-sm">{stat.label}</div>
                <div className="text-white/60 text-xs">{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.querySelector('#quienes-somos')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Explorar</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
