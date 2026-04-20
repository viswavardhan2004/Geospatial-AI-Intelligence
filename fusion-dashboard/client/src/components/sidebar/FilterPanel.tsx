import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setFilters } from '../../store/slices/mapSlice';
import { Filter, Calendar, Map as MapIcon, RefreshCw } from 'lucide-react';

const FilterPanel: React.FC = () => {
  const { filters } = useSelector((state: RootState) => state.map);
  const dispatch = useDispatch();

  const toggleType = (type: string) => {
    const newTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];
    dispatch(setFilters({ types: newTypes }));
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/50 backdrop-blur-md border-l border-slate-700 w-64">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Filter className="text-emerald-400" size={24} />
          Intelligence Filters
        </h2>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-3">Intelligence Types</label>
          <div className="space-y-2">
            {[
              { id: 'OSINT', label: 'OSINT (Blue)', color: 'bg-blue-500' },
              { id: 'HUMINT', label: 'HUMINT (Green)', color: 'bg-emerald-500' },
              { id: 'IMINT', label: 'IMINT (Red)', color: 'bg-red-500' }
            ].map(type => (
              <label key={type.id} className="flex items-center group cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={filters.types.includes(type.id)}
                    onChange={() => toggleType(type.id)}
                    className="sr-only"
                  />
                  <div className={`w-10 h-5 rounded-full transition-colors ${filters.types.includes(type.id) ? type.color : 'bg-slate-700'}`}></div>
                  <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${filters.types.includes(type.id) ? 'translate-x-5' : ''}`}></div>
                </div>
                <span className="ml-3 text-sm text-slate-300 group-hover:text-white transition-colors">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-3">Time Range</label>
          <div className="space-y-2">
            <button className="w-full bg-slate-900/50 text-left p-2 rounded text-sm text-slate-300 hover:bg-slate-900 border border-slate-700 flex items-center gap-2">
              <Calendar size={14} className="text-blue-400" />
              Last 24 Hours
            </button>
            <button className="w-full bg-slate-900/50 text-left p-2 rounded text-sm text-slate-300 hover:bg-slate-900 border border-slate-700 flex items-center gap-2">
              <Calendar size={14} className="text-blue-400" />
              Last 7 Days
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-3">Spatial Controls</label>
          <button className="w-full bg-slate-700 hover:bg-slate-600 text-white p-2 rounded text-sm font-bold flex items-center justify-center gap-2 transition-colors">
            <MapIcon size={16} />
            Fit All Markers
          </button>
        </div>
      </div>

      <div className="mt-auto p-4 border-t border-slate-700">
        <button 
          onClick={() => window.location.reload()}
          className="w-full text-slate-400 hover:text-white text-xs flex items-center justify-center gap-2 transition-colors"
        >
          <RefreshCw size={12} />
          Reset Dashboard View
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
