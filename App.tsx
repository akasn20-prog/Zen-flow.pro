
import React, { useState, useEffect } from 'react';
import { ToolType } from './types';
import ImageGenerator from './components/ImageGenerator';
import LiveSensei from './components/LiveSensei';
import IdeaHub from './components/IdeaHub';
import SmartSearch from './components/SmartSearch';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.LIVE_SENSEI);
  const [isAppLoading, setIsAppLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const renderTool = () => {
    switch (activeTool) {
      case ToolType.VISIONARY: return <ImageGenerator />;
      case ToolType.LIVE_SENSEI: return <LiveSensei />;
      case ToolType.IDEA_HUB: return <IdeaHub />;
      case ToolType.SMART_SEARCH: return <SmartSearch />;
      default: return <LiveSensei />;
    }
  };

  if (isAppLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-[#030712] selection:bg-indigo-500/30 text-white flex flex-col">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center font-outfit font-black text-xl shadow-lg shadow-indigo-500/20">
            Z
          </div>
          <span className="text-xl font-outfit font-bold tracking-tight">ZenFlow<span className="text-indigo-400">.pro</span></span>
        </div>

        <div className="hidden lg:flex bg-white/5 p-1 rounded-2xl border border-white/10">
          <button 
            onClick={() => setActiveTool(ToolType.LIVE_SENSEI)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTool === ToolType.LIVE_SENSEI ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Sensei (Voice/Vision)
          </button>
          <button 
            onClick={() => setActiveTool(ToolType.SMART_SEARCH)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTool === ToolType.SMART_SEARCH ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Discovery (Search)
          </button>
          <button 
            onClick={() => setActiveTool(ToolType.VISIONARY)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTool === ToolType.VISIONARY ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Visionary (Image)
          </button>
          <button 
            onClick={() => setActiveTool(ToolType.IDEA_HUB)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTool === ToolType.IDEA_HUB ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Idea Hub
          </button>
        </div>

        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center">
             <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 pt-12 pb-32 px-4">
        {renderTool()}
      </main>

      {/* Persistent Credit Footer */}
      <footer className="w-full py-12 px-6 border-t border-white/5 flex flex-col items-center justify-center space-y-2 opacity-50 hover:opacity-100 transition-opacity">
        <p className="text-[10px] md:text-xs font-bold tracking-[0.4em] text-gray-400 uppercase text-center">
          SPIDER DEVELOPMENT IT COMPANY
        </p>
        <p className="text-[9px] md:text-[10px] tracking-[0.2em] text-indigo-400 font-medium uppercase text-center">
          DEVELOP BY TANVIR KHAN
        </p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 glass rounded-full px-6 py-4 flex space-x-8 border border-white/10 shadow-2xl z-50">
        {[
          { type: ToolType.LIVE_SENSEI, icon: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" },
          { type: ToolType.SMART_SEARCH, icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" },
          { type: ToolType.VISIONARY, icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
          { type: ToolType.IDEA_HUB, icon: "M13 10V3L4 14h7v7l9-11h-7z" }
        ].map((btn) => (
          <button 
            key={btn.type}
            onClick={() => setActiveTool(btn.type)}
            className={`p-3 rounded-full transition-all transform active:scale-75 ${activeTool === btn.type ? 'bg-indigo-600 text-white scale-110 shadow-lg shadow-indigo-500/50' : 'text-gray-400'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={btn.icon} />
            </svg>
          </button>
        ))}
      </nav>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/5 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/5 blur-[150px] rounded-full animate-pulse delay-700"></div>
      </div>
    </div>
  );
};

export default App;
