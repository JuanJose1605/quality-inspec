import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Target, Eye, Award, Users, Shield, Star, Zap, Globe } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const values = [
  { icon: Shield, label: 'Integridad', desc: 'Actuamos con honestidad y transparencia en cada proyecto.' },
  { icon: Star, label: 'Excelencia', desc: 'Buscamos superar las expectativas en cada servicio prestado.' },
  { icon: Users, label: 'Trabajo en equipo', desc: 'Colaboramos para lograr los mejores resultados.' },
  { icon: Zap, label: 'Innovación', desc: 'Adoptamos tecnologías de vanguardia en inspección.' },
  { icon: Globe, label: 'Responsabilidad', desc: 'Comprometidos con el medio ambiente y la sociedad.' },
  { icon: Award, label: 'Calidad', desc: 'Certificados bajo estándares internacionales ISO.' },
];

function SectionCard({ icon: Icon, title, text, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={fadeUp}
      transition={{ delay }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover"
    >
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
        <Icon size={24} className="text-primary" />
      </div>
      <h3 className="font-heading font-bold text-dark text-xl mb-3">{title}</h3>
      <p className="text-gray-600 font-body leading-relaxed text-sm">{text}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="quienes-somos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            variants={fadeUp}
            className="section-label"
          >
            Nuestra empresa
          </motion.p>
          <motion.h2
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-dark text-4xl lg:text-5xl mb-4"
          >
            Quiénes <span className="gradient-text">Somos</span>
          </motion.h2>
          <div className="section-divider" />
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="/nosotros.png"
                alt="Quality Inspection equipo"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-secondary text-white rounded-2xl p-6 shadow-xl"
            >
              <div className="text-3xl font-heading font-bold">2016</div>
              <div className="text-sm font-body opacity-90">Año de fundación</div>
            </motion.div>
            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-4 -left-4 bg-primary text-white rounded-2xl p-4 shadow-xl"
            >
              <div className="text-2xl font-heading font-bold">+9</div>
              <div className="text-xs font-body opacity-90">Años de<br/>experiencia</div>
            </motion.div>
          </motion.div>

          {/* Text content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-600 font-body leading-relaxed text-lg mb-6"
            >
              <strong className="text-dark">Quality Inspection S.A.S.</strong> fue fundada el{' '}
              <strong className="text-primary">25 de febrero de 2016</strong> con la misión de ofrecer servicios
              especializados de inspección, ensayos no destructivos y control de calidad para el sector
              hidrocarburos e industrial en Colombia.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-600 font-body leading-relaxed mb-8"
            >
              Contamos con personal altamente capacitado y certificado internacionalmente, que aplica
              metodologías de vanguardia para garantizar la integridad, seguridad y confiabilidad de los
              activos industriales de nuestros clientes.
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-4">
              <SectionCard
                icon={Target}
                title="Misión"
                text="Brindar servicios de inspección y aseguramiento de calidad con los más altos estándares técnicos, contribuyendo a la seguridad y confiabilidad operacional de nuestros clientes."
                delay={0.2}
              />
              <SectionCard
                icon={Eye}
                title="Visión"
                text="Ser reconocidos como la empresa líder en inspección industrial y control de calidad en Colombia, expandiendo nuestra presencia a nivel latinoamericano."
                delay={0.3}
              />
            </div>
          </div>
        </div>

        {/* Values */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-dark text-2xl text-center mb-10"
          >
            Nuestros Valores
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 p-5 rounded-xl bg-light hover:bg-blue-50 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-primary transition-colors duration-300 flex-shrink-0">
                  <v.icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-dark text-sm mb-1">{v.label}</div>
                  <div className="text-gray-500 text-xs font-body leading-relaxed">{v.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
