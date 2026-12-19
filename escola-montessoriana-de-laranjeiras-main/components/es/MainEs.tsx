import React from 'react';
import { Outlet } from 'react-router-dom';
import { NavbarEs } from './NavbarEs';
import { trackWhatsAppClick } from '../../utils/tracking';
import { MapPin, Instagram, Mail, Phone } from 'lucide-react';
import { MapaEscola } from '../ui/MapaEscola';

const WHATSAPP_VISIT_ES =
  'https://wa.me/5521992973454?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20Escola%20Montessoriana%20de%20Laranjeiras.';

const WhatsAppIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const FloatingWhatsAppEs: React.FC = () => (
  <a
    href={WHATSAPP_VISIT_ES}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => trackWhatsAppClick('botao-flutuante')}
    className="fixed bottom-6 right-6 z-40 flex items-center gap-3 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#20bd5a] hover:shadow-xl transition-all duration-300 hover:scale-105 min-h-[56px] touch-manipulation"
    aria-label="Escríbenos por WhatsApp - Agenda tu visita"
  >
    <span className="hidden sm:inline font-semibold text-sm whitespace-nowrap">Agenda tu visita</span>
    <span className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20">
      <WhatsAppIcon size={26} />
    </span>
  </a>
);

export const MainEs: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-montessori-dark overflow-x-hidden min-w-0 w-full">
      <NavbarEs />

      <main className="flex-grow min-w-0 w-full">
        <Outlet />
      </main>

      <FloatingWhatsAppEs />

      <footer className="bg-montessori-green text-white py-12 sm:py-16 border-t border-white/10 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 min-w-0">
          <div className="space-y-4 min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl tracking-wide text-white/95 font-medium">
              Escola Montessoriana <br />
              de Laranjeiras
            </h3>
            <p className="text-amber-200/95 text-base sm:text-lg font-normal max-w-xs leading-relaxed">
              Ayudamos a cada niño a convertirse en el adulto que está llamado a ser.
            </p>
            <div className="pt-4">
              <MapaEscola titulo="Ubicación de la Escola Montessoriana de Laranjeiras" rotulo="Ver el mapa" abrir="Abrir en Google Maps" />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Escola+Montessoriana+de+Laranjeiras+Rio+de+Janeiro"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-gray-300 hover:text-yellow-400 transition-colors text-sm"
            >
              <span className="text-montessori-gold" aria-hidden="true">★★★★★</span>
              Calificación 4,9 en Google
            </a>
          </div>

          <div className="space-y-4 min-w-0">
            <h4 className="font-bold uppercase tracking-widest text-montessori-gold text-base">Contacto</h4>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+das+Laranjeiras,+540,+fundos,+Laranjeiras,+Rio+de+Janeiro+-+RJ"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start space-x-3 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <MapPin size={20} className="mt-1 shrink-0 text-yellow-400" />
              <span>Rua das Laranjeiras, 540, fundos, segundo piso<br />Laranjeiras, Río de Janeiro - RJ, 22240-006, Brasil<br />Entre Laranjeiras y Cosme Velho</span>
            </a>
            {/* Dois telefones, dois papéis. Atendimento é o WhatsApp que responde a família
                interessada (o mesmo dos botões e dos informativos); Secretaria é o administrativo.
                Rotulados aqui e no schema do index.html, para que Google e LLMs não leiam como
                duas escolas. */}
            <a
              href="https://wa.me/5521992973454?text=Hola%2C%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20Escola%20Montessoriana%20de%20Laranjeiras."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('rodape')}
              className="flex items-start space-x-3 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <WhatsAppIcon size={20} className="mt-1 text-yellow-400 shrink-0" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-gray-400">Atención (WhatsApp)</span>
                +55 (21) 99297-3454
              </span>
            </a>
            <a
              href="tel:+5521964551080"
              className="flex items-start space-x-3 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <Phone size={20} className="mt-1 text-yellow-400 shrink-0" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-gray-400">Secretaría escolar</span>
                +55 (21) 96455-1080
              </span>
            </a>
            <div className="flex items-center space-x-3 text-gray-300">
              <Mail size={20} className="text-yellow-400" />
              <span className="text-base break-all">contato@escolamontessoriana.com.br</span>
            </div>
          </div>

          <div className="space-y-4 min-w-0">
            <h4 className="font-bold uppercase tracking-widest text-montessori-gold text-base">Síguenos</h4>
            <a
              href="https://www.instagram.com/escola_montessoriana/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 text-gray-300 hover:text-yellow-400 transition-colors"
            >
              <Instagram size={20} className="text-yellow-400" />
              <span>@escola_montessoriana</span>
            </a>
            <p className="text-sm text-gray-500 mt-8">
              © {new Date().getFullYear()} Escola Montessoriana de Laranjeiras. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
