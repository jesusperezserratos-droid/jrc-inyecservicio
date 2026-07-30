import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, ChevronRight, MessageSquare, Facebook, FileText } from 'lucide-react';

// Assets
import logoImg from '@assets/logo_del_lugar_1785386372537.jpeg';
import img01 from '@assets/Servicios_y_Calibración_de_Inyectores_1785386372536.jpg';
import img02 from '@/assets/service_02.jpg';
import img03 from '@assets/Afinación_Mayor_y_Menor_1785386372536.jpg';
import img04 from '@assets/Limpieza_del_Cuerpo_de_Aceleración_1785386372536.jpg';
import img05 from '@/assets/service_05.jpg';
import img06 from '@assets/Cambio_de_Aceite_y_Filtros_1785386372535.jpg';
import img07 from '@/assets/service_07.jpg';
import img08 from '@assets/Cambio_de_Balatas_y_Frenos_1785386372535.jpg';
import img09 from '@assets/Cambio_de_Bandas_de_Accesorios_y_Distribución_1785386372533.jpg';

// ENLACES DIRECTOS
const WHATSAPP_URL = "https://wa.me/523122442414?text=Hola,%20vi%20su%20cat%C3%A1logo%20de%20servicios%20mec%C3%A1nicos%20y%20me%20interesa%20cotizar%20una%20reparaci%C3%B3n.";
const FACEBOOK_URL = "https://www.facebook.com/MXJRC/?locale=es_LA";
const CATALOGO_VIEJO_URL = "https://servicio-inyectores.wixsite.com/jrc-inyecservicio";
const MAPS_URL = "https://share.google/ADoducvMT9PnbvWl8a";

