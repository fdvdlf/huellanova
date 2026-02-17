import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Layers,
  Target,
  ShieldCheck,
  TrendingUp,
  Briefcase,
  Users,
  ArrowRight,
  Maximize2,
  Minimize2,
} from 'lucide-react';

// --- UTILS & HOOKS ---

// Hook para seguir el mouse (Efecto Spotlight)
const useMousePosition = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = ({ clientX, clientY }) => {
      mouseX.set(clientX);
      mouseY.set(clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return { mouseX, mouseY };
};

// --- DESIGN TOKENS ---

const THEMES = {
  routeA: {
    id: 'A',
    name: 'Ruta A: Modern Corp',
    fontHeading: 'font-inter tracking-tighter',
    fontBody: 'font-inter',
    label: 'Moderno / Directo',
  },
  routeB: {
    id: 'B',
    name: 'Ruta B: Consultora Premium',
    fontHeading: 'font-serif tracking-tight', // IBM Plex Serif
    fontBody: 'font-sans', // IBM Plex Sans
    label: 'Editorial / Estratégico',
  },
};

// Animación Variants para Stagger (Cascada)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Nueva variante específica para la línea que se dibuja
const lineDrawVariant = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    originX: 0,
    transition: { duration: 1.2, ease: 'circOut', delay: 0.5 },
  },
};

// --- COMPONENTS ---

