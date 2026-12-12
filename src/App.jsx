import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Shirt,
  ExternalLink,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import {
  GoldenCrownSvg,
  WaxSealSvg,
  SatinBowSvg,
  GoldSparkle,
  LuxuryDivider,
  BurgundyLaceSvg,
  SocksIllustration,
  SlippersIllustration,
  PajamasIllustration,
  FlowersIllustration,
} from './components/LuxurySvgs';

// ============================================================================
// CONFIGURACIÓN PRINCIPAL (Fácil de personalizar)
// ============================================================================
const MUSIC_URL = '/Pretty Woman .mp3';
const LOCATION_NAME = 'Terraza Alejandra';
const LOCATION_URL = "https://www.google.com/maps/place/20%C2%B035'16.8%22N+103%C2%B016'06.6%22W/@20.5880113,-103.2710687,17z/data=!3m1!4b1!4m4!3m3!8m2!3d20.5880113!4d-103.2684938?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D";

const GIFT_ITEMS = [
  { label: 'Calcetines', Illustration: SocksIllustration },
  { label: 'Pantuflas', Illustration: SlippersIllustration },
  { label: 'Pijamas', Illustration: PajamasIllustration },
  { label: 'Flores', Illustration: FlowersIllustration },
];

// Destellos ambientales en el fondo vino tinto profundo
const BACKGROUND_SPARKLES = [
  { top: '7%', left: '8%', size: 'w-4 h-4', delay: 0, duration: 3.6 },
  { top: '12%', right: '10%', size: 'w-3.5 h-3.5', delay: 0.9, duration: 4.1 },
  { top: '28%', left: '5%', size: 'w-3 h-3', delay: 1.4, duration: 3.4 },
  { top: '34%', right: '6%', size: 'w-4 h-4', delay: 0.4, duration: 4.4 },
  { top: '62%', left: '6%', size: 'w-3.5 h-3.5', delay: 1.8, duration: 3.9 },
  { top: '70%', right: '7%', size: 'w-3 h-3', delay: 0.6, duration: 3.5 },
  { bottom: '8%', left: '12%', size: 'w-4 h-4', delay: 1.2, duration: 4.2 },
  { bottom: '10%', right: '12%', size: 'w-3.5 h-3.5', delay: 2.1, duration: 3.7 },
];

// Curva editorial suave (expo-out) para transiciones limpias y lujosas
const LUXURY_EASE = [0.16, 1, 0.3, 1];

const VIEWPORT_ONCE = { once: true, amount: 0.2 };

// Variantes framer-motion para entrada escalonada (stagger)
const cardStaggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

const itemFadeUpVariants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: LUXURY_EASE,
    },
  },
};

const scrollRevealVariants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: LUXURY_EASE,
    },
  },
};

function MusicalWavesIcon() {
  const bars = [
    { heights: ['35%', '95%', '45%'], duration: 0.75, delay: 0 },
    { heights: ['85%', '35%', '100%'], duration: 0.65, delay: 0.15 },
    { heights: ['45%', '100%', '35%'], duration: 0.8, delay: 0.25 },
    { heights: ['70%', '40%', '85%'], duration: 0.7, delay: 0.1 },
  ];

  return (
    <span className="flex items-end justify-center gap-[3px] h-4 w-4" aria-hidden="true">
      {bars.map((bar, idx) => (
        <motion.span
          key={idx}
          className="w-[2.5px] rounded-full bg-[#D4AF37]"
          animate={{ height: bar.heights }}
          transition={{
            duration: bar.duration,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: bar.delay,
          }}
        />
      ))}
    </span>
  );
}

