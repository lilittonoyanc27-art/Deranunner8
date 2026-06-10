import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  BookOpen,
  Award,
  Navigation,
  Repeat,
  CheckSquare,
  HelpCircle,
  Volume2,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ChevronDown,
  Check,
  X,
  Smile,
  Compass,
  Sparkles,
  Lightbulb,
  Play,
  Bookmark,
  CheckCircle,
  Menu,
  GraduationCap
} from "lucide-react";
import { theorySections, TheorySection } from "./theoryData";
import { gamesData, GameQuestion, GameInfo } from "./gamesData";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"theory" | "games">("theory");
  const [activeSectionId, setActiveSectionId] = useState<number>(1);
  const [activeGameId, setActiveGameId] = useState<number>(1);
  
  // Game states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState<boolean>(false);
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);
  const [incorrectAnswersCount, setIncorrectAnswersCount] = useState<number>(0);

  // Unscramble Game specific state
  const [unscrambledWords, setUnscrambledWords] = useState<string[]>([]);
  
  // User progress (persisted in localStorage)
  const [completedLessons, setCompletedLessons] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem("spanish_completed_lessons");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedGames, setCompletedGames] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem("spanish_completed_games");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // UI state
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Check if speech synthesis is available
  useEffect(() => {
    if ("speechSynthesis" in window) {
      setSpeechSupported(true);
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem("spanish_completed_lessons", JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("spanish_completed_games", JSON.stringify(completedGames));
  }, [completedGames]);

  // Current states
  const currentSection = useMemo(() => {
    return theorySections.find((s) => s.id === activeSectionId) || theorySections[0];
  }, [activeSectionId]);

  const currentGame = useMemo(() => {
    return gamesData.find((g) => g.id === activeGameId) || gamesData[0];
  }, [activeGameId]);

  const currentQuestion: GameQuestion = useMemo(() => {
    return currentGame.questions[currentQuestionIndex] || currentGame.questions[0];
  }, [currentGame, currentQuestionIndex]);

  // Handle Unscramble initial shuffle state setup
  const preparedOptions = useMemo(() => {
    if (currentGame.id === 5 && currentQuestion) {
      return [...currentQuestion.options];
    }
    return [];
  }, [currentGame.id, currentQuestion]);

  // Text-To-Speech function
  const speakSpanish = (rawText: string) => {
    if (!speechSupported) return;
    
    // Cancel the previous voice
    window.speechSynthesis.cancel();
    
    // Clean Spanish text (strip Armenian characters if any, and remove brackets or symbols)
    let text = rawText
      .replace(/❌/g, "")
      .replace(/✅/g, "")
      .replace(/->/g, " ")
      .replace(/\(.*?\)/g, "")
      .replace(/\[.*?\]/g, "")
      .trim();

    // If it contains Armenian alphabet, keep only Spanish words
    // Armenian unicode block is \u0530-\u058F
    text = text.replace(/[\u0530-\u058F\uFB13-\uFB17]+/g, "").trim();
    
    setIsPlayingAudio(rawText);
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = 0.85; // Slightly slower for better dictation
    
    utterance.onend = () => {
      setIsPlayingAudio(null);
    };
    utterance.onerror = () => {
      setIsPlayingAudio(null);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  // Mark lesson as complete
  const toggleLessonComplete = (id: number) => {
    if (completedLessons.includes(id)) {
      setCompletedLessons(completedLessons.filter((item) => item !== id));
    } else {
      setCompletedLessons([...completedLessons, id]);
    }
  };

  // Move to next / previous lessons
  const handleNextLesson = () => {
    if (activeSectionId < theorySections.length) {
      setActiveSectionId(activeSectionId + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevLesson = () => {
    if (activeSectionId > 1) {
      setActiveSectionId(activeSectionId - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Reset Game state
  const resetGame = (gameId: number) => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setGameScore(0);
    setIncorrectAnswersCount(0);
    setGameCompleted(false);
    setUnscrambledWords([]);
  };

  // Handle word block select in Game 5
  const handleWordSelect = (word: string) => {
    if (isAnswerChecked) return;
    if (unscrambledWords.includes(word)) {
      setUnscrambledWords(unscrambledWords.filter((w) => w !== word));
    } else {
      setUnscrambledWords([...unscrambledWords, word]);
    }
  };

  // Handle checking answers
  const checkAnswer = () => {
    if (currentGame.id === 5) {
      // Unscramble check
      const constructed = unscrambledWords.join(" ").toLowerCase();
      const correct = currentQuestion.correctAnswer.toLowerCase();
      
      const isCorrect = constructed === correct;
      setIsAnswerChecked(true);
      if (isCorrect) {
        setGameScore((prev) => prev + 1);
      } else {
        setIncorrectAnswersCount((prev) => prev + 1);
      }
    } else {
      if (!selectedOption) return;
      setIsAnswerChecked(true);
      const isCorrect = selectedOption === currentQuestion.correctAnswer;
      if (isCorrect) {
        setGameScore((prev) => prev + 1);
      } else {
        setIncorrectAnswersCount((prev) => prev + 1);
      }
    }
  };

  // Proceed to next question in active game
  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setUnscrambledWords([]);
    
    if (currentQuestionIndex < currentGame.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Game over
      setGameCompleted(true);
      // Save high score
      const currentHighScore = completedGames[currentGame.id] || 0;
      if (gameScore > currentHighScore) {
        setCompletedGames({
          ...completedGames,
          [currentGame.id]: gameScore,
        });
      }
    }
  };

  // Game Icon Selector Helper
  const renderGameIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case "HelpCircle": return <HelpCircle className={className} />;
      case "CheckSquare": return <CheckSquare className={className} />;
      case "Repeat": return <Repeat className={className} />;
      case "Navigation": return <Navigation className={className} />;
      case "LayoutGrid": return <LayoutGridComponent className={className} />;
      case "Award": return <Award className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  // Compute total progress
  const completionPercentage = useMemo(() => {
    const totalItems = theorySections.length;
    return Math.round((completedLessons.length / totalItems) * 100);
  }, [completedLessons]);

  const totalGamePoints = useMemo(() => {
    return (Object.values(completedGames) as number[]).reduce((a, b) => a + b, 0);
  }, [completedGames]);

  // Categories translation helper
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case "direct":
        return {
          bg: "bg-blue-50 text-blue-800 border-blue-200",
          accent: "blue",
          label: "Ուղիղ լրացում (Direct)"
        };
      case "indirect":
        return {
          bg: "bg-emerald-50 text-emerald-800 border-emerald-200",
          accent: "emerald",
          label: "Անուղղակի լրացում (Indirect)"
        };
      case "rules":
        return {
          bg: "bg-amber-50 text-amber-800 border-amber-200",
          accent: "amber",
          label: "Քերականական Կանոններ"
        };
      case "verbs":
        return {
          bg: "bg-purple-50 text-purple-800 border-purple-200",
          accent: "purple",
          label: "Կարևոր Բայեր"
        };
      case "summary":
        return {
          bg: "bg-indigo-50 text-indigo-800 border-indigo-200",
          accent: "indigo",
          label: "Ամփոփում և Վարժություններ"
        };
      default:
        return {
          bg: "bg-gray-50 text-gray-800 border-gray-200",
          accent: "gray",
          label: "Հիմնական նյութ"
        };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      {/* GLOBAL HEADER */}
      <header className="sticky top-0 z-50 bg-blue-900 text-white border-b border-blue-950 shadow-md transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center flex-wrap sm:flex-nowrap py-3 sm:py-0 sm:h-16 gap-3">
            {/* Title / Logo */}
            <div className="flex items-center space-x-3 min-w-0">
              <div className="p-2 bg-blue-800 text-amber-400 rounded-xl shadow-sm border border-blue-700/50 shrink-0">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display font-extrabold text-sm sm:text-base md:text-lg tracking-tight flex items-center gap-1.5 leading-none truncate">
                  🇪🇸 Իսպաներենի Դերանուններ
                </h1>
                <p className="text-[10px] sm:text-xs text-blue-200 mt-1 font-sans hidden sm:block truncate">
                  Ուղիղ (direct) և անուղղակի (indirect) լրացման դերանունների ինտերակտիվ ուղեցույց
                </p>
              </div>
            </div>

            {/* Quick stats tracker */}
            <div className="hidden md:flex items-center space-x-3 text-xs shrink-0">
              <div className="flex items-center space-x-2 bg-blue-800/80 border border-blue-700/35 px-3 py-1.5 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-blue-100 font-medium">Առաջընթաց՝</span>
                <span className="font-bold text-white font-mono">{completionPercentage}%</span>
              </div>
              <div className="flex items-center space-x-2 bg-amber-500/15 border border-amber-500/25 px-3 py-1.5 rounded-xl">
                <Award className="w-4 h-4 text-amber-400" />
                <span className="text-amber-200 font-medium font-sans">Միավորներ՝</span>
                <span className="font-bold text-amber-300 font-mono">{totalGamePoints} / 30</span>
              </div>
            </div>

            {/* Tabs inside Header */}
            <div className="flex space-x-1.5 items-center shrink-0">
              <button
                onClick={() => {
                  setActiveTab("theory");
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 sm:py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 ${
                  activeTab === "theory"
                    ? "bg-blue-800 text-white shadow-inner border border-blue-750"
                    : "text-blue-100 hover:bg-blue-800/50"
                }`}
              >
                📚 Դասեր
              </button>
              
              <button
                onClick={() => {
                  setActiveTab("games");
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 sm:py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 ${
                  activeTab === "games"
                    ? "bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold shadow-md"
                    : "text-blue-100 hover:bg-blue-800/50"
                }`}
              >
                🎮 Խաղեր (6)
              </button>

              {/* Mobile Menu Action */}
              <div className="md:hidden flex items-center ml-1">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-1.5 text-blue-100 hover:text-white hover:bg-blue-800 rounded-lg duration-150"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* TOP NAVIGATION MENU FOR TOPICS (PARAGRAPH SELECTOR) */}
        <div className="bg-blue-800 border-t border-blue-700 py-2.5 px-4 flex gap-2 justify-start items-center overflow-visible relative z-30">
          <div className="max-w-7xl mx-auto w-full px-4 flex items-center justify-between">
            {activeTab === "theory" ? (
              <div className="flex items-center space-x-2 w-full justify-between sm:justify-start">
                <span className="text-xs font-bold text-blue-200 uppercase tracking-widest whitespace-nowrap">
                  Ընտրիր Թեման՝
                </span>
                
                {/* Topic selection Dropdown or horizontal list */}
                <div className="relative inline-block text-left w-full max-w-[200px] sm:max-w-xs">
                  <button
                    onClick={() => setIsTopicMenuOpen(!isTopicMenuOpen)}
                    className="flex justify-between items-center w-full bg-blue-900/60 border border-blue-700/50 text-white text-xs sm:text-sm py-2 px-3.5 rounded-xl font-medium hover:bg-blue-900 transition-colors focus:ring-2 focus:ring-amber-500"
                  >
                    <span className="truncate block mr-2 text-left">
                      {currentSection.title}
                    </span>
                    <ChevronDown className="w-4 h-4 text-blue-300 shrink-0" />
                  </button>

                  {isTopicMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-20"
                        onClick={() => setIsTopicMenuOpen(false)}
                      ></div>
                      <div className="absolute left-0 mt-2 w-72 sm:w-96 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-2xl shadow-2xl z-40 max-h-96 overflow-y-auto">

                        <div className="p-1">
                          {theorySections.map((section) => {
                            const isCompleted = completedLessons.includes(section.id);
                            const isActive = section.id === activeSectionId;
                            return (
                              <button
                                key={section.id}
                                onClick={() => {
                                  setActiveSectionId(section.id);
                                  setIsTopicMenuOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between transition-colors ${
                                  isActive
                                    ? "bg-brand-50 text-brand-650 font-bold"
                                    : "text-slate-700 hover:bg-slate-50"
                                }`}
                              >
                                <span className="truncate mr-3">{section.title}</span>
                                <div className="flex items-center space-x-2 shrink-0">
                                  {isCompleted && (
                                    <Check className="w-4 h-4 text-emerald-500" />
                                  )}
                                  <span className="text-[10px] bg-slate-100 text-slate-500 py-0.5 px-2 rounded-full capitalize">
                                    {section.category}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Quickly scroll through paragraph buttons */}
                <div className="hidden lg:flex items-center space-x-1 overflow-x-auto py-1 pl-4 border-l border-blue-700 scrollbar-none">
                  {theorySections.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => setActiveSectionId(sec.id)}
                      className={`py-1 px-3 rounded-full text-xs font-bold shrink-0 duration-150 transition-all ${
                        sec.id === activeSectionId
                          ? "bg-amber-400 text-slate-950 shadow-sm"
                          : "bg-blue-900/40 hover:bg-blue-900/80 text-blue-105"
                      }`}
                    >
                      §{sec.id}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2 w-full">
                <span className="text-xs font-bold text-blue-200 uppercase tracking-widest whitespace-nowrap">
                  Ընտրիր Խաղը՝
                </span>
                <div className="flex overflow-x-auto space-x-2 py-1 scrollbar-none w-full">
                  {gamesData.map((game) => (
                    <button
                      key={game.id}
                      onClick={() => {
                        setActiveGameId(game.id);
                        resetGame(game.id);
                      }}
                      className={`py-1.5 px-3.5 rounded-xl text-xs font-bold shrink-0 flex items-center space-x-1.5 transition-all ${
                        game.id === activeGameId
                          ? "bg-amber-400 text-slate-950 font-extrabold shadow-md"
                          : "bg-blue-900/40 hover:bg-blue-900/80 text-blue-105"
                      }`}
                    >
                      {renderGameIcon(game.icon, "w-3.5 h-3.5")}
                      <span>Խաղ {game.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER PROGRESS OVERVIEW */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 md:hidden backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}>
          <div
            className="absolute top-16 right-0 w-80 bg-white h-auto p-6 rounded-b-2xl shadow-xl flex flex-col space-y-4 border-t border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display font-bold text-slate-900 text-base">Ձեր Հաշվետվությունը</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1 font-medium">
                  <span>Դասերի ուսումնասիրում՝</span>
                  <span>{completedLessons.length} / {theorySections.length}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full duration-300" style={{ width: `${completionPercentage}%` }}></div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex justify-between items-center text-sm">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span className="font-semibold text-slate-800">Խաղերի միավորներ</span>
                </div>
                <span className="font-mono font-bold text-amber-900">{totalGamePoints} / 30</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Խաղերի Առաջընթաց</h4>
              <div className="grid grid-cols-3 gap-1.5">
                {gamesData.map((g) => {
                  const score = completedGames[g.id] || 0;
                  return (
                    <div key={g.id} className="text-center p-1 border border-slate-150 rounded bg-slate-50">
                      <div className="text-[10px] text-slate-400">Խաղ {g.id}</div>
                      <div className="font-bold font-mono text-xs text-slate-800">{score}/5</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors"
            >
              Փակել ցուցակը
            </button>
          </div>
        </div>
      )}

      {/* CORE FRAMEWORK AREA */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        
        {/* TAB 1: THEORY LEARNING SYSTEM */}
        {activeTab === "theory" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Left Desktop Sidebar Navigation */}
            <aside className="hidden lg:block lg:col-span-1 space-y-4">
              <div className="sticky top-28 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold text-slate-900 text-sm tracking-tight uppercase">
                    Բովանդակություն
                  </h3>
                  <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-mono">
                    {theorySections.length} կետ
                  </span>
                </div>

                <div className="space-y-1 max-h-[500px] overflow-y-auto pr-1">
                  {theorySections.map((sec) => {
                    const isActive = sec.id === activeSectionId;
                    const isCompleted = completedLessons.includes(sec.id);
                    return (
                      <button
                        key={sec.id}
                        onClick={() => setActiveSectionId(sec.id)}
                        className={`w-full text-left text-xs p-2.5 rounded-lg font-medium flex items-center justify-between border transition-all duration-150 ${
                          isActive
                            ? "bg-brand-600 border-brand-600 text-white font-semibold shadow-sm"
                            : "bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="truncate pr-2">{sec.shortTitle || sec.title}</span>
                        <div className="flex items-center space-x-1 shrink-0">
                          {isCompleted && (
                            <CheckCircle className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-emerald-500"}`} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Progress bar in sidebar */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1">
                    <span>Կարդացված թեմաներ՝</span>
                    <span>{completedLessons.length} / {theorySections.length}</span>
                  </div>
                  <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-brand-600 h-full rounded-full transition-all duration-300"
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Lesson Body */}
            <section className="col-span-1 lg:col-span-3 space-y-6">
              
              {/* Active topic card banner details */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 sm:p-8 border-b border-slate-100 bg-gradient-to-tr from-slate-50 to-white relative">
                  
                  {/* Category Category Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryTheme(currentSection.category).bg}`}>
                      {getCategoryTheme(currentSection.category).label}
                    </span>
                    
                    <button
                      onClick={() => toggleLessonComplete(currentSection.id)}
                      className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        completedLessons.includes(currentSection.id)
                          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 border-transparent"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {completedLessons.includes(currentSection.id) ? "Կարդացված է ✓" : "Նշել որպես կարդացված"}
                      </span>
                    </button>
                  </div>

                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                    {currentSection.title}
                  </h2>
                  
                  {currentSection.introduction && (
                    <div className="mt-4 text-slate-700 leading-relaxed text-sm sm:text-base font-normal">
                      {/* Bold markdown simulation */}
                      {currentSection.introduction.split("**").map((part, i) => 
                        i % 2 === 1 ? <strong key={i} className="text-slate-950 font-bold">{part}</strong> : part
                      )}
                    </div>
                  )}
                </div>

                {/* Lesson Contents Table or Subsections */}
                <div className="p-6 sm:p-8 space-y-8">
                  
                  {/* Custom Pronouns Table Component */}
                  {currentSection.tableRows && (
                    <div className="overflow-hidden border border-slate-150 rounded-2xl bg-white shadow-sm">
                      <table className="min-w-full divide-y divide-slate-150">
                        <thead className="bg-slate-50">
                          <tr>
                            {currentSection.tableHeaders?.map((h, i) => (
                              <th
                                key={i}
                                className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wider"
                              >
                                {h}
                              </th>
                            ))}
                            <th className="px-5 py-3 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">
                              Արտասանություն
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-150 bg-white">
                          {currentSection.tableRows.map((row, index) => (
                            <tr key={index} className="hover:bg-slate-50/50 duration-100">
                              <td className="px-5 py-3.5 text-sm font-mono font-bold text-brand-600 bg-brand-50/20">
                                {row.spanish}
                              </td>
                              <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">
                                {row.armenian}
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <button
                                  onClick={() => speakSpanish(row.spanish)}
                                  className={`rounded-lg p-1.5 duration-100 inline-flex items-center justify-center ${
                                    isPlayingAudio === row.spanish
                                      ? "bg-brand-600 text-white"
                                      : "hover:bg-slate-100 text-slate-400 hover:text-slate-700"
                                  }`}
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* General Inline Examples layout */}
                  {currentSection.examples && currentSection.examples.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider">
                        Օրինակներ &amp; Բացատրություններ
                      </h4>
                      <div className="grid grid-cols-1 gap-4">
                        {currentSection.examples.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50/80 rounded-2xl p-5 border border-slate-150 relative hover:border-slate-300 transition-colors"
                          >
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-2">
                                <div className="font-mono text-base xs:text-lg font-bold text-slate-900 bg-white px-3 py-1.5 rounded-xl border border-slate-200 inline-block">
                                  {item.spanish}
                                </div>
                                <div className="text-slate-800 font-medium text-sm sm:text-base">
                                  {item.armenian}
                                </div>
                              </div>
                              {speechSupported && (
                                <button
                                  onClick={() => speakSpanish(item.spanish)}
                                  className={`p-2 rounded-xl border duration-150 inline-flex items-center justify-center shrink-0 ${
                                    isPlayingAudio === item.spanish
                                      ? "bg-brand-600 text-white border-brand-600 scale-95"
                                      : "bg-white hover:bg-slate-100 text-slate-500 hover:text-brand-600 border-slate-200"
                                  }`}
                                >
                                  <Volume2 className="w-5 h-5" />
                                </button>
                              )}
                            </div>
                            {item.explanation && (
                              <div className="mt-3 pt-3 border-t border-slate-200 flex items-start space-x-2.5 text-xs sm:text-sm text-slate-600">
                                <Lightbulb className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                                <div>{item.explanation}</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Subsections with examples, like singular pronouns or cases */}
                  {currentSection.subsections?.map((sub, listIdx) => (
                    <div key={listIdx} className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center space-x-2">
                        <span className="w-2 h-5 bg-brand-600 rounded-full"></span>
                        <h3 className="font-display font-bold text-lg text-slate-950">
                          {sub.subtitle}
                        </h3>
                      </div>
                      
                      {sub.description && (
                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                          {sub.description}
                        </p>
                      )}

                      {sub.examples && sub.examples.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          {sub.examples.map((item, exIdx) => (
                            <div
                              key={exIdx}
                              className="bg-slate-50 rounded-xl p-4 border border-slate-150 flex flex-col justify-between"
                            >
                              <div className="space-y-1">
                                <div className="font-mono font-bold text-sm sm:text-base text-brand-700 bg-white border border-slate-150 rounded-lg py-1 px-2.5 inline-block">
                                  {item.spanish}
                                </div>
                                <div className="text-slate-800 text-xs sm:text-sm font-medium mt-2">
                                  {item.armenian}
                                </div>
                              </div>
                              <div className="flex justify-end mt-3 pt-2 border-t border-slate-100">
                                <button
                                  onClick={() => speakSpanish(item.spanish)}
                                  className={`p-1.5 rounded-lg border text-xs flex items-center space-x-1 duration-100 ${
                                    isPlayingAudio === item.spanish
                                      ? "bg-brand-600 text-white border-brand-600"
                                      : "bg-white hover:bg-slate-50 text-slate-500 border-slate-250"
                                  }`}
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                  <span>Լսել</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Verbatim rendering of additional description / cheat-sheet */}
                  {currentSection.description && (
                    <div className="bg-slate-50 rounded-2xl p-6 border border-slate-150 whitespace-pre-line text-sm sm:text-base text-slate-700 leading-relaxed">
                      {currentSection.description.split("\n").map((line, keyIndex) => {
                        if (line.startsWith("•")) {
                          return (
                            <div key={keyIndex} className="flex items-start space-x-2.5 my-2">
                              <span className="text-brand-600 shrink-0 mt-1">✦</span>
                              <span>
                                {line.replace("•", "").split("**").map((tElement, tIdx) => 
                                  tIdx % 2 === 1 ? <strong key={tIdx} className="text-slate-900 font-bold">{tElement}</strong> : tElement
                                )}
                              </span>
                            </div>
                          );
                        }
                        if (line.includes("✨")) {
                          return <div key={keyIndex} className="font-display font-extrabold text-slate-900 text-center text-lg sm:text-xl py-2 my-1">{line}</div>;
                        }
                        return <p key={keyIndex} className="my-1.5">{line}</p>;
                      })}
                    </div>
                  )}

                </div>

                {/* Navigation footer of Lesson */}
                <div className="bg-slate-50 border-t border-slate-100 px-6 py-5 flex items-center justify-between">
                  <button
                    onClick={handlePrevLesson}
                    disabled={activeSectionId === 1}
                    className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed duration-155 shadow-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Նախորդը</span>
                  </button>

                  <div className="text-xs font-semibold text-slate-400 uppercase hidden sm:block">
                    Բաժին {activeSectionId} / {theorySections.length}
                  </div>

                  <button
                    onClick={handleNextLesson}
                    disabled={activeSectionId === theorySections.length}
                    className="flex items-center space-x-2 px-4 py-2.5 bg-brand-600 text-white font-semibold text-sm rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed duration-155 shadow-sm shadow-blue-100"
                  >
                    <span>Հաջորդ թեման</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Ready to challenge prompt widget */}
              <div className="bg-gradient-to-tr from-slate-900 to-slate-800 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row justify-between items-center gap-6 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-slate-700/20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl"></div>
                
                <div className="space-y-2 relative z-10 text-center sm:text-left">
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-amber-400">
                    Պատրա՞ստ եք ստուգել գիտելիքները
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md">
                    Անցե՛ք մեր 6 գրավիչ ինտերակտիվ խաղերին, որոնք հատուկ մշակվել են իսպաներենի դերանունները տիրապետելու համար։
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("games")}
                  className="px-6 py-3 bg-amber-400 text-slate-950 font-bold text-sm sm:text-base rounded-xl hover:bg-amber-500 transform active:scale-95 transition-all shrink-0 shadow-lg shadow-amber-300/20 flex items-center space-x-2 relative z-10"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Սկսել Խաղերը</span>
                </button>
              </div>

            </section>
          </div>
        )}

        {/* TAB 2: INTERACTIVE GAMES PORTAL */}
        {activeTab === "games" && (
          <div className="space-y-8">
            
            {/* Top Games Cards Showcase Grid */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-150 pb-5 mb-5">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-slate-950 flex items-center gap-2">
                    🎮 Ինտերակտիվ Ուսուցողական 6 Խաղեր
                  </h2>
                  <p className="text-slate-500 text-sm mt-1">
                    Յուրաքանչյուր խաղ պարունակում է 5 հարց՝ հայերեն բացատրություններով և ձայնային արտասանությամբ։
                  </p>
                </div>
                
                <div className="flex items-center space-x-2 bg-slate-50 border border-slate-150 py-1.5 px-3 rounded-xl font-mono text-xs text-slate-600 font-bold">
                  <span>Կատարված՝ {Object.keys(completedGames).length} / 6 խաղ</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {gamesData.map((game) => {
                  const highScore = completedGames[game.id] ?? null;
                  const isActive = game.id === activeGameId;
                  
                  return (
                    <button
                      key={game.id}
                      onClick={() => {
                        setActiveGameId(game.id);
                        resetGame(game.id);
                      }}
                      className={`text-left p-5 rounded-2xl border transition-all duration-150 flex flex-col justify-between h-40 ${
                        isActive
                          ? "bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-950/10"
                          : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <div className={`p-2 rounded-xl border ${isActive ? "bg-slate-800 border-slate-700 text-amber-400" : "bg-white border-slate-200 text-brand-600"}`}>
                            {renderGameIcon(game.icon, "w-5 h-5")}
                          </div>
                          {highScore !== null && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${highScore === 5 ? "bg-emerald-500 text-white" : isActive ? "bg-amber-400/20 text-amber-300" : "bg-slate-200 text-slate-700"}`}>
                              Բարձրագույն՝ {highScore}/5
                            </span>
                          )}
                        </div>
                        <h4 className="font-display font-semibold text-sm sm:text-base mt-2.5 truncate w-full">
                          {game.title}
                        </h4>
                        <p className={`text-[11px] sm:text-xs mt-1 line-clamp-2 ${isActive ? "text-slate-300" : "text-slate-500"}`}>
                          {game.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Active Game Board */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[450px] flex flex-col justify-between">
              
              {/* Game Heading & Progress bar */}
              <div>
                <div className="p-6 bg-slate-50 border-b border-slate-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-900 text-amber-400 rounded-xl">
                      {renderGameIcon(currentGame.icon, "w-5 h-5")}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-950">
                        {currentGame.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {currentGame.instructions}
                      </p>
                    </div>
                  </div>

                  {/* Score statistics */}
                  <div className="flex items-center space-x-3 shrink-0">
                    <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Հարց {currentQuestionIndex + 1} / 5</span>
                    <div className="bg-slate-200 h-2.5 w-24 rounded-full overflow-hidden">
                      <div className="bg-brand-600 h-full transition-all duration-200" style={{ width: `${(currentQuestionIndex + 1) * 20}%` }}></div>
                    </div>
                  </div>
                </div>

                {/* Inner game body */}
                <div className="p-6 sm:p-8">
                  {gameCompleted ? (
                    /* GAME OVER STATS SCREEN */
                    <div className="text-center py-10 max-w-lg mx-auto space-y-6">
                      <div className="inline-flex p-5 bg-amber-50 border border-amber-200 text-amber-500 rounded-full animate-bounce">
                        <Award className="w-16 h-16" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="font-display font-extrabold text-2xl text-slate-900">
                          Շնորհավորում ենք։
                        </h3>
                        <p className="text-slate-500 text-sm">
                          Դուք ավարտեցիք <strong className="text-slate-800 font-semibold">{currentGame.title}</strong>-ը: Ահա ձեր արդյունքները.
                        </p>
                      </div>

                      <div className="bg-gradient-to-tr from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-6 grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="text-2xl font-mono font-extrabold text-brand-600">{gameScore} / 5</div>
                          <div className="text-xs text-slate-500">Ճիշտ պատասխաններ</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-2xl font-mono font-extrabold text-slate-700">{incorrectAnswersCount}</div>
                          <div className="text-xs text-slate-500">Սխալ պատասխաններ</div>
                        </div>
                      </div>

                      {gameScore >= 4 ? (
                        <div className="p-4 bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-medium border border-emerald-200 rounded-xl flex items-center space-x-3 text-left">
                          <Smile className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span>Փայլո՜ւն արդյունք։ Դուք գրեթե կատարյալ եք տիրապետում այս կանոնին։ Անցե՛ք հաջորդ խաղերին:</span>
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50 text-amber-800 text-xs sm:text-sm font-medium border border-amber-200 rounded-xl flex items-center space-x-3 text-left">
                          <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
                          <span>Լավ փորձ էր։ Խորհուրդ ենք տալիս ևս մեկ անգամ կարդալ ծրագրի համապատասխան տեսական բաժինը և փորձել նորից։</span>
                        </div>
                      )}

                      <div className="flex justify-center space-x-4">
                        <button
                          onClick={() => resetGame(currentGame.id)}
                          className="flex items-center space-x-2 px-5 py-3 bg-slate-900 text-white font-bold text-sm sm:text-base rounded-xl hover:bg-slate-800 active:scale-95 duration-150 shadow"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Կրկին Խաղալ</span>
                        </button>
                        
                        <button
                          onClick={() => {
                            if (activeGameId < gamesData.length) {
                              const nextId = activeGameId + 1;
                              setActiveGameId(nextId);
                              resetGame(nextId);
                            } else {
                              setActiveTab("theory");
                            }
                          }}
                          className="flex items-center space-x-2 px-5 py-3 bg-brand-600 text-white font-bold text-sm sm:text-base rounded-xl hover:bg-brand-700 active:scale-95 duration-150 shadow shadow-blue-100"
                        >
                          <span>{activeGameId < gamesData.length ? "Հաջորդ Խաղը" : "Վերադառնալ դասերին"}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ACTIVE QUESTION CONTAINER */
                    <div className="space-y-6">
                      
                      {/* Interactive Sentence Prompt Board */}
                      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden shadow-inner">
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
                        
                        <div className="space-y-3 relative z-10">
                          <p className="text-xs text-blue-900/60 font-bold uppercase tracking-widest">
                            {currentQuestion.instructionArmenian}
                          </p>
                          <h2 className="font-mono text-2xl sm:text-3.5xl font-extrabold tracking-tight text-blue-950 select-all">
                            {currentQuestion.sentence}
                          </h2>
                          <div className="w-12 h-0.5 bg-blue-150 mx-auto my-3"></div>
                          <p className="text-sm sm:text-base text-slate-700 italic font-medium">
                            Թարգմանություն՝ {currentQuestion.translationArmenian}
                          </p>
                        </div>
                      </div>

                      {/* GAME 5: UNSCRAMBLE WORD BUILDER */}
                      {currentGame.id === 5 ? (
                        <div className="space-y-6">
                          
                          {/* Selected words display board */}
                          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 min-h-[80px] flex flex-wrap gap-2.5 items-center justify-center relative">
                            {unscrambledWords.length === 0 ? (
                              <span className="text-slate-400 text-xs sm:text-sm font-medium">
                                Սեղմե՛ք ներքևի բառերին հերթականությամբ նախադասությունը կազմելու համար։
                              </span>
                            ) : (
                              unscrambledWords.map((word, index) => (
                                <button
                                  key={index}
                                  onClick={() => handleWordSelect(word)}
                                  disabled={isAnswerChecked}
                                  className="py-2 px-3.5 bg-brand-50 hover:bg-brand-100 border border-brand-200 text-brand-700 text-sm font-mono font-bold rounded-xl flex items-center space-x-1 duration-100"
                                >
                                  <span>{word}</span>
                                  {!isAnswerChecked && <X className="w-3.5 h-3.5 text-brand-400 hover:text-brand-600 ml-1" />}
                                </button>
                              ))
                            )}

                            {unscrambledWords.length > 0 && !isAnswerChecked && (
                              <button
                                onClick={() => setUnscrambledWords([])}
                                className="absolute right-3 bottom-3 text-xs font-bold text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg py-1 px-2.5"
                              >
                                Մաքրել
                              </button>
                            )}
                          </div>

                          {/* Words pool choices */}
                          <div className="flex flex-wrap justify-center gap-3 py-3">
                            {preparedOptions.map((word, wordIdx) => {
                              const isSelected = unscrambledWords.includes(word);
                              return (
                                <button
                                  key={wordIdx}
                                  onClick={() => handleWordSelect(word)}
                                  disabled={isAnswerChecked || isSelected}
                                  className={`py-3 px-5 border text-sm sm:text-base font-semibold font-mono rounded-xl transition duration-150 ${
                                    isSelected
                                      ? "bg-slate-100 text-slate-350 border-slate-200 opacity-40 cursor-not-allowed"
                                      : "bg-white text-slate-800 hover:bg-slate-50 border-slate-250 shadow-sm transform active:scale-95"
                                  }`}
                                >
                                  {word}
                                </button>
                              );
                            })}
                          </div>
                          
                        </div>
                      ) : (
                        /* STANDARD MCQ OPTION CHOICES (GAMES 1, 2, 3, 4, 6) */
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {currentQuestion.options.map((option, optIdx) => {
                            const isSelected = selectedOption === option;
                            const isCorrectAns = option === currentQuestion.correctAnswer;
                            
                            let optionStyle = "bg-white hover:border-blue-500 hover:bg-blue-50/50 border-slate-200 text-slate-800 shadow-sm transition-all duration-150";
                            
                            if (isSelected) {
                              optionStyle = "bg-blue-50 border-blue-500 border-2 ring-2 ring-blue-500/10 text-slate-900";
                            }
                            
                            if (isAnswerChecked) {
                              if (isCorrectAns) {
                                optionStyle = "bg-emerald-50 border-emerald-500 border-2 ring-2 ring-emerald-500/10 text-emerald-950 font-bold";
                              } else if (isSelected) {
                                optionStyle = "bg-rose-50 border-rose-500 border-2 ring-2 ring-rose-500/10 text-rose-950 line-through";
                              } else {
                                optionStyle = "bg-white border-slate-150 text-slate-300 opacity-60";
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => {
                                  if (isAnswerChecked) return;
                                  setSelectedOption(option);
                                }}
                                disabled={isAnswerChecked}
                                className={`text-left p-4.5 rounded-2xl border text-sm sm:text-base font-semibold transition duration-150 flex items-center justify-between ${optionStyle}`}
                              >
                                <span className={currentGame.id !== 1 && currentGame.id !== 4 ? "font-mono font-bold" : ""}>
                                  {option}
                                </span>
                                <div className="shrink-0 ml-3">
                                  {isAnswerChecked && isCorrectAns && (
                                    <Check className="w-5 h-5 text-emerald-500" />
                                  )}
                                  {isAnswerChecked && isSelected && !isCorrectAns && (
                                    <X className="w-5 h-5 text-rose-500" />
                                  )}
                                  {!isAnswerChecked && (
                                    <div className={`w-5 h-5 rounded-full border-2 ${isSelected ? "border-brand-500 bg-brand-500" : "border-slate-250"}`}></div>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* FEEDBACK EXPLANATION PANEL */}
                      {isAnswerChecked && (
                        <div className={`p-5 rounded-2xl border ${
                          (currentGame.id === 5 
                            ? unscrambledWords.join(" ").toLowerCase() === currentQuestion.correctAnswer.toLowerCase() 
                            : selectedOption === currentQuestion.correctAnswer)
                            ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                            : "bg-rose-50 border-rose-200 text-rose-900"
                        } space-y-3`}>
                          
                          <div className="flex items-center space-x-2.5">
                            {(currentGame.id === 5 
                              ? unscrambledWords.join(" ").toLowerCase() === currentQuestion.correctAnswer.toLowerCase()
                              : selectedOption === currentQuestion.correctAnswer) ? (
                              <>
                                <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0" />
                                <span className="font-extrabold text-base">Ճիշտ է։</span>
                              </>
                            ) : (
                              <>
                                <X className="w-6 h-6 text-rose-600 border border-rose-400 rounded-full shrink-0" />
                                <span className="font-extrabold text-base">Սխալ է։</span>
                              </>
                            )}
                          </div>

                          <p className="text-sm font-medium leading-relaxed">
                            {currentQuestion.explanationArmenian}
                          </p>

                          <div className="pt-2 border-t border-slate-200/50 flex flex-wrap items-center justify-between gap-2.5">
                            <span className="text-xs font-bold font-mono">
                              Ճիշտ տարբերակը՝ <span className="text-brand-700 bg-white px-2 py-0.5 rounded border border-slate-150">{currentQuestion.correctAnswer}</span>
                            </span>

                            {speechSupported && (
                              <button
                                onClick={() => speakSpanish(currentQuestion.correctAnswer)}
                                className="px-3 py-1 bg-white hover:bg-slate-50 border border-slate-350 text-slate-800 text-xs font-bold rounded-lg flex items-center space-x-1 shadow-sm transition-colors"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Լսել Ճիշտ Արտասանությունը</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              </div>

              {/* Game Control Action Footer */}
              {!gameCompleted && (
                <div className="bg-slate-50 border-t border-slate-150 px-6 py-5 flex items-center justify-between">
                  <button
                    onClick={() => resetGame(currentGame.id)}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-slate-150/40 duration-150"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Մաքրել</span>
                  </button>

                  <div className="text-sm font-bold text-slate-600">
                    Միավորներ՝ <span className="text-brand-600 font-mono">{gameScore}</span> / 5
                  </div>

                  {!isAnswerChecked ? (
                    <button
                      onClick={checkAnswer}
                      disabled={currentGame.id === 5 ? unscrambledWords.length === 0 : !selectedOption}
                      className="px-6 py-2.5 bg-slate-900 border border-slate-950 text-white font-bold text-sm rounded-xl hover:bg-slate-850 disabled:opacity-50 disabled:cursor-not-allowed duration-150 shadow transform active:scale-95"
                    >
                      Ստուգել
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 bg-brand-600 border border-brand-700 text-white font-bold text-sm rounded-xl hover:bg-brand-700 duration-155 shadow shadow-blue-100 flex items-center space-x-1.5 transform active:scale-95"
                    >
                      <span>
                        {currentQuestionIndex < currentGame.questions.length - 1 ? "Հաջորդ հարցը" : "Ավարտել Խաղը"}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}

            </div>

            {/* General Spanish tips for solving quizzes banner */}
            <div className="bg-gradient-to-tr from-brand-50 to-indigo-50 border border-brand-100 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
              <div className="p-4 bg-white border border-brand-200 text-brand-600 rounded-full shrink-0 shadow-sm">
                <Lightbulb className="w-8 h-8" />
              </div>
              <div className="space-y-1.5 text-center md:text-left">
                <h4 className="font-display font-extrabold text-brand-900 text-lg">
                  💡 Քարտեզային ռազմավարություն
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
                  Իսպաներենում դերանունների ընտրությունը հաճախ պտտվում է բայի իմաստի շուրջ։ Եթե գործողությունը պատասխանում է <strong>ի՞նչ</strong> կամ <strong>ո՞ւմ</strong> հարցերին (առանց միջնորդի, օրինակ՝ *տեսնել*, *գնել*, *լսել*), օգտագործե՛ք <strong>lo / la / los / las</strong>։ Եթե այն պատասխանում է <strong>ո՞ւմ եմ տալիս/ասում/գրում</strong> հարցերին, օգտագործե՛ք <strong>le / les</strong>: Կրկնակի դեպքում միշտ՝ <strong>իրար հետ միանալիս le lo {"->"} se lo</strong>։
                </p>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-xs sm:text-sm text-slate-500">
            🇪🇸 Իսպաներենի Դերանունների Ուսուցողական Պլատֆորմ • Գրված է մաքուր JSX/TS և Tailwind CSS-ով
          </p>
          <div className="flex justify-center space-x-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Objeto Directo</span>
            <span>•</span>
            <span>Objeto Indirecto</span>
            <span>•</span>
            <span>6 Juegos Interactivos</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Minimal placeholder component for layouts
function LayoutGridComponent({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