const HeaderLogo = ({ isDark }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`text-xs tracking-[0.2em] font-bold uppercase ${isDark ? 'text-white/80' : 'text-[#151116]/60'}`}>
        HuellaNova Branding S.A.C.
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center px-4 py-2 rounded-full border backdrop-blur-sm ${
        isDark ? 'bg-white/10 border-white/20' : 'bg-[#151116] border-[#151116]'
      }`}
    >
      <img
        src="/branding/huellanova-logo-white.png"
        alt="HuellaNova"
        className="h-5 w-auto object-contain"
        onError={() => setHasError(true)}
      />
    </div>
  );
};

// 1. Slide Shell (Layout Base con Textura, Spotlight y Atmósfera Dinámica)
const SlideShell = ({ children, theme, currentSlide, totalSlides, isDark = false }) => {
  const { mouseX, mouseY } = useMousePosition();

  // Spotlight interactivo
  const spotlightStyle = useMotionTemplate`radial-gradient(
    600px circle at ${mouseX}px ${mouseY}px,
    rgba(255, 255, 255, 0.1),
    transparent 80%
  )`;

  return (
    <div
      className={`w-full h-screen overflow-hidden relative flex flex-col transition-colors duration-700 ease-in-out ${isDark ? 'bg-[#030392] text-white' : 'bg-[#F3F4F6] text-[#151116]'}`}
    >
      {/* 0. Texture Overlay (Grain) - Siempre presente para tactilidad */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none z-[1] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 1. Dynamic Atmosphere Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {isDark ? (
          <>
            {/* Base Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#030392] to-[#000030]" />

            {/* Drifting Orb 1 (Top Left - Cyanish) */}
            <motion.div
              animate={{
                x: [0, 50, 0],
                y: [0, -30, 0],
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[#55B2EF] rounded-full blur-[140px] mix-blend-screen"
            />

            {/* Drifting Orb 2 (Bottom Right - Deep Navy) */}
            <motion.div
              animate={{
                x: [0, -40, 0],
                y: [0, 40, 0],
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-[#101090] rounded-full blur-[180px] mix-blend-color-dodge"
            />

            {/* Interactive Spotlight */}
            <motion.div className="absolute inset-0 z-0" style={{ background: spotlightStyle }} />
          </>
        ) : (
          <>
            {/* Light Mode Base */}
            <div className="absolute inset-0 bg-[#F3F4F6]" />

            {/* Subtle Breathing Light Gradient */}
            <motion.div
              animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white via-transparent to-transparent"
            />

            {/* Ghostly Blue Air (Very subtle) */}
            <motion.div
              animate={{ x: [-20, 20, -20], y: [-20, 20, -20] }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-[#55B2EF] rounded-full blur-[120px] opacity-[0.06]"
            />

            {/* Bottom Left Movement */}
            <motion.div
              animate={{ x: [20, -20, 20], opacity: [0.03, 0.06, 0.03] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#030392] rounded-full blur-[150px] opacity-[0.03]"
            />
          </>
        )}
      </div>

      {/* Header */}
      <header className="relative z-10 w-full px-16 py-10 flex justify-between items-center">
        {currentSlide === 0 ? <div className="h-5 w-[180px]" aria-hidden="true" /> : <HeaderLogo isDark={isDark} />}
        <div className={`text-[10px] tracking-wider uppercase ${isDark ? 'text-white/50' : 'text-[#151116]/40'}`}>
          Directorio Cosecha Andina
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow px-16 flex flex-col justify-center max-w-[1400px] mx-auto w-full">{children}</main>

      {/* Footer / Progress */}
      <footer className="relative z-10 w-full px-16 py-10 flex justify-between items-end">
        <div className="flex gap-1.5">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <motion.div
              key={idx}
              initial={false}
              animate={{
                width: idx === currentSlide ? 48 : 6,
                backgroundColor: idx === currentSlide ? '#55B2EF' : isDark ? '#FFFFFF' : '#000000',
                opacity: idx === currentSlide ? 1 : 0.2,
              }}
              className="h-1 rounded-full"
            />
          ))}
        </div>
        <div className={`text-[10px] tracking-widest opacity-40 ${theme.fontBody} ${isDark ? 'text-white' : 'text-black'}`}>
          {String(currentSlide + 1).padStart(2, '0')} — {String(totalSlides).padStart(2, '0')}
        </div>
      </footer>
    </div>
  );
};

// 2. Typography & Layout Components
const Title = ({ children, theme, isDark, className = '' }) => (
  <motion.h1
    variants={itemVariants}
    className={`${theme.fontHeading} text-5xl md:text-7xl font-bold mb-6 leading-[1.05] ${className} ${isDark ? 'text-white' : 'text-[#151116]'}`}
  >
    {children}
  </motion.h1>
);

const Subtitle = ({ children, theme, isDark, className = '' }) => (
  <motion.h2
    variants={itemVariants}
    className={`${theme.fontBody} text-xl md:text-2xl font-light mb-10 max-w-3xl leading-relaxed ${className} ${isDark ? 'text-gray-300' : 'text-[#5A6069]'}`}
  >
    {children}
  </motion.h2>
);

const AccentLine = () => <motion.div variants={itemVariants} className="w-20 h-1 bg-[#55B2EF] mb-10" />;

// 3. Reusable Modules
const Card = ({ title, icon: Icon, children, theme }) => (
  <div className="bg-white p-10 h-full flex flex-col border border-gray-100 hover:border-[#55B2EF]/30 hover:shadow-xl transition-all duration-500 group relative overflow-hidden rounded-sm">
    <div className="absolute top-0 left-0 w-1 h-0 bg-[#55B2EF] group-hover:h-full transition-all duration-500" />
    <div className="mb-6 text-[#55B2EF] group-hover:scale-110 transition-transform duration-500 origin-left">
      <Icon size={36} strokeWidth={1.2} />
    </div>
    <h3 className={`${theme.fontHeading} text-xl font-bold text-[#030392] mb-4`}>{title}</h3>
    <p className={`${theme.fontBody} text-sm leading-7 text-gray-600`}>{children}</p>
  </div>
);

// --- SLIDES ---

const CoverLogo = () => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
        <span className="text-white text-sm tracking-[0.2em] uppercase font-semibold">HuellaNova</span>
      </div>
    );
  }

  return (
    <img
      src="/branding/huellanova-logo-white.png"
      alt="Logo de HuellaNova"
      className="h-14 w-auto object-contain drop-shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
      onError={() => setHasError(true)}
    />
  );
};

const SlideCover = ({ theme }) => (
  <motion.div className="h-full flex flex-col justify-center pl-10" variants={containerVariants} initial="hidden" animate="visible">
    <motion.div variants={itemVariants} className="mb-8">
      <CoverLogo />
    </motion.div>
    <motion.div variants={itemVariants} className="text-[#55B2EF] font-bold tracking-[0.2em] uppercase mb-6 text-xs">
      Presentación Corporativa
    </motion.div>
    <Title theme={theme} isDark>
      Estructura.<br />Coherencia.<br />Posicionamiento.
    </Title>
    {/* Animación de línea que dibuja */}
    <motion.div variants={lineDrawVariant} className="w-32 h-1 bg-[#55B2EF] mt-8 mb-10" />
    <motion.p variants={itemVariants} className={`${theme.fontBody} text-white/80 text-lg md:text-xl max-w-xl font-light leading-relaxed`}>
      Una propuesta estratégica para consolidar el valor de Cosecha Andina en el mercado global.
    </motion.p>
  </motion.div>
);

