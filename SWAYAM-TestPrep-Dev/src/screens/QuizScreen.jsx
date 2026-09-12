import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, useOutletContext, useParams } from 'react-router-dom';
import { getThemeForTime } from '../App';
import { getSubject } from '../data/dataRegistry';

export default function QuizScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);
  const { toggleSidebar } = useOutletContext();
  const mode = location.state?.mode || 'practice';
  const modeKey = `${mode}_${subject.id}`;

  const isShuffled = localStorage.getItem(`isShuffled_${subject.id}`) === 'true';
  const shuffleKeySuffix = isShuffled ? '_shuffled' : '_unshuffled';

  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = localStorage.getItem(`currentIndex_${modeKey}${shuffleKeySuffix}`);
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [detailsAlwaysOpen, setDetailsAlwaysOpen] = useState(() => {
    return localStorage.getItem('detailsAlwaysOpen') === 'true';
  });
  const [streak, setStreak] = useState(0);
  
  // Timer Animation Logic
  const [isSpinning, setIsSpinning] = useState(false);
  const handRef = useRef(null);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef(720); // 2 rotations
  const rafRef = useRef(null);

  useEffect(() => {
    let lastTime = null;
    
    const applySimulatedTheme = (deg) => {
      const normalized = deg % 720;
      let theme = 'amoled'; // 12 AM - 4 AM
      if (normalized >= 120 && normalized < 450) theme = 'light'; // 4 AM - 3 PM
      else if (normalized >= 450 && normalized < 540) theme = 'sepia'; // 3 PM - 6 PM
      else if (normalized >= 540 && normalized < 720) theme = 'grey'; // 6 PM - 12 AM
      
      document.documentElement.setAttribute('data-theme', theme);
    };

    if (isSpinning) {
      document.documentElement.setAttribute('data-easter-egg', 'true');
      
      const animate = (time) => {
        if (lastTime === null) lastTime = time;
        const delta = time - lastTime;
        lastTime = time;
        
        rotationRef.current += delta * 0.006;
        applySimulatedTheme(rotationRef.current);
        
        if (rotationRef.current >= targetRotationRef.current) {
          rotationRef.current = targetRotationRef.current;
          if (handRef.current) {
            handRef.current.style.transition = 'none';
            handRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
          }
          setIsSpinning(false);
          return;
        }

        if (handRef.current) {
          handRef.current.style.transition = 'none';
          handRef.current.style.transform = `rotate(${rotationRef.current}deg)`;
        }
        rafRef.current = requestAnimationFrame(animate);
      };
      rafRef.current = requestAnimationFrame(animate);
    } else {
      document.documentElement.removeAttribute('data-easter-egg');
      document.documentElement.setAttribute('data-theme', getThemeForTime());
      
      const mod = rotationRef.current % 360;
      let targetRot = rotationRef.current;
      if (mod > 0 && mod < 360) {
          if (mod < 180) targetRot -= mod;
          else targetRot += (360 - mod);
      }
      rotationRef.current = targetRot;
      if (handRef.current) {
        handRef.current.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        handRef.current.style.transform = `rotate(${targetRot}deg)`;
      }
    }
    
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isSpinning]);

  // Clean up easter egg overrides if user navigates away mid-spin
  useEffect(() => {
    return () => {
      document.documentElement.removeAttribute('data-easter-egg');
      document.documentElement.setAttribute('data-theme', getThemeForTime());
    };
  }, []);

  const toggleSpinning = () => {
    setIsSpinning(prev => {
       if (!prev) {
           // Start a new 720deg cycle from current rotation
           const currentMod = rotationRef.current % 360;
           // Treat nearest snap position as the start of 12 AM (0 deg)
           targetRotationRef.current = (rotationRef.current - currentMod) + 720;
       }
       return !prev;
    });
  };
  
  // Store all answers for state preservation
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem(`answers_${modeKey}`);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem(`answers_${modeKey}`, JSON.stringify(answers));
  }, [answers, modeKey]);

  useEffect(() => {
    localStorage.setItem(`currentIndex_${modeKey}${shuffleKeySuffix}`, currentIndex.toString());
  }, [currentIndex, modeKey, shuffleKeySuffix]);
  const [isFinished, setIsFinished] = useState(false);

  const [validQuestions, setValidQuestions] = useState(() => {
    let raw = [];
    if (mode === 'assignment') raw = subject.data.assignment;
    else if (mode === 'mock') raw = subject.data.mock;
    else raw = subject.data.practice;
    
    let filtered = raw.filter(q => q.options && q.options.length > 0 && q.text);
    
    if (isShuffled) {
      const savedOrder = localStorage.getItem(`shuffledOrder_${modeKey}`);
      if (savedOrder) {
        try {
          const orderIds = JSON.parse(savedOrder);
          const orderedQuestions = [];
          for (const id of orderIds) {
            const q = filtered.find(f => f.id === id);
            if (q) orderedQuestions.push(q);
          }
          // If all valid questions are present in the saved order, return it
          if (orderedQuestions.length === filtered.length) {
            return orderedQuestions;
          }
        } catch (e) {
          console.error("Failed to parse saved shuffled order", e);
        }
      }
      
      // Generate new shuffle and save
      filtered = [...filtered];
      for (let i = filtered.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
      }
      localStorage.setItem(`shuffledOrder_${modeKey}`, JSON.stringify(filtered.map(q => q.id)));
    }
    
    return filtered;
  });

  const currentQuestion = validQuestions[currentIndex] || null;

  // Derived current state
  const currentAnswer = currentQuestion ? (answers[currentQuestion.id] || { selectedOptionId: null, hasEvaluated: false, isCorrect: false }) : { selectedOptionId: null, hasEvaluated: false, isCorrect: false };
  const { selectedOptionId, hasEvaluated } = currentAnswer;

  const getQuestionTag = () => {
    if (!currentQuestion) return "SINGLE CHOICE";
    const qId = parseInt(currentQuestion.id, 10);
    if (isNaN(qId)) return "SINGLE CHOICE";

    if (mode === 'assignment') {
      const week = Math.ceil(qId / 10);
      return `WEEK ${week}`;
    } else if (mode === 'mock') {
      const mockNum = Math.ceil(qId / 50);
      return `MOCK EXAM ${mockNum}`;
    } else {
      return `PRACTICE QUESTIONS`;
    }
  };
  
  const getInitialTime = (currentMode) => {
    if (currentMode === 'assignment') return 60 * 60; // 1 hour
    if (currentMode === 'mock') return 3.5 * 60 * 60; // 3.5 hours
    return 14 * 60 * 60; // practice = 14 hours
  };
  
  // Initialize timer based on mode
  const [timeLeft, setTimeLeft] = useState(() => {
    const saved = localStorage.getItem(`timeLeft_${modeKey}`);
    return saved ? parseInt(saved, 10) : getInitialTime(mode);
  });

  useEffect(() => {
    if (!isFinished) {
      localStorage.setItem(`timeLeft_${modeKey}`, timeLeft.toString());
    }
  }, [timeLeft, modeKey, isFinished]);



  // Timer effect
  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    if (h > 0) return `${h}:${m}:${s}`;
    return `${m}:${s}`;
  };

  const handleOptionSelect = (id) => {
    if (hasEvaluated || !currentQuestion) return;
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { ...(prev[currentQuestion.id] || {}), selectedOptionId: id, hasEvaluated: false }
    }));
  };

  const handleEvaluate = () => {
    if (selectedOptionId && !hasEvaluated && currentQuestion) {
      const correctOpt = currentQuestion.options.find(o => o.is_correct);
      const isCorrect = correctOpt && correctOpt.id === selectedOptionId;
      
      setAnswers(prev => ({
        ...prev,
        [currentQuestion.id]: { ...(prev[currentQuestion.id] || {}), hasEvaluated: true, isCorrect }
      }));
      
      if (isCorrect) {
        setStreak(prev => prev + 1);
        if (mode === 'practice') setDetailsOpen(detailsAlwaysOpen);
      } else {
        setStreak(0);
        if (mode === 'practice') setDetailsOpen(true);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < validQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setDetailsOpen(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setDetailsOpen(false);
    } else {
      navigate(-1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isFinished || !currentQuestion) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      
      if (e.key === 'ArrowLeft') {
        handleBack();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });


  if (!currentQuestion) {
    return (
      <main className="flex flex-col relative w-full pt-16 bg-surface min-h-screen items-center justify-center">
        <p className="font-headline-md">No valid questions available for {mode} mode.</p>
      </main>
    );
  }

  if (isFinished) {
    const attemptedKeys = Object.keys(answers).filter(k => answers[k].hasEvaluated);
    const correctCount = attemptedKeys.filter(k => answers[k].isCorrect).length;
    const incorrectKeys = attemptedKeys.filter(k => !answers[k].isCorrect);
    
    return (
      <main className="flex flex-col relative w-full pt-16 bg-surface min-h-screen">
        <header className="fixed top-0 w-full z-40 pt-safe bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
          <div className="h-16 px-space-16 flex items-center justify-center">
            <h1 className="font-headline-sm text-headline-sm text-on-surface truncate">Assessment Complete</h1>
          </div>
        </header>
        
        <div className="flex flex-col px-space-16 pt-space-32 gap-space-16 max-w-xl mx-auto w-full pb-[120px]">
          <div className="p-space-24 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col items-center justify-center gap-space-8 text-center border border-outline-variant/30">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-space-8">
              <span className="material-symbols-outlined text-[40px]">workspace_premium</span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface">Your Score</h2>
            <div className="flex items-baseline gap-space-4">
              <span className="font-display-md text-display-md text-primary font-bold">{correctCount}</span>
              <span className="font-headline-sm text-headline-sm text-on-surface-variant">/ {validQuestions.length}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-space-8">
            <h3 className="font-title-md text-title-md text-on-surface font-semibold px-space-8">Summary</h3>
            <div className="grid grid-cols-2 gap-space-12">
              <div className="p-space-16 rounded-xl bg-surface-container shadow-sm flex flex-col gap-space-4">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Attempted</span>
                <span className="font-headline-sm text-headline-sm text-on-surface">{attemptedKeys.length}</span>
              </div>
              <div className="p-space-16 rounded-xl bg-error-container/20 border border-error/20 shadow-sm flex flex-col gap-space-4">
                <span className="font-label-md text-label-md text-error uppercase tracking-wider">Incorrect</span>
                <span className="font-headline-sm text-headline-sm text-error">{incorrectKeys.length}</span>
              </div>
            </div>
          </div>

          {incorrectKeys.length > 0 && (
            <div className="flex flex-col gap-space-8 mt-space-16">
              <h3 className="font-title-md text-title-md text-on-surface font-semibold px-space-8">Questions to Review</h3>
              <div className="flex flex-col gap-space-12">
                {incorrectKeys.map(key => {
                  const q = validQuestions.find(v => v.id === key);
                  if (!q) return null;
                  return (
                    <div key={key} className="p-space-16 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/30 flex flex-col gap-space-12">
                      <div className="flex items-start gap-space-8">
                        <div className="h-6 px-2 min-w-[24px] rounded bg-error/10 text-error flex items-center justify-center font-label-sm font-bold shrink-0 mt-0.5">
                          Q{q.id}
                        </div>
                        <span className="font-label-lg text-on-surface leading-snug">{q.text}</span>
                      </div>
                      <div className="p-space-12 rounded-lg bg-secondary-fixed/20 border border-secondary/20 flex flex-col gap-space-4">
                         <span className="font-label-sm text-secondary font-bold uppercase tracking-wider">Correct Answer</span>
                         <span className="font-body-md text-on-surface font-semibold">{q.options.find(o => o.is_correct)?.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        
        <div className="fixed bottom-0 inset-x-0 bg-surface-container-lowest/90 backdrop-blur-lg px-space-16 py-space-12 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-50">
          <div className="max-w-xl mx-auto flex gap-space-12">
            <button 
              onClick={() => setIsFinished(false)}
              className="flex-1 h-12 rounded-full bg-surface-container text-on-surface font-label-lg font-bold flex items-center justify-center hover:bg-surface-container-high transition-colors shadow-sm"
            >
              Review Quiz
            </button>
            <button 
              onClick={() => navigate('/')}
              className="flex-1 h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center shadow-md hover:bg-primary/95 transition-all"
            >
              Return Home
            </button>
          </div>
        </div>
      </main>
    );
  }

  const rawProgress = ((currentIndex + 1) / validQuestions.length) * 100;
  const progressPercentage = Math.max(1, rawProgress); // Ensure at least a sliver is visible

  return (
    <main className="flex flex-col relative w-full pt-16 bg-surface min-h-screen">
      {/* Top Header - Timer and Streak */}
      <header className="fixed top-0 w-full z-40 pt-safe bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 px-space-8 flex items-center justify-between">
          <div className="flex items-center gap-space-8">
            <button 
              onClick={() => navigate(`/${subject.id}`)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h1 className="font-headline-sm text-[16px] sm:text-headline-sm text-on-surface truncate hidden sm:block">{subject.name}</h1>
              <h1 className="font-headline-sm text-[16px] sm:text-headline-sm text-on-surface truncate sm:hidden">{subject.id.toUpperCase()}</h1>
              <div className="flex items-center gap-1 mt-0.5 opacity-80">
                <span className="material-symbols-outlined text-[12px] text-on-surface-variant">
                  {mode === 'assignment' ? 'assignment' : mode === 'mock' ? 'timer' : 'checklist'}
                </span>
                <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-wide font-semibold">
                  {mode === 'practice' ? 'Practice Questions' : mode === 'assignment' ? 'Assignment' : 'Mock Paper'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-space-8">
            {/* Timer */}
            <div 
              className="flex items-center justify-center gap-space-4 px-space-8 py-space-4 rounded-full bg-surface-container text-on-surface tabular-nums min-w-[96px] cursor-pointer hover:bg-surface-container-high transition-colors"
              onClick={toggleSpinning}
              title="Toggle Timer Animation"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary shrink-0">
                <circle cx="12" cy="14" r="8" />
                <path d="M10 2h4" />
                <path d="M12 2v4" />
                <path d="M18.3 8.7l1.4-1.4" />
                <line 
                  ref={handRef}
                  x1="12" y1="14" x2="12" y2="9" 
                  style={{ transformOrigin: "12px 14px" }} 
                />
              </svg>
              <span className="font-medium inline-block min-w-[64px] text-center">{formatTime(timeLeft)}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-col w-full pb-space-32">
        {/* Progress Header Component */}
        <div className="sticky top-16 z-40 bg-surface/95 backdrop-blur-md shadow-sm">
          <div className="flex flex-col px-space-16 pt-space-12 pb-space-8 gap-space-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-8">
                <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">Question {currentIndex + 1}</span>
                <span className="font-tabular-nums text-tabular-nums text-on-surface-variant font-medium">of {validQuestions.length}</span>
              </div>
            </div>
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progressPercentage}%` }}></div>
            </div>
          </div>
        </div>

        {/* Main Question Body */}
        <div className="flex flex-col px-space-16 pt-space-16 gap-space-16 max-w-xl mx-auto w-full pb-[120px]">
          {/* Question Stem Card */}
          <div className="p-space-16 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-8">
            <div className="flex items-center justify-between gap-space-8">
              <span className="px-space-8 py-space-2 rounded bg-surface-container font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">{getQuestionTag()}</span>
            </div>
            <p className="font-question-stem text-question-stem text-on-surface whitespace-pre-wrap">
              <span className="font-bold mr-2 opacity-70">Q{currentQuestion.id}.</span>
              {currentQuestion.text}
            </p>
            {currentQuestion.table && currentQuestion.table.length > 0 && (
              <div className="mt-space-12 overflow-hidden rounded-xl border border-outline-variant/30">
                <table className="w-full text-left border-collapse">
                  <tbody>
                    {currentQuestion.table.map((row, rowIndex) => (
                      <tr key={rowIndex} className="border-b border-outline-variant/30 last:border-b-0">
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className={`p-space-12 ${cellIndex === 0 ? 'bg-surface-container-low font-semibold' : 'bg-surface-container-lowest'} border-r border-outline-variant/30 last:border-r-0 align-top`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Options Section */}
          <div className="flex flex-col gap-space-12">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOptionId === option.id;
              
              let optionStyle = "p-space-12 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/30";
              let badgeStyle = "bg-surface-container text-on-surface font-semibold";
              let textStyle = "text-on-surface font-body-lg";
              
              if (hasEvaluated) {
                if (option.is_correct) {
                  optionStyle = "p-space-12 rounded-xl bg-secondary-fixed/20 shadow-[0_0_0_2px_var(--color-secondary),0_4px_12px_rgba(104,219,169,0.15)] border border-transparent";
                  badgeStyle = "bg-secondary text-on-secondary font-bold";
                  textStyle = "text-on-secondary-fixed font-semibold";
                } else if (isSelected && !option.is_correct) {
                  // User selected this, and it's wrong (just red border and red text, no cross icon as per instructions)
                  optionStyle = "p-space-12 rounded-xl bg-error-container/10 shadow-[0_0_0_2px_var(--color-error),0_4px_12px_rgba(255,180,171,0.15)] border border-transparent";
                  badgeStyle = "bg-error text-on-error font-bold";
                  textStyle = "text-error font-semibold";
                }
              } else if (isSelected) {
                optionStyle = "p-space-12 rounded-xl bg-primary-fixed/20 shadow-[0_0_0_2px_#4f46e5,0_4px_12px_rgba(79,70,229,0.12)] border border-transparent";
                badgeStyle = "bg-primary text-on-primary font-bold";
              }

              return (
                <div 
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  className={`flex items-center justify-between cursor-pointer transition-colors ${optionStyle}`}
                >
                  <div className="flex items-center gap-space-12 min-w-0">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-label-lg text-label-lg shrink-0 transition-colors ${badgeStyle}`}>
                      {option.id.toUpperCase()}
                    </div>
                    <div className="flex flex-col">
                      <span className={`font-body-lg text-body-lg ${textStyle}`}>{option.text}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Details Drawer / Explanation Sheet */}
          {hasEvaluated && mode === 'practice' && (
            <div className="rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/30 flex flex-col overflow-hidden transition-all duration-200">
              <button 
                aria-expanded={detailsOpen}
                className="w-full flex items-center justify-between p-space-16 bg-surface-container-lowest transition-colors text-left cursor-pointer"
                onClick={() => setDetailsOpen(!detailsOpen)}
                type="button"
              >
                <div className="flex items-center gap-space-12">
                  <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                    <span className="material-symbols-outlined text-[20px]">info</span>
                  </div>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">Details</span>
                </div>
                <span className={`material-symbols-outlined text-[24px] text-on-surface-variant transition-transform duration-200 ${detailsOpen ? '' : 'rotate-180'}`}>expand_less</span>
              </button>
              
              <div className={`px-space-16 pb-space-16 pt-0 flex flex-col ${detailsOpen ? '' : 'hidden'}`}>
                <div className="p-space-16 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md">
                  <p className="text-on-surface">The correct answer is Option {currentQuestion.options.find(o => o.is_correct)?.id?.toUpperCase() || 'Unknown'}. {currentQuestion.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-surface-container-lowest/90 backdrop-blur-lg px-space-16 py-space-12 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-50">
        <div className="max-w-xl mx-auto flex items-center gap-space-12">
          {/* Back Button */}
          <button 
            onClick={handleBack}
            className="h-12 w-12 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center shrink-0 shadow-sm active:scale-95" 
            type="button"
            aria-label="Back"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          
          {/* Eye Button (Only in practice mode) */}
          {mode === 'practice' && (
            <button 
              onClick={() => {
                if (hasEvaluated) {
                  const newVal = !detailsOpen;
                  setDetailsOpen(newVal);
                  setDetailsAlwaysOpen(newVal);
                  localStorage.setItem('detailsAlwaysOpen', newVal.toString());
                }
              }}
              disabled={!hasEvaluated}
              className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 shadow-sm ring-2 transition-all ${hasEvaluated ? 'bg-primary-fixed text-primary hover:bg-primary-fixed-dim active:scale-95 ring-primary/20 cursor-pointer' : 'bg-surface-container text-on-surface-variant opacity-50 cursor-not-allowed ring-transparent'}`} 
              type="button"
              aria-label="Toggle Details"
            >
              <span className="material-symbols-outlined text-[22px]">visibility</span>
            </button>
          )}
          
          {/* Main Action Button (Submit or Next) */}
          <div className="flex-1">
            {!hasEvaluated ? (
              <button 
                onClick={handleEvaluate}
                disabled={!selectedOptionId}
                className={`w-full h-12 rounded-full font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-8 shadow-sm transition-all ${selectedOptionId ? 'bg-primary text-on-primary hover:bg-primary/95 active:translate-y-0.5' : 'bg-surface-container text-on-surface-variant opacity-50'}`}
                type="button"
              >
                <span>Submit</span>
              </button>
            ) : (
              <button 
                onClick={handleNext}
                className="w-full h-12 rounded-full bg-primary text-on-primary font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-8 shadow-[0_2px_0_#271bb8,0_4px_8px_rgba(53,37,205,0.25)] hover:bg-primary/95 active:translate-y-0.5 active:shadow-none transition-all" 
                type="button"
              >
                <span>{currentIndex < validQuestions.length - 1 ? "Next Question" : "Finish Assessment"}</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
