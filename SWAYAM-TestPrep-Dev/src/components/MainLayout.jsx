import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, useParams } from 'react-router-dom';
import { subjects, getSubject } from '../data/dataRegistry';

export default function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showResetPopup, setShowResetPopup] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract subjectId from URL or fallback to rms
  const pathParts = location.pathname.split('/');
  const subjectId = (pathParts[1] && subjects[pathParts[1]]) ? pathParts[1] : 'rms';
  
  const currentSubject = getSubject(subjectId);
  const isHomeOrPdf = location.pathname === `/${subjectId}` || location.pathname === `/${subjectId}/pdf`;
  const isPractice = location.pathname === `/${subjectId}/assessment`;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const [resetSubject, setResetSubject] = useState('rms');
  const [resetSelections, setResetSelections] = useState(() => Object.keys(subjects).reduce((acc, key) => ({ ...acc, [key]: [] }), {}));

  useEffect(() => {
    if (showResetPopup) {
      setResetSubject(subjectId || 'rms');
      setResetSelections(Object.keys(subjects).reduce((acc, key) => ({ ...acc, [key]: [] }), {}));
    }
  }, [showResetPopup, subjectId]);

  const hasData = (mode, subj) => {
    return !!(
      localStorage.getItem(`answers_${mode}_${subj}`) ||
      localStorage.getItem(`timeLeft_${mode}_${subj}`) ||
      localStorage.getItem(`currentIndex_${mode}_${subj}`) ||
      localStorage.getItem(`currentIndex_${mode}_${subj}_shuffled`) ||
      localStorage.getItem(`currentIndex_${mode}_${subj}_unshuffled`) ||
      localStorage.getItem(`shuffledOrder_${mode}_${subj}`)
    );
  };

  const handleReset = () => {
    Object.keys(subjects).forEach(subj => {
      const modes = resetSelections[subj] || [];
      modes.forEach(mode => {
        localStorage.removeItem(`answers_${mode}_${subj}`);
        localStorage.removeItem(`timeLeft_${mode}_${subj}`);
        
        // Clear all possible currentIndex keys
        localStorage.removeItem(`currentIndex_${mode}_${subj}`);
        localStorage.removeItem(`currentIndex_${mode}_${subj}_shuffled`);
        localStorage.removeItem(`currentIndex_${mode}_${subj}_unshuffled`);
        
        // Clear saved shuffle orders
        localStorage.removeItem(`shuffledOrder_${mode}_${subj}`);
      });
      
      // Clear global shuffled state for the subject if practice is reset
      if (modes.includes('practice')) {
        localStorage.removeItem(`isShuffled_${subj}`);
      }
    });
    
    setShowResetPopup(false);
    window.location.reload();
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-screen">
      {/* Top Header */}
      <header className="fixed top-0 w-full z-40 pt-safe bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 px-space-16 flex items-center justify-between">
          <div className="flex items-center gap-space-12">
            {isHomeOrPdf ? (
              <button 
                aria-label="Open Subject Menu" 
                onClick={toggleSidebar}
                className="w-11 h-11 flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">menu</span>
              </button>
            ) : (
              <button 
                aria-label="Navigate Back" 
                onClick={() => navigate(-1)}
                className="w-11 h-11 flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[24px]">arrow_back</span>
              </button>
            )}
            
            <div className="flex flex-col">
              {location.pathname === `/${subjectId}` ? (
                <div className="flex items-center gap-space-8">
                  <h1 className="text-headline-sm font-headline-sm text-on-surface truncate">SWAYAM TestPrep Dev</h1>
                </div>
              ) : (
                <h1 className="font-headline-sm text-headline-sm text-on-surface truncate">SWAYAM TestPrep Dev</h1>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-space-8">
            {isPractice && (
              <div className="flex items-center gap-space-4 px-space-8 py-space-4 rounded-full bg-surface-container text-on-surface tabular-nums">
                <span className="material-symbols-outlined text-[16px] text-primary">timer</span>
                <span className="font-medium inline-block min-w-[64px] text-center">15:00</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <Outlet context={{ toggleSidebar }} />

      {/* Sidebar Drawer */}
      <div 
        className={`fixed inset-0 z-50 flex ${isSidebarOpen ? '' : 'pointer-events-none'}`}
      >
        <div 
          className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={toggleSidebar}
        ></div>
        
        <div 
          className={`relative z-50 w-[84%] max-w-[340px] bg-surface-container-lowest h-full shadow-[4px_0_24px_rgba(0,0,0,0.15)] flex flex-col transform transition-transform duration-300 ease-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="p-space-16 pt-space-20 bg-surface-container-low flex flex-col gap-space-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-12">
                <img src="/logo.png" alt="TestPrep Logo" className="w-8 h-8 rounded-lg object-contain" />
                <div className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm text-on-surface">SWAYAM TestPrep Dev</span>
                </div>
              </div>
              <button 
                onClick={toggleSidebar}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant active:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto px-space-12 py-space-16 flex flex-col gap-space-4">
            {Object.entries(
              Object.values(subjects).reduce((acc, subject) => {
                const cat = subject.category || 'NPTEL Subjects';
                if (!acc[cat]) acc[cat] = [];
                acc[cat].push(subject);
                return acc;
              }, {})
            ).map(([category, catSubjects]) => (
              <React.Fragment key={category}>
                <span className="px-space-8 py-space-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mt-2">{category}</span>
                {catSubjects.map((subject) => (
                  <button 
                    key={subject.id}
                    onClick={() => { toggleSidebar(); navigate(`/${subject.id}`); }}
                    className={`flex items-center justify-between px-space-12 py-space-12 rounded-xl transition-transform active:scale-[0.98] ${subjectId === subject.id ? 'bg-primary-fixed text-on-primary-fixed shadow-sm' : 'hover:bg-surface-container text-on-surface'}`}
                  >
                    <div className="flex items-center gap-space-12">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${subjectId === subject.id ? 'bg-primary text-on-primary shadow-sm' : 'bg-surface-container-high text-on-surface-variant'}`}>
                        <span className="material-symbols-outlined text-[22px]">{subject.icon}</span>
                      </div>
                      <span className="font-headline-sm text-[16px] leading-tight text-left">{subject.name}</span>
                    </div>
                  </button>
                ))}
              </React.Fragment>
            ))}

            <div className="my-space-8 border-t border-outline-variant/30"></div>
          
            <button 
              onClick={() => {
                if (location.pathname === `/${subjectId}`) {
                  setShowResetPopup(true);
                  setIsSidebarOpen(false);
                }
              }}
              disabled={location.pathname !== `/${subjectId}`}
              className={`flex items-center justify-between px-space-12 py-space-12 rounded-xl transition-colors ${location.pathname !== `/${subjectId}` ? 'opacity-40 cursor-not-allowed text-error' : 'hover:bg-error/10 text-error'}`}
            >
              <div className="flex items-center gap-space-12">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-error">
                  <span className="material-symbols-outlined text-[22px]">restart_alt</span>
                </div>
                <span className="font-label-lg text-label-lg text-left">Reset all data</span>
              </div>
            </button>
          </div>
          
          {/* Sidebar Footer */}
          <div className="p-space-16 border-t border-outline-variant/30 text-center">
            <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center justify-center gap-1">
              Developed by <a href="https://www.instagram.com/lotus_proton_6/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors font-medium text-on-surface">LotusOutlook</a> <span className="text-error text-lg">❤️</span>
            </span>
          </div>
        </div>
      </div>
      
      {/* Bottom Nav (visible on Home and PDF screen) */}
      {!isPractice && (
        <nav className="fixed bottom-0 w-full z-40 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
          <div className="h-16 px-space-8 flex justify-around items-center">
            <button 
              onClick={() => navigate(`/${subjectId}`)}
              className={`flex flex-col items-center justify-center gap-space-2 min-w-[56px] min-h-[44px] transition-colors ${location.pathname === `/${subjectId}` ? 'text-primary font-label-lg' : 'text-on-surface-variant'}`}
            >
              <span className="material-symbols-outlined text-[22px]" style={location.pathname === `/${subjectId}` ? {fontVariationSettings: "'FILL' 1"} : {}}>menu_book</span>
              <span className="font-label-sm text-label-sm mt-space-2">Practice</span>
            </button>
            <button 
              onClick={() => navigate(`/${subjectId}/pdf`)}
              className={`flex flex-col items-center justify-center gap-space-2 min-w-[56px] min-h-[44px] transition-colors ${location.pathname === `/${subjectId}/pdf` ? 'text-primary font-label-lg' : 'text-on-surface-variant'}`}
            >
              <span className="material-symbols-outlined text-[22px]" style={location.pathname === `/${subjectId}/pdf` ? {fontVariationSettings: "'FILL' 1"} : {}}>description</span>
              <span className="font-label-sm text-label-sm mt-space-2">PDF Notes</span>
            </button>
          </div>
        </nav>
      )}

      {/* Reset Popup Modal */}
      {showResetPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-space-16 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-lowest rounded-2xl p-space-24 shadow-lg max-w-sm w-full flex flex-col items-center gap-space-16 border border-outline-variant/60">
            <div className="w-12 h-12 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">warning</span>
            </div>
            <h3 className="font-title-lg text-on-surface text-center">Do you want to reset all data?</h3>
            
            {/* Subject Segmented Control */}
            <div className="relative flex w-full p-1 bg-surface-container-low rounded-xl border border-outline-variant/50">
              {/* Sliding background */}
              <div 
                className="absolute top-1 bottom-1 bg-primary rounded-lg shadow-sm transition-transform duration-300 ease-in-out"
                style={{ 
                  width: `calc(${100 / Object.keys(subjects).length}% - 4px)`,
                  transform: `translateX(${Object.keys(subjects).indexOf(resetSubject) * 100}%)` 
                }}
              ></div>
              {Object.keys(subjects).map((subjKey) => (
                <button 
                  key={subjKey}
                  className={`relative z-10 flex-1 py-2 font-label-lg transition-colors duration-300 ${resetSubject === subjKey ? 'text-on-primary' : 'text-on-surface-variant hover:text-on-surface/80'}`}
                  onClick={() => setResetSubject(subjKey)}
                >
                  {subjKey.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Modes List */}
            <div className="flex flex-col w-full gap-space-12 px-space-8 mt-space-8">
              {subjects[resetSubject]?.modes?.map(mode => {
                const dataExists = hasData(mode.id, resetSubject);
                const isSelected = resetSelections[resetSubject]?.includes(mode.id);
                return (
                  <button
                    key={mode.id}
                    disabled={!dataExists}
                    className={`flex items-center gap-space-12 w-full text-left group ${!dataExists ? 'opacity-40 cursor-not-allowed' : ''}`}
                    onClick={() => {
                      if (!dataExists) return;
                      setResetSelections(prev => {
                        const current = prev[resetSubject];
                        const updated = current.includes(mode.id) 
                          ? current.filter(m => m !== mode.id)
                          : [...current, mode.id];
                        return { ...prev, [resetSubject]: updated };
                      });
                    }}
                  >
                    <div className="relative w-6 h-6 flex shrink-0 items-center justify-center">
                      <span 
                        className={`material-symbols-outlined absolute text-[24px] transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${isSelected && dataExists ? 'opacity-0 scale-50' : 'opacity-100 scale-100 text-on-surface-variant group-hover:text-primary/70'}`}
                      >
                        check_box_outline_blank
                      </span>
                      <span 
                        className={`material-symbols-outlined absolute text-[24px] text-primary transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${isSelected && dataExists ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_box
                      </span>
                    </div>
                    <span className={`font-label-lg transition-colors ${isSelected && dataExists ? 'text-on-surface' : 'text-on-surface-variant group-hover:text-on-surface'}`}>
                      {mode.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-space-12 w-full mt-space-8">
              <button 
                onClick={() => setShowResetPopup(false)} 
                className="flex-1 h-12 rounded-full font-label-lg font-bold text-on-surface-variant bg-surface-container hover:bg-surface-container-high transition-colors"
              >
                No
              </button>
              <button 
                onClick={handleReset} 
                disabled={Object.values(resetSelections).every(arr => arr.length === 0)}
                className={`flex-1 h-12 rounded-full font-label-lg font-bold text-white transition-all shadow-md ${
                  !Object.values(resetSelections).every(arr => arr.length === 0)
                    ? 'bg-[#FF3B30] hover:bg-[#FF3B30]/90 hover:shadow-lg' 
                    : 'bg-[#FF3B30]/50 cursor-not-allowed shadow-none'
                }`}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
