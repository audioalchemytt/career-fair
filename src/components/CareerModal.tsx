import React, { useState } from 'react';
import { CareerPath } from '../types/game';
import confetti from 'canvas-confetti';
import { ExternalLink, Award, BookOpen, CheckCircle, HelpCircle, Sparkles, X } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface CareerModalProps {
  career: CareerPath;
  onClose: (xpGained: number) => void;
}

export const CareerModal: React.FC<CareerModalProps> = ({ career, onClose }) => {
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [quizSuccess, setQuizSuccess] = useState<boolean>(false);

  const handleQuizSubmit = (idx: number) => {
    if (isSubmitted) return;
    setSelectedQuizIndex(idx);
    setIsSubmitted(true);

    const isCorrect = idx === career.quiz.correctIndex;
    setQuizSuccess(isCorrect);

    if (isCorrect) {
      audioEngine.playVictory();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      audioEngine.playMeow();
    }
  };

  const handleClose = () => {
    const xp = quizSuccess ? 150 : 50;
    onClose(xp);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl shadow-slate-950/80 overflow-hidden flex flex-col text-slate-200 font-sans">
        {/* Header Banner */}
        <div
          className="p-6 border-b border-slate-800 flex items-center justify-between"
          style={{ background: `linear-gradient(135deg, ${career.gemColor}15 0%, #0f172a 100%)` }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-700/80 shadow-md shrink-0"
              style={{ backgroundColor: `${career.gemColor}25` }}
            >
              <Sparkles className="w-6 h-6" style={{ color: career.gemColor }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {career.category}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Demand: <span className="text-emerald-400 font-semibold">{career.industryDemand}</span>
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight mt-1">{career.title}</h2>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm leading-relaxed">
          {/* Summary & Salary */}
          <div className="bg-[#020617]/80 p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-1">Career Overview</h3>
              <p className="text-slate-300 text-xs sm:text-sm">{career.summary}</p>
            </div>
            <div className="md:w-56 bg-[#0f172a] p-3 rounded-xl border border-slate-800 flex flex-col justify-center">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Salary Estimate</span>
              <span className="text-base font-mono font-bold text-emerald-400 mt-0.5">{career.salaryRange}</span>
            </div>
          </div>

          {/* Key Skills */}
          <div>
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              Core Competencies
            </h3>
            <div className="flex flex-wrap gap-2">
              {career.keySkills.map((skill, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-[#020617] border border-slate-800 text-slate-300 text-xs font-mono">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Educational Pathways */}
          <div>
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              Microsoft Learn Pathway
            </h3>
            <div className="space-y-3">
              {career.educationalPathway.map((step) => (
                <div key={step.stepNumber} className="p-4 rounded-xl bg-[#020617]/60 border border-slate-800 flex gap-4 items-start">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-mono font-bold text-xs text-emerald-400 shrink-0">
                    {step.stepNumber}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-semibold text-slate-100">{step.title}</h4>
                      <span className="text-xs font-mono text-slate-400">{step.duration}</span>
                    </div>
                    <p className="text-xs text-slate-300 mb-2.5">{step.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {step.recommendedModules.map((mod, j) => (
                        <span key={j} className="px-2 py-0.5 rounded bg-[#0f172a] border border-slate-800 text-[11px] font-mono text-slate-400">
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & MS Learn Official Link */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#020617]/60 border border-slate-800">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                Microsoft Credentials
              </h3>
              <div className="space-y-2">
                {career.certifications.map((cert) => (
                  <a
                    key={cert.code}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-[#0f172a] hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-xs text-slate-200 transition-colors group"
                  >
                    <div>
                      <span className="font-mono font-bold text-emerald-400 mr-2">{cert.code}</span>
                      <span>{cert.name}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0 ml-2" />
                  </a>
                ))}
              </div>
            </div>

            {/* Hands-On Projects */}
            <div className="p-4 rounded-xl bg-[#020617]/60 border border-slate-800">
              <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-fuchsia-400" />
                Portfolio Projects
              </h3>
              <ul className="space-y-2 list-disc list-inside text-xs text-slate-300">
                {career.handsOnProjects.map((proj, i) => (
                  <li key={i} className="leading-snug">{proj}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Knowledge Quiz / Check */}
          <div className="p-4 rounded-xl bg-[#020617]/90 border border-emerald-500/20">
            <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 mb-2 flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5" />
              Career Knowledge Check (+100 XP)
            </h3>
            <p className="text-xs font-medium text-slate-200 mb-3">{career.quiz.question}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {career.quiz.options.map((option, idx) => {
                let btnStyle = 'bg-[#0f172a] border-slate-800 text-slate-300 hover:border-emerald-500/50';
                if (isSubmitted) {
                  if (idx === career.quiz.correctIndex) {
                    btnStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-300';
                  } else if (idx === selectedQuizIndex) {
                    btnStyle = 'bg-rose-950/80 border-rose-500 text-rose-300';
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleQuizSubmit(idx)}
                    className={`p-3 rounded-xl border text-xs text-left transition-all ${btnStyle}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {isSubmitted && (
              <div className={`mt-3 p-3 rounded-xl text-xs border ${quizSuccess ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/50 border-rose-500/40 text-rose-300'}`}>
                <p className="font-bold font-mono mb-0.5">{quizSuccess ? '✓ Knowledge Check Passed! +100 XP Bonus' : 'Keep Learning!'}</p>
                <p>{career.quiz.explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#020617] border-t border-slate-800 flex justify-between items-center gap-4">
          <a
            href={career.msLearnUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Microsoft Learn Pathway
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handleClose}
            className="px-6 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs shadow-lg active:scale-95 transition-all"
          >
            Claim Gem & Continue
          </button>
        </div>
      </div>
    </div>
  );
};