const SlideContext = ({ theme }) => (
  <motion.div
    className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center h-full"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
    <div>
      <AccentLine />
      <Title theme={theme} isDark={false}>
        El Fenómeno del Crecimiento
      </Title>
      <Subtitle theme={theme} isDark={false}>
        Detectamos un patrón común en empresas con un producto sólido como Cosecha Andina.
      </Subtitle>
    </div>
    <div className="space-y-6">
      {[
        'La calidad del producto supera la calidad percibida de la marca.',
        'La comunicación se fragmenta al escalar a nuevos mercados.',
        'El valor intangible (reputación) no crece a la par de la facturación.',
      ].map((item, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          className="flex items-start gap-5 p-6 bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="mt-2 min-w-[6px] h-[6px] rounded-full bg-[#55B2EF]" />
          <p className={`${theme.fontBody} text-[#151116] text-lg font-medium`}>{item}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const SlideRisk = ({ theme }) => (
  <motion.div className="flex flex-col h-full justify-center" variants={containerVariants} initial="hidden" animate="visible">
    <div className="mb-16">
      <Title theme={theme} isDark={false}>
        El Costo de no Estructurar
      </Title>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          title: 'Dilución de Mensaje',
          desc: 'El cliente recibe propuestas de valor contradictorias según el canal, generando confusión.',
          icon: Layers,
        },
        {
          title: 'Guerra de Precios',
          desc: 'Sin una marca fuerte, el único diferencial termina siendo bajar el margen para competir.',
          icon: TrendingUp,
        },
        {
          title: 'Fricción Comercial',
          desc: "El equipo de ventas debe invertir tiempo explicando 'quiénes somos' desde cero en cada reunión.",
          icon: Users,
        },
      ].map((card, i) => (
        <motion.div key={i} variants={itemVariants} className="h-full">
          <Card title={card.title} icon={card.icon} theme={theme}>
            {card.desc}
          </Card>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const SlideEndToEnd = ({ theme }) => (
  <motion.div className="flex flex-col h-full justify-center" variants={containerVariants} initial="hidden" animate="visible">
    <div className="mb-8">
      <Title theme={theme} isDark={false}>
        Nuestro Enfoque End-to-End
      </Title>
      <Subtitle theme={theme} isDark={false} className="mb-4">
        No somos una agencia creativa tradicional. Somos consultores que ejecutan.
      </Subtitle>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gray-200 shadow-sm bg-white/50 backdrop-blur-sm">
      {[
        {
          step: '01',
          title: 'Arquitectura',
          desc: 'Definición del modelo de marca, jerarquía de portafolio y propuesta de valor central.',
        },
        {
          step: '02',
          title: 'Traducción',
          desc: 'Identidad visual y verbal. Convertir la estrategia en activos tangibles y premium.',
        },
        {
          step: '03',
          title: 'Implementación',
          desc: 'Despliegue en puntos de contacto clave. Web, deck comercial y cultura interna.',
        },
      ].map((item, i) => (
        <motion.div
          key={i}
          variants={itemVariants}
          className="p-12 border-r border-gray-200 bg-white hover:bg-gray-50 transition-colors group relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-[#030392] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          <span className="text-7xl font-bold text-gray-100 mb-6 block font-sans tracking-tighter">{item.step}</span>
          <h3 className={`${theme.fontHeading} text-2xl font-bold text-[#030392] mb-4`}>{item.title}</h3>
          <p className={`${theme.fontBody} text-gray-600 leading-relaxed`}>{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const SlideModel = ({ theme }) => {
  const steps = [
    { title: 'Arquitectura Estratégica', subs: ['Diagnóstico profundo', 'Territorio y propuesta de valor'] },
    { title: 'Construcción de Identidad', subs: ['Sistema visual y verbal', 'Narrativa estructurada'] },
    { title: 'Activación en Mercado', subs: ['Ecosistema digital', 'Experiencia coherente'] },
    { title: 'Optimización', subs: ['Claridad en percepción', 'Incremento de valor percibido'] },
    { title: 'Escalabilidad y Gobierno', subs: ['Consistencia estratégica', 'Crecimiento sostenible'] },
  ];

  return (
    <motion.div className="flex flex-col justify-center h-full" variants={containerVariants} initial="hidden" animate="visible">
      <div className="mb-16">
        <AccentLine />
        <Title theme={theme} isDark={false} className="tracking-tight max-w-4xl">
          Modelo End-to-End de Construcción y Expansión
        </Title>
      </div>

      <motion.div
        variants={itemVariants}
        className="relative border border-gray-200 rounded-lg p-12 bg-white/90 backdrop-blur-sm shadow-lg shadow-gray-100/50"
      >
        <div className="absolute -top-3 left-10 px-4 bg-white border border-gray-200 text-[10px] font-bold text-[#030392] tracking-widest uppercase shadow-sm">
          Sistema Integral HuellaNova
        </div>

        {/* Connecting Line */}
        <div className="absolute top-[84px] left-[10%] right-[10%] h-[1px] bg-[#55B2EF] opacity-40 -z-10" />

        <div className="grid grid-cols-5 gap-8">
          {steps.map((step, i) => (
            <motion.div key={i} variants={itemVariants} className="flex flex-col items-center text-center z-10 group">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-8 text-sm font-bold bg-white border border-[#030392] text-[#030392] shadow-sm group-hover:bg-[#030392] group-hover:text-white transition-all duration-300 group-hover:scale-110">
                {i + 1}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className={`${theme.fontBody} text-lg font-semibold text-[#030392] leading-tight`}>{step.title}</h3>
                <div className="flex flex-col gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                  {step.subs.map((sub, j) => (
                    <span key={j} className={`${theme.fontBody} text-xs text-[#151116] leading-snug`}>
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const SlideComparison = ({ theme }) => (
  <motion.div className="grid grid-cols-2 h-full" variants={containerVariants} initial="hidden" animate="visible">
    {/* Side A */}
    <motion.div
      variants={itemVariants}
      className="bg-[#F8F9FA]/90 backdrop-blur-sm p-16 flex flex-col justify-center border-r border-gray-200 relative overflow-hidden"
    >
      <div className="absolute top-8 left-8 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Estado Actual</div>
      <h3 className={`${theme.fontHeading} text-4xl text-gray-400 font-bold mb-8`}>Transaccional</h3>
      <ul className="space-y-6">
        {[
          'Foco en características funcionales',
          'Identidad visual inconsistente',
          'Precio como principal driver',
        ].map((item) => (
          <li key={item} className="flex items-center text-gray-500">
            <span className="w-1.5 h-1.5 border border-gray-400 rounded-full mr-4" />
            <span className={`${theme.fontBody} text-lg`}>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>

    {/* Side B */}
    <motion.div variants={itemVariants} className="bg-white p-16 flex flex-col justify-center relative overflow-hidden shadow-2xl z-10">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#55B2EF]" />
      <div className="absolute top-8 left-8 text-[10px] font-bold text-[#55B2EF] uppercase tracking-widest">Objetivo</div>
      <h3 className={`${theme.fontHeading} text-4xl text-[#030392] font-bold mb-8`}>Relacional & Premium</h3>
      <ul className="space-y-6">
        {[
          'Foco en propuesta de valor y confianza',
          'Sistema visual monolítico y coherente',
          'Marca como driver de preferencia',
        ].map((item) => (
          <li key={item} className="flex items-center text-[#151116] font-medium">
            <ShieldCheck size={24} className="text-[#55B2EF] mr-4" />
            <span className={`${theme.fontBody} text-lg`}>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  </motion.div>
);

const TEAM_MEMBERS = [
  {
    role: 'Director de Estrategia',
    focus: 'María del Pilar Díaz',
    image: '/team/director-estrategia.jpg',
    alt: 'Director de Estrategia',
  },
  {
    role: 'Director Creativo',
    focus: 'Fernando Jesús Del Valle De La Flor',
    image: '/team/director-creativo.jpg',
    alt: 'Director Creativo',
  },
  {
    role: 'Director de Implementación y Producto',
    focus: 'Mary Perez de los Rios',
    image: '/team/lead-implementacion.jpg',
    alt: 'Lead de Implementación',
  },
];

const TeamAvatar = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-40 h-40 mx-auto bg-gray-100 rounded-full mb-8 relative overflow-hidden shadow-inner flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-300 to-white opacity-50" />
        <Users size={48} className="relative z-10 text-gray-400" />
      </div>
    );
  }

  return (
    <div className="w-40 h-40 mx-auto bg-gray-100 rounded-full mb-8 relative overflow-hidden shadow-inner">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-[1.03]"
        loading="lazy"
        onError={() => setHasError(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/20 pointer-events-none" />
    </div>
  );
};

const SlideTeam = ({ theme }) => (
  <motion.div className="flex flex-col h-full justify-center" variants={containerVariants} initial="hidden" animate="visible">
    <Title theme={theme} isDark={false} className="text-center mb-20">
      Estructura del Equipo
    </Title>
    <div className="grid grid-cols-3 gap-12 max-w-6xl mx-auto w-full px-8">
      {TEAM_MEMBERS.map((member, i) => (
        <motion.div key={i} variants={itemVariants} className="text-center group cursor-default">
          <TeamAvatar src={member.image} alt={member.alt} />
          <h4 className={`${theme.fontHeading} text-xl font-bold text-[#030392] mb-2`}>{member.role}</h4>
          <p className={`${theme.fontBody} text-sm text-gray-500`}>{member.focus}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const SlideClosing = ({ theme }) => (
  <motion.div
    className="h-full flex flex-col justify-center items-center text-center"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >
    <motion.div variants={itemVariants}>
      <Title theme={theme} isDark>
        Hagamos que la marca
        <br />
        trabaje para el negocio.
      </Title>
    </motion.div>

    <motion.div
      variants={itemVariants}
      className="mt-16 p-10 border border-white/10 bg-white/5 backdrop-blur-md rounded-lg inline-block hover:bg-white/10 transition-colors cursor-pointer"
    >
      <p className={`${theme.fontBody} text-gray-400 text-xs uppercase tracking-[0.2em] mb-4`}>Siguiente Paso Sugerido</p>
      <div className="text-3xl text-white font-bold flex items-center gap-4">
        Diagnóstico Estratégico (Fase 1){' '}
        <ArrowRight className="text-[#55B2EF]" strokeWidth={2} />
      </div>
    </motion.div>
  </motion.div>
);

// --- MAIN APP ---

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTheme, setActiveTheme] = useState('routeB');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const theme = THEMES[activeTheme];

  const slides = [
    { component: SlideCover, isDark: true },
    { component: SlideContext, isDark: false },
    { component: SlideRisk, isDark: false },
    { component: SlideEndToEnd, isDark: false },
    { component: SlideComparison, isDark: false },
    { component: SlideModel, isDark: false },
    { component: SlideTeam, isDark: false },
    { component: SlideClosing, isDark: true },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide((prev) => prev + 1);
  };
  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide((prev) => prev - 1);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => console.log(e));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Serif:wght@400;500;600;700&family=Inter:wght@300;400;500;600;800&display=swap');
          .font-serif { font-family: 'IBM Plex Serif', serif; }
          .font-sans { font-family: 'IBM Plex Sans', sans-serif; }
          .font-inter { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <div className="relative w-full h-screen bg-black">
        <SlideShell
          theme={theme}
          currentSlide={currentSlide}
          totalSlides={slides.length}
          isDark={slides[currentSlide].isDark}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="h-full w-full"
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            >
              <CurrentSlideComponent theme={theme} />
            </motion.div>
          </AnimatePresence>
        </SlideShell>

        {/* Controls Overlay */}
        <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3 items-end group">
          <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-lg p-1.5 flex gap-1 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button onClick={toggleFullscreen} className="p-2 hover:bg-gray-100 rounded text-[#030392]" aria-label="Alternar pantalla completa">
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <div className="w-[1px] bg-gray-300 mx-1 my-1"></div>
            <button
              onClick={() => setActiveTheme('routeA')}
              className={`px-3 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${activeTheme === 'routeA' ? 'bg-[#151116] text-white' : 'text-gray-500'}`}
            >
              Ruta A
            </button>
            <button
              onClick={() => setActiveTheme('routeB')}
              className={`px-3 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${activeTheme === 'routeB' ? 'bg-[#030392] text-white' : 'text-gray-500'}`}
            >
              Ruta B
            </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="p-4 bg-white hover:scale-105 rounded-full shadow-2xl text-[#030392] disabled:opacity-50 disabled:hover:scale-100 transition-all border border-gray-100"
              aria-label="Slide anterior"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="p-4 bg-[#55B2EF] hover:bg-[#4aa3db] hover:scale-105 rounded-full shadow-xl shadow-[#55B2EF]/40 text-white disabled:opacity-50 disabled:hover:scale-100 transition-all"
              aria-label="Siguiente slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Presentation;
