import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle, Building2 } from 'lucide-react';
import * as emailjs from '@emailjs/browser';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Base Neiva',
    value: 'Calle 6 #7 - 275 Zona Ind. Palermo',
  },
  {
    icon: MapPin,
    label: 'Base Yopal',
    value: 'Carrera 24 # 34-04',
  },
  {
    icon: MapPin,
    label: 'Base Union-Sucre',
    value: 'kr12 # 14b-28',
  },
  {
    icon: MapPin,
    label: 'Oficina Gerencial',
    value: 'Calle 4 # 5-36 Fortalecilllas - Huila',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+57 313 429 2427',
    href: 'tel:+573134292427',
  },
  {
    icon: Mail,
    label: 'Correo',
    value: 'gerencia@qualityinspec.com',
    href: 'mailto:gerencia@qualityinspec.com',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ nombre: '', correo: '', empresa: '', telefono: '', mensaje: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await emailjs.send(
        import.meta.env.VITE_EMAIL_SERVICE,
        import.meta.env.VITE_EMAIL_TEMPLATE,
        {
          nombre: form.nombre,
          correo: form.correo,
          empresa: form.empresa,
          telefono: form.telefono,
          mensaje: form.mensaje,
        },
        import.meta.env.VITE_EMAIL_PUBLIC
      );

      setSent(true);

      setForm({
        nombre: '',
        correo: '',
        empresa: '',
        telefono: '',
        mensaje: '',
      });

    } catch (error) {
      console.error('Error EmailJS:', error);

      alert(
        'Ocurrió un error enviando el mensaje.'
      );

    } finally {
      setLoading(false);
    }
  };


  return (
    <section id="contacto" className="py-24" style={{ backgroundColor: '#F8FAFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16" ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label"
          >
            Trabajemos juntos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-dark text-4xl lg:text-5xl mb-4"
          >
            Contáctenos
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-500 font-body max-w-xl mx-auto"
          >
            Estamos disponibles para atender sus requerimientos de inspección y control de calidad.
          </motion.p>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Info + Map */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4 mb-8"
            >
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
                >
                  <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <info.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-body mb-0.5">{info.label}</div>
                    {info.href ? (
                      <a href={info.href} className="text-dark font-medium font-body hover:text-primary transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <div className="text-dark font-medium font-body">{info.value}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl overflow-hidden shadow-md border border-gray-100 h-64"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d255012.7302417021!2d-75.39599891517203!3d2.9380351319074105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sCalle%206%20%237%20-%20275%20Zona%20Ind.%20Palermo!5e0!3m2!1ses-419!2sco!4v1779861243904!5m2!1ses-419!2sco"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Quality Inspection"
              />
            </motion.div>
          </div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} className="text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-dark text-2xl mb-3">¡Mensaje enviado!</h3>
                <p className="text-gray-500 font-body">
                  Gracias por contactarnos. Nos comunicaremos con usted a la brevedad posible.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 btn-primary"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="font-heading font-bold text-dark text-xl mb-6">
                  Solicite información
                </h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Nombre *</label>
                      <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Su nombre"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Correo *</label>
                      <input
                        type="email"
                        name="correo"
                        value={form.correo}
                        onChange={handleChange}
                        required
                        placeholder="correo@empresa.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Empresa</label>
                      <input
                        type="text"
                        name="empresa"
                        value={form.empresa}
                        onChange={handleChange}
                        placeholder="Nombre de la empresa"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1.5">Teléfono</label>
                      <input
                        type="tel"
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder="+57 300 000 0000"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1.5">Mensaje *</label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Describa su requerimiento o consulta..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-dark text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={18} /> Enviar mensaje
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
