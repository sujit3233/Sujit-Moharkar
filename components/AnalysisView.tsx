
import React, { useState } from 'react';
import { AnalysisResult } from '../types';

interface AnalysisViewProps {
  result: AnalysisResult;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ result }) => {
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');

  const urgencyColors = {
    High: 'bg-red-50 text-red-700 border-red-200',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200',
    Low: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a backend
    console.log('Feedback submitted:', { rating, comment, docTitle: result.title });
    setFeedbackSubmitted(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Summary Section */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-slate-900">{result.title}</h2>
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${urgencyColors[result.urgency]}`}>
            {result.urgency} Priority
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">In Plain English</h3>
              <p className="text-lg text-slate-700 leading-relaxed">{result.summary}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Notice Intent</h3>
              <p className="text-slate-600">{result.intent}</p>
            </div>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-5 space-y-4 border border-slate-100">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Deadline</p>
              <p className="text-lg font-bold text-slate-900">{result.deadline || 'No specific date'}</p>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs font-bold text-slate-400 uppercase mb-1">Consequences of Inaction</p>
              <p className="text-sm text-slate-600 italic">"{result.consequences}"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Plan */}
      <section className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900 px-2 flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          Your Step-by-Step Action Plan
        </h3>
        
        <div className="grid gap-4">
          {result.requiredActions.map((action, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <div className="flex-grow">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900">{action.step}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    action.priority === 'High' ? 'bg-red-100 text-red-700' : 
                    action.priority === 'Medium' ? 'bg-amber-100 text-amber-700' : 
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {action.priority}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{action.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Help Section */}
      <section className="bg-indigo-900 rounded-2xl p-6 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="text-lg font-bold mb-2">Need more help?</h3>
          <p className="text-indigo-100 text-sm mb-4 max-w-lg">
            This analysis is based on AI interpretation. If you have specific questions or the notice is of severe legal nature, we recommend contacting the official department directly.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-indigo-800 bg-opacity-50 px-4 py-2 rounded-lg">
              <span className="text-xs text-indigo-300 block mb-1">Official Support</span>
              <span className="font-medium">{result.contactDetails}</span>
            </div>
          </div>
        </div>
        <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-indigo-500 rounded-full opacity-10 blur-3xl"></div>
      </section>

      {/* Feedback Section */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm overflow-hidden">
        {!feedbackSubmitted ? (
          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Was this analysis helpful?</h3>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="p-1 focus:outline-none transition-transform hover:scale-110"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                  >
                    <svg
                      className={`w-6 h-6 ${
                        star <= (hover || rating) ? 'text-amber-400 fill-current' : 'text-slate-200'
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Any specific feedback on accuracy or clarity? (optional)"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all outline-none min-h-[80px] resize-none"
            />
            <button
              type="submit"
              disabled={rating === 0}
              className="w-full py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:bg-slate-300 transition-all active:scale-[0.98]"
            >
              Submit Feedback
            </button>
          </form>
        ) : (
          <div className="text-center py-4 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="font-bold text-slate-900">Thank you for your feedback!</h4>
            <p className="text-sm text-slate-500">Your input helps us improve DecisionLens for everyone.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default AnalysisView;
