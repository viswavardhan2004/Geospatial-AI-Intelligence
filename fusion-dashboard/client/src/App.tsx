import React from 'react';
import IntelligenceMap from './components/map/IntelligenceMap';
import UploadPanel from './components/sidebar/UploadPanel';
import FilterPanel from './components/sidebar/FilterPanel';
import { Shield, Layers, Settings, User } from 'lucide-react';

function App() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 font-sans text-slate-200">
      {/* Top Header */}
      <header className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-blue-600 rounded-lg shadow-lg shadow-blue-900/20">
            <Shield className="text-white" size={20} />
          </div>
          <h1 className="text-lg font-black tracking-tight text-white uppercase italic">
            Fusion <span className="text-blue-500">Dash</span>
          </h1>
          <div className="h-4 w-px bg-slate-700 ml-2"></div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
            Global Intel Core v1.0
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-medium text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            LIVE SYNC ACTIVE
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white">
              <Layers size={20} />
            </button>
            <button className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white">
              <Settings size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center border border-white/20 ml-2 cursor-pointer shadow-lg">
              <User size={16} className="text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex flex-1 relative overflow-hidden">
        {/* Left Sidebar: Ingestion */}
        <div className="z-20">
          <UploadPanel />
        </div>

        {/* Center: Map */}
        <main className="flex-1 relative z-10">
          <IntelligenceMap />
        </main>

        {/* Right Sidebar: Filters */}
        <div className="z-20">
          <FilterPanel />
        </div>
      </div>
      
      {/* Footer / Status Bar */}
      <footer className="h-8 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-4 text-[10px] font-bold text-slate-500 uppercase z-50">
        <div className="flex gap-4">
          <span>LAT: 51.505°N</span>
          <span>LNG: 0.09°W</span>
          <span>WGS84 COORDINATE SYSTEM</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-blue-500">MDB CLUSTER: CONNECTED</span>
          <span className="text-emerald-500">S3 STORAGE: READY</span>
          <span>© 2026 GEOSPATIAL INTELLIGENCE SYSTEMS</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
