import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const clients = [{ name: 'Baker Hughes', logo: '/baker.png' }, { name: 'Perenco', logo: '/perenco.png' }, { name: 'Nabors', logo: '/nabors.png' }, { name: 'Ecopetrol', logo: '/ecopetrol.png' }, { name: 'Canacol Energy', logo: '/canacol.png' }, { name: 'TecnoSupply', logo: '/tecna.png' }, { name: 'Independence', logo: '/independence.png' }, { name: 'Petroleum Services Group', logo: '/psg.png' }, { name: 'Pyramid Optimization', logo: '/pyramid.png' }];

function ClientLogo({ client }) { return (<div className="flex-shrink-0 mx-8 flex flex-col items-center gap-3 group cursor-default"> <div className="w-24 h-24 rounded-2xl bg-white shadow-md flex items-center justify-center transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 border border-gray-100 p-3"> <img src={client.logo} alt={client.name} className="w-full h-full object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100" /> </div> <span className="text-xs font-body font-medium text-gray-500 text-center max-w-[100px] leading-tight group-hover:text-primary transition-colors duration-300"> {client.name} </span> </div>) }

export default function Clients() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  // Double the array for seamless loop
  const doubled = [...clients, ...clients];

  return (
    <section id="clientes" className="py-24" style={{ backgroundColor: '#F8FAFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label"
          >
            Nuestros clientes
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-dark text-4xl lg:text-5xl mb-4"
          >
            Empresas que <span className="gradient-text">confían</span> en nosotros
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-body max-w-2xl mx-auto"
          >
            Empresas líderes del sector hidrocarburos e industrial confían en nuestros servicios para
            garantizar la calidad e integridad de sus operaciones.
          </motion.p>
          <div className="section-divider" />
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden py-4">
          {/* Gradient masks */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#F8FAFF] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#F8FAFF] to-transparent pointer-events-none" />

          <div className="flex marquee-track">
            {doubled.map((client,i)=>( <ClientLogo key={`${client.name}-${i}`} client={client} /> ))}
          </div>
        </div>

        {/* Trust section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid sm:grid-cols-3 gap-6"
        >
          {[
            { num: '+50', label: 'Clientes Activos', desc: 'Empresas del sector energético e industrial' },
            { num: '+9', label: 'Años de Trayectoria', desc: 'Construyendo relaciones de largo plazo' },
            { num: '100%', label: 'Satisfacción', desc: 'Compromiso total con nuestros clientes' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 card-hover"
            >
              <div className="text-4xl font-heading font-bold text-primary mb-2">{stat.num}</div>
              <div className="font-heading font-semibold text-dark text-sm mb-1">{stat.label}</div>
              <div className="text-gray-400 text-xs font-body">{stat.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
