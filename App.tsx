
import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import FileUpload from './components/FileUpload';
import AnalysisView from './components/AnalysisView';
import ChatInterface from './components/ChatInterface';
import CameraScanner from './components/CameraScanner';
import InfoModal from './components/InfoModal';
import { AppState, AnalysisResult } from './types';
import { civicClient } from './services/geminiService';

const LANGUAGES = [
  { label: 'English', value: 'English' },
  { label: 'Hindi (हिन्दी)', value: 'Hindi' },
  { label: 'Marathi (मराठी)', value: 'Marathi' },
  { label: 'Tamil (தமிழ்)', value: 'Tamil' },
  { label: 'Telugu (తెలుగు)', value: 'Telugu' },
  { label: 'Bengali (বাংলা)', value: 'Bengali' },
  { label: 'Gujarati (ગુજરાતી)', value: 'Gujarati' },
  { label: 'Kannada (ಕನ್ನಡ)', value: 'Kannada' },
  { label: 'Malayalam (മലയാളം)', value: 'Malayalam' },
  { label: 'Punjabi (ਪੰਜਾਬੀ)', value: 'Punjabi' },
  { label: 'Odia (ଓଡ଼ିଆ)', value: 'Odia' },
  { label: 'Spanish (Español)', value: 'Spanish' },
  { label: 'French (Français)', value: 'French' },
  { label: 'German (Deutsch)', value: 'German' },
  { label: 'Chinese (中文)', value: 'Chinese' },
  { label: 'Arabic (العربية)', value: 'Arabic' },
  { label: 'Portuguese (Português)', value: 'Portuguese' },
  { label: 'Japanese (日本語)', value: 'Japanese' }
];

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [loadingStep, setLoadingStep] = useState(0);
  const [showCamera, setShowCamera] = useState(false);
  const [activeInfo, setActiveInfo] = useState<'how-it-works' | 'privacy' | 'help' | null>(null);

  const analysisSteps = [
    "Uploading document...",
    "Scanning for key entities...",
    "Extracting intent and legal jargon...",
    `Translating to ${preferredLanguage}...`,
    "Generating step-by-step action plan...",
    "Finalizing clarity report..."
  ];

  useEffect(() => {
    let interval: number;
    if (state === AppState.ANALYZING) {
      setLoadingStep(0);
      interval = window.setInterval(() => {
        setLoadingStep(prev => (prev < analysisSteps.length - 1 ? prev + 1 : prev));
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [state, preferredLanguage]);

  const handleFileSelect = useCallback(async (file: File) => {
    setState(AppState.ANALYZING);
    setShowCamera(false);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;
        try {
          const analysis = await civicClient.analyzeDocument(base64, file.type, preferredLanguage);
          setResult(analysis);
          setState(AppState.RESULT);
        } catch (err: any) {
          setError(err.message || "Failed to analyze document. Please check the file format.");
          setState(AppState.ERROR);
        }
      };
      reader.onerror = () => {
        setError("Error reading file.");
        setState(AppState.ERROR);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setError("An unexpected error occurred.");
      setState(AppState.ERROR);
    }
  }, [preferredLanguage]);

  const reset = () => {
    setState(AppState.IDLE);
    setResult(null);
    setError(null);
    setShowCamera(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar onOpenInfo={(type) => setActiveInfo(type)} />

      <main className="flex-grow container mx-auto px-6 py-12 max-w-5xl">
        {state === AppState.IDLE && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight md:text-5xl">
                Confidently understand <span className="text-indigo-600">official notices.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Legalese shouldn't stand in the way of your rights. Select your language, scan with camera or upload, and get instant clarity with <span className="font-semibold text-indigo-700">DecisionLens AI</span>.
              </p>
            </header>

            <div className="max-w-xl mx-auto space-y-6">
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-bold text-slate-700 px-1">Choose your language:</label>
                <div className="relative">
                  <select 
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-medium shadow-sm appearance-none focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all cursor-pointer hover:border-indigo-300"
                  >
                    {LANGUAGES.map(lang => (
                      <option key={lang.value} value={lang.value}>{lang.label}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <FileUpload 
                onFileSelect={handleFileSelect} 
                onCameraOpen={() => setShowCamera(true)}
                disabled={false} 
              />
            </div>

            {showCamera && (
              <CameraScanner 
                onCapture={handleFileSelect}
                onClose={() => setShowCamera(false)}
              />
            )}

            <section className="grid md:grid-cols-3 gap-8 pt-12">
              <FeatureCard 
                icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                title="Camera Scanning"
                description="Point your phone at any paper document for an instant digital translation."
              />
              <FeatureCard 
                icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>}
                title="Action Checklist"
                description="A step-by-step plan so you know exactly what to do and when to do it."
              />
              <FeatureCard 
                icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
                title="Secure"
                description="Your documents are analyzed securely and privately."
              />
            </section>
          </div>
        )}

        {state === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in-95 duration-500">
            <div className="relative w-48 h-48 mb-12 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-indigo-100 animate-ping opacity-20"></div>
              <div className="absolute inset-4 rounded-full border-2 border-indigo-200 animate-pulse"></div>
              
              <div className="relative z-10 w-24 h-32 bg-white rounded-lg shadow-xl border border-slate-200 flex flex-col p-4 overflow-hidden">
                <div className="w-full h-2 bg-slate-100 rounded mb-2"></div>
                <div className="w-3/4 h-2 bg-slate-100 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="w-full h-1 bg-slate-50 rounded"></div>
                  <div className="w-full h-1 bg-slate-50 rounded"></div>
                  <div className="w-full h-1 bg-slate-50 rounded"></div>
                  <div className="w-full h-1 bg-slate-50 rounded"></div>
                  <div className="w-2/3 h-1 bg-slate-50 rounded"></div>
                </div>
                <div className="absolute left-0 right-0 h-1 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
              </div>

              <div className="absolute -inset-2 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin duration-3000"></div>
            </div>

            <style>{`
              @keyframes scan {
                0%, 100% { top: 0%; }
                50% { top: 100%; }
              }
            `}</style>

            <div className="text-center max-w-sm w-full">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Analyzing Document</h3>
                <p className="text-indigo-600 font-medium animate-pulse">
                  {analysisSteps[loadingStep]}
                </p>
              </div>

              <div className="space-y-3 text-left">
                {analysisSteps.map((step, idx) => (
                  <div key={idx} className="flex items-center space-x-3 transition-all duration-500">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      idx < loadingStep 
                        ? 'bg-green-500 text-white' 
                        : idx === loadingStep 
                          ? 'bg-indigo-600 text-white animate-pulse' 
                          : 'bg-slate-200 text-slate-400'
                    }`}>
                      {idx < loadingStep ? (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : idx + 1}
                    </div>
                    <span className={`text-sm ${
                      idx < loadingStep 
                        ? 'text-slate-500 line-through' 
                        : idx === loadingStep 
                          ? 'text-slate-900 font-semibold' 
                          : 'text-slate-400'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-700 ease-out"
                  style={{ width: `${((loadingStep + 1) / analysisSteps.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {state === AppState.RESULT && result && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="lg:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <button 
                  onClick={reset}
                  className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-all group"
                >
                  <svg className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to Upload
                </button>
                <div className="flex items-center space-x-2">
                   <div className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold border border-indigo-100 flex items-center shadow-sm">
                    <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    Language: {preferredLanguage}
                  </div>
                </div>
              </div>
              <AnalysisView result={result} />
            </div>
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ChatInterface context={result} language={preferredLanguage} />
              </div>
            </div>
          </div>
        )}

        {state === AppState.ERROR && (
          <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-xl border border-red-100 p-12 text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto ring-8 ring-red-50/50">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Analysis Failed</h3>
              <p className="text-slate-600">{error || "Something went wrong while processing the document."}</p>
            </div>
            <button 
              onClick={reset}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200 active:scale-[0.98]"
            >
              Try Again
            </button>
          </div>
        )}

        {activeInfo && (
          <InfoModal 
            type={activeInfo} 
            onClose={() => setActiveInfo(null)} 
          />
        )}
      </main>

      <footer className="bg-white border-t py-12 px-6 text-center text-slate-500 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-2 grayscale opacity-60">
             <svg className="w-5 h-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
             </svg>
             <span className="font-bold text-slate-800 uppercase tracking-tighter">DecisionLens AI</span>
          </div>
          <p className="max-w-md">© 2024 DecisionLens AI. Powered by NexVoid. Empowering citizens through clarity and actionable guidance. Not a replacement for professional legal advice.</p>
          <div className="flex space-x-6 pt-2">
            <button onClick={() => setActiveInfo('privacy')} className="hover:text-indigo-600">Privacy Policy</button>
            <button onClick={() => setActiveInfo('help')} className="hover:text-indigo-600">Contact Us</button>
            <button onClick={() => setActiveInfo('how-it-works')} className="hover:text-indigo-600">FAQ</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm space-y-3 hover:shadow-md transition-shadow group">
    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
      {icon}
    </div>
    <h4 className="text-lg font-bold text-slate-900">{title}</h4>
    <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
  </div>
);

export default App;