export default function App() {
  const audioRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const tryPlayAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;
    audio.loop = true;
    audio.volume = 0.65;

    if (!audio.paused) return;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Si el navegador bloquea el autoplay sin gesto, se reintentará al primer toque
      });
    }
  }, []);

  useEffect(() => {
    // Intenta reproducir la música inmediatamente al cargar (antes de abrir la invitación)
    tryPlayAudio();

    const ensurePlaying = () => {
      if (audioRef.current?.paused) {
        tryPlayAudio();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    window.addEventListener('pointerdown', ensurePlaying, { passive: true });
    window.addEventListener('touchstart', ensurePlaying, { passive: true });
    window.addEventListener('touchend', ensurePlaying, { passive: true });
    window.addEventListener('mousedown', ensurePlaying, { passive: true });
    window.addEventListener('click', ensurePlaying, { passive: true });
    window.addEventListener('scroll', ensurePlaying, { passive: true });
    window.addEventListener('keydown', ensurePlaying);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('pointerdown', ensurePlaying);
      window.removeEventListener('touchstart', ensurePlaying);
      window.removeEventListener('touchend', ensurePlaying);
      window.removeEventListener('mousedown', ensurePlaying);
      window.removeEventListener('click', ensurePlaying);
      window.removeEventListener('scroll', ensurePlaying);
      window.removeEventListener('keydown', ensurePlaying);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [tryPlayAudio]);

  const handleOpenInvitation = () => {
    tryPlayAudio();
    setIsOpen(true);
  };

  return (
    <div className="luxury-wine-bg relative min-h-screen w-full overflow-x-hidden">
      {/* Reproductor HTML5 en bucle continuo conectado a MUSIC_URL (sin pausa) */}
      <audio
        ref={audioRef}
        src={encodeURI(MUSIC_URL)}
        autoPlay
        loop
        preload="auto"
        onLoadedData={tryPlayAudio}
        onCanPlay={tryPlayAudio}
        onPause={tryPlayAudio}
        onEnded={tryPlayAudio}
      />

      {/* Destellos dorados ambientales continuos en el fondo vino tinto */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        {BACKGROUND_SPARKLES.map((sp, i) => (
          <motion.div
            key={i}
            className={`absolute ${sp.size}`}
            style={{
              top: sp.top,
              bottom: sp.bottom,
              left: sp.left,
              right: sp.right,
            }}
            animate={{
              opacity: [0.22, 0.95, 0.25],
              scale: [0.85, 1.2, 0.85],
              y: [0, -7, 0],
            }}
            transition={{
              duration: sp.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: sp.delay,
            }}
          >
            <GoldSparkle className="w-full h-full" />
          </motion.div>
        ))}
      </div>

      {/* Indicador musical flotante en esquina superior derecha (nunca pausa, activa el audio al tocar si el navegador lo bloqueó) */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: -12, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={tryPlayAudio}
        aria-label="Música de fondo activa"
        className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#3B060A]/90 px-3.5 py-2 text-[#D4AF37] shadow-[0_8px_24px_rgba(10,0,2,0.55)] backdrop-blur-md cursor-pointer"
      >
        <MusicalWavesIcon />
        <span className="font-suave text-[11px] font-bold tracking-wider uppercase text-[#F5F2EB]">
          Música
        </span>
      </motion.button>

      {/* Transición entre portada de sobre vino tinto y la invitación en arco marfil */}
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.section
            key="envelope-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.03, filter: 'blur(6px)' }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="relative z-10 min-h-screen w-full flex items-center justify-center px-4 py-10"
            aria-label="Portada de la invitación"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              className="wine-envelope-surface relative w-full max-w-[400px] rounded-[28px] border border-[#D4AF37]/45 px-6 py-12 text-center shadow-[0_28px_70px_rgba(8,0,2,0.75)]"
            >
              {/* Marco interior dorado fino */}
              <div
                className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#D4AF37]/25"
                aria-hidden="true"
              />

              {/* Solapa decorativa en V simulando sobre cerrado */}
              <svg
                viewBox="0 0 360 110"
                className="pointer-events-none absolute top-0 left-0 w-full h-24 opacity-40"
                fill="none"
                aria-hidden="true"
              >
                <path d="M10 10 L180 96 L350 10" stroke="#D4AF37" strokeWidth="1.2" />
              </svg>

              <motion.div
                className="relative z-10 flex flex-col items-center"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <GoldenCrownSvg className="w-20 h-auto mb-3 drop-shadow-[0_4px_12px_rgba(212,175,55,0.35)]" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
                className="relative z-10 font-suave text-[11px] font-bold uppercase tracking-[0.26em] text-[#D4AF37]/90"
              >
                Invitación Especial
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: LUXURY_EASE }}
                className="relative z-10 font-caligrafica mt-2 text-4xl sm:text-[2.6rem] text-[#F5F2EB] leading-tight"
              >
                Edición 1969
              </motion.h2>

              {/* Sello de cera dorado/rojo rubí pulsante */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.35, ease: LUXURY_EASE }}
                className="relative z-10 mt-8 mb-6 flex justify-center"
              >
                <motion.button
                  type="button"
                  onClick={handleOpenInvitation}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  aria-label="Toca para abrir la invitación de la tía y mamá Elo"
                  className="wax-seal-pulse relative rounded-full p-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <WaxSealSvg className="w-28 h-28 sm:w-32 sm:h-32" />
                </motion.button>
              </motion.div>

              <motion.button
                type="button"
                onClick={handleOpenInvitation}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.45, ease: LUXURY_EASE }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative z-10 font-editorial text-xl sm:text-[1.35rem] italic font-medium text-[#F5F2EB] leading-snug max-w-[270px] mx-auto cursor-pointer hover:text-[#D4AF37] transition-colors"
              >
                Toca para abrir la invitación de la tía y mamá Elo
              </motion.button>
            </motion.div>
          </motion.section>
        ) : (
          <motion.main
            key="invitation-card"
            initial={{ opacity: 0, y: 34, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="relative z-10 min-h-screen w-full flex items-center justify-center px-3.5 py-10 sm:px-6 sm:py-14"
          >
            {/* Tarjeta en arco color marfil (#F5F2EB) */}
            <motion.article
              variants={cardStaggerVariants}
              initial="hidden"
              animate="visible"
              className="ivory-arch-card relative w-full max-w-[440px] rounded-t-[215px] sm:rounded-t-[235px] rounded-b-[28px] overflow-hidden text-center"
            >
              {/* Marco interior doble dorado / borgoña siguiendo el arco */}
              <div
                className="pointer-events-none absolute inset-3 rounded-t-[202px] sm:rounded-t-[222px] rounded-b-[20px] border border-[#D4AF37]/45"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-[18px] rounded-t-[196px] sm:rounded-t-[216px] rounded-b-[16px] border border-[#4A080D]/15"
                aria-hidden="true"
              />

              <div className="relative z-10 px-5 pt-11 pb-7 sm:px-8 sm:pt-12 sm:pb-8">
                {/* 1. Corona dorada (#D4AF37) con brillo majestuoso y destellos */}
                <motion.div
                  variants={itemFadeUpVariants}
                  className="relative flex items-center justify-center mb-3"
                >
                  <motion.div
                    className="absolute -top-1 left-1/4"
                    animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.85, 1.15, 0.85] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                  >
                    <GoldSparkle className="w-4 h-4" />
                  </motion.div>

                  <motion.div
                    animate={{
                      y: [0, -2, 0],
                      filter: [
                        'drop-shadow(0 3px 8px rgba(212,175,55,0.28))',
                        'drop-shadow(0 5px 14px rgba(212,175,55,0.48))',
                        'drop-shadow(0 3px 8px rgba(212,175,55,0.28))',
                      ],
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <GoldenCrownSvg className="w-24 sm:w-28 h-auto" />
                  </motion.div>

                  <motion.div
                    className="absolute top-2 right-1/4"
                    animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.85, 1.15, 0.85] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                    aria-hidden="true"
                  >
                    <GoldSparkle className="w-3.5 h-3.5" />
                  </motion.div>
                </motion.div>

                {/* 2. Encabezado principal */}
                <motion.header variants={itemFadeUpVariants}>
                  <h1 className="font-caligrafica text-[2.4rem] sm:text-[2.8rem] leading-[1.08] text-[#8F0B13] px-2">
                    ¡Te invitamos a celebrar el cumpleaños de la tía y mamá Elo!
                  </h1>
                </motion.header>

                {/* 3. Subtítulo destacado "EDICIÓN 1969" con destello foil y moño de satén rojo */}
                <motion.div variants={itemFadeUpVariants} className="mt-4 flex flex-col items-center">
                  <div className="foil-sheen inline-flex items-center gap-2.5 px-4 py-1 rounded-full border border-[#D4AF37]/70 bg-[#F5F2EB]/95 shadow-[0_2px_10px_rgba(212,175,55,0.16)]">
                    <GoldSparkle className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-editorial text-sm sm:text-base font-bold tracking-[0.26em] text-[#8F0B13] uppercase">
                      EDICIÓN 1969
                    </span>
                    <GoldSparkle className="w-3.5 h-3.5 shrink-0" />
                  </div>

                  {/* Moño de satén rojo rubí con balanceo sedoso */}
                  <motion.div
                    className="-mt-1"
                    animate={{ rotate: [-0.45, 0.45, -0.45] }}
                    transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <SatinBowSvg className="w-28 sm:w-32 h-auto drop-shadow-sm" />
                  </motion.div>

                  {/* Frase descriptiva con entrada editorial y líneas doradas sutiles */}
                  <motion.div
                    initial={{ opacity: 0, y: 14, letterSpacing: '0.03em' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '0em' }}
                    transition={{ duration: 0.95, delay: 0.55, ease: LUXURY_EASE }}
                    className="mt-1 px-2"
                  >
                    <p className="font-editorial italic text-[1.3rem] sm:text-[1.44rem] font-semibold text-[#1A1412] leading-snug">
                      Una tarde de comida, música y diversión
                    </p>
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleX: 0.35 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                >
                  <LuxuryDivider />
                </motion.div>

                {/* 4. Fecha, Hora y Código de vestimenta con entrada escalonada al hacer scroll */}
                <section
                  className="space-y-3"
                  aria-label="Detalles de fecha, hora y vestimenta"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                    <motion.div
                      variants={scrollRevealVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={VIEWPORT_ONCE}
                      whileHover={{ y: -3, borderColor: 'rgba(212,175,55,0.85)' }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/45 bg-white/60 px-4 py-3 shadow-xs transition-colors"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8F0B13]/10 text-[#8F0B13] border border-[#8F0B13]/20">
                        <Calendar className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <div>
                        <span className="block font-suave text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F0B13]">
                          Fecha
                        </span>
                        <span className="font-editorial text-[1.2rem] font-semibold text-[#1A1412] leading-tight">
                          03 de enero 2027
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      variants={scrollRevealVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
                      whileHover={{ y: -3, borderColor: 'rgba(212,175,55,0.85)' }}
                      className="flex items-center gap-3 rounded-2xl border border-[#D4AF37]/45 bg-white/60 px-4 py-3 shadow-xs transition-colors"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8F0B13]/10 text-[#8F0B13] border border-[#8F0B13]/20">
                        <Clock className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <div>
                        <span className="block font-suave text-[10px] font-bold uppercase tracking-[0.16em] text-[#8F0B13]">
                          Hora
                        </span>
                        <span className="font-editorial text-[1.2rem] font-semibold text-[#1A1412] leading-tight">
                          3:00 de la tarde
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    variants={scrollRevealVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.85, delay: 0.16, ease: LUXURY_EASE }}
                    whileHover={{ y: -2, borderColor: 'rgba(212,175,55,0.85)' }}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#D4AF37]/45 bg-white/60 px-4 py-2.5 transition-colors"
                  >
                    <Shirt className="w-5 h-5 text-[#8F0B13] shrink-0" strokeWidth={1.85} />
                    <p className="font-editorial text-[1.18rem] font-semibold text-[#1A1412]">
                      Código de vestimenta: casual
                    </p>
                  </motion.div>
                </section>

                {/* 5. Ubicación con QR real clickable y botón */}
                <motion.section
                  variants={scrollRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="mt-4 rounded-2xl border-2 border-dashed border-[#8F0B13]/65 bg-white/65 px-4 py-5 sm:px-6"
                  aria-label="Ubicación del evento"
                >
                  <div className="flex items-center justify-center gap-2 mb-1.5">
                    <MapPin className="w-4 h-4 text-[#8F0B13]" strokeWidth={2} />
                    <span className="font-suave text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F0B13]">
                      Ubicación
                    </span>
                  </div>

                  {LOCATION_NAME && (
                    <p className="font-editorial text-[1.32rem] font-bold text-[#1A1412] mb-3">
                      {LOCATION_NAME}
                    </p>
                  )}

                  <motion.a
                    href={LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    aria-label="Abrir ubicación en Google Maps"
                    className="inline-flex items-center justify-center rounded-2xl border border-[#D4AF37]/65 bg-white p-3 shadow-sm"
                  >
                    <QRCodeSVG
                      value={LOCATION_URL}
                      size={146}
                      bgColor="#FFFFFF"
                      fgColor="#1A1412"
                      level="M"
                    />
                  </motion.a>

                  <p className="font-editorial mt-3 text-[1.08rem] font-medium text-[#1A1412]">
                    Escanea o toca el código QR para ver la ruta
                  </p>

                  <motion.a
                    href={LOCATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="foil-sheen mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#8F0B13] px-5 py-2.5 font-suave text-xs sm:text-sm font-bold text-[#F5F2EB] shadow-[0_6px_18px_rgba(74,8,13,0.3)] border border-[#D4AF37]/50 transition-colors hover:bg-[#75080F]"
                  >
                    <MapPin className="w-4 h-4 text-[#D4AF37]" />
                    <span>Abrir ubicación en Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                  </motion.a>
                </motion.section>

                <motion.div
                  initial={{ opacity: 0, scaleX: 0.35 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                >
                  <LuxuryDivider />
                </motion.div>

                {/* 6. Mesa de regalos con revelación escalonada elegante */}
                <motion.section
                  variants={scrollRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="ivory-gift-panel rounded-2xl border border-[#D4AF37]/50 px-4 py-5 sm:px-5"
                  aria-label="Mesa de regalos"
                >
                  <div className="flex items-center justify-center gap-2 mb-2" aria-hidden="true">
                    <GoldSparkle className="w-3.5 h-3.5" />
                    <span className="font-suave text-[11px] font-bold uppercase tracking-[0.2em] text-[#8F0B13]">
                      Mesa de regalos
                    </span>
                    <GoldSparkle className="w-3.5 h-3.5" />
                  </div>

                  <p className="font-editorial text-[1.22rem] sm:text-[1.28rem] font-semibold leading-snug text-[#1A1412] max-w-[340px] mx-auto">
                    No olvides llevar tu regalo, tu tía Elo lo espera: me gustan calcetines, pantuflas, pijamas, flores
                  </p>

                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {GIFT_ITEMS.map(({ label, Illustration }, index) => (
                      <motion.div
                        key={label}
                        initial={{ opacity: 0, y: 18, scale: 0.94 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.65,
                          delay: 0.1 + index * 0.08,
                          ease: LUXURY_EASE,
                        }}
                        whileHover={{ y: -5, scale: 1.04, borderColor: 'rgba(212,175,55,0.9)' }}
                        whileTap={{ scale: 0.96 }}
                        className="flex flex-col items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#F5F2EB] py-2.5 px-1 shadow-xs cursor-default transition-colors"
                      >
                        <Illustration className="w-11 h-11 sm:w-12 sm:h-12" />
                        <span className="font-suave mt-1 text-[11px] font-bold text-[#8F0B13]">
                          {label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>

                {/* 7. Cierre destacado "¡No faltes!" */}
                <motion.footer
                  initial={{ opacity: 0, y: 18, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.95, ease: LUXURY_EASE }}
                  className="mt-7"
                >
                  <motion.p
                    animate={{ opacity: [0.92, 1, 0.92] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="font-caligrafica ruby-gold-glow text-[3.1rem] sm:text-[3.5rem] leading-none text-[#8F0B13] mb-1"
                  >
                    ¡No faltes!
                  </motion.p>
                </motion.footer>
              </div>

              {/* Encaje borgoña inferior (#4A080D) */}
              <div className="relative z-10 w-full mt-1" aria-hidden="true">
                <BurgundyLaceSvg className="w-full h-10 sm:h-12 block" />
              </div>
            </motion.article>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
