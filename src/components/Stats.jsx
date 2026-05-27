import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Clock, Heart } from 'lucide-react';

const stats = [
  { icon: TrendingUp, value: 1000, prefix: '+', suffix: '', label: 'Proyectos realizados', desc: 'Trabajos completados con éxito' },
  { icon: Users, value: 50, prefix: '+', suffix: '', label: 'Clientes', desc: 'Empresas que confían en nosotros' },
  { icon: Clock, value: 9, prefix: '+', suffix: '', label: 'Años de experiencia', desc: 'Trayectoria en el sector' },
  { icon: Heart, value: 100, prefix: '', suffix: '%', label: 'Compromiso', desc: 'Con la calidad y excelencia' },
];

function Counter({ value, prefix, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #0A3D91 0%, #072d6e 60%, #2C3E50 100%)',
    }}>
      {/* Decorative */}
      <div className="absolute inset-0 opacity-5 dots-bg" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-white/10"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full border border-white/10"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-secondary text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Nuestros números
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-white text-4xl lg:text-5xl mb-4"
          >
            Resultados que hablan por sí solos
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-16 h-1 bg-gradient-to-r from-secondary to-blue-400 rounded-full mx-auto"
          />
        </div>

        {/* Stats grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center group hover:bg-white/15 transition-all duration-400"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-secondary/15 rounded-xl flex items-center justify-center mx-auto mb-5 group-hover:bg-secondary/25 transition-colors duration-300">
                <stat.icon size={28} className="text-secondary" />
              </div>

              {/* Number */}
              <div className="text-5xl font-heading font-bold text-white mb-2 tabular-nums">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <div className="font-heading font-semibold text-secondary text-base mb-1">
                {stat.label}
              </div>
              <div className="text-white/50 text-xs font-body">{stat.desc}</div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: 'inset 0 0 40px rgba(46,204,113,0.05)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
