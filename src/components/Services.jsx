import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Wrench, Search, Activity, CheckSquare, Settings, ArrowRight, GitBranch } from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: 'Inspección ',
    desc: 'ofrecemos un servicio de inspección especializado, orientado a garantizar la integridad y seguridad de los procesos industriales en el sector de hidrocarburos. Nos enfocamos en la inspección de tuberías, varillas y herramientas, así como en la ejecución de ensayos no destructivos, aplicando técnicas avanzadas y cumpliendo con los más altos estándares de calidad.',
    image: '/inspe.png',
    color: '#0A3D91',
  },
  {
    icon: Wrench,
    title: 'Reparación',
    desc: 'realizamos trabajos de reparación especializados, enfocados en mantener y restaurar la integridad de tuberías, varillas y herramientas. Nuestro equipo técnico aplica procedimientos seguros y eficientes, asegurando que cada intervención cumpla con los estándares de calidad exigidos por la industria.',
    image: '/repa.png',
    color: '#2ECC71',
  },
  {
    icon: Search,
    title: 'Servicios Especiales',
    desc: 'Ofrecemos un servicio de inspección electromagnética, el cual consiste en la inducción de corriente eléctrica que nos genera campos magnéticos a través de la pared del tubo, determinando el estado de las paredes de la tuberías.',
    image: '/especial.png',
    color: '#0A3D91',
  },

  {
    icon: CheckSquare,
    title: 'Suministro de Materiales',
    desc: 'Complementamos nuestros servicios de suministros industriales, brindando a nuestros clientes soluciones integrales para sus operaciones. Nuestro enfoque está en garantizar la calidad, disponibilidad y eficiencia en cada entrega, respaldados por una atención personalizada y un compromiso constante con la satisfacción del cliente.',
    image: '/suministros.png',
    color: '#0A3D91',
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        {/* Icon badge */}
        <div
          className="absolute top-4 left-4 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
          style={{ backgroundColor: service.color }}
        >
          <service.icon size={20} className="text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-dark text-lg mb-3 group-hover:text-primary transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-gray-500 font-body text-sm leading-relaxed flex-1 mb-4">
          {service.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="servicios" className="py-24" style={{ backgroundColor: '#F8FAFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label"
          >
            Lo que hacemos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-dark text-4xl lg:text-5xl mb-4"
          >
            Nuestros <span className="gradient-text">Servicios</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-body max-w-2xl mx-auto text-lg"
          >
            Quality Inspection ofrece una amplia gama de servicios enfocados en la aplicación de ensayos no destructivos:

            Insp. Visual (VT),
            Tintas Penetrantes (PT),
            Ultrasonido (UT),
            Partículas Magnéticas,
            Fluorescentes (MT),
            Electromagnética (EMI),
            Fuga De Flujo Magnético (MFL)
          </motion.p>
          <div className="section-divider" />
        </div>

        {/* Service cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 mb-6 font-body">
            ¿Necesita un servicio especializado? Estamos listos para ayudarle.
          </p>
          <button
            onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary inline-flex items-center gap-2"
          >
            Solicitar cotización <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
