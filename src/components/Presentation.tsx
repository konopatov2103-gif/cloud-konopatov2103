import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize, Minimize, Play, Pause } from 'lucide-react';
import { Slide } from '../types';
import { slides } from '../data/slides';

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'f') toggleFullScreen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlay) {
      interval = setInterval(nextSlide, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  const slide = slides[currentSlide];

  return (
    <div className={`relative w-full h-screen bg-slate-950 flex flex-col overflow-hidden ${isFullScreen ? 'cursor-none' : ''}`}>
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-800 z-50">
        <motion.div
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-5xl w-full"
          >
            {slide.type === 'title' ? (
              <div className="text-center space-y-8">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl md:text-6xl font-bold font-display leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400"
                >
                  {slide.title}
                </motion.h1>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-slate-400 font-medium"
                >
                  {slide.subtitle}
                </motion.p>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="pt-12 space-y-2 text-slate-500"
                >
                  {slide.content.map((line, i) => (
                    <p key={i} className="text-lg">{line}</p>
                  ))}
                </motion.div>
              </div>
            ) : slide.type === 'end' ? (
              <div className="text-center space-y-12">
                <motion.h1 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-6xl md:text-8xl font-bold font-display text-blue-400"
                >
                  {slide.title}
                </motion.h1>
                <div className="space-y-6">
                  {slide.content.map((line, i) => (
                    <motion.p 
                      key={i}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="text-xl md:text-2xl text-slate-300"
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>
              </div>
            ) : slide.type === 'tech' ? (
              <div className="space-y-12">
                <div className="space-y-4">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-blue-500 font-bold tracking-widest uppercase text-sm">{slide.subtitle}</motion.span>
                  <motion.h2 initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="text-3xl md:text-5xl font-bold font-display">{slide.title}</motion.h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {slide.content.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-colors"
                    >
                      <p className="text-lg text-slate-300">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="space-y-4">
                  {slide.subtitle && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-blue-500 font-bold tracking-widest uppercase text-sm"
                    >
                      {slide.subtitle}
                    </motion.span>
                  )}
                  <motion.h2 
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="text-3xl md:text-5xl font-bold font-display"
                  >
                    {slide.title}
                  </motion.h2>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  {slide.content.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="flex items-start space-x-4 group"
                    >
                      <div className="mt-2 w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                      <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                        {item}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="p-6 flex items-center justify-between bg-slate-900/50 backdrop-blur-md border-t border-slate-800">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
            title={isAutoPlay ? "Pause" : "Play"}
          >
            {isAutoPlay ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <span className="text-slate-500 text-sm font-mono">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={prevSlide}
            className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            <ChevronRight size={24} />
          </button>
          <div className="w-px h-6 bg-slate-800 mx-2" />
          <button
            onClick={toggleFullScreen}
            className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
          >
            {isFullScreen ? <Minimize size={24} /> : <Maximize size={24} />}
          </button>
        </div>
      </div>
    </div>
  );
}
