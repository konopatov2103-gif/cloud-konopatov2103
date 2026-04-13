/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense } from 'react';
import Presentation from './components/Presentation';
import SystemDemo from './components/SystemDemo';
import { Presentation as PresentationIcon, Terminal, AlertCircle } from 'lucide-react';

// Simple Error Boundary
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("App Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-4">
            <AlertCircle className="mx-auto text-red-500" size={48} />
            <h1 className="text-2xl font-bold">Что-то пошло не так</h1>
            <p className="text-slate-400">{this.state.error?.message || "Произошла непредвиденная ошибка при загрузке приложения."}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Перезагрузить страницу
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [view, setView] = useState<'presentation' | 'demo'>('presentation');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="min-h-screen bg-slate-950" />;
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30">
        {/* Navigation Toggle */}
        <div className="fixed top-6 right-6 z-[100] flex items-center bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-1.5 rounded-2xl shadow-2xl">
          <button
            onClick={() => setView('presentation')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
              view === 'presentation' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <PresentationIcon size={18} />
            <span className="text-sm font-bold">Презентация</span>
          </button>
          <button
            onClick={() => setView('demo')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
              view === 'demo' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Terminal size={18} />
            <span className="text-sm font-bold">Демо системы</span>
          </button>
        </div>

        {/* Main Content */}
        <main className="w-full h-screen">
          <Suspense fallback={<div className="flex items-center justify-center h-full">Загрузка...</div>}>
            {view === 'presentation' ? <Presentation /> : <SystemDemo />}
          </Suspense>
        </main>

        {/* Footer Branding (only in presentation) */}
        {view === 'presentation' && (
          <div className="fixed bottom-6 left-6 z-[100] flex items-center space-x-4 text-slate-500">
            <div className="flex items-center space-x-2 text-xs font-bold tracking-widest uppercase">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>АППК • 2024</span>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

