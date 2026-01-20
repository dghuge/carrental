
import React, { useState } from 'react';
import { getCarRecommendation, getTripItinerary } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'recommend' | 'plan'>('recommend');

  const handleAction = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResponse('');
    
    try {
      if (mode === 'recommend') {
        const res = await getCarRecommendation(query);
        setResponse(res || '');
      } else {
        const res = await getTripItinerary(query, 3);
        setResponse(res || '');
      }
    } catch (e) {
      setResponse('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-assistant" className="max-w-4xl mx-auto p-6 md:p-10 bg-white rounded-3xl shadow-xl border border-slate-200">
      <div className="text-center mb-10">
        <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Smart Assistant</span>
        <h2 className="text-3xl font-bold text-slate-900 mb-4 brand-font">Morya AI Concierge</h2>
        <p className="text-slate-500">Need help choosing a car or planning your next adventure? Just ask!</p>
      </div>

      <div className="flex gap-2 mb-6 p-1 bg-slate-100 rounded-xl max-w-xs mx-auto">
        <button 
          onClick={() => setMode('recommend')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'recommend' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Get Recommendation
        </button>
        <button 
          onClick={() => setMode('plan')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'plan' ? 'bg-white text-blue-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Plan Trip
        </button>
      </div>

      <div className="space-y-6">
        <div className="relative">
          <textarea 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={mode === 'recommend' ? "Ex: I need a spacious car for a family of 5 for a weekend trip..." : "Ex: Mahabaleshwar"}
            className="w-full p-4 pr-12 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[120px] outline-none"
          />
          <button 
            onClick={handleAction}
            disabled={loading}
            className="absolute bottom-4 right-4 bg-blue-900 text-white p-2 rounded-lg hover:bg-yellow-500 hover:text-blue-900 transition-colors disabled:opacity-50"
          >
            {loading ? (
              <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            )}
          </button>
        </div>

        {response && (
          <div className="p-6 bg-slate-50 rounded-2xl border border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813a3.75 3.75 0 0 0 2.576-2.576l.813-2.846A.75.75 0 0 1 9 4.5ZM19.321 12.423a.75.75 0 0 1 .654.409l.351.767a1.875 1.875 0 0 0 1.155 1.155l.767.351a.75.75 0 0 1 0 1.39l-.767.351a1.875 1.875 0 0 0-1.155 1.155l-.351.767a.75.75 0 0 1-1.39 0l-.351-.767a1.875 1.875 0 0 0-1.155-1.155l-.767-.351a.75.75 0 0 1 0-1.39l.767-.351a1.875 1.875 0 0 0 1.155-1.155l.351-.767a.75.75 0 0 1 .736-.409Zm-7.463 6.13a.75.75 0 0 1 .654.409l.351.767a1.875 1.875 0 0 0 1.155 1.155l.767.351a.75.75 0 0 1 0 1.39l-.767.351a1.875 1.875 0 0 0-1.155 1.155l-.351.767a.75.75 0 0 1-1.39 0l-.351-.767a1.875 1.875 0 0 0-1.155-1.155l-.767-.351a.75.75 0 0 1 0-1.39l.767-.351a1.875 1.875 0 0 0 1.155-1.155l.351-.767a.75.75 0 0 1 .736-.409Z" clipRule="evenodd" />
              </svg>
              AI Insights
            </h4>
            <div className="text-slate-700 leading-relaxed whitespace-pre-wrap">
              {response}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;
