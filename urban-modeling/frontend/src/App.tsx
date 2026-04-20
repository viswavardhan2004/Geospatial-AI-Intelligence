import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MapHeatmap from './components/MapHeatmap';
import ForecastChart from './components/ForecastChart';
import { TrendingUp, MapPin, Building2, HardHat, CircleDollarSign, ArrowUpRight } from 'lucide-react';
import './index.css';
import 'leaflet/dist/leaflet.css';

interface Zone {
  id: number;
  name: string;
  score: number;
  avg_price: number;
  appreciation: number;
  coordinates: [number, number];
}

function App() {
  const [zones, setZones] = useState<Zone[]>([]);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/growth-zones');
        setZones(response.data);
        if (response.data.length > 0) {
          setSelectedZone(response.data[0]);
        }
      } catch (err) {
        console.error("Error fetching zones", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedZone) {
      const fetchForecast = async () => {
        try {
          const response = await axios.get(`http://localhost:5001/api/forecast/${selectedZone.id}`);
          setForecast(response.data);
        } catch (err) {
          console.error("Error fetching forecast", err);
        }
      };
      fetchForecast();
    }
  }, [selectedZone]);

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
      {/* Top Navigation */}
      <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-600 rounded-lg">
            <TrendingUp className="text-white" size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase italic">
            Urban<span className="text-emerald-500">Growth</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-all text-slate-300">
            Real Estate
          </button>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-sm font-bold text-white shadow-lg shadow-emerald-900/20">
            Trigger Scrape
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Map View (70%) */}
        <div className="flex-[7] relative border-r border-white/5">
          <MapHeatmap zones={zones} />
          
          {/* Overlay Info */}
          <div className="absolute top-4 left-4 p-4 premium-glass rounded-xl z-[1000] max-w-xs">
            <h2 className="text-sm font-bold text-slate-400 mb-1 uppercase tracking-wider">Predictive Heatmap</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Real-time visualization of urban expansion based on infrastructure spend and market demand.
            </p>
          </div>
        </div>

        {/* Details Panel (30%) */}
        <aside className="flex-[3] flex flex-col bg-slate-900/40 overflow-y-auto">
          {selectedZone ? (
            <div className="p-6 space-y-8">
              <div>
                <div className="flex items-center gap-2 text-emerald-500 mb-2">
                  <MapPin size={16} />
                  <span className="text-xs font-bold uppercase tracking-widest">Active Growth Zone</span>
                </div>
                <h2 className="text-3xl font-black text-white">{selectedZone.name}</h2>
              </div>

              {/* Score Gauge */}
              <div className="p-6 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="relative z-10">
                  <span className="text-xs font-bold text-slate-500 uppercase">Growth Velocity Score</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-6xl font-black text-emerald-400">{selectedZone.score}</span>
                    <span className="text-xl font-bold text-emerald-900">/100</span>
                    <div className="ml-auto flex items-center text-emerald-400 text-sm font-bold animate-pulse">
                      <ArrowUpRight size={16} />
                      +4.2%
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-emerald-500/10 transition-colors"></div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                  <CircleDollarSign className="text-slate-500 mb-2" size={16} />
                  <div className="text-xs text-slate-500 uppercase font-bold">Avg Price/SF</div>
                  <div className="text-lg font-bold text-white">₹{selectedZone.avg_price}</div>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
                  <TrendingUp className="text-slate-500 mb-2" size={16} />
                  <div className="text-xs text-slate-500 uppercase font-bold">Appreciation</div>
                  <div className="text-lg font-bold text-emerald-500">+{selectedZone.appreciation}%</div>
                </div>
              </div>

              {/* Forecast Card */}
              <div className="p-4 bg-slate-800/30 rounded-xl border border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Price Forecast</h3>
                  <span className="text-[10px] text-slate-500">24 MONTH PREDICTION</span>
                </div>
                <div className="h-48">
                  {forecast.length > 0 ? (
                    <ForecastChart forecastData={forecast} />
                  ) : (
                    <div className="flex items-center justify-center h-full text-slate-600 text-xs italic">
                      Generating time-series forecast...
                    </div>
                  )}
                </div>
              </div>

              {/* Top Zones List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Top Comparable Zones</h3>
                {zones.slice(0, 3).map(zone => (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className={`w-full p-3 rounded-lg flex items-center justify-between border transition-all ${
                      selectedZone.id === zone.id 
                        ? 'bg-blue-600/10 border-blue-500/50' 
                        : 'bg-slate-800/30 border-white/5 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-left">
                      <div className="text-sm font-bold text-white">{zone.name}</div>
                      <div className="text-[10px] text-slate-500">V-SCORE: {zone.score}</div>
                    </div>
                    <ArrowUpRight size={14} className={selectedZone.id === zone.id ? 'text-blue-400' : 'text-slate-600'} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-600 text-sm">
              Analyzing growth vectors...
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;
