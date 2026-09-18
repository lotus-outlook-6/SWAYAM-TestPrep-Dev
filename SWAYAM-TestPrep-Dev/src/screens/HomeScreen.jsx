import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubject } from '../data/dataRegistry';

export default function HomeScreen() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);
  const data = subject.data;

  const [activeMode, setActiveMode] = useState(null);
  const [completedModes, setCompletedModes] = useState({ assignment: false, nptel: false, practice: false, mock: false });
  const [isShuffled, setIsShuffled] = useState(() => {
    return localStorage.getItem(`isShuffled_${subject.id}`) === 'true';
  });
  const navigate = useNavigate();

  const toggleShuffle = () => {
    const newVal = !isShuffled;
    setIsShuffled(newVal);
    localStorage.setItem(`isShuffled_${subject.id}`, newVal.toString());
  };

  useEffect(() => {
    const checkCompletion = (mode, modeData) => {
      try {
        const isCompleted = localStorage.getItem(`isCompleted_${mode}_${subject.id}`) === 'true';
        if (isCompleted) return true;
        
        if (!modeData || !Array.isArray(modeData)) return false;

        const saved = localStorage.getItem(`answers_${mode}_${subject.id}`);
        if (!saved) return false;
        const answers = JSON.parse(saved);
        const attemptedCount = Object.keys(answers).filter(k => answers[k].hasEvaluated).length;
        const validQuestions = modeData.filter(q => q.options && q.options.length > 0 && q.text);
        return attemptedCount >= validQuestions.length && validQuestions.length > 0;
      } catch (e) {
        return false;
      }
    };

    setCompletedModes({
      assignment: checkCompletion('assignment', data.assignment),
      nptel: checkCompletion('nptel', data.nptel),
      practice: checkCompletion('practice', data.practice),
      mock: checkCompletion('mock', data.mock)
    });
  }, [subject.id, data]);

  const getCardStyle = (mode) => {
    const isActive = activeMode === mode;
    const isCompleted = completedModes[mode];
    
    if (isCompleted) {
      return isActive ? 'bg-[#e2f5ec] border border-[#4caf50] dark:bg-[#e2f5ec]/20' : 'bg-surface-container-lowest border border-[#4caf50]';
    }
    return isActive ? 'bg-primary-fixed/40 border border-primary/30' : 'bg-surface-container-lowest border border-outline-variant/30';
  };

  const getIconStyle = (mode) => {
    const isActive = activeMode === mode;
    const isCompleted = completedModes[mode];
    
    if (isCompleted) {
      return isActive ? 'bg-[#4caf50] text-white' : 'bg-[#e2f5ec] text-[#4caf50]';
    }
    return isActive ? 'bg-primary text-on-primary' : 'bg-surface-container text-on-surface-variant';
  };

  const getTickStyle = (mode) => {
    const isActive = activeMode === mode;
    const isCompleted = completedModes[mode];
    
    if (isCompleted) {
      return 'bg-[#4caf50] text-white scale-100 opacity-100';
    }
    return isActive ? 'bg-primary text-on-primary scale-100 opacity-100' : 'bg-surface-container text-surface-container-lowest scale-50 opacity-0';
  };

  const getButtonStyle = () => {
    if (!activeMode) return 'bg-surface-container text-on-surface-variant opacity-50 cursor-not-allowed';
    if (completedModes[activeMode]) return 'bg-[#4caf50] text-white hover:bg-[#43a047] active:scale-[0.98]';
    return 'bg-primary text-on-primary hover:bg-primary/90 active:scale-[0.98]';
  };

  return (
    <main className="flex flex-col relative w-full pt-16 pb-20 bg-surface min-h-screen">
      <div className="flex flex-col w-full pb-6 px-space-16">
        <div className="mb-space-16 pt-space-12 flex justify-between items-start">
          <div className="flex-1 pr-4">
            <h2 className="font-headline-md text-headline-md text-on-surface">{subject.name}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-4">Select assessment mode</p>
          </div>
          <button 
            onClick={toggleShuffle}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors shrink-0 ${isShuffled ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'}`}
            title="Toggle Global Shuffle"
          >
            <span className="material-symbols-outlined text-[22px]">shuffle</span>
          </button>
        </div>
        
        <div className="flex flex-col gap-space-12" role="radiogroup">
          {/* Assignment */}
          <div 
            onClick={() => setActiveMode('assignment')}
            className={`group relative flex items-center justify-between p-space-16 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer select-none active:scale-[0.97] ${getCardStyle('assignment')}`}
            role="radio" 
            aria-checked={activeMode === 'assignment'}
          >
            <div className="flex items-center gap-space-16 min-w-0">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${getIconStyle('assignment')}`}>
                <span className="material-symbols-outlined text-[24px]">assignment</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Assignment</h3>
            </div>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${getTickStyle('assignment')}`}>
              <span className={`material-symbols-outlined text-[16px] font-bold`}>check</span>
            </div>
          </div>
          
          {/* NPTEL Assignments (old) */}
          <div 
            onClick={() => setActiveMode('nptel')}
            className={`group relative flex items-center justify-between p-space-16 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer select-none active:scale-[0.97] ${getCardStyle('nptel')}`}
            role="radio" 
            aria-checked={activeMode === 'nptel'}
          >
            <div className="flex items-center gap-space-16 min-w-0">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${getIconStyle('nptel')}`}>
                <span className="material-symbols-outlined text-[24px]">history_edu</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">NPTEL Assignments (old)</h3>
            </div>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${getTickStyle('nptel')}`}>
              <span className={`material-symbols-outlined text-[16px] font-bold`}>check</span>
            </div>
          </div>
          
          {/* Practice Questions */}
          <div 
            onClick={() => setActiveMode('practice')}
            className={`group relative flex items-center justify-between p-space-16 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer select-none active:scale-[0.97] ${getCardStyle('practice')}`}
            role="radio" 
            aria-checked={activeMode === 'practice'}
          >
            <div className="flex items-center gap-space-16 min-w-0">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${getIconStyle('practice')}`}>
                <span className="material-symbols-outlined text-[24px]">checklist</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Practice Questions</h3>
            </div>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${getTickStyle('practice')}`}>
              <span className={`material-symbols-outlined text-[16px] font-bold`}>check</span>
            </div>
          </div>
          
          {/* Mock Exam */}
          <div 
            onClick={() => setActiveMode('mock')}
            className={`group relative flex items-center justify-between p-space-16 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer select-none active:scale-[0.97] ${getCardStyle('mock')}`}
            role="radio" 
            aria-checked={activeMode === 'mock'}
          >
            <div className="flex items-center gap-space-16 min-w-0">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${getIconStyle('mock')}`}>
                <span className="material-symbols-outlined text-[24px]">timer</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface truncate">Mock Exam</h3>
            </div>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${getTickStyle('mock')}`}>
              <span className={`material-symbols-outlined text-[16px] font-bold`}>check</span>
            </div>
          </div>
        </div>

        <div className="pt-space-24 mt-auto">
          <button 
            disabled={!activeMode}
            onClick={() => activeMode && navigate(`/${subject.id}/assessment`, { state: { mode: activeMode } })}
            className={`w-full h-touch-target-min rounded-xl font-label-lg text-label-lg flex items-center justify-center gap-space-8 shadow-md transition-all ${getButtonStyle()}`}
          >
            <span>{activeMode && completedModes[activeMode] ? 'Review Assessment' : 'Begin Assessment'}</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </main>
  );
}