const SERVICES = [
  {
    id: "01",
    title: "Laboratorio y Servicio de Inyectores",
    description: "Limpieza por ultrasonido, diagnóstico por banco, prueba de pulverización y cambio de microfiltros.",
    image: img01
  },
  {
    id: "02",
    title: "Calibración y Revisión de Fallas en Inyectores",
    description: "Diagnóstico especializado de goteo, flujo disparejo y reemplazo de refacciones/O-rings.",
    image: img02
  },
  {
    id: "03",
    title: "Afinación Mayor",
    description: "Mantenimiento integral para recuperar el rendimiento y la eficiencia del motor.",
    image: img03
  },
  {
    id: "04",
    title: "Limpieza del Cuerpo de Aceleración",
    description: "Eliminación de carbón y mugre para un arranque suave y aceleración estable.",
    image: img04
  },
  {
    id: "05",
    title: "Reprogramación del Cuerpo de Aceleración",
    description: "Ajuste electrónico de parámetros de aceleración para calibración exacta tras la limpieza.",
    image: img05
  },
  {
    id: "06",
    title: "Cambio de Aceite y Filtros",
    description: "Servicio esencial con insumos de alta calidad para proteger la vida útil del motor.",
    image: img06
  },
  {
    id: "07",
    title: "Diagnóstico por Escáner",
    description: "Lectura e interpretación de códigos de falla antes de cambiar piezas.",
    image: img07
  },
  {
    id: "08",
    title: "Mantenimiento de Frenos y Balatas",
    description: "Inspección y cambio de balatas para un frenado seguro y preciso.",
    image: img08
  },
  {
    id: "09",
    title: "Servicio de Bandas y Enfriamiento",
    description: "Cambio de bandas de accesorios, revisión de líquido de frenos y reemplazo de anticongelante.",
    image: img09
  }
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground font-sans relative">
      {/* 1. Header/Nav */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled 
            ? 'bg-background/90 backdrop-blur-md border-border py-3 shadow-lg' 
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="JRC INYECSERVICIO Logo" 
              className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-primary"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl md:text-2xl leading-none text-foreground">JRC</span>
              <span className="font-display font-bold text-sm md:text-md text-secondary leading-none">INYECSERVICIO</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Facebook en Header */}
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors p-2">
              <Facebook className="w-5 h-5" />
            </a>

            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-5 py-2.5 rounded-none font-display font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(37,211,102,0.35)] hover:shadow-[0_0_25px_rgba(37,211,102,0.55)]"
            >
              <MessageSquare className="w-4 h-4" />
              Agendar Cita
            </a>
          </div>
        </div>
      </header>

      {/* 2. Hero */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 flex flex-col items-center justify-center min-h-[80vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1920&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 select-none pointer-events-none"
        />
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(180deg, rgba(10,10,14,0.80) 0%, rgba(10,10,14,0.65) 40%, rgba(10,10,14,0.82) 100%)',
          }}
        />
        <div className="absolute inset-0 z-0 mix-blend-multiply" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 30%, rgba(29,78,216,0.30) 0%, transparent 70%)' }} />

        <div className="container mx-auto z-10 text-center flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold uppercase tracking-tighter mb-4"
          >
            JRC <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/70">INYEC</span>SERVICIO
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-2xl text-accent-foreground/80 font-light max-w-2xl mb-10"
          >
            Laboratorio Especializado en Inyectores y Mantenimiento Automotriz
          </motion.p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <motion.a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group relative inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 font-display font-bold text-lg uppercase tracking-widest overflow-hidden transition-colors duration-300 shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:shadow-[0_0_40px_rgba(37,211,102,0.6)]"
            >
              <MessageSquare className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Agenda tu cita ahora</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            {/* Botón para ver el Sitio/Catálogo Anterior */}
            <motion.a 
              href={CATALOGO_VIEJO_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="inline-flex items-center gap-2 border border-border hover:border-primary bg-background/50 hover:bg-background text-foreground px-6 py-4 font-display font-bold text-sm uppercase tracking-widest transition-all duration-300 backdrop-blur-sm"
            >
              <FileText className="w-4 h-4 text-primary" />
              <span>Ver Sitio Anterior</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 3. Services Catalog */}
      <section className="py-20 relative border-t border-border" style={{ background: 'linear-gradient(180deg, hsl(224 20% 8%) 0%, hsl(240 6% 6%) 40%, hsl(224 15% 7%) 100%)' }}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 md:mb-24">
            <h2 className="text-sm font-mono text-primary uppercase tracking-[0.3em] mb-2">Catálogo de</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold uppercase">Servicios</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-background border border-border overflow-hidden flex flex-col relative card-glow transition-all duration-300 hover:border-primary/50"
              >
                <div className="absolute top-4 right-4 text-7xl font-display font-bold text-white/[0.03] z-0 pointer-events-none group-hover:text-primary/[0.05] transition-colors duration-500">
                  {service.id}
                </div>

                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 z-10 mix-blend-overlay" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute top-0 left-0 bg-primary px-3 py-1 z-20">
                    <span className="font-mono text-sm font-bold text-white">{service.id}</span>
                  </div>
                </div>
                
                <div className="p-6 md:p-8 flex flex-col flex-grow z-10 relative">
                  <h4 className="text-xl md:text-2xl font-display font-bold uppercase leading-tight mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-grow">
                    {service.description}
                  </p>
                  
                  <a 
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white text-xs font-display font-bold uppercase tracking-wider px-4 py-2.5 transition-all duration-300 mt-auto shadow-[0_0_12px_rgba(37,211,102,0.25)] hover:shadow-[0_0_20px_rgba(37,211,102,0.45)] hover:scale-[1.02]"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Cotizar por WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Contact / Footer */}
      <footer className="bg-background py-16 border-t border-border relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            
            <div className="flex items-center gap-4">
              <img 
                src={logoImg} 
                alt="JRC Logo" 
                className="h-16 w-16 rounded-full border-2 border-border"
              />
              <div>
                <h2 className="font-display font-bold text-2xl uppercase">JRC Inyecservicio</h2>
                <p className="text-muted-foreground font-mono text-xs uppercase tracking-widest mt-1">Precisión Automotriz</p>
                
                {/* Redes Sociales en Pie de Página */}
                <div className="flex items-center gap-3 mt-3">
                  <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="p-2 bg-border/40 hover:bg-primary hover:text-white rounded-full transition-all text-foreground" title="Facebook">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href={CATALOGO_VIEJO_URL} target="_blank" rel="noopener noreferrer" className="p-2 bg-border/40 hover:bg-primary hover:text-white rounded-full transition-all text-foreground" title="Sitio Anterior">
                    <FileText className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground mb-1 uppercase font-display tracking-wider">Ubicación</p>
                  <p className="text-muted-foreground">Emilio Carranza 465</p>
                  <p className="text-muted-foreground">Centro, 28000 Colima, Col.</p>
                  <a 
                    href={MAPS_URL} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-primary hover:underline mt-1 inline-block font-bold text-xs"
                  >
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground mb-1 uppercase font-display tracking-wider">Contacto</p>
                  <p className="text-muted-foreground">Tel: 312 244 2414</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline mt-2 inline-block font-bold">
                    Enviar WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
          </div>
          
          <div className="mt-16 pt-8 border-t border-border text-center text-xs text-muted-foreground font-mono uppercase tracking-widest">
            &copy; {new Date().getFullYear()} JRC INYECSERVICIO. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.6)] hover:-translate-y-1 transition-all duration-300"
        aria-label="Contactar por WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.a>
    </div>
  );
}