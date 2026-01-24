
import React from 'react';

interface InfoModalProps {
  type: 'how-it-works' | 'privacy' | 'help';
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ type, onClose }) => {
  const content = {
    'how-it-works': {
      title: 'How DecisionLens AI Works',
      icon: (
        <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      sections: [
        {
          heading: '1. Scan or Upload',
          text: 'Snap a clear photo of your paper document using our "Decision Camera" or upload a PDF/Image file directly. Our lens technology optimizes the capture for AI reading.'
        },
        {
          heading: '2. AI Processing',
          text: 'Powered by advanced Gemini 2.5 Flash models, we scan the text to identify legal jargon, government circular intent, and critical deadlines that are often hidden in complex language.'
        },
        {
          heading: '3. Multi-language Clarification',
          text: 'The analysis is instantly translated into your preferred native language (Marathi, Hindi, Tamil, etc.), explaining the "What, Why, and When" in plain language.'
        },
        {
          heading: '4. Action Checklist',
          text: 'Get a prioritized, step-by-step checklist of exactly what you need to do next to remain compliant and avoid penalties.'
        }
      ]
    },
    'privacy': {
      title: 'Privacy & Security',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      sections: [
        {
          heading: 'Ephemeral Processing',
          text: 'Your documents are processed in real-time. Once the analysis is complete, DecisionLens AI does not store your files on its servers.'
        },
        {
          heading: 'Encryption',
          text: 'All data transmitted between your device and our processing engine is encrypted using industry-standard SSL/TLS protocols.'
        },
        {
          heading: 'No Personal Profiling',
          text: 'NexVoid does not use your document data to build personal profiles or for targeted advertising. The data is used solely to generate your specific analysis.'
        },
        {
          heading: 'Your Control',
          text: 'You choose when to upload and what to scan. You can reset the app state at any time to clear the current analysis from your local browser session.'
        }
      ]
    },
    'help': {
      title: 'Help & Support',
      icon: (
        <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      sections: [
        {
          heading: 'Contact Us',
          text: 'For any technical assistance, feedback, or inquiries, please contact us directly at sujitmoharkar0070@gmail.com'
        },
        {
          heading: 'Supported Documents',
          text: 'DecisionLens works best with property tax notices, utility bills, court summons, local government circulars, and institutional rule changes.'
        },
        {
          heading: 'Getting Best Results',
          text: 'Ensure good lighting when using the camera. If uploading a PDF, ensure the text is readable and not heavily blurred.'
        },
        {
          heading: 'Language Not Listed?',
          text: 'We are constantly adding new languages. Currently, we support 15+ major global and regional Indian languages including Marathi, Hindi, and Tamil.'
        },
        {
          heading: 'Legal Disclaimer',
          text: 'DecisionLens AI provides informational guidance based on AI interpretation. It is not a licensed legal service. For high-stakes legal matters, always consult a qualified professional.'
        }
      ]
    }
  };

  const current = content[type];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">
              {current.icon}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{current.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400 hover:text-slate-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-8 space-y-8">
          {current.sections.map((s, i) => (
            <div key={i} className="space-y-2">
              <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{s.heading}</h3>
              <p className="text-slate-600 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
