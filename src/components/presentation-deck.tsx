"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, X } from "lucide-react";

export function PresentationDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [videoLightboxOpen, setVideoLightboxOpen] = useState(false);
  const [slide4Step, setSlide4Step] = useState(0); // 0=abertura, 1=confronto, 2=âncora
  const [slide5Step, setSlide5Step] = useState(0); // 0=pergunta, 1=bifurcação, 2=desdobramento, 3=charada
  const [slide6Step, setSlide6Step] = useState(0);
  const [slide7Step, setSlide7Step] = useState(0);
  const [slide8Step, setSlide8Step] = useState(0);
  const [slide9Step, setSlide9Step] = useState(0);
  const [slide10Step, setSlide10Step] = useState(0);
  const [slide11Step, setSlide11Step] = useState(0);
  const [slide12Step, setSlide12Step] = useState(0);
  const [slide13Step, setSlide13Step] = useState(0); // 0=verdade, 1=confronto, 2=agora
  const [printGalleryOpen, setPrintGalleryOpen] = useState<number | null>(null);
  const [storyLightboxOpen, setStoryLightboxOpen] = useState<number | null>(null);
  const [cycleIndex, setCycleIndex] = useState(0);

  // Word cycling for Slide 5 subtitle
  useEffect(() => {
    const interval = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % 5);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const slides: React.ReactNode[] = [
    // ═══════════════════════════════════════════════════════
    // SLIDE 1: Tensão Pura — "Fevereiro foi um mês ruim?"
    // ═══════════════════════════════════════════════════════
    <div key="slide-1" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background Cinematográfico - Luzes Ambiente (Soft Orbs) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "20%", "-20%", "0%"],
            y: ["0%", "-20%", "20%", "0%"],
            scale: [1, 1.2, 0.8, 1],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
        <motion.div
          animate={{
            x: ["0%", "-30%", "10%", "0%"],
            y: ["0%", "30%", "-10%", "0%"],
            scale: [0.8, 1.4, 0.9, 0.8],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
          className="absolute -bottom-1/4 -right-1/4 w-[120vw] h-[120vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_60%)] blur-[150px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-12 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 1 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
              }
            }
          }}
          className="flex flex-col items-center gap-2 md:gap-4 text-6xl md:text-8xl font-black uppercase tracking-tight text-center relative"
        >
          {/* Efeito de Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />

          <div className="flex gap-4 md:gap-6 flex-wrap justify-center z-20">
            {["Fevereiro", "foi", "um"].map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                className="text-white cursor-crosshair transition-all"
              >
                {word}
              </motion.span>
            ))}
          </div>
          <div className="flex gap-4 md:gap-6 flex-wrap justify-center z-20">
            {["mês", "ruim?"].map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                }}
                whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                className="text-white relative overflow-hidden cursor-crosshair transition-all"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 2: A Prova Social — WhatsApp Gerente Optical
    // ═══════════════════════════════════════════════════════
    <div key="slide-2" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background Cinematográfico */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "15%", "-15%", "0%"],
            y: ["0%", "-15%", "15%", "0%"],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-12 relative z-10">
        {/* Frase de contexto superior */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/40 text-xl md:text-2xl font-bold uppercase tracking-[0.3em] mb-12"
        >
          Enquanto isso, na Optical...
        </motion.p>

        {/* Card WhatsApp */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.3 }}
          className="w-full max-w-4xl px-4"
        >
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden group">
            {/* Efeito de brilho no card */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2s]" />

            <div className="w-20 h-20 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(37,211,102,0.3)]">
              <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.878-.788-1.47-1.761-1.643-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </div>
            <div className="text-left flex-1">
              <p className="text-white/40 text-lg md:text-xl mb-2 font-bold uppercase tracking-widest">
                Gerente Comercial Optical
              </p>
              <p className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                &ldquo;Batemos a Super Meta em Fevereiro!&rdquo; <span className="text-yellow-500">🚀</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Botão Ver Print Original */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(234,179,8,0.3)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setLightboxOpen(true)}
          className="mt-10 px-8 py-4 bg-yellow-500/10 border-2 border-yellow-500 text-yellow-500 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-yellow-500/20 transition-all cursor-pointer"
        >
          Ver Print Original
        </motion.button>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-8"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Botão Fechar */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all z-[110] cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
            >
              <X className="w-7 h-7 text-white" />
            </motion.button>

            {/* Print WhatsApp */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="relative max-w-2xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/whatsapp-super-meta.jpeg"
                alt="Print WhatsApp - Gerente Optical anuncia Super Meta batida em Fevereiro"
                width={800}
                height={1200}
                className="w-full h-auto object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 3: Depoimento — Antônio (Mentorado)
    // ═══════════════════════════════════════════════════════
    <div key="slide-3" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background Cinematográfico */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "-20%", "15%", "0%"],
            y: ["0%", "15%", "-20%", "0%"],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -right-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-12 relative z-10">
        {/* Frase de contexto superior */}
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/40 text-xl md:text-2xl font-bold uppercase tracking-[0.3em] mb-12"
        >
          Depoimento de Mentorado
        </motion.p>

        {/* Card Depoimento */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.3 }}
          className="w-full max-w-4xl px-4"
        >
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden group">
            {/* Efeito de brilho no card */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2s]" />

            <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
              <span className="text-4xl font-black text-black">A</span>
            </div>
            <div className="text-left flex-1">
              <p className="text-white/40 text-lg md:text-xl mb-2 font-bold uppercase tracking-widest">
                Antônio — Mentorado Optical
              </p>
              <p className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                &ldquo;Este Fevereiro foi o <span className="text-yellow-500">melhor mês</span> da minha vida.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Botão Assistir Depoimento */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(234,179,8,0.3)" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setVideoLightboxOpen(true)}
          className="mt-10 px-8 py-4 bg-yellow-500/10 border-2 border-yellow-500 text-yellow-500 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-yellow-500/20 transition-all cursor-pointer flex items-center gap-3"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          Assistir Depoimento
        </motion.button>
      </div>

      {/* Video Lightbox / Modal */}
      <AnimatePresence>
        {videoLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-8"
            onClick={() => setVideoLightboxOpen(false)}
          >
            {/* Botão Fechar */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all z-[110] cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setVideoLightboxOpen(false); }}
            >
              <X className="w-7 h-7 text-white" />
            </motion.button>

            {/* YouTube Embed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="relative w-full max-w-md aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src="https://www.youtube.com/embed/VkwI9NYp0lE?autoplay=1"
                title="Depoimento Antônio - Mentorado Optical"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 4: Recap Aula 01 (3 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-4" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background Cinematográfico */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "10%", "-10%", "0%"],
            y: ["0%", "-10%", "10%", "0%"],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">

        {/* SUB-ETAPA 0: Abertura do Recap */}
        <AnimatePresence mode="wait">
          {slide4Step === 0 && (
            <motion.div
              key="s4-open"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              <motion.h2
                className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-6"
              >
                Tudo isso é fruto da <span className="text-yellow-500">Aula 01.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl md:text-3xl text-white/30 font-bold italic"
              >
                Lembra?
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Confronto Visual */}
          {slide4Step === 1 && (
            <motion.div
              key="s4-confronto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-8"
              >
                Mudança de Postura
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Coluna Esquerda — Dentista Comum */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border border-red-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-800" />
                  <h3 className="text-2xl md:text-3xl font-black text-red-400 uppercase tracking-wide mb-8">
                    Dentista Comum
                  </h3>
                  <div className="space-y-4">
                    {[
                      { icon: "🔧", text: "Técnico" },
                      { icon: "💸", text: "Mal remunerado" },
                      { icon: "🧱", text: "Preso em crenças limitantes" },
                      { icon: "🦷", text: "Foca só no dente" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.15 }}
                        className="flex items-center gap-4 text-xl md:text-2xl text-white/60 font-semibold"
                      >
                        <span className="text-2xl">{item.icon}</span>
                        <span>{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Coluna Direita — Dentista Completo */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border border-yellow-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-yellow-300" />
                  <h3 className="text-2xl md:text-3xl font-black text-yellow-500 uppercase tracking-wide mb-8">
                    Dentista Completo
                  </h3>
                  <div className="space-y-4">
                    {[
                      { icon: "🎯", text: "Dono do propósito" },
                      { icon: "👥", text: "Foca na gente, não só no dente" },
                      { icon: "📈", text: "Olha para os processos" },
                      { icon: "💰", text: "Constrói previsibilidade" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.15 }}
                        className="flex items-center gap-4 text-xl md:text-2xl text-white font-semibold"
                      >
                        <span className="text-2xl">{item.icon}</span>
                        <span>{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Âncora Final */}
          {slide4Step === 2 && (
            <motion.div
              key="s4-ancora"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.1
                  }
                }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              {/* Shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />

              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["Previsibilidade", "só", "acontece"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(234,179,8,0.8)" }}
                    className="text-4xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["para", "quem", "olha"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(234,179,8,0.8)" }}
                    className="text-4xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["para", "os", "processos."].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(234,179,8,0.8)" }}
                    className="text-4xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 5: Processos para a Previsibilidade (4 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-5" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background Cinematográfico */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["0%", "-15%", "15%", "0%"],
            y: ["0%", "10%", "-10%", "0%"],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Pergunta-Gatilho */}
          {slide5Step === 0 && (
            <motion.div
              key="s5-pergunta"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["E", "se", "existissem", "processos"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["para", "gerar"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
                <motion.span
                  variants={{
                    hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                    visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(234,179,8,0.8)" }}
                  className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                >
                  previsibilidade?
                </motion.span>
              </div>
              <motion.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { delay: 1.2 } }
                }}
                className="text-xl md:text-2xl text-white/30 font-bold italic mt-6 flex items-center gap-2"
              >
                <span>Processos que envolvem...</span>
                <span className="relative inline-block w-[180px] h-[1.4em] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={cycleIndex}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute left-0 text-yellow-500 not-italic font-black"
                    >
                      {["pessoas.", "leads.", "clientes.", "seguidores.", "fãs."][cycleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.div>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Bifurcação */}
          {slide5Step === 1 && (
            <motion.div
              key="s5-fork"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-8"
              >
                Dois Caminhos
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Caminho A */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-white/30 to-white/10" />
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl">🧲</span>
                    <h3 className="text-2xl md:text-3xl font-black text-white/50 uppercase tracking-wide">
                      Atrair Novas Pessoas
                    </h3>
                  </div>
                  <p className="text-lg text-white/30 font-medium">
                    Investir em marketing e captação para trazer novos pacientes.
                  </p>
                </motion.div>

                {/* Caminho B - Destacado */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border-2 border-yellow-500/40 rounded-3xl p-8 md:p-10 relative overflow-hidden shadow-[0_0_40px_rgba(234,179,8,0.1)]"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-yellow-300" />
                  <motion.div
                    animate={{ boxShadow: ["0 0 20px rgba(234,179,8,0.05)", "0 0 40px rgba(234,179,8,0.15)", "0 0 20px rgba(234,179,8,0.05)"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-3xl"
                  />
                  <div className="flex items-center gap-4 mb-6 relative z-10">
                    <span className="text-4xl">💎</span>
                    <h3 className="text-2xl md:text-3xl font-black text-yellow-500 uppercase tracking-wide">
                      Aproveitar Quem Já Veio
                    </h3>
                  </div>
                  <p className="text-lg text-white/60 font-medium relative z-10">
                    Aproveitar melhor as oportunidades que já atraímos.
                  </p>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-4 inline-block px-4 py-2 bg-yellow-500/10 rounded-xl relative z-10"
                  >
                    <span className="text-yellow-500 font-bold text-sm uppercase tracking-widest">Nosso Foco Hoje</span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Desdobramento do Caminho B */}
          {slide5Step === 2 && (
            <motion.div
              key="s5-desdobra"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-5xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-4"
              >
                Como aproveitar melhor?
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ delay: 0.3 }}
                className="text-center text-white text-base mb-10 font-medium"
              >
                Duas grandes respostas surgiram:
              </motion.p>

              <div className="space-y-6">
                {/* Opção 1 - Destacada */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border-2 border-yellow-500/30 rounded-3xl p-8 md:p-10 relative overflow-hidden shadow-[0_0_30px_rgba(234,179,8,0.08)]"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-yellow-300" />
                  <div className="flex items-start gap-6">
                    <span className="text-4xl mt-1">📈</span>
                    <div>
                      <h4 className="text-2xl md:text-3xl font-black text-yellow-500 mb-2">Aumento da Conversão</h4>
                      <p className="text-lg md:text-xl text-white/60 font-medium">Entregar o que já temos validado a mais pessoas.</p>
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-4 inline-block px-4 py-2 bg-yellow-500/10 rounded-xl"
                  >
                    <span className="text-yellow-500 font-bold text-sm uppercase tracking-widest">Foco desta aula</span>
                  </motion.div>
                </motion.div>

                {/* Opção 2 - Suave */}
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/40 border border-white/10 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-white/20 to-white/5" />
                  <div className="flex items-start gap-6">
                    <span className="text-4xl mt-1">💡</span>
                    <div>
                      <h4 className="text-2xl md:text-3xl font-black text-white/40 mb-2">Novas Soluções</h4>
                      <p className="text-lg md:text-xl text-white/30 font-medium">Pensar em novas entregas para quem já confia em nós.</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 3: Charada Tease */}
          {slide5Step === 3 && (
            <motion.div
              key="s5-charada"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
              }}
              className="flex flex-col items-center text-center max-w-4xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["Vou", "trazer", "uma"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                    visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(234,179,8,0.8)" }}
                  className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                >
                  charada
                </motion.span>
                {["para", "você..."].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 30px rgba(255,255,255,0.8)" }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 6: Charada — Follow-Up (6 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-6" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "10%", "-10%", "0%"], y: ["0%", "-15%", "10%", "0%"], opacity: [0.02, 0.05, 0.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Título da Charada */}
          {slide6Step === 0 && (
            <motion.div
              key="s6-titulo"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center"
            >
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.8, type: "spring", bounce: 0.4 } } }}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="text-8xl mb-8"
              >
                ❓
              </motion.div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
                {["O", "que", "é,"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
                {["o", "que", "é?"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }}
                    className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPAS 1–4: Pistas Acumulativas */}
          {slide6Step >= 1 && slide6Step <= 4 && (
            <motion.div
              key="s6-pistas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl"
            >
              {/* ❓ Header */}
              <div className="flex items-center justify-center gap-4 mb-8">
                <motion.span
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-5xl"
                >
                  ❓
                </motion.span>
                <h3 className="text-2xl md:text-3xl font-black text-white/40 uppercase tracking-widest">
                  O que é, o que é?
                </h3>
              </div>

              <div className="space-y-4">
                {[
                  { type: "benefit", icon: "✨", text: "Responsável por aumentar em até 80% a taxa de conversão..." },
                  { type: "pain", icon: "🔥", text: "Resolve o problema de perder pacientes que já demonstraram interesse..." },
                  { type: "benefit", icon: "✨", text: "Gera previsibilidade de receita mês após mês..." },
                  { type: "pain", icon: "🔥", text: "Elimina a dependência exclusiva de captar novos leads..." },
                ].map((clue, i) => (
                  i < slide6Step && (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -40 }}
                      animate={{ opacity: slide6Step === i + 1 ? 1 : 0.5, x: 0 }}
                      transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                      className={`rounded-2xl p-6 md:p-8 flex items-start gap-5 relative overflow-hidden ${clue.type === "benefit"
                        ? "bg-zinc-900/80 border border-yellow-500/20"
                        : "bg-zinc-900/80 border border-red-500/20"
                        }`}
                    >
                      <div className={`absolute top-0 left-0 w-1 h-full ${clue.type === "benefit" ? "bg-yellow-500" : "bg-red-500"
                        }`} />
                      <span className="text-3xl mt-1">{clue.icon}</span>
                      <div>
                        <span className={`text-xs font-bold uppercase tracking-widest mb-1 block ${clue.type === "benefit" ? "text-yellow-500/60" : "text-red-400/60"
                          }`}>
                          {clue.type === "benefit" ? "Benefício" : "Resolve a dor"}
                        </span>
                        <p className={`text-xl md:text-2xl font-bold ${clue.type === "benefit" ? "text-white/80" : "text-white/80"
                          }`}>
                          {clue.text}
                        </p>
                      </div>
                    </motion.div>
                  )
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 5: Revelação */}
          {slide6Step === 5 && (
            <motion.div
              key="s6-reveal"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5, type: "spring", bounce: 0.5 } } }}
                className="text-6xl mb-6"
              >
                🎯
              </motion.div>
              <div className="flex gap-4 md:gap-6 flex-wrap justify-center z-20">
                {["FOLLOW", "-", "UP"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 30, scale: 0.8 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, scale: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    whileHover={{ scale: 1.05, textShadow: "0px 0px 40px rgba(234,179,8,0.8)" }}
                    className="text-6xl md:text-9xl font-black text-yellow-500 uppercase tracking-tight cursor-crosshair"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 1.5 } } }}
                className="text-xl md:text-2xl text-white/30 font-bold mt-8 uppercase tracking-widest"
              >
                O processo que gera previsibilidade
              </motion.p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 7: Revelação — O Poder do Follow-Up (4 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-7" className="h-full w-full bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "-10%", "10%", "0%"], y: ["0%", "10%", "-15%", "0%"], opacity: [0.02, 0.05, 0.02] }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Estatísticas */}
          {slide7Step === 0 && (
            <motion.div
              key="s7-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                Os números não mentem
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { number: "80%", desc: "dos negócios fecham entre o 5º e o 12º contato.", icon: "📊" },
                  { number: "48%", desc: "dos vendedores nunca fazem um segundo contato.", icon: "🚫" },
                  { number: "35-50%", desc: "das vendas vão para quem responde primeiro.", icon: "💰" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.2, type: "spring", bounce: 0.3 }}
                    className="bg-zinc-900/80 border border-yellow-500/20 rounded-3xl p-8 text-center relative overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-yellow-300" />
                    <span className="text-3xl mb-4 block">{stat.icon}</span>
                    <motion.p
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: 0.6 + i * 0.2, type: "spring", bounce: 0.4 }}
                      className="text-5xl md:text-6xl font-black text-yellow-500 mb-4"
                    >
                      {stat.number}
                    </motion.p>
                    <p className="text-base md:text-lg text-white/50 font-medium">{stat.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Bridge — Não acredite em mim */}
          {slide7Step === 1 && (
            <motion.div
              key="s7-bridge"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl"
            >
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
                {["Mas", "não", "acredite"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center">
                {["só", "em"].map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                      visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                    }}
                    className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight"
                  >
                    {word}
                  </motion.span>
                ))}
                <motion.span
                  variants={{
                    hidden: { opacity: 0, filter: "blur(12px)", y: 20 },
                    visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                  }}
                  className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight"
                >
                  números...
                </motion.span>
              </div>
              <motion.p
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { delay: 1.2 } }
                }}
                className="text-xl md:text-2xl text-white/30 font-bold italic mt-6"
              >
                Ouça quem já fez.
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Galeria de Prints */}
          {slide7Step === 2 && (
            <motion.div
              key="s7-gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-5xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                Provas Reais
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Aluno A", platform: "WhatsApp", teaser: "Minha taxa de fechamento...", color: "#25D366", file: "/print-followup-1.jpeg" },
                  { name: "Aluno B", platform: "Instagram", teaser: "Recuperei orçamentos que...", color: "#E1306C", file: "/print-followup-2.jpeg" },
                  { name: "Aluno C", platform: "WhatsApp", teaser: "30 dias depois...", color: "#25D366", file: "/print-followup-3.jpeg" },
                ].map((proof, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.15, type: "spring", bounce: 0.3 }}
                    whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${proof.color}30` }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setPrintGalleryOpen(i)}
                    className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 text-left cursor-pointer hover:border-white/30 transition-all relative overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 w-full h-1" style={{ background: proof.color }} />
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-lg" style={{ background: proof.color }}>
                        {proof.name.charAt(proof.name.length - 1)}
                      </div>
                      <div>
                        <p className="text-white font-bold text-lg">{proof.name}</p>
                        <p className="text-white/30 text-xs font-bold uppercase tracking-widest">{proof.platform}</p>
                      </div>
                    </div>
                    <p className="text-white/50 text-base italic">&ldquo;{proof.teaser}&rdquo;</p>
                    <div className="mt-4 flex items-center gap-2 text-yellow-500 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Ver print</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 3: Frase-Âncora Emocional */}
          {slide7Step === 3 && (
            <motion.div
              key="s7-ancora"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              {/* Frase 1: O dinheiro */}
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["O"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-yellow-500 uppercase tracking-tight">dinheiro</motion.span>
                {["da", "sua", "clínica"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["está", "nos", "orçamentos", "que", "você"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-10">
                {["deixou", "o", "paciente"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-yellow-500 uppercase tracking-tight">esquecer.</motion.span>
              </div>
              {/* Frase 2: Cuidado */}
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 2 } } }}
                className="text-xl md:text-2xl text-white/40 font-bold italic max-w-3xl leading-relaxed"
              >
                <span className="text-yellow-500 not-italic font-black">Follow-up</span> não é perseguição. É <span className="text-yellow-500 not-italic font-black">cuidado</span> com a saúde de quem confiou e deu o primeiro passo contando com você.
              </motion.p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Print Gallery Lightbox */}
      <AnimatePresence>
        {printGalleryOpen !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-8"
            onClick={() => setPrintGalleryOpen(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all z-[110] cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setPrintGalleryOpen(null); }}
            >
              <X className="w-7 h-7 text-white" />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="relative max-w-2xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={["/print-followup-1.jpeg", "/print-followup-2.jpeg", "/print-followup-3.jpeg"][printGalleryOpen]}
                alt={`Print depoimento follow-up ${printGalleryOpen + 1}`}
                width={800}
                height={1200}
                className="w-full h-auto object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 8: O que Fazer vs. Não Fazer — Follow-Up (4 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-8" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "15%", "-10%", "0%"], y: ["0%", "-10%", "15%", "0%"], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Pergunta-Raiz */}
          {slide8Step === 0 && (
            <motion.div
              key="s8-pergunta"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["Por", "que", "o"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">Follow-Up</motion.span>
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">funciona?</motion.span>
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 1.2 } } }}
                className="text-xl md:text-2xl text-white/30 font-bold italic mt-6"
              >
                Vamos entrar na rotina real do seu paciente...
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Timeline do Paciente */}
          {slide8Step === 1 && (
            <motion.div
              key="s8-timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-5xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                A Jornada Real do Paciente
              </motion.p>
              <div className="relative">
                {/* Linha conectora */}
                <div className="absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { day: "Segunda", event: "Recebe o orçamento", icon: "📋", status: "neutral" },
                    { day: "Terça", event: "Vida corrida, esquece", icon: "😵\u200d💫", status: "danger" },
                    { day: "Quinta", event: "Recebe follow-up gentil", icon: "✨", status: "success" },
                    { day: "Sexta", event: "Agenda o procedimento!", icon: "✅", status: "gold" },
                  ].map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.25, type: "spring", bounce: 0.3 }}
                      className={`bg-zinc-900/80 rounded-2xl p-6 text-center relative overflow-hidden border ${step.status === "danger" ? "border-red-500/20" :
                        step.status === "success" ? "border-green-500/20" :
                          step.status === "gold" ? "border-yellow-500/30" :
                            "border-white/10"
                        }`}
                    >
                      <div className={`absolute top-0 left-0 w-full h-1 ${step.status === "danger" ? "bg-red-500" :
                        step.status === "success" ? "bg-green-500" :
                          step.status === "gold" ? "bg-yellow-500" :
                            "bg-white/20"
                        }`} />
                      <span className="text-4xl block mb-3">{step.icon}</span>
                      <p className={`text-lg font-black uppercase tracking-wide mb-2 ${step.status === "gold" ? "text-yellow-500" :
                        step.status === "danger" ? "text-red-400" :
                          step.status === "success" ? "text-green-400" :
                            "text-white/60"
                        }`}>{step.day}</p>
                      <p className="text-base text-white/50 font-medium">{step.event}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Errado vs. Certo */}
          {slide8Step === 2 && (
            <motion.div
              key="s8-errado-certo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-8"
              >
                Na Prática
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Errado */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border border-red-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-800" />
                  <h3 className="text-2xl md:text-3xl font-black text-red-400 uppercase tracking-wide mb-8 flex items-center gap-3">
                    <span className="text-3xl">❌</span> Não Faça
                  </h3>
                  <div className="space-y-4">
                    {[
                      "Ligar 5x no mesmo dia",
                      "Pressionar por decisão imediata",
                      "Mandar mensagem genérica copiada",
                      "Desistir após o primeiro não",
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.12 }}
                        className="flex items-center gap-4 text-lg md:text-xl text-white/50 font-semibold"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Certo */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4, type: "spring", bounce: 0.3 }}
                  className="bg-zinc-900/80 border border-green-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-300" />
                  <h3 className="text-2xl md:text-3xl font-black text-green-400 uppercase tracking-wide mb-8 flex items-center gap-3">
                    <span className="text-3xl">✅</span> Faça
                  </h3>
                  <div className="space-y-4">
                    {[
                      "Agregar valor em cada contato",
                      "Personalizar a mensagem",
                      "Respeitar o tempo do paciente",
                      "Ser consistente e empatético",
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 + i * 0.12 }}
                        className="flex items-center gap-4 text-lg md:text-xl text-white font-semibold"
                      >
                        <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 3: Cadência Sugerida */}
          {slide8Step === 3 && (
            <motion.div
              key="s8-cadencia"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-3xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                Cadência Sugerida
              </motion.p>
              <div className="relative">
                {/* Linha vertical */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-500 via-yellow-500/50 to-yellow-500/10" />
                <div className="space-y-6">
                  {[
                    { day: "Dia 1", action: "Primeiro contato — mensagem personalizada", icon: "📱", intensity: 1 },
                    { day: "Dia 3", action: "Segundo toque — agregue valor", icon: "💡", intensity: 0.85 },
                    { day: "Dia 7", action: "Terceiro contato — conteúdo educativo", icon: "📚", intensity: 0.7 },
                    { day: "Dia 14", action: "Quarto contato — oferta especial", icon: "🎁", intensity: 0.55 },
                    { day: "Dia 30", action: "Check-in final — relacionamento", icon: "🤝", intensity: 0.4 },
                  ].map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.15, type: "spring", bounce: 0.3 }}
                      className="flex items-center gap-6 pl-2"
                    >
                      {/* Dot on timeline */}
                      <div className="relative z-10 w-10 h-10 rounded-full bg-zinc-900 border-2 border-yellow-500 flex items-center justify-center flex-shrink-0" style={{ opacity: step.intensity + 0.3 }}>
                        <span className="text-lg">{step.icon}</span>
                      </div>
                      <div className="bg-zinc-900/80 border border-yellow-500/10 rounded-2xl p-5 flex-1" style={{ opacity: step.intensity + 0.2 }}>
                        <p className="text-yellow-500 font-black text-lg uppercase tracking-wide">{step.day}</p>
                        <p className="text-white/60 font-medium text-base mt-1">{step.action}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 9: Exemplos de Follow-Up na Prática (3 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-9" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "-12%", "12%", "0%"], y: ["0%", "8%", "-12%", "0%"], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.6)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Verdade Libertadora */}
          {slide9Step === 0 && (
            <motion.div
              key="s9-verdade"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["Não", "existe"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">receita</motion.span>
                {["de", "bolo."].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 1.2 } } }}
                className="text-xl md:text-2xl text-white/30 font-bold italic mt-6"
              >
                Mas só de fazer o mínimo, você já vai sentir a diferença.
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Bolhas de Chat */}
          {slide9Step === 1 && (
            <motion.div
              key="s9-chats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-3xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-8"
              >
                Repertório de Mensagens
              </motion.p>
              <div className="space-y-6">
                {[
                  { label: "Toque 1: Personalizado", msg: "Oi Maria! Tudo bem? Lembrei de você e queria saber se ficou alguma dúvida sobre o orçamento que conversamos...", time: "09:32" },
                  { label: "Toque 2: Valor Agregado", msg: "Dr. João aqui! Vi um caso parecido com o seu e lembrei de você. Quando puder, me chama que te explico...", time: "14:15" },
                  { label: "Toque 3: Oferta", msg: "Boa tarde! Passando pra avisar que temos uma condição especial essa semana para o procedimento que você se interessou...", time: "10:47" },
                ].map((chat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.2 + i * 0.3, type: "spring", bounce: 0.3 }}
                  >
                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-widest mb-2 ml-2">{chat.label}</p>
                    <div className="bg-[#005c4b] rounded-2xl rounded-tl-sm p-5 relative shadow-lg shadow-black/30">
                      <p className="text-white/90 text-base md:text-lg leading-relaxed font-medium">{chat.msg}</p>
                      <div className="flex items-center justify-end gap-1 mt-2">
                        <span className="text-white/40 text-xs">{chat.time}</span>
                        <svg className="w-4 h-4 text-blue-400" viewBox="0 0 16 11" fill="currentColor"><path d="M11.07.66l-6.6 6.6L2.13 4.92a.5.5 0 0 0-.7.7l2.7 2.7a.5.5 0 0 0 .7 0l7-7a.5.5 0 0 0-.7-.7z" /><path d="M14.07.66l-6.6 6.6-1.54-1.55a.5.5 0 0 0-.7.7l1.9 1.9a.5.5 0 0 0 .7 0l7-7a.5.5 0 0 0-.7-.7z" /></svg>
                      </div>
                      {/* Chat tail */}
                      <div className="absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-t-[#005c4b] border-l-[10px] border-l-transparent" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Fechamento Emocional */}
          {slide9Step === 2 && (
            <motion.div
              key="s9-fechamento"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["O"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-yellow-500 uppercase tracking-tight">dinheiro</motion.span>
                {["da", "sua", "clínica"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["está", "nos", "orçamentos", "que", "você"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-10">
                {["deixou", "o", "paciente"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-yellow-500 uppercase tracking-tight">esquecer.</motion.span>
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 2 } } }}
                className="text-xl md:text-2xl text-white/40 font-bold italic max-w-3xl leading-relaxed"
              >
                <span className="text-yellow-500 not-italic font-black">Follow-up</span> não é perseguição. É <span className="text-yellow-500 not-italic font-black">cuidado</span>.
              </motion.p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 10: Promessa de Entregável (2 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-10" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "10%", "-8%", "0%"], y: ["0%", "-10%", "12%", "0%"], opacity: [0.02, 0.06, 0.02] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.4)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: O Presente */}
          {slide10Step === 0 && (
            <motion.div
              key="s10-presente"
              initial={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 1, type: "spring", bounce: 0.3 }}
              className="flex flex-col items-center text-center max-w-2xl"
            >
              {/* Gift card */}
              <div className="relative w-full bg-zinc-900/80 border-2 border-yellow-500/40 rounded-3xl p-10 md:p-14 overflow-hidden shadow-[0_0_60px_rgba(234,179,8,0.12)]">
                {/* Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out] pointer-events-none" />
                {/* Top bar */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500" />
                {/* Pulsing glow */}
                <motion.div
                  animate={{ boxShadow: ["0 0 30px rgba(234,179,8,0.05)", "0 0 60px rgba(234,179,8,0.2)", "0 0 30px rgba(234,179,8,0.05)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-3xl"
                />

                <motion.div
                  animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="text-7xl mb-6 relative z-10"
                >
                  🎁
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4 relative z-10">
                  Preparamos algo<br />
                  <span className="text-yellow-500">especial</span> para você.
                </h2>

                <p className="text-lg md:text-xl text-white/40 font-medium leading-relaxed relative z-10">
                  Um guia prático com scripts prontos de Follow-Up para usar na sua clínica amanhã.
                </p>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Como Desbloquear */}
          {slide10Step === 1 && (
            <motion.div
              key="s10-desbloquear"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center text-center max-w-2xl w-full"
            >
              {/* Mini card do presente (recuado) */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: -10 }}
                className="w-full bg-zinc-900/60 border border-yellow-500/20 rounded-2xl p-6 mb-8 overflow-hidden relative"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-yellow-300" />
                <div className="flex items-center gap-4">
                  <span className="text-4xl">🎁</span>
                  <div className="text-left">
                    <p className="text-white font-black text-lg">Guia Prático de Follow-Up</p>
                    <p className="text-white/30 text-sm font-medium">Scripts prontos para usar amanhã</p>
                  </div>
                </div>
              </motion.div>

              {/* Instrução de desbloqueio */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, type: "spring", bounce: 0.3 }}
                className="w-full bg-zinc-900/80 border border-green-500/20 rounded-3xl p-8 md:p-10 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-300" />
                <div className="flex flex-col items-center gap-6">
                  {/* WhatsApp Icon */}
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-green-500/20"
                  >
                    <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.491l4.604-1.463A11.932 11.932 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-2.278 0-4.381-.737-6.09-1.987l-.436-.326-2.727.867.834-2.639-.358-.57A9.712 9.712 0 0 1 2.25 12 9.75 9.75 0 0 1 12 2.25 9.75 9.75 0 0 1 21.75 12 9.75 9.75 0 0 1 12 21.75z" /></svg>
                  </motion.div>

                  <div>
                    <p className="text-white font-black text-xl md:text-2xl uppercase tracking-wide mb-2">
                      Como receber?
                    </p>
                    <p className="text-white/50 text-lg md:text-xl font-medium leading-relaxed">
                      Envie uma mensagem ao seu <span className="text-green-400 font-bold">consultor comercial Optical</span> pedindo o material.
                    </p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="px-6 py-3 bg-[#25D366]/10 border border-[#25D366]/30 rounded-xl"
                  >
                    <span className="text-[#25D366] font-bold text-sm uppercase tracking-widest">Fale agora com o time comercial</span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 11: Reflexo da Mudança (3 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-11" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "-10%", "8%", "0%"], y: ["0%", "12%", "-8%", "0%"], opacity: [0.02, 0.05, 0.02] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.3)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Abertura Emocional */}
          {slide11Step === 0 && (
            <motion.div
              key="s11-abertura"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["Quando", "a"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">postura</motion.span>
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">muda,</motion.span>
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["os"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">resultados</motion.span>
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">aparecem.</motion.span>
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 1.4 } } }}
                className="text-xl md:text-2xl text-white/30 font-bold italic mt-6"
              >
                Essas são histórias reais de pessoas como você.
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Cards de Pessoas */}
          {slide11Step === 1 && (
            <motion.div
              key="s11-historias"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                Protagonistas Reais
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Ana", initial: "A", story: "Triplicou o faturamento em 8 meses mudando a forma como atende.", color: "#F59E0B", file: "/story-ana.jpeg" },
                  { name: "Ronaldo", initial: "R", story: "Saiu de R$40k para R$120k/mês quando começou a olhar para processos.", color: "#8B5CF6", file: "/story-ronaldo.jpeg" },
                  { name: "Gianna", initial: "G", story: "Conquistou a liberdade de escolher os pacientes que realmente quer atender.", color: "#EC4899", file: "/story-gianna.jpeg" },
                ].map((person, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.2, type: "spring", bounce: 0.3 }}
                    whileHover={{ scale: 1.03, boxShadow: `0 0 40px ${person.color}25` }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStoryLightboxOpen(i)}
                    className="bg-zinc-900/80 border border-white/10 rounded-3xl p-8 text-left cursor-pointer hover:border-white/20 transition-all relative overflow-hidden group"
                  >
                    <div className="absolute top-0 left-0 w-full h-1" style={{ background: person.color }} />
                    {/* Avatar */}
                    <div className="w-16 h-16 rounded-full flex items-center justify-center text-white font-black text-2xl mb-6 shadow-lg" style={{ background: person.color }}>
                      {person.initial}
                    </div>
                    <h4 className="text-2xl font-black text-white uppercase tracking-wide mb-3">{person.name}</h4>
                    <p className="text-base text-white/50 font-medium leading-relaxed mb-4">{person.story}</p>
                    <div className="flex items-center gap-2 text-yellow-500 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Ver jornada</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Timeline de Faturamento */}
          {slide11Step === 2 && (
            <motion.div
              key="s11-timeline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-5xl"
            >
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-white/30 text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-10"
              >
                Evolução Real
              </motion.p>
              <div className="relative">
                {/* Linha horizontal */}
                <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-white/5 via-yellow-500/40 to-yellow-500 hidden md:block" />
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {[
                    { month: "Mês 0", value: "R$ 30k", label: "Início da jornada", intensity: 0.4 },
                    { month: "3 Meses", value: "R$ 55k", label: "Primeiros resultados", intensity: 0.6 },
                    { month: "6 Meses", value: "R$ 85k", label: "Crescimento consistente", intensity: 0.8 },
                    { month: "12 Meses", value: "R$ 140k", label: "Transformação completa", intensity: 1 },
                  ].map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.2, type: "spring", bounce: 0.3 }}
                      className="text-center relative"
                    >
                      {/* Dot */}
                      <div className="relative z-10 w-16 h-16 rounded-full bg-zinc-900 border-2 border-yellow-500 flex items-center justify-center mx-auto mb-4" style={{ opacity: step.intensity + 0.2 }}>
                        <motion.p
                          initial={{ scale: 0.5 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6 + i * 0.2, type: "spring", bounce: 0.4 }}
                          className="text-yellow-500 font-black text-sm"
                        >
                          {step.value}
                        </motion.p>
                      </div>
                      <p className="text-yellow-500 font-black text-lg uppercase tracking-wide mb-1" style={{ opacity: step.intensity + 0.2 }}>{step.month}</p>
                      <p className="text-white/40 text-sm font-medium">{step.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              {/* Frase de fechamento */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-center text-xl md:text-2xl text-white/40 font-bold italic mt-12 max-w-3xl mx-auto leading-relaxed"
              >
                Nós somos <span className="text-yellow-500 not-italic font-black">coadjuvantes</span>. O protagonismo é deles. E é isso que nos <span className="text-yellow-500 not-italic font-black">move</span>.
              </motion.p>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Story Lightbox */}
      <AnimatePresence>
        {storyLightboxOpen !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-8"
            onClick={() => setStoryLightboxOpen(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all z-[110] cursor-pointer"
              onClick={(e) => { e.stopPropagation(); setStoryLightboxOpen(null); }}
            >
              <X className="w-7 h-7 text-white" />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
              className="relative max-w-2xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={["/story-ana.jpeg", "/story-ronaldo.jpeg", "/story-gianna.jpeg"][storyLightboxOpen]}
                alt={`Jornada ${["Ana", "Ronaldo", "Gianna"][storyLightboxOpen]}`}
                width={800}
                height={1200}
                className="w-full h-auto object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 12: O que têm em comum? (3 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-12" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "8%", "-12%", "0%"], y: ["0%", "-8%", "10%", "0%"], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.5)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: Pergunta Retórica */}
          {slide12Step === 0 && (
            <motion.div
              key="s12-pergunta"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                {["O", "que", "todas", "essas"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-3 md:gap-5 flex-wrap justify-center z-20">
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">pessoas</motion.span>
                {["têm", "em"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-7xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-7xl font-black text-yellow-500 uppercase tracking-tight">comum?</motion.span>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Pilares */}
          {slide12Step === 1 && (
            <motion.div
              key="s12-pilares"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-6xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                {[
                  { icon: "🎯", title: "Passaram pelo diagnóstico", desc: "Fizeram uma sessão com nossos estrategistas.", highlight: false },
                  { icon: "👂", title: "Ouviram as direções", desc: "Receberam um mapa personalizado.", highlight: false },
                  { icon: "🔄", title: "Tentaram diferente", desc: "Saíram da zona de conforto.", highlight: false },
                  { icon: "⚡", title: "EXECUTARAM", desc: "Colocaram em prática, dia após dia.", highlight: true },
                ].map((pillar, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.18, type: "spring", bounce: 0.3 }}
                    className={`rounded-3xl p-7 text-center relative overflow-hidden border ${pillar.highlight
                      ? "bg-yellow-500/10 border-yellow-500/40 shadow-[0_0_40px_rgba(234,179,8,0.15)]"
                      : "bg-zinc-900/80 border-white/10"
                      }`}
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 ${pillar.highlight ? "bg-gradient-to-r from-yellow-500 to-yellow-300" : "bg-white/10"
                      }`} />
                    {pillar.highlight && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out] pointer-events-none" />
                    )}
                    <span className={`text-4xl block mb-4 ${pillar.highlight ? "text-5xl" : ""}`}>{pillar.icon}</span>
                    <h4 className={`text-xl font-black uppercase tracking-wide mb-2 ${pillar.highlight ? "text-yellow-500 text-2xl" : "text-white"
                      }`}>{pillar.title}</h4>
                    <p className={`text-sm font-medium ${pillar.highlight ? "text-white/60" : "text-white/40"}`}>{pillar.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: Sessão de Diagnóstico */}
          {slide12Step === 2 && (
            <motion.div
              key="s12-diagnostico"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-4xl"
            >
              <motion.h3
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight text-center mb-10"
              >
                A Sessão de <span className="text-yellow-500">Diagnóstico</span>
              </motion.h3>
              <div className="space-y-5">
                {[
                  { icon: "📋", question: "Como vai funcionar?", answer: "Uma conversa estratégica de 30-40 minutos com um dos nossos especialistas. Vamos analisar seu cenário atual, identificar os gargalos e traçar um plano personalizado.", color: "#3B82F6" },
                  { icon: "✅", question: "E se eu não for qualificado?", answer: "Sem problema nenhum. A sessão é uma troca. Se não fizer sentido para você agora, você sai com orientações valiosas de qualquer forma.", color: "#22C55E" },
                  { icon: "🚀", question: "O que eu ganho?", answer: "Um diagnóstico completo do seu negócio com direções claras de onde estão as oportunidades. É o primeiro passo de quem decide fazer diferente.", color: "#F59E0B" },
                ].map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 + i * 0.2, type: "spring", bounce: 0.3 }}
                    className="bg-zinc-900/80 border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-full h-1" style={{ background: faq.color }} />
                    <div className="flex items-start gap-5">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${faq.color}15` }}>
                        {faq.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-white uppercase tracking-wide mb-2">{faq.question}</h4>
                        <p className="text-base text-white/50 font-medium leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,

    // ═══════════════════════════════════════════════════════
    // SLIDE 13: CTA de Aplicação — Grand Finale (3 sub-etapas)
    // ═══════════════════════════════════════════════════════
    <div key="slide-13" className="h-full w-full bg-black relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: ["0%", "-15%", "10%", "0%"], y: ["0%", "10%", "-15%", "0%"], opacity: [0.01, 0.04, 0.01] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.3)_0%,transparent_50%)] blur-[120px] mix-blend-screen"
        />
      </div>

      <div className="h-full flex flex-col items-center justify-center p-8 md:p-12 relative z-10">
        <AnimatePresence mode="wait">

          {/* SUB-ETAPA 0: A Verdade que Incomoda */}
          {slide13Step === 0 && (
            <motion.div
              key="s13-verdade"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -40, scale: 0.9 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out_2s] pointer-events-none mix-blend-overlay rounded-full blur-md" />
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["O", "que", "muda", "o", "seu"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-6xl font-black text-yellow-500 uppercase tracking-tight">março</motion.span>
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-6">
                {["não", "é", "o"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-4xl md:text-6xl font-black text-white/30 uppercase tracking-tight line-through decoration-red-500">calendário.</motion.span>
              </div>
              <motion.p
                variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1, transition: { delay: 1.5, duration: 0.8 } } }}
                className="text-3xl md:text-5xl font-black text-yellow-500 uppercase tracking-tight z-20"
              >
                É a sua decisão de agora.
              </motion.p>
            </motion.div>
          )}

          {/* SUB-ETAPA 1: Confronto Final */}
          {slide13Step === 1 && (
            <motion.div
              key="s13-confronto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-5xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                {/* Envelhece */}
                <motion.div
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 0.5, x: 0 }}
                  transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.2 }}
                  className="bg-zinc-900/60 border border-white/5 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden"
                  style={{ filter: "blur(0.5px)" }}
                >
                  <span className="text-5xl block mb-6 opacity-40">⏳</span>
                  <h3 className="text-2xl md:text-3xl font-black text-white/30 uppercase tracking-wide">O dentista que</h3>
                  <h3 className="text-3xl md:text-4xl font-black text-white/20 uppercase tracking-wide mt-2">envelhece</h3>
                </motion.div>

                {/* Evolui */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1, delay: 0.5, type: "spring", bounce: 0.2 }}
                  className="bg-zinc-900/80 border-2 border-yellow-500/40 rounded-3xl p-10 md:p-14 text-center relative overflow-hidden shadow-[0_0_60px_rgba(234,179,8,0.12)]"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite_ease-in-out] pointer-events-none" />
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-500 via-yellow-300 to-yellow-500" />
                  <span className="text-5xl block mb-6">🚀</span>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wide">O dentista que</h3>
                  <h3 className="text-3xl md:text-4xl font-black text-yellow-500 uppercase tracking-wide mt-2">evolui</h3>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* SUB-ETAPA 2: O Último Empurrão */}
          {slide13Step === 2 && (
            <motion.div
              key="s13-agora"
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              variants={{
                hidden: { opacity: 1 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
              className="flex flex-col items-center text-center max-w-5xl relative"
            >
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-2">
                {["Março", "não", "vai", "esperar"].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              <div className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-10">
                {["você", "amadurecer."].map((word, i) => (
                  <motion.span key={i} variants={{ hidden: { opacity: 0, filter: "blur(12px)", y: 20 }, visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } }} className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">{word}</motion.span>
                ))}
              </div>
              {/* A pergunta final */}
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { delay: 1.5, duration: 1, type: "spring", bounce: 0.3 } } }}
                className="flex gap-2 md:gap-4 flex-wrap justify-center z-20 mb-4"
              >
                {["O", "que", "você", "vai", "fazer"].map((word, i) => (
                  <span key={i} className="text-3xl md:text-5xl font-black text-white/50 uppercase tracking-tight">{word}</span>
                ))}
              </motion.div>
              <motion.div
                variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1, transition: { delay: 2, duration: 0.8, type: "spring", bounce: 0.4 } } }}
                className="relative z-20"
              >
                <motion.span
                  animate={{
                    textShadow: ["0 0 20px rgba(234,179,8,0.3)", "0 0 60px rgba(234,179,8,0.6)", "0 0 20px rgba(234,179,8,0.3)"],
                    scale: [1, 1.03, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-6xl md:text-9xl font-black text-yellow-500 uppercase tracking-tight"
                >
                  AGORA?
                </motion.span>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>,
  ];

  const handleNext = useCallback(() => {
    if (currentSlide === 3 && slide4Step < 2) { setSlide4Step((prev) => prev + 1); return; }
    if (currentSlide === 4 && slide5Step < 3) { setSlide5Step((prev) => prev + 1); return; }
    if (currentSlide === 5 && slide6Step < 5) { setSlide6Step((prev) => prev + 1); return; }
    if (currentSlide === 6 && slide7Step < 3) { setSlide7Step((prev) => prev + 1); return; }
    if (currentSlide === 7 && slide8Step < 3) { setSlide8Step((prev) => prev + 1); return; }
    if (currentSlide === 8 && slide9Step < 2) { setSlide9Step((prev) => prev + 1); return; }
    if (currentSlide === 9 && slide10Step < 1) { setSlide10Step((prev) => prev + 1); return; }
    if (currentSlide === 10 && slide11Step < 2) { setSlide11Step((prev) => prev + 1); return; }
    if (currentSlide === 11 && slide12Step < 2) { setSlide12Step((prev) => prev + 1); return; }
    if (currentSlide === 12 && slide13Step < 2) { setSlide13Step((prev) => prev + 1); return; }
    if (currentSlide < slides.length - 1) { setCurrentSlide((prev) => prev + 1); }
  }, [currentSlide, slide4Step, slide5Step, slide6Step, slide7Step, slide8Step, slide9Step, slide10Step, slide11Step, slide12Step, slide13Step, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentSlide === 3 && slide4Step > 0) { setSlide4Step((prev) => prev - 1); return; }
    if (currentSlide === 4 && slide5Step > 0) { setSlide5Step((prev) => prev - 1); return; }
    if (currentSlide === 5 && slide6Step > 0) { setSlide6Step((prev) => prev - 1); return; }
    if (currentSlide === 6 && slide7Step > 0) { setSlide7Step((prev) => prev - 1); return; }
    if (currentSlide === 7 && slide8Step > 0) { setSlide8Step((prev) => prev - 1); return; }
    if (currentSlide === 8 && slide9Step > 0) { setSlide9Step((prev) => prev - 1); return; }
    if (currentSlide === 9 && slide10Step > 0) { setSlide10Step((prev) => prev - 1); return; }
    if (currentSlide === 10 && slide11Step > 0) { setSlide11Step((prev) => prev - 1); return; }
    if (currentSlide === 11 && slide12Step > 0) { setSlide12Step((prev) => prev - 1); return; }
    if (currentSlide === 12 && slide13Step > 0) { setSlide13Step((prev) => prev - 1); return; }
    if (currentSlide > 0) { setCurrentSlide((prev) => prev - 1); }
  }, [currentSlide, slide4Step, slide5Step, slide6Step, slide7Step, slide8Step, slide9Step, slide10Step, slide11Step, slide12Step, slide13Step]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // If lightbox is open, Escape closes it
      if (lightboxOpen || videoLightboxOpen || printGalleryOpen !== null || storyLightboxOpen !== null) {
        if (e.key === "Escape") {
          e.preventDefault();
          setLightboxOpen(false);
          setVideoLightboxOpen(false);
          setPrintGalleryOpen(null);
          setStoryLightboxOpen(null);
        }
        return; // Block navigation while lightbox is open
      }

      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, lightboxOpen, videoLightboxOpen]);

  return (
    <div
      className="relative h-screen w-screen bg-black overflow-hidden font-sans"
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight Cursor Effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-50 mix-blend-screen"
        animate={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.06), transparent 80%)`
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0 }}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          {slides[currentSlide]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation - Minimalist */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-50 opacity-10 hover:opacity-100 transition-opacity duration-500">
        <button
          onClick={handlePrev}
          disabled={currentSlide === 0 && !((currentSlide === 3 && slide4Step > 0) || (currentSlide === 4 && slide5Step > 0) || (currentSlide === 5 && slide6Step > 0) || (currentSlide === 6 && slide7Step > 0) || (currentSlide === 7 && slide8Step > 0) || (currentSlide === 8 && slide9Step > 0) || (currentSlide === 9 && slide10Step > 0) || (currentSlide === 10 && slide11Step > 0) || (currentSlide === 11 && slide12Step > 0) || (currentSlide === 12 && slide13Step > 0))}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all disabled:opacity-20 hover:bg-white/10 text-white"
        >
          <ChevronLeft className="w-10 h-10" />
        </button>

        <div className="px-6 py-2 rounded-full border border-white/20">
          <span className="text-white/50 font-bold text-xl tracking-widest">
            {currentSlide + 1} <span className="px-2">/</span> {Math.max(1, slides.length)}
          </span>
        </div>

        <button
          onClick={handleNext}
          disabled={(currentSlide === slides.length - 1 && !((currentSlide === 3 && slide4Step < 2) || (currentSlide === 4 && slide5Step < 3) || (currentSlide === 5 && slide6Step < 5) || (currentSlide === 6 && slide7Step < 3) || (currentSlide === 7 && slide8Step < 3) || (currentSlide === 8 && slide9Step < 2) || (currentSlide === 9 && slide10Step < 1) || (currentSlide === 10 && slide11Step < 2) || (currentSlide === 11 && slide12Step < 2) || (currentSlide === 12 && slide13Step < 2))) || slides.length === 0}
          className="w-16 h-16 rounded-full flex items-center justify-center transition-all disabled:opacity-20 hover:bg-white/10 text-white"
        >
          <ChevronRight className="w-10 h-10" />
        </button>
      </div>
    </div>
  );
}
