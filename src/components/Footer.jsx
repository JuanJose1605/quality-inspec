import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Share2, Rss, Link, ArrowUp } from 'lucide-react';

const services = [
  'Inspección',
  'Reparación',
  'Servicios Especiales',
  'Suministros de Materiales',
];

const socials = [
  { icon: Share2, href: '#', label: 'Facebook' },
  { icon: Rss, href: '#', label: 'Instagram' },
  { icon: Link, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="relative" style={{ backgroundColor: '#0d1b2a' }}>
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="Quality Inspection Logo" className="w-17 h-12 object-contain" />
              <div>
                <div className="text-white font-heading font-bold text-base">Quality Inspection</div>
                <div className="text-secondary text-xs font-body">S.A.S.</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm font-body leading-relaxed mb-6">
              Soluciones especializadas en inspección industrial y aseguramiento de calidad para el sector hidrocarburos e industrial desde 2016.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    onClick={(e) => { e.preventDefault(); document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="text-gray-400 text-sm font-body hover:text-secondary transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">
              Certificaciones
            </h4>
            <ul className="space-y-2.5">
              {['ISO 9001', 'ISO 14001', 'ISO 45001', 'RUC', 'CCS'].map((cert) => (
                <li key={cert}>
                  <span className="inline-flex items-center gap-2 text-gray-400 text-sm font-body">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    {cert}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm font-body">
                  Zona Industrial Palermo – Huila, Colombia
                </span>
              </li>
              <li>
                <a href="tel:+573134292427" className="flex items-center gap-3 text-gray-400 hover:text-secondary transition-colors text-sm font-body">
                  <Phone size={16} className="text-secondary flex-shrink-0" />
                  +57 313 429 2427
                </a>
              </li>
              <li>
                <a href="mailto:gerencia@qualityinspec.com" className="flex items-center gap-3 text-gray-400 hover:text-secondary transition-colors text-sm font-body break-all">
                  <Mail size={16} className="text-secondary flex-shrink-0" />
                  gerencia@qualityinspec.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs font-body text-center sm:text-left">
            © {year} Siweb Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500 font-body">
            <a href="#" className="hover:text-secondary transition-colors">Política de privacidad</a>
            <span>·</span>
            <a href="#" className="hover:text-secondary transition-colors">Términos de uso</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <motion.button
        onClick={scrollTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 w-11 h-11 bg-primary rounded-full flex items-center justify-center shadow-lg hover:bg-secondary transition-colors duration-300 z-40"
        aria-label="Volver arriba"
      >
        <ArrowUp size={20} className="text-white" />
      </motion.button>
    </footer>
  );
}
