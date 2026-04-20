import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  useIngestOSINTMutation, 
  useUploadHUMINTMutation, 
  useUploadIMINTMutation 
} from '../../store/services/intelApi';
import { Upload, FileText, Camera, Database, Check, AlertCircle } from 'lucide-react';

const UploadPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'OSINT' | 'HUMINT' | 'IMINT'>('OSINT');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  // OSINT Form State
  const [osintData, setOsintData] = useState({
    title: '',
    description: '',
    category: 'news',
    latitude: '',
    longitude: '',
  });

  const [ingestOSINT, { isLoading: isOsintLoading }] = useIngestOSINTMutation();
  const [uploadHUMINT, { isLoading: isHumintLoading }] = useUploadHUMINTMutation();
  const [uploadIMINT, { isLoading: isImintLoading }] = useUploadIMINTMutation();

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleOsintSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await ingestOSINT({
        ...osintData,
        latitude: parseFloat(osintData.latitude),
        longitude: parseFloat(osintData.longitude),
      }).unwrap();
      showToast('OSINT Data ingested successfully', 'success');
      setOsintData({ title: '', description: '', category: 'news', latitude: '', longitude: '' });
    } catch (err: any) {
      showToast(err.data?.error || 'Failed to ingest data', 'error');
    }
  };

  const onDropHumint = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const formData = new FormData();
    formData.append('file', acceptedFiles[0]);
    try {
      const result = await uploadHUMINT(formData).unwrap();
      showToast(`Uploaded ${result.inserted} reports`, 'success');
    } catch (err: any) {
      showToast('Failed to upload HUMINT file', 'error');
    }
  };

  const onDropImint = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const formData = new FormData();
    acceptedFiles.forEach(file => formData.append('images', file));
    try {
      await uploadIMINT(formData).unwrap();
      showToast('Images uploaded and processed', 'success');
    } catch (err: any) {
      showToast('Failed to upload IMINT images', 'error');
    }
  };

  const { getRootProps: getHumintProps, getInputProps: getHumintInput } = useDropzone({
    onDrop: onDropHumint,
    accept: { 'text/csv': ['.csv'], 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'], 'application/json': ['.json'] },
    multiple: false
  });

  const { getRootProps: getImintProps, getInputProps: getImintInput } = useDropzone({
    onDrop: onDropImint,
    accept: { 'image/jpeg': ['.jpg', '.jpeg'] },
    multiple: true
  });

  return (
    <div className="flex flex-col h-full bg-slate-800/50 backdrop-blur-md border-r border-slate-700 w-80">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Database className="text-blue-400" size={24} />
          Data Ingestion
        </h2>
      </div>

      <div className="flex border-b border-slate-700">
        {(['OSINT', 'HUMINT', 'IMINT'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === tab 
                ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/10' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'OSINT' && (
          <form onSubmit={handleOsintSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Title</label>
              <input
                type="text"
                value={osintData.title}
                onChange={(e) => setOsintData({...osintData, title: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Category</label>
              <select
                value={osintData.category}
                onChange={(e) => setOsintData({...osintData, category: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="news">News</option>
                <option value="social_media">Social Media</option>
                <option value="public_records">Public Records</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Description</label>
              <textarea
                value={osintData.description}
                onChange={(e) => setOsintData({...osintData, description: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-blue-500 h-24 resize-none"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Latitude</label>
                <input
                  type="number"
                  step="any"
                  value={osintData.latitude}
                  onChange={(e) => setOsintData({...osintData, latitude: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1">Longitude</label>
                <input
                  type="number"
                  step="any"
                  value={osintData.longitude}
                  onChange={(e) => setOsintData({...osintData, longitude: e.target.value})}
                  className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isOsintLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-2 rounded transition-colors flex items-center justify-center gap-2"
            >
              {isOsintLoading ? 'Ingesting...' : 'Ingest Data'}
            </button>
          </form>
        )}

        {activeTab === 'HUMINT' && (
          <div className="space-y-4">
            <div 
              {...getHumintProps()} 
              className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-emerald-500 hover:bg-emerald-500/5 transition-all cursor-pointer"
            >
              <input {...getHumintInput()} />
              <FileText className="mx-auto text-emerald-400 mb-2" size={32} />
              <p className="text-slate-300 font-medium">Drop CSV, Excel or JSON</p>
              <p className="text-xs text-slate-500 mt-1">Files will be parsed automatically</p>
            </div>
            {isHumintLoading && <div className="text-center text-emerald-400 text-sm animate-pulse">Processing file...</div>}
          </div>
        )}

        {activeTab === 'IMINT' && (
          <div className="space-y-4">
            <div 
              {...getImintProps()} 
              className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-red-500 hover:bg-red-500/5 transition-all cursor-pointer"
            >
              <input {...getImintInput()} />
              <Camera className="mx-auto text-red-400 mb-2" size={32} />
              <p className="text-slate-300 font-medium">Drop JPEGs for Analysis</p>
              <p className="text-xs text-slate-500 mt-1">Multiple files supported</p>
            </div>
            {isImintLoading && <div className="text-center text-red-400 text-sm animate-pulse">Uploading and processing images...</div>}
          </div>
        )}
      </div>

      {toast && (
        <div className={`absolute bottom-4 left-4 right-4 p-3 rounded shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom duration-300 ${
          toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {toast.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default UploadPanel;
