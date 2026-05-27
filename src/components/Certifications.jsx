import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  {
    code: 'ISO 9001',
    title: 'Sistema de Gestión de Calidad',
    desc: 'Certificación internacional que garantiza que nuestros procesos y servicios cumplen con los más altos estándares de gestión de calidad.',
    color: '#0A3D91',
    year: '2015',
    image: '/901.png',
  },
  {
    code: 'ISO 14001',
    title: 'Gestión Ambiental',
    desc: 'Acredita nuestro compromiso con la gestión ambiental responsable, minimizando el impacto de nuestras operaciones en el entorno natural.',
    color: '#2ECC71',
    year: '2017',
    image: '/14001.png',
  },
  {
    code: 'ISO 45001',
    title: 'Seguridad y Salud en el Trabajo',
    desc: 'Certificación que avala nuestro sistema de gestión de seguridad y salud ocupacional, protegiendo a nuestro personal y colaboradores.',
    color: '#E74C3C',
    year: '2019',
      image: '/45001.png',
  },
  {
    code: 'RUC',
    title: 'Registro Único de Contratistas',
    desc: 'Registro que nos acredita como contratistas del sector hidrocarburos en Colombia, cumpliendo los requisitos HSEQ del sector.',
    color: '#F39C12',
    year: '2016',
    image: '/ruc.png',
  },
  {
    code: 'CCS',
    title: 'Consejo Colombiano de Seguridad',
    desc: 'Afiliación al CCS que respalda nuestro compromiso con la seguridad, salud y medio ambiente en todas nuestras operaciones industriales.',
    color: '#8E44AD',
    year: '2016',
    image: '/ccs.png',
  },
];

function CertCard({ cert, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="cert-badge group relative overflow-hidden"
    >
      {/* Top color accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{ backgroundColor: cert.color }}
      />

      {/* Icon */}
      <div className="w-20 h-20 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110" > <img src={cert.image} alt={cert.code} className="w-full h-full object-contain" /> </div>

      {/* Code */}
      <div
        className="text-2xl font-heading font-bold mb-1"
        style={{ color: cert.color }}
      >
        {cert.code}
      </div>

      <h3 className="font-heading font-semibold text-dark text-sm mb-3">{cert.title}</h3>

      <p className="text-gray-500 font-body text-xs leading-relaxed mb-4">{cert.desc}</p>

      {/* Since badge */}
      <div className="flex items-center gap-1 text-xs text-gray-400 font-body">
        <CheckCircle size={12} className="text-secondary" />
        <span>Desde {cert.year}</span>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300"
        style={{ backgroundColor: cert.color }}
      />
    </motion.div>
  );
}

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certificaciones" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label"
          >
            Acreditaciones
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-dark text-4xl lg:text-5xl mb-4"
          >
            Nuestras <span className="gradient-text">Certificaciones</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-body max-w-2xl mx-auto"
          >
            Contamos con las certificaciones más reconocidas del sector, garantizando la calidad,
            seguridad y responsabilidad ambiental en cada uno de nuestros servicios.
          </motion.p>
          <div className="section-divider" />
        </div>

        {/* Certifications grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {certifications.map((cert, index) => (
            <CertCard key={cert.code} cert={cert} index={index} />
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 rounded-3xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, #0A3D91 0%, #1a4fa8 50%, #072d6e 100%)',
          }}
        >
          <div className="absolute inset-0 opacity-10 dots-bg" />
          <div className="relative z-10 px-8 py-12 text-center">
            <h3 className="font-heading font-bold text-white text-2xl lg:text-3xl mb-4">
              Calidad certificada en cada proyecto
            </h3>
            <p className="text-white/80 font-body mb-6 max-w-2xl mx-auto">
              Nuestras certificaciones internacionales respaldan nuestro compromiso con la excelencia
              y la satisfacción de nuestros clientes en el sector hidrocarburos e industrial.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((c) => (
                <span
                  key={c.code}
                  className="px-4 py-2 bg-white/15 rounded-full text-white text-sm font-semibold backdrop-blur-sm"
                >
                  {c.code}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
