import React, { useState, useEffect, useRef } from 'react';
import { MATERIALS } from './data/materials';
import { MaterialItem, TestHistory, CircuitState } from './types';
import { CircuitBoard } from './components/CircuitBoard';
import { LabNotebook } from './components/LabNotebook';
import { MaterialsDrawer } from './components/MaterialsDrawer';
import { ItemSvg } from './components/ItemSvg';
import { audio } from './components/AudioEngine';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Star, Sparkles, Award, RotateCcw, Share2, Check, User, Info, Volume2, VolumeX, Compass } from 'lucide-react';

export default function App() {
  // --- STATE DECLARATIONS ---
  const [completedTests, setCompletedTests] = useState<TestHistory[]>(() => {
    const saved = localStorage.getItem('dopamine_lab_tests');
    return saved ? JSON.parse(saved) : [];
  });

  const [score, setScore] = useState<number>(() => {
    const saved = localStorage.getItem('dopamine_lab_score');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [circuit, setCircuit] = useState<CircuitState>({
    isClosed: true, // Closed (ON) by default for quick onboarding & test action
    activeItemId: null,
    isCurrentFlowing: false,
  });

  const [activeItem, setActiveItem] = useState<MaterialItem | null>(null);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);

  // Dragging states
  const [draggingItem, setDraggingItem] = useState<MaterialItem | null>(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isHoveringGap, setIsHoveringGap] = useState(false);

  // Sound enablement state
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Conceptual experiment modes: 'free' | 'pathway' | 'open' | 'short'
  const [experimentMode, setExperimentMode] = useState<'free' | 'pathway' | 'open' | 'short'>('free');
  const [openScenario, setOpenScenario] = useState<'switch' | 'insulator'>('switch');

  // Backups to restore free state when toggling back from conceptual modes
  const [freeActiveItem, setFreeActiveItem] = useState<MaterialItem | null>(null);
  const [freeIsClosed, setFreeIsClosed] = useState<boolean>(true);

  // Custom User Name for Certificate
  const [studentName, setStudentName] = useState(() => {
    return localStorage.getItem('dopamine_lab_name') || '探究小物理学家';
  });
  const [isEditingName, setIsEditingName] = useState(false);

  // Modals / Guide overlay
  const [showIntro, setShowIntro] = useState(true);
  const [showCertificate, setShowCertificate] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  // Refs for drop collision
  const dropZoneBoundsRef = useRef<DOMRect | null>(null);
  const dropZoneElementRef = useRef<HTMLDivElement | null>(null);

  // Save state helpers
  useEffect(() => {
    localStorage.setItem('dopamine_lab_tests', JSON.stringify(completedTests));
    localStorage.setItem('dopamine_lab_score', score.toString());
  }, [completedTests, score]);

  // Sync active item current state
  useEffect(() => {
    // In short-circuit mode, the lamp current is bypassed, so it is false
    const isFlowing = experimentMode !== 'short' && circuit.isClosed && activeItem !== null && activeItem.isConductor;
    setCircuit((prev) => ({
      ...prev,
      isCurrentFlowing: isFlowing,
    }));
  }, [circuit.isClosed, activeItem, experimentMode]);

  // Sync open circuit scenarios dynamically
  useEffect(() => {
    if (experimentMode === 'open') {
      if (openScenario === 'switch') {
        const keyItem = MATERIALS.find((m) => m.id === 'gold-key') || null;
        setActiveItem(keyItem);
        setCircuit({
          isClosed: false,
          activeItemId: 'gold-key',
          isCurrentFlowing: false,
        });
      } else {
        const rubberItem = MATERIALS.find((m) => m.id === 'rubber-band') || null;
        setActiveItem(rubberItem);
        setCircuit({
          isClosed: true,
          activeItemId: 'rubber-band',
          isCurrentFlowing: false,
        });
      }
    }
  }, [openScenario, experimentMode]);

  // Check if complete 15 items
  useEffect(() => {
    if (completedTests.length === MATERIALS.length && completedTests.length > 0) {
      setTimeout(() => {
        setShowCertificate(true);
        audio.playSuccess();
      }, 800);
    }
  }, [completedTests]);

  // --- CONCEPT EXPERIMENT MODE HANDLERS ---
  const handleSelectExperiment = (mode: 'free' | 'pathway' | 'open' | 'short') => {
    audio.playClick();
    
    // Backup free exploration state before leaving
    if (experimentMode === 'free') {
      setFreeActiveItem(activeItem);
      setFreeIsClosed(circuit.isClosed);
    }

    setExperimentMode(mode);

    if (mode === 'free') {
      // Restore free state
      setActiveItem(freeActiveItem);
      setUserAnswer(null);
      setCircuit({
        isClosed: freeIsClosed,
        activeItemId: freeActiveItem ? freeActiveItem.id : null,
        isCurrentFlowing: freeIsClosed && freeActiveItem !== null && freeActiveItem.isConductor,
      });
    } else if (mode === 'pathway') {
      // Setup pathway conditions
      const keyItem = MATERIALS.find((m) => m.id === 'gold-key') || null;
      setActiveItem(keyItem);
      setUserAnswer(null);
      setCircuit({
        isClosed: true,
        activeItemId: 'gold-key',
        isCurrentFlowing: true,
      });
    } else if (mode === 'open') {
      // Setup open circuit conditions
      setUserAnswer(null);
      if (openScenario === 'switch') {
        const keyItem = MATERIALS.find((m) => m.id === 'gold-key') || null;
        setActiveItem(keyItem);
        setCircuit({
          isClosed: false,
          activeItemId: 'gold-key',
          isCurrentFlowing: false,
        });
      } else {
        const rubberItem = MATERIALS.find((m) => m.id === 'rubber-band') || null;
        setActiveItem(rubberItem);
        setCircuit({
          isClosed: true,
          activeItemId: 'rubber-band',
          isCurrentFlowing: false,
        });
      }
    } else if (mode === 'short') {
      // Setup short circuit conditions
      setActiveItem(null);
      setUserAnswer(null);
      setCircuit({
        isClosed: true,
        activeItemId: null,
        isCurrentFlowing: false,
      });
    }
  };

  // --- WINDOW POINTER EVENTS FOR SOLID DND SHIM ---
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!draggingItem) return;
      setDragPos({ x: e.clientX, y: e.clientY });

      // Calculate collision
      if (dropZoneElementRef.current) {
        const bounds = dropZoneElementRef.current.getBoundingClientRect();
        const padding = 15; // friendly larger margin of error
        const isInside =
          e.clientX >= bounds.left - padding &&
          e.clientX <= bounds.right + padding &&
          e.clientY >= bounds.top - padding &&
          e.clientY <= bounds.bottom + padding;

        setIsHoveringGap(isInside);
      }
    };

    const handlePointerUp = () => {
      if (!draggingItem) return;

      if (isHoveringGap) {
        // Successful Drop snap!
        audio.playSnap();
        handleSelectMaterial(draggingItem);
      } else {
        // Cancel/slip back click
        audio.playClick();
      }

      setDraggingItem(null);
      setIsHoveringGap(false);
    };

    if (draggingItem) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [draggingItem, isHoveringGap]);

  // --- CORE GAME ACTIONS ---

  const handleSelectMaterial = (item: MaterialItem) => {
    if (experimentMode !== 'free') {
      // Seamlessly switch back to free mode if user interacts with live materials
      setExperimentMode('free');
    }
    setActiveItem(item);
    setUserAnswer(null); // Reset quiz answer for new item
    setCircuit((prev) => ({
      ...prev,
      activeItemId: item.id,
    }));
    
    // Play snap sound & flash
    audio.playSnap();
  };

  const handleStartDragFromDrawer = (item: MaterialItem, e: React.PointerEvent<HTMLDivElement>) => {
    // Only capture left click / primary touch
    if (e.button !== 0) return;
    
    e.preventDefault();
    audio.playClick();
    setDraggingItem(item);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handleToggleSwitch = () => {
    if (experimentMode !== 'free') {
      // Seamlessly switch back to free mode if user interacts with live switch
      setExperimentMode('free');
    }
    const nextState = !circuit.isClosed;
    setCircuit((prev) => ({
      ...prev,
      isClosed: nextState,
    }));
    audio.playSwitch();
  };

  const handleRemoveActiveItem = () => {
    setActiveItem(null);
    setUserAnswer(null);
    setCircuit((prev) => ({
      ...prev,
      activeItemId: null,
      isCurrentFlowing: false,
    }));
    audio.playClick();
  };

  const handleAnswerSubmit = (userSelectedConductor: boolean) => {
    if (!activeItem) return;

    const isCorrect = userSelectedConductor === activeItem.isConductor;
    setUserAnswer(userSelectedConductor);

    // Is this already evaluated? Avoid double point adding
    const alreadyTested = completedTests.some((t) => t.itemId === activeItem.id);

    if (isCorrect) {
      audio.playSuccess();
      if (!alreadyTested) {
        setScore((prev) => prev + 10);
      }
    } else {
      audio.playError();
    }

    // Record to history logs
    if (!alreadyTested) {
      const newRecord: TestHistory = {
        itemId: activeItem.id,
        name: activeItem.name,
        isConductor: activeItem.isConductor,
        userAnsweredConductor: userSelectedConductor,
        isCorrect: isCorrect,
        timestamp: Date.now(),
      };
      setCompletedTests((prev) => [...prev, newRecord]);
    } else if (!isCorrect) {
      // If they got it wrong on a re-test, we update their history status so they can learn
      setCompletedTests((prev) =>
        prev.map((t) =>
          t.itemId === activeItem.id ? { ...t, isCorrect: false } : t
        )
      );
    }
  };

  const handleNextItem = () => {
    // Clear active test card slot, ready for next item
    handleRemoveActiveItem();
  };

  const handleResetAllTests = () => {
    if (window.confirm('确定要清除所有实验数据，重新开始吗？')) {
      setCompletedTests([]);
      setScore(0);
      setActiveItem(null);
      setUserAnswer(null);
      setCircuit({
        isClosed: true,
        activeItemId: null,
        isCurrentFlowing: false,
      });
      localStorage.removeItem('dopamine_lab_tests');
      localStorage.removeItem('dopamine_lab_score');
      audio.playSwitch();
    }
  };

  const handleSaveStudentName = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingName(false);
    localStorage.setItem('dopamine_lab_name', studentName);
    audio.playClick();
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] bg-grid-pattern flex flex-col font-sans overflow-x-hidden pb-12">
      
      {/* ======================================================== */}
      {/* HEADER NAVIGATION BAR (GEOMETRIC BALANCE STYLE)          */}
      {/* ======================================================== */}
      <header className="w-full bg-white border-b-2 border-slate-100 sticky top-0 z-40 px-4 md:px-8 py-3.5 shadow-sm select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF6B6B] rounded-xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-12 transition-transform">
              <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center">
                <Zap className="w-3 h-3 text-white fill-white" />
              </div>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#2D3436] font-display">
                电路探测<span className="text-[#FF6B6B]">LAB</span> PRO
              </h1>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">
                导体与绝缘体探究 · GEOMETRIC BALANCE
              </p>
            </div>
          </div>

          {/* Dynamic Technical Indicators from Design HTML */}
          <div className="hidden sm:flex gap-2">
            <div className="px-3.5 py-1.5 bg-[#E0F2F1] text-[#009688] rounded-full font-bold text-xs uppercase tracking-wider border-2 border-[#009688]/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#009688] animate-pulse"></span>
              系统: 稳定运行
            </div>
            <div className={`px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider border-2 transition-colors duration-300 flex items-center gap-1.5 ${
              experimentMode === 'short'
                ? 'bg-red-50 text-red-600 border-red-200 animate-pulse'
                : circuit.isCurrentFlowing
                ? 'bg-[#EAF7FD] text-[#3BAFDA] border-[#3BAFDA]/20'
                : 'bg-[#FFF3E0] text-[#EF6C00] border-[#EF6C00]/20'
            }`}>
              ⚡ 电流: {
                experimentMode === 'short'
                  ? '爆表过载 (600 mA)'
                  : (circuit.isCurrentFlowing && activeItem)
                  ? `${activeItem.measuredCurrentMa} mA`
                  : '0 mA'
              }
            </div>
          </div>

          {/* Controls and current name */}
          <div className="flex items-center gap-3 flex-wrap">
            {/* Student Name badge */}
            <div className="flex items-center gap-1 bg-[#F1F2F6] border-2 border-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-slate-700">
              <User className="w-3.5 h-3.5 text-[#4834D4]" />
              {isEditingName ? (
                <form onSubmit={handleSaveStudentName} className="flex items-center gap-1">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="bg-white px-2 py-0.5 rounded border border-gray-300 w-28 focus:outline-none font-bold"
                    maxLength={14}
                    autoFocus
                  />
                  <button type="submit" className="text-xs text-[#009688] font-extrabold hover:underline">保存</button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="truncate max-w-[120px]">{studentName}</span>
                  <button
                    onClick={() => {
                      audio.playClick();
                      setIsEditingName(true);
                    }}
                    className="text-[10px] text-[#4834D4] hover:underline cursor-pointer"
                  >
                    修改
                  </button>
                </div>
              )}
            </div>

            {/* Score pill */}
            <div className="bg-[#FFD93D] border-2 border-[#2D3436] text-[#2D3436] font-black text-xs px-3.5 py-1.5 rounded-full shadow-[2px_2px_0px_#2D3436] flex items-center gap-1 transition-transform active:translate-y-0.5">
              <Star className="w-3.5 h-3.5 fill-[#2D3436]" />
              <span>{score} 分</span>
            </div>

            {/* Instructions button */}
            <button
              onClick={() => {
                audio.playClick();
                setShowIntro(true);
              }}
              className="w-8 h-8 rounded-full bg-white border-2 border-[#2D3436] hover:bg-slate-100 text-[#2D3436] flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
              title="查看帮助手册"
            >
              <Info className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

        </div>
      </header>

      {/* ======================================================== */}
      {/* MAIN EXPERIMENT LABORATORY CONTAINER                     */}
      {/* ======================================================== */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* ======================================================== */}
        {/* CORE CONCEPTS EXPLORER: PATHWAY, OPEN, SHORT CIRCUITS    */}
        {/* ======================================================== */}
        <section className="lg:col-span-12 w-full bg-white rounded-3xl border-2 border-[#2D3436] p-5 shadow-[6px_6px_0px_#2D3436] flex flex-col lg:flex-row items-center justify-between gap-4 select-none">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-[10px] font-black text-slate-400 block tracking-widest uppercase">SCIENCE EXPERIMENTS</span>
            <h2 className="text-sm md:text-base font-black text-[#2D3436] flex items-center gap-1.5 justify-center lg:justify-start">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFD93D] border border-[#2D3436] inline-block animate-pulse" />
              物理概念深度探究：电路的三种状态 (通路·断路·短路)
            </h2>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
              科学老师为您准备了标准电学概念模式，点击下方卡片，一键切换并探究不同电路奥秘！
            </p>
          </div>

          <div className="flex gap-2 flex-wrap justify-center items-center w-full lg:w-auto">
            {/* Free exploration tab */}
            <button
              onClick={() => handleSelectExperiment('free')}
              className={`py-2 px-3.5 rounded-xl font-black border-2 transition-all cursor-pointer text-xs flex items-center gap-1.5 ${
                experimentMode === 'free'
                  ? 'bg-[#FAF9F6] text-[#2D3436] border-[#2D3436] shadow-[2.5px_2.5px_0px_#2D3436]'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[#4834D4]" />
              <span>自由科学探索</span>
            </button>

            {/* Pathway tab */}
            <button
              onClick={() => handleSelectExperiment('pathway')}
              className={`py-2 px-3.5 rounded-xl font-black border-2 transition-all cursor-pointer text-xs flex items-center gap-1.5 ${
                experimentMode === 'pathway'
                  ? 'bg-[#E0F2F1] text-[#009688] border-[#2D3436] shadow-[2.5px_2.5px_0px_#2D3436]'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border-slate-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#009688]" />
              <span>🟢 通路探究</span>
            </button>

            {/* Open Circuit tab */}
            <button
              onClick={() => handleSelectExperiment('open')}
              className={`py-2 px-3.5 rounded-xl font-black border-2 transition-all cursor-pointer text-xs flex items-center gap-1.5 ${
                experimentMode === 'open'
                  ? 'bg-[#FFF3E0] text-[#EF6C00] border-[#2D3436] shadow-[2.5px_2.5px_0px_#2D3436]'
                  : 'bg-slate-50 hover:bg-[#FFF8F0] text-slate-500 border-slate-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#EF6C00]" />
              <span>🟡 断路探究</span>
            </button>

            {/* Short Circuit tab */}
            <button
              onClick={() => handleSelectExperiment('short')}
              className={`py-2 px-3.5 rounded-xl font-black border-2 transition-all cursor-pointer text-xs flex items-center gap-1.5 ${
                experimentMode === 'short'
                  ? 'bg-[#FFEBEE] text-[#D32F2F] border-[#2D3436] shadow-[2.5px_2.5px_0px_#2D3436] animate-pulse'
                  : 'bg-slate-50 hover:bg-[#FFF0F0] text-slate-500 border-slate-200'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#D32F2F] animate-ping" />
              <span>🔴 短路探究</span>
            </button>
          </div>
        </section>

        {/* LEFT COLUMN: CIRCUIT BOARD SIMULATION (7/12) */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-black text-[#2D3436] tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-md bg-[#FF6B6B] border border-[#2D3436] inline-block" />
              电路模拟沙盘 (物理沙盘)
            </span>
            <span className="text-xs text-slate-400 font-bold">双倍加粗导线 · 真实电池比例</span>
          </div>
          
          <CircuitBoard
            circuit={circuit}
            activeItem={activeItem}
            isHoveringGap={isHoveringGap}
            onToggleSwitch={handleToggleSwitch}
            onRemoveItem={handleRemoveActiveItem}
            onDropAreaRef={(el) => {
              dropZoneElementRef.current = el;
            }}
            experimentMode={experimentMode}
          />
        </section>

        {/* RIGHT COLUMN: INTERACTIVE LAB NOTEBOOK (5/12) */}
        <section className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-black text-[#2D3436] tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-md bg-[#4834D4] border border-[#2D3436] inline-block" />
              探究实验记录 (物理日志)
            </span>
            <span className="text-xs text-[#009688] font-black">
              进度: {completedTests.length} / {MATERIALS.length}
            </span>
          </div>

          <LabNotebook
            materials={MATERIALS}
            completedTests={completedTests}
            activeItem={activeItem}
            circuit={circuit}
            score={score}
            userAnswer={userAnswer}
            onAnswer={handleAnswerSubmit}
            onNext={handleNextItem}
            onReset={handleResetAllTests}
            experimentMode={experimentMode}
            openScenario={openScenario}
            onChangeOpenScenario={setOpenScenario}
          />
        </section>

        {/* BOTTOM SECTION: MATERIALS SHELF DRAWER (12/12) */}
        <section className="lg:col-span-12 flex flex-col gap-4 mt-4">
          <MaterialsDrawer
            materials={MATERIALS}
            completedTests={completedTests}
            activeItemId={circuit.activeItemId}
            onSelectProduct={handleSelectMaterial}
            onStartDrag={handleStartDragFromDrawer}
          />
        </section>

      </main>

      {/* ======================================================== */}
      {/* CUSTOM DRAGGING FLOATING ELEMENT LAYOVER                 */}
      {/* ======================================================== */}
      <AnimatePresence>
        {draggingItem && (
          <div
            className="fixed pointer-events-none z-50 flex items-center gap-2 p-3 bg-white rounded-2xl shadow-xl border-2 border-[#FF6B6B] scale-110 opacity-95 select-none"
            style={{
              left: dragPos.x,
              top: dragPos.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div className="w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-inner border border-slate-100 p-1">
              <ItemSvg id={draggingItem.id} color={draggingItem.color} size={42} />
            </div>
            <div className="pr-1">
              <span className="text-[10px] text-[#FF6B6B] font-black block leading-none">正在拖动</span>
              <span className="text-xs font-black text-[#2D3436] block mt-1 leading-none">{draggingItem.name}</span>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* INTRODUCTION GUIDE MODAL OVERLAY                        */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white w-full max-w-lg rounded-3xl border-2 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] p-6 md:p-8 space-y-6 text-[#2D3436] max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] rounded-2xl flex items-center justify-center mx-auto shadow-[3px_3px_0px_#2D3436] rotate-3 animate-float">
                  <Zap className="w-8 h-8 fill-[#2D3436] stroke-[2]" />
                </div>
                <h2 className="text-2xl font-black font-display tracking-tight text-[#2D3436] mt-4">
                  欢迎来到电学实验室！
                </h2>
                <p className="text-xs text-slate-500 font-bold">中小学物理核心知识探究 · 探究导体与绝缘体</p>
              </div>

              {/* Guide items */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider">🎓 本次探究任务目标：</h3>
                
                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-lg bg-[#FAF9F6] border-2 border-[#2D3436] text-[#4834D4] font-black flex items-center justify-center shrink-0 shadow-[1.5px_1.5px_0px_#2D3436]">1</div>
                    <p className="text-slate-600 font-bold mt-0.5">
                      通过点击或拖拽，把 <strong>15 种不同的奇妙日常物品</strong> 放入电路夹中。
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-lg bg-[#FAF9F6] border-2 border-[#2D3436] text-[#FF6B6B] font-black flex items-center justify-center shrink-0 shadow-[1.5px_1.5px_0px_#2D3436]">2</div>
                    <p className="text-slate-600 font-bold mt-0.5">
                      合上电路开关，<strong>仔细观察灯泡是否发光、电流表指针是否偏转、导线中是否有黄色自由电子流动。</strong>
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-lg bg-[#FAF9F6] border-2 border-[#2D3436] text-[#009688] font-black flex items-center justify-center shrink-0 shadow-[1.5px_1.5px_0px_#2D3436]">3</div>
                    <p className="text-slate-600 font-bold mt-0.5">
                      做出你的科学判定（它是<strong>“导体”</strong>还是<strong>“绝缘体”</strong>），正确归档实验报告以收集积分并赢取勋章！
                    </p>
                  </div>
                </div>
              </div>

              {/* Input for name */}
              <div className="bg-[#FAF9F6] border-2 border-slate-200 p-4 rounded-2xl space-y-2">
                <label className="text-xs font-black text-slate-500 block">请输入探究学者姓名：</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="flex-1 bg-white border-2 border-slate-200 rounded-xl px-3 py-2 text-xs font-black focus:border-[#4834D4] focus:outline-none"
                    placeholder="输入名字，用于生成证书"
                    maxLength={14}
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  audio.playClick();
                  setShowIntro(false);
                }}
                className="w-full py-3.5 bg-[#FFD93D] hover:bg-[#FFD93D]/95 text-[#2D3436] font-black text-sm rounded-xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] text-center block cursor-pointer active:translate-y-0.5 active:shadow-none"
              >
                进入实验室，开始探究！⚡
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================================== */}
      {/* FINAL CERTIFICATE SUCCESS MODAL OVERLAY                  */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -1 }}
              animate={{ scale: 1, rotate: 0 }}
              className="bg-white w-full max-w-xl rounded-3xl border-2 border-[#2D3436] shadow-[8px_8px_0px_#2D3436] p-6 md:p-8 space-y-6 text-[#2D3436] text-center relative overflow-hidden"
            >
              
              {/* Confetti Star animations around background */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                <span className="absolute top-10 left-10 animate-bounce text-2xl">⭐</span>
                <span className="absolute top-20 right-10 animate-bounce text-xl">✨</span>
                <span className="absolute bottom-10 left-20 animate-pulse text-2xl">🎉</span>
                <span className="absolute bottom-20 right-20 animate-pulse text-3xl">🎈</span>
              </div>

              {/* Certificate Header Emblem */}
              <div className="space-y-2">
                <div className="w-20 h-20 bg-[#FFD93D] text-[#2D3436] border-2 border-[#2D3436] rounded-2xl flex items-center justify-center mx-auto shadow-[4px_4px_0px_#2D3436] relative">
                  <Award className="w-10 h-10 stroke-[2]" />
                  {/* Decorative ribbon legs */}
                  <div className="absolute -bottom-4 left-4 w-4 h-8 bg-[#FF6B6B] rounded-sm transform rotate-12 -z-10 border-x border-b border-[#2D3436]" />
                  <div className="absolute -bottom-4 right-4 w-4 h-8 bg-[#FF6B6B] rounded-sm transform -rotate-12 -z-10 border-x border-b border-[#2D3436]" />
                </div>
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest block mt-4">DOPAMINE SCIENCE ACADEMY</span>
                <h2 className="text-xl md:text-2xl font-black font-display text-[#2D3436]">
                  物理科学探究卓越证书
                </h2>
              </div>

              {/* Certificate content text */}
              <div className="space-y-4 py-5 px-4 bg-[#FAF9F6] rounded-2xl border-2 border-slate-200 relative">
                <p className="text-xs text-slate-400 italic">兹证明：</p>
                <h3 className="text-2xl font-black text-[#4834D4] underline decoration-dashed decoration-2 underline-offset-4">
                  {studentName} 同学
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed font-bold">
                  在<strong>“电路导体探测实验室”</strong>中，展现出非凡的观察力与严谨的科学探索态度，完成了全部 <strong>{MATERIALS.length} 种日常材料</strong> 的电学性能探测，正确分类并提交了完整的科学探究报告！
                </p>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto pt-2">
                  <div className="bg-white p-2.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
                    <span className="text-[9px] text-slate-400 block font-black">最终荣誉称号</span>
                    <strong className="text-xs text-[#FF6B6B] font-black">金牌物理学家 🎖️</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436]">
                    <span className="text-[9px] text-slate-400 block font-black">终极探究积分</span>
                    <strong className="text-xs text-[#4834D4] font-black">{score} 积分</strong>
                  </div>
                </div>
              </div>

              {/* Categorization Summary review */}
              <div className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">探究成果复盘：</span>
                <div className="flex justify-center gap-1.5 flex-wrap">
                  <span className="px-3 py-1 bg-[#E0F2F1] text-[#009688] rounded-lg text-xs font-black border-2 border-[#009688]/20">
                    ⚡ 成功识别导体: 7 种 (金属及非金属石墨等)
                  </span>
                  <span className="px-3 py-1 bg-[#FFF5F5] text-[#FF6B6B] rounded-lg text-xs font-black border-2 border-[#FF6B6B]/20">
                    🚫 成功识别绝缘体: 8 种 (橡胶、塑料、玻璃等)
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 max-w-md mx-auto pt-2">
                <button
                  onClick={() => {
                    audio.playClick();
                    const textToCopy = `🎉 我已在《电路探究实验室》中荣获【金牌物理学家】卓越证书！探测了全部 15 种日常材料，获得了 ${score} 满分！快来和我一起挑战科学极限吧！⚡`;
                    navigator.clipboard.writeText(textToCopy).then(() => {
                      setShareCopied(true);
                      setTimeout(() => setShareCopied(false), 2500);
                    }).catch(() => {
                      setShareCopied(true);
                      setTimeout(() => setShareCopied(false), 2500);
                    });
                  }}
                  className="flex-1 py-3 bg-white hover:bg-slate-50 text-slate-700 font-black text-sm rounded-xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] flex items-center justify-center gap-2 cursor-pointer transition-all active:translate-y-0.5 active:shadow-none"
                >
                  <Share2 className="w-4 h-4" /> {shareCopied ? '已复制分享语！' : '分享成果'}
                </button>

                <button
                  onClick={() => {
                    audio.playSwitch();
                    setShowCertificate(false);
                    setCompletedTests([]);
                    setScore(0);
                    setActiveItem(null);
                    setUserAnswer(null);
                    setCircuit({
                      isClosed: true,
                      activeItemId: null,
                      isCurrentFlowing: false,
                    });
                    localStorage.removeItem('dopamine_lab_tests');
                    localStorage.removeItem('dopamine_lab_score');
                  }}
                  className="flex-1 py-3 bg-[#FFD93D] hover:bg-[#FFD93D]/95 text-[#2D3436] font-black text-sm rounded-xl border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] flex items-center justify-center gap-2 cursor-pointer transition-all active:translate-y-0.5 active:shadow-none"
                >
                  <RotateCcw className="w-4 h-4 inline mr-1" /> 再次探究
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
