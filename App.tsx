import React, { useState, useEffect, useRef } from 'react';
import { AppTab, WeeklyPlan, DailyTask, ChatMessage, Language } from './types';
import { STUDY_PLAN, TRANSLATIONS } from './constants';
import BottomNav from './components/BottomNav';
import { generateExplanation, generateInterviewQuestion, evaluateAnswer, generateQuizQuestion, QuizQuestion } from './services/geminiService';
import { CheckCircle2, Circle, ChevronDown, ChevronRight, Send, Loader2, Play, RefreshCw, Award, GraduationCap, Globe, BrainCircuit, X, Mic, MicOff, Volume2 } from 'lucide-react';

// --- Helper Components ---

const Header: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="px-5 pt-12 pb-4 bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm safe-top">
    <h1 className="text-3xl font-bold tracking-tight text-gray-900">{title}</h1>
    {subtitle && <p className="text-sm text-gray-500 mt-1 font-medium">{subtitle}</p>}
  </div>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-4 ${className}`}>
    {children}
  </div>
);

// --- Main App ---

// Declare SpeechRecognition for TS
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

const App: React.FC = () => {
  // Settings & Persistence
  const [language, setLanguage] = useState<Language>('zh');

  useEffect(() => {
    const savedLang = localStorage.getItem('java_master_lang') as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('java_master_lang', lang);
  };

  const t = TRANSLATIONS[language];

  // App State
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [completedTasks, setCompletedTasks] = useState<string[]>([]);
  const [expandedWeeks, setExpandedWeeks] = useState<string[]>([STUDY_PLAN[0].id]);
  
  // Tutor State
  const [tutorMessages, setTutorMessages] = useState<ChatMessage[]>([]);
  
  // Initialize welcome message when language changes or on load
  useEffect(() => {
    if (tutorMessages.length === 0) {
      setTutorMessages([{
        id: 'welcome',
        role: 'model',
        text: TRANSLATIONS[language].tutor.welcome,
        timestamp: Date.now()
      }]);
    }
  }, [language]); 

  const [tutorInput, setTutorInput] = useState('');
  const [isTutorLoading, setIsTutorLoading] = useState(false);
  const tutorEndRef = useRef<HTMLDivElement>(null);

  // Interview State
  const [interviewQuestion, setInterviewQuestion] = useState<string | null>(null);
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [interviewFeedback, setInterviewFeedback] = useState<string | null>(null);
  const [isInterviewLoading, setIsInterviewLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  // Quiz State
  const [activeQuizTask, setActiveQuizTask] = useState<DailyTask | null>(null);
  const [quizData, setQuizData] = useState<QuizQuestion | null>(null);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);

  // Load persistence for tasks
  useEffect(() => {
    const savedTasks = localStorage.getItem('java_master_tasks');
    if (savedTasks) setCompletedTasks(JSON.parse(savedTasks));
  }, []);

  // Save persistence for tasks
  useEffect(() => {
    localStorage.setItem('java_master_tasks', JSON.stringify(completedTasks));
  }, [completedTasks]);

  // Handlers
  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) ? prev.filter(id => id !== taskId) : [...prev, taskId]
    );
  };

  const toggleWeek = (weekId: string) => {
    setExpandedWeeks(prev => 
      prev.includes(weekId) ? prev.filter(id => id !== weekId) : [...prev, weekId]
    );
  };

  const handleTutorSend = async () => {
    if (!tutorInput.trim()) return;
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: tutorInput, timestamp: Date.now() };
    setTutorMessages(prev => [...prev, userMsg]);
    setTutorInput('');
    setIsTutorLoading(true);

    try {
      const response = await generateExplanation(userMsg.text, language);
      setTutorMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'model', text: response, timestamp: Date.now() }]);
    } catch (e) {
      setTutorMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'model', text: "Error: Could not connect to Gemini.", timestamp: Date.now() }]);
    } finally {
      setIsTutorLoading(false);
    }
  };

  useEffect(() => {
    tutorEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [tutorMessages]);

  const startInterview = async () => {
    setIsInterviewLoading(true);
    setInterviewFeedback(null);
    setInterviewAnswer('');
    try {
      const currentWeek = STUDY_PLAN[0]; 
      const q = await generateInterviewQuestion(`Week: ${currentWeek.title}, Topics: ${currentWeek.tasks.map(task => task.topic).join(', ')}`, language);
      setInterviewQuestion(q);
    } catch (e) {
      alert("Failed to start interview.");
    } finally {
      setIsInterviewLoading(false);
    }
  };

  const submitInterviewAnswer = async () => {
    if (!interviewQuestion) return;
    setIsInterviewLoading(true);
    try {
      const feedback = await evaluateAnswer(interviewQuestion, interviewAnswer, language);
      setInterviewFeedback(feedback);
    } catch (e) {
      alert("Failed to evaluate.");
    } finally {
      setIsInterviewLoading(false);
    }
  };
  
  // Voice & TTS Logic
  const startListening = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'zh' ? 'zh-CN' : 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInterviewAnswer(prev => prev ? prev + ' ' + transcript : transcript);
    };

    recognition.start();
  };

  const speakQuestion = () => {
    if (!interviewQuestion) return;
    const utterance = new SpeechSynthesisUtterance(interviewQuestion);
    utterance.lang = language === 'zh' ? 'zh-CN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  // Quiz Logic
  const openQuiz = async (task: DailyTask) => {
    setActiveQuizTask(task);
    setQuizLoading(true);
    setQuizData(null);
    setQuizSelectedOption(null);
    try {
      const data = await generateQuizQuestion(task.topic, language);
      setQuizData(data);
    } catch (e) {
      alert("Failed to generate quiz.");
      setActiveQuizTask(null);
    } finally {
      setQuizLoading(false);
    }
  };

  const closeQuiz = () => {
    setActiveQuizTask(null);
    setQuizData(null);
  };

  const handleQuizOptionSelect = (index: number) => {
    if (quizSelectedOption !== null) return; // Prevent changing answer
    setQuizSelectedOption(index);
  };

  // --- Screens ---

  const DashboardScreen = () => {
    const totalTasks = STUDY_PLAN.reduce((acc, w) => acc + w.tasks.length, 0);
    const progress = Math.round((completedTasks.length / totalTasks) * 100);
    
    let todaysTask: DailyTask | null = null;
    let todaysWeek: WeeklyPlan | null = null;
    
    for (const week of STUDY_PLAN) {
      for (const task of week.tasks) {
        if (!completedTasks.includes(task.id)) {
          todaysTask = task;
          todaysWeek = week;
          break;
        }
      }
      if (todaysTask) break;
    }

    return (
      <div className="pb-24">
        <Header title={t.dashboard.title} subtitle={t.dashboard.subtitle} />
        <div className="p-5 space-y-6">
          {/* Progress Card */}
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-blue-100">{t.dashboard.overallProgress}</h3>
              <span className="font-bold text-2xl">{progress}%</span>
            </div>
            <div className="w-full bg-blue-800/30 rounded-full h-2 mb-4">
              <div className="bg-white rounded-full h-2 transition-all duration-500" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="flex justify-between text-xs text-blue-100 opacity-80">
              <span>{t.dashboard.start}: Dec 1, 2025</span>
              <span>{t.dashboard.goal}: May 03, 2026</span>
            </div>
          </Card>

          {/* Today's Task */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">{t.dashboard.upNext}</h2>
            {todaysTask && todaysWeek ? (
              <Card className="border-l-4 border-l-blue-500">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">{todaysWeek.title}</span>
                    <h3 className="text-xl font-bold text-gray-900 mt-1">{todaysTask.topic}</h3>
                    <p className="text-gray-600 mt-2 text-sm leading-relaxed">{todaysTask.detail}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                      <span className="bg-gray-100 px-2 py-1 rounded">{t.dashboard.time}: {todaysTask.hours}h</span>
                      <span className="bg-gray-100 px-2 py-1 rounded truncate max-w-[150px]">{todaysTask.resource}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button 
                    onClick={() => openQuiz(todaysTask!)}
                    className="flex-1 py-2.5 bg-blue-100 text-blue-700 rounded-xl font-medium active:scale-95 transition-transform text-sm flex items-center justify-center gap-2"
                  >
                    <BrainCircuit size={16} />
                    {t.dashboard.takeQuiz}
                  </button>
                  <button 
                    onClick={() => toggleTask(todaysTask!.id)}
                    className="flex-1 py-2.5 bg-gray-900 text-white rounded-xl font-medium active:scale-95 transition-transform text-sm"
                  >
                    {t.dashboard.markDone}
                  </button>
                </div>
              </Card>
            ) : (
              <Card className="flex flex-col items-center justify-center py-10">
                <Award size={40} className="text-yellow-500 mb-3" />
                <h3 className="font-bold text-gray-900">{t.dashboard.allCaughtUp}</h3>
                <p className="text-gray-500 text-sm">{t.dashboard.keepItUp}</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    );
  };

  const PlanScreen = () => (
    <div className="pb-24">
      <Header title={t.plan.title} subtitle={t.plan.subtitle} />
      <div className="p-5 space-y-4">
        {STUDY_PLAN.map((week) => {
          const isExpanded = expandedWeeks.includes(week.id);
          const completedInWeek = week.tasks.filter(task => completedTasks.includes(task.id)).length;
          const isWeekDone = completedInWeek === week.tasks.length;

          return (
            <div key={week.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <button 
                onClick={() => toggleWeek(week.id)}
                className="w-full flex items-center justify-between p-4 bg-white active:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col items-start">
                  <span className={`text-sm font-semibold ${isWeekDone ? 'text-green-600' : 'text-gray-900'}`}>
                    {week.title}
                  </span>
                  <span className="text-xs text-gray-400 mt-0.5">{week.dateRange}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                    {completedInWeek}/{week.tasks.length}
                  </span>
                  {isExpanded ? <ChevronDown size={18} className="text-gray-400" /> : <ChevronRight size={18} className="text-gray-400" />}
                </div>
              </button>
              
              {isExpanded && (
                <div className="border-t border-gray-100 bg-gray-50/50">
                  {week.tasks.map((task) => {
                    const isDone = completedTasks.includes(task.id);
                    return (
                      <div key={task.id} className="flex flex-col p-4 border-b border-gray-100 last:border-0">
                        <div className="flex items-start gap-3">
                          <button onClick={() => toggleTask(task.id)} className="mt-0.5 flex-shrink-0">
                            {isDone ? (
                              <CheckCircle2 className="text-blue-500" size={22} />
                            ) : (
                              <Circle className="text-gray-300" size={22} />
                            )}
                          </button>
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <h4 className={`text-sm font-medium ${isDone ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                                {task.topic}
                              </h4>
                              <span className="text-[10px] text-gray-400 font-medium bg-white border border-gray-200 px-1.5 py-0.5 rounded ml-2 whitespace-nowrap">
                                {task.date}
                              </span>
                            </div>
                            <p className={`text-xs mt-1 ${isDone ? 'text-gray-300' : 'text-gray-500'}`}>{task.detail}</p>
                          </div>
                        </div>
                        <div className="ml-8 mt-2 flex gap-2">
                           {!isDone && (
                             <button 
                              onClick={() => openQuiz(task)}
                              className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded flex items-center gap-1 active:bg-blue-100"
                             >
                               <BrainCircuit size={12} /> {t.plan.quizBtn}
                             </button>
                           )}
                           <div className="text-[10px] text-gray-400 bg-gray-100 px-2 py-1 rounded truncate max-w-[200px]">
                              {task.output}
                           </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const TutorScreen = () => {
    return (
      <div className="flex flex-col h-screen bg-gray-100">
         <div className="bg-white px-5 pt-12 pb-3 shadow-sm z-10 border-b border-gray-200 safe-top">
             <h1 className="text-xl font-bold text-center">{t.tutor.title}</h1>
         </div>
         
         <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24 no-scrollbar">
            {tutorMessages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none'
                }`}>
                   <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }} />
                </div>
              </div>
            ))}
            {isTutorLoading && (
               <div className="flex justify-start">
                 <div className="bg-white rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                    <Loader2 className="animate-spin text-gray-400" size={20} />
                 </div>
               </div>
            )}
            <div ref={tutorEndRef} />
         </div>

         <div className="fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-0 right-0 p-3 bg-white border-t border-gray-200">
            <div className="max-w-md mx-auto flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2">
               <input 
                 type="text" 
                 value={tutorInput}
                 onChange={e => setTutorInput(e.target.value)}
                 onKeyDown={e => e.key === 'Enter' && handleTutorSend()}
                 placeholder={t.tutor.placeholder}
                 className="flex-1 bg-transparent border-none outline-none text-sm"
               />
               <button onClick={handleTutorSend} disabled={!tutorInput.trim() || isTutorLoading} className="text-blue-600 disabled:opacity-50">
                 <Send size={20} />
               </button>
            </div>
         </div>
      </div>
    );
  };

  const InterviewScreen = () => {
    return (
      <div className="pb-24 min-h-screen bg-gray-50">
        <Header title={t.interview.title} subtitle={t.interview.subtitle} />
        <div className="p-5">
           {!interviewQuestion ? (
             <div className="flex flex-col items-center justify-center py-10 space-y-6">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                   <GraduationCap size={40} className="text-blue-600" />
                </div>
                <div className="text-center">
                   <h3 className="text-xl font-bold text-gray-900">{t.interview.readyTitle}</h3>
                   <p className="text-gray-500 mt-2 max-w-xs mx-auto">{t.interview.readyDesc}</p>
                </div>
                <button 
                  onClick={startInterview} 
                  disabled={isInterviewLoading}
                  className="w-full max-w-sm py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  {isInterviewLoading ? <Loader2 className="animate-spin" /> : <Play size={18} />}
                  {t.interview.startBtn}
                </button>
             </div>
           ) : (
             <div className="space-y-6">
                <Card className="border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-bold text-gray-400 uppercase">{t.interview.questionLabel}</h3>
                    <button onClick={speakQuestion} className="text-blue-600 p-1 rounded-full hover:bg-blue-50">
                      <Volume2 size={20} />
                    </button>
                  </div>
                  <p className="text-lg font-bold text-gray-900">{interviewQuestion}</p>
                </Card>

                {!interviewFeedback ? (
                  <div className="space-y-4">
                     <div className="relative">
                        <textarea 
                            value={interviewAnswer}
                            onChange={e => setInterviewAnswer(e.target.value)}
                            placeholder={isListening ? t.interview.listening : t.interview.placeholder}
                            className={`w-full h-40 p-4 rounded-xl border transition-colors outline-none text-sm resize-none ${isListening ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white focus:ring-2 focus:ring-blue-500'}`}
                        />
                        <button 
                          onClick={startListening}
                          className={`absolute bottom-3 right-3 p-2 rounded-full shadow-sm transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-600'}`}
                        >
                          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                        </button>
                     </div>
                     <button 
                       onClick={submitInterviewAnswer}
                       disabled={isInterviewLoading || !interviewAnswer.trim()}
                       className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold active:scale-95 transition-transform disabled:opacity-50 flex justify-center"
                     >
                        {isInterviewLoading ? <Loader2 className="animate-spin" /> : t.interview.submitBtn}
                     </button>
                     <button onClick={() => setInterviewQuestion(null)} className="w-full text-gray-400 text-sm py-2">{t.interview.skipBtn}</button>
                  </div>
                ) : (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="bg-green-50 border-green-100">
                      <h3 className="text-xs font-bold text-green-700 uppercase mb-2">{t.interview.feedbackTitle}</h3>
                      <div className="prose prose-sm prose-green" dangerouslySetInnerHTML={{ __html: interviewFeedback.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }} />
                    </Card>
                    <button 
                       onClick={startInterview}
                       className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                    >
                      <RefreshCw size={18} /> {t.interview.nextBtn}
                    </button>
                  </div>
                )}
             </div>
           )}
        </div>
      </div>
    );
  };

  const SettingsScreen = () => (
    <div className="pb-24">
      <Header title={t.settings.title} />
      <div className="p-5 space-y-6">
        
        {/* Language Switcher */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="text-blue-500" size={24} />
            <span className="font-medium text-gray-900">{t.settings.language}</span>
          </div>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button 
              onClick={() => changeLanguage('zh')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${language === 'zh' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}
            >
              中文
            </button>
            <button 
              onClick={() => changeLanguage('en')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${language === 'en' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}
            >
              English
            </button>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-2">{t.settings.aboutTitle}</h3>
          <p className="text-sm text-gray-500">{t.settings.version}</p>
          <p className="text-xs text-gray-400 mt-4">
             {t.settings.description}
          </p>
          <button 
            onClick={() => {
               if(window.confirm(t.settings.resetConfirm)) {
                  localStorage.clear();
                  window.location.reload();
               }
            }}
            className="mt-6 text-red-500 text-sm font-medium"
          >
            {t.settings.resetBtn}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F2F2F7] text-gray-900 font-sans selection:bg-blue-200">
      {activeTab === AppTab.DASHBOARD && <DashboardScreen />}
      {activeTab === AppTab.PLAN && <PlanScreen />}
      {activeTab === AppTab.TUTOR && <TutorScreen />}
      {activeTab === AppTab.INTERVIEW && <InterviewScreen />}
      {activeTab === AppTab.SETTINGS && <SettingsScreen />}
      
      <BottomNav currentTab={activeTab} onTabChange={setActiveTab} labels={t.nav} />

      {/* Quiz Modal */}
      {activeQuizTask && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-5 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-gray-900">{t.dashboard.takeQuiz}</h3>
                 <button onClick={closeQuiz} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
              </div>
              
              <div className="p-5 overflow-y-auto">
                 {quizLoading ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-3">
                       <Loader2 className="animate-spin text-blue-500" size={32} />
                       <p className="text-sm text-gray-500">{t.quiz.loading}</p>
                    </div>
                 ) : quizData ? (
                    <div className="space-y-5">
                       <h4 className="text-lg font-bold text-gray-900 leading-snug">{quizData.question}</h4>
                       
                       <div className="space-y-2">
                          {quizData.options.map((opt, idx) => {
                             const isSelected = quizSelectedOption === idx;
                             const isCorrect = quizData.correctIndex === idx;
                             const showResult = quizSelectedOption !== null;
                             
                             let btnClass = "border-gray-200 hover:border-gray-300";
                             if (showResult) {
                                if (isCorrect) btnClass = "bg-green-100 border-green-200 text-green-800";
                                else if (isSelected) btnClass = "bg-red-100 border-red-200 text-red-800";
                                else btnClass = "opacity-50 border-gray-100";
                             } else if (isSelected) {
                                btnClass = "border-blue-500 bg-blue-50";
                             }

                             return (
                                <button
                                  key={idx}
                                  onClick={() => handleQuizOptionSelect(idx)}
                                  disabled={showResult}
                                  className={`w-full text-left p-3 rounded-xl border text-sm transition-all ${btnClass}`}
                                >
                                   {opt}
                                </button>
                             );
                          })}
                       </div>

                       {quizSelectedOption !== null && (
                          <div className={`p-4 rounded-xl text-sm ${quizSelectedOption === quizData.correctIndex ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                             <div className="font-bold mb-1">
                                {quizSelectedOption === quizData.correctIndex ? t.quiz.correct : t.quiz.incorrect}
                             </div>
                             <p className="opacity-90"><span className="font-semibold">{t.quiz.explanation}:</span> {quizData.explanation}</p>
                          </div>
                       )}
                    </div>
                 ) : (
                    <div className="text-center text-red-500">Error loading quiz.</div>
                 )}
              </div>

              {quizData && quizSelectedOption !== null && (
                 <div className="p-4 border-t border-gray-100 bg-gray-50">
                    <button 
                       onClick={() => {
                          toggleTask(activeQuizTask.id);
                          closeQuiz();
                       }}
                       className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold active:scale-95 transition-transform"
                    >
                       {t.quiz.next}
                    </button>
                 </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default App;