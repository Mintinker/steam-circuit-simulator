import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MaterialItem, TestHistory, CircuitState } from '../types';
import { ItemSvg } from './ItemSvg';
import {
  BookOpen,
  Award,
  CheckCircle2,
  XCircle,
  ChevronRight,
  RefreshCw,
  Star,
  Sparkles,
  AlertCircle,
  Zap,
  Flame,
  Power,
  RotateCcw
} from 'lucide-react';
import { audio } from './AudioEngine';

interface LabNotebookProps {
  materials: MaterialItem[];
  completedTests: TestHistory[];
  activeItem: MaterialItem | null;
  circuit: CircuitState;
  score: number;
  userAnswer: boolean | null; // null if not yet answered, true for conductor, false for insulator
  onAnswer: (userSelectedConductor: boolean) => void;
  onNext: () => void;
  onReset: () => void;
  experimentMode?: 'free' | 'pathway' | 'open' | 'short';
  openScenario?: 'switch' | 'insulator';
  onChangeOpenScenario?: (scenario: 'switch' | 'insulator') => void;
}

export const LabNotebook: React.FC<LabNotebookProps> = ({
  materials,
  completedTests,
  activeItem,
  circuit,
  score,
  userAnswer,
  onAnswer,
  onNext,
  onReset,
  experimentMode = 'free',
  openScenario = 'switch',
  onChangeOpenScenario,
}) => {
  const progressPercent = Math.round((completedTests.length / materials.length) * 100);

  // Calculate badges
  const getBadge = (count: number) => {
    if (count === 15) return { title: '金牌物理学家 🎖️', color: 'bg-amber-100 text-amber-700 border-amber-300' };
    if (count >= 11) return { title: '合金分析专家 🔬', color: 'bg-purple-100 text-purple-700 border-purple-300' };
    if (count >= 7) return { title: '电学实验先锋 ⚡', color: 'bg-blue-100 text-blue-700 border-blue-300' };
    if (count >= 3) return { title: '材料探究员 🔍', color: 'bg-green-100 text-green-700 border-green-300' };
    return { title: '物理学徒 🎓', color: 'bg-gray-100 text-gray-600 border-gray-300' };
  };

  const currentBadge = getBadge(completedTests.length);

  // Check if current answer is correct
  const isAnswered = userAnswer !== null;
  const isCorrect = isAnswered && activeItem && (userAnswer === activeItem.isConductor);

  return (
    <div className="relative w-full bg-white rounded-3xl border-2 border-[#2D3436] shadow-[6px_6px_0px_#2D3436] flex flex-col overflow-hidden min-h-[460px] md:min-h-[520px]">
      
      {/* Decorative Spiral Rings Binding (Geometric Balance Slate Metallic) */}
      <div className="absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-6 z-20 pointer-events-none">
        {[...Array(14)].map((_, i) => (
          <div key={i} className="flex items-center">
            {/* Metal ring leaf loop */}
            <div className="w-5 h-3 bg-gradient-to-r from-slate-400 to-slate-200 rounded-full border border-slate-700 shadow-sm -ml-2" />
            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full -ml-3 z-10" />
          </div>
        ))}
      </div>

      {/* Spiral Paper margin padding */}
      <div className="pl-6 flex-1 flex flex-col bg-[#FDFDFD] bg-[linear-gradient(#f3f3f3_1px,_transparent_1px)] bg-[size:100%_24px] pt-1.5">
        
        {/* Notebook top tab/header */}
        <div className="p-4 md:p-5 border-b-2 border-dashed border-slate-200 flex items-center justify-between bg-white/95">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#4834D4] stroke-[2.5]" />
            <h2 className="text-sm md:text-base font-black font-display text-[#2D3436] tracking-tight">物理科学实验记录本</h2>
          </div>
          <div className="flex items-center gap-2">
            {experimentMode === 'free' && (
              <div className="bg-[#FFD93D] border-2 border-[#2D3436] text-[#2D3436] text-xs font-black px-2.5 py-0.5 rounded-xl shadow-[2px_2px_0px_#2D3436] flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#2D3436]" /> 得分: {score}分
              </div>
            )}
          </div>
        </div>

        {/* Notebook Body Scroll Content */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-5 bg-white/50 max-h-[420px] md:max-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* ======================================================== */}
            {/* 1. CONCEPT MODE: PATHWAY (通路)                          */}
            {/* ======================================================== */}
            {experimentMode === 'pathway' && (
              <motion.div
                key="pathway-mode"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-xs font-bold text-slate-700"
              >
                <div className="p-3 bg-[#E0F2F1] border-2 border-[#009688]/30 rounded-2xl flex items-center gap-3 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center shrink-0 border border-teal-600 shadow-sm">
                    <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#009688]">电路状态探究：通路 (Closed Circuit)</h3>
                    <span className="text-[10px] text-teal-600 font-extrabold block uppercase">STATUS: FULLY OPERATIONAL</span>
                  </div>
                </div>

                <div className="space-y-3 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm leading-relaxed">
                  <p>
                    <strong className="text-teal-700">通路（又称闭合电路）</strong>是指电源、开关、用电器和导线连接成一个处处连接畅通的、完整的闭合回路。
                  </p>
                  <p>
                    在左侧的沙盘中，科学老师已经为你自动合上了闸刀开关，并接入了良导体——<strong className="text-teal-700">【铜质钥匙】</strong>。
                  </p>
                  
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 font-bold">
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-black">🔬 闭合通路物理现象分析</span>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span><strong>白炽灯泡亮起：</strong>自由电子顺畅通过，电能转化为热能和光能。</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span><strong>电流表指针偏转：</strong>测得稳定工作电流大小（铜质钥匙约为 240mA）。</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span><strong>电荷流动特效：</strong>带有负电的自由电子正在从电池负极流向正极！</span>
                    </div>
                  </div>

                  <p className="bg-[#FFFDF6] border border-amber-200 p-2.5 rounded-xl text-amber-800 italic">
                    “ 物理核心结论：只有建立完好的闭合回路，电场才能在回路中建立，自由电荷（在金属中为自由电子）才能在电场力作用下作定向移动，从而形成持续的电流。 ”
                  </p>
                </div>
              </motion.div>
            )}

            {/* ======================================================== */}
            {/* 2. CONCEPT MODE: OPEN CIRCUIT (断路)                      */}
            {/* ======================================================== */}
            {experimentMode === 'open' && (
              <motion.div
                key="open-mode"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-xs font-bold text-slate-700"
              >
                <div className="p-3 bg-[#FFF3E0] border-2 border-[#EF6C00]/30 rounded-2xl flex items-center gap-3 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 border border-amber-600 shadow-sm">
                    <Power className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#EF6C00]">电路状态探究：断路 (Open Circuit)</h3>
                    <span className="text-[10px] text-amber-600 font-extrabold block uppercase">STATUS: CIRCUIT INTERRUPTED</span>
                  </div>
                </div>

                <div className="space-y-3 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm leading-relaxed">
                  <p>
                    <strong className="text-amber-800">断路（又称开路）</strong>是指电路中某处发生物理性断开，导致电荷无法建立循环流动的状态。在断路状态下，整个电路中<strong>没有电流</strong>。
                  </p>

                  <div className="border-t border-dashed border-slate-200 pt-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block mb-2 text-center">🔬 探究两种导致断路的典型科学原因：</span>
                    
                    <div className="flex gap-2 mb-3">
                      <button
                        onClick={() => {
                          audio.playClick();
                          if (onChangeOpenScenario) onChangeOpenScenario('switch');
                        }}
                        className={`flex-1 py-2 px-3 rounded-xl font-black border-2 transition-all cursor-pointer text-center text-[11px] ${
                          openScenario === 'switch'
                            ? 'bg-[#EF6C00] text-white border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-300'
                        }`}
                      >
                        原因 1：拉开开关
                      </button>
                      <button
                        onClick={() => {
                          audio.playClick();
                          if (onChangeOpenScenario) onChangeOpenScenario('insulator');
                        }}
                        className={`flex-1 py-2 px-3 rounded-xl font-black border-2 transition-all cursor-pointer text-center text-[11px] ${
                          openScenario === 'insulator'
                            ? 'bg-[#EF6C00] text-white border-[#2D3436] shadow-[2px_2px_0px_#2D3436]'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-300'
                        }`}
                      >
                        原因 2：串联绝缘体
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {openScenario === 'switch' ? (
                        <motion.div
                          key="scen-switch"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1.5"
                        >
                          <span className="text-[11px] font-black text-[#EF6C00] block">现象A：拉开开关刀闸（手动断路）</span>
                          <p className="text-slate-500 leading-snug">
                            空气在常温常压下是优良的绝缘介质。将开关拉开时，金属极板之间产生了空气间隙。由于气体分子极难电离、电阻近乎无穷大，电路中的电场无法穿透这一缝隙，<strong>自由电子瞬间停止定向移动，灯泡熄灭，电流表归零。</strong>
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="scen-insulator"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1.5"
                        >
                          <span className="text-[11px] font-black text-[#EF6C00] block">现象B：串联橡胶皮筋（绝缘体阻断）</span>
                          <p className="text-slate-500 leading-snug">
                            虽然开关是闭合的，但是电路上串联接入了【橡胶皮筋】。橡胶属于典型的绝缘高分子聚合物，原子的所有价电子都被牢牢束缚在单共价键中，且能量禁带很宽。<strong>常温下皮筋内部几乎没有任何可以自由移动的载流子，起到了同断开开关一模一样的绝缘阻断作用，使整个回路陷入断路。</strong>
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======================================================== */}
            {/* 3. CONCEPT MODE: SHORT CIRCUIT (短路)                      */}
            {/* ======================================================== */}
            {experimentMode === 'short' && (
              <motion.div
                key="short-mode"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4 text-xs font-bold text-slate-700"
              >
                <div className="p-3 bg-[#FFEBEE] border-2 border-[#D32F2F]/30 rounded-2xl flex items-center gap-3 shadow-sm animate-pulse">
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 border border-red-700 shadow-sm">
                    <Flame className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#D32F2F]">电路状态探究：⚠️ 严重电源短路</h3>
                    <span className="text-[10px] text-red-600 font-extrabold block uppercase">DANGER: HIGH CURRENT OVERLOAD</span>
                  </div>
                </div>

                <div className="space-y-3 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm leading-relaxed">
                  <p>
                    <strong className="text-red-700">电源短路（Short Circuit）</strong>是真实用电和电学实验中<strong>最危险的灾害状态</strong>！是指不经过任何用电器，直接用低电阻导线将电源的正、负极连接起来。
                  </p>

                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-2.5 font-bold text-slate-700">
                    <span className="text-[10px] text-red-500 uppercase tracking-wider block font-black">🚨 短路极端物理现象科学剖析：</span>
                    
                    <div>
                      <strong className="text-red-800 block">1. 用电器灯泡完全熄灭</strong>
                      <p className="text-slate-500 text-[11px] leading-snug">
                        电流总是选择电阻最小的路径流通（并联分流法则）。红色跨接短路导线的电阻无限趋近于零，远远小于白炽灯丝的电阻。因此，电路中的<strong>全部自由电子都改走短路导线，没有电流流过灯泡，导致灯泡完全熄灭！</strong>
                      </p>
                    </div>

                    <div className="border-t border-red-100 pt-2">
                      <strong className="text-red-800 block">2. 电流表爆表、产生剧烈焦耳热</strong>
                      <p className="text-slate-500 text-[11px] leading-snug">
                        根据欧姆定律（$I = U / R$），由于短路回路中电阻 $R$ 近乎为零，电路中的总电流 $I$ 会瞬间暴增至极大值（电流表爆表指向极限 600mA 颤抖）。根据焦耳定律（$Q = I^2 R t$），过载的大电流通过电池内部（内阻 $R$ 产生极高功耗），会<strong>放出大量的热，使电池迅速发烫、冒烟，甚至熔毁导线、引发火灾！</strong>
                      </p>
                    </div>
                  </div>

                  <p className="bg-[#FFFDF6] border border-amber-200 p-2.5 rounded-xl text-amber-800 italic">
                    “ 真实科学安全规范：在家庭220V电网中如果发生短路，会触发空开瞬间跳闸。在任何电学物理实验中，我们绝不能用导线直接连接电池的两端，防止损毁器材或发生烫伤！ ”
                  </p>
                </div>
              </motion.div>
            )}

            {/* ======================================================== */}
            {/* 4. CONCEPT MODE: FREE LAB EXPLORATION (自由实验模式)       */}
            {/* ======================================================== */}
            {experimentMode === 'free' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-5"
              >
                {!activeItem ? (
                  /* STATE A: WELCOME / IDLE WORKBENCH LOGS */
                  <div className="space-y-5">
                    <div className="text-center py-4 bg-[#FAF9F6] border-2 border-slate-200 rounded-2xl p-4 shadow-sm">
                      <div className="w-12 h-12 bg-[#EAF7FD] text-[#4834D4] rounded-xl flex items-center justify-center mx-auto mb-2 border-2 border-slate-200 shadow-sm">
                        <Sparkles className="w-6 h-6 stroke-[2.5]" />
                      </div>
                      <h3 className="text-base font-black text-[#2D3436] mb-1">
                        探究自然材料的导电性质
                      </h3>
                      <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-bold">
                        有些物质内部含有大量易自由定向移动的电荷载体，称为导体。反之则是绝缘体。让我们拖拽下方材料开始测试吧！
                      </p>
                    </div>

                    {/* Progress Indicators */}
                    <div className="space-y-2 bg-white p-4 rounded-2xl border-2 border-slate-200 shadow-sm">
                      <div className="flex justify-between items-center text-xs font-black text-slate-700">
                        <span>材料探究成果进度</span>
                        <span>{completedTests.length} / {materials.length} 种材料</span>
                      </div>
                      {/* Progress bar */}
                      <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden p-[2px] border border-slate-200">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercent}%` }}
                          transition={{ type: 'spring', stiffness: 40 }}
                          className="h-full bg-gradient-to-r from-[#4834D4] to-[#FF6B6B] rounded-full"
                        />
                      </div>

                      {/* Dynamic Achievement Badge */}
                      <div className="mt-3 flex items-center justify-between p-2.5 bg-[#FAF9F6] rounded-xl border border-dashed border-slate-200">
                        <div className="flex items-center gap-2">
                          <Award className="w-4 h-4 text-[#FFD93D] fill-[#FFD93D] stroke-slate-700 stroke-2" />
                          <span className="text-[11px] font-extrabold text-slate-500">当前荣誉称号</span>
                        </div>
                        <span className={`text-xs font-black px-2.5 py-0.5 rounded-lg border-2 ${currentBadge.color} border-[#2D3436] shadow-[2px_2px_0px_#2D3436]`}>
                          {currentBadge.title}
                        </span>
                      </div>
                    </div>

                    {/* Interactive guide steps list */}
                    <div className="space-y-2.5 text-xs text-slate-700 font-bold">
                      <div className="font-black text-[#2D3436] border-b border-slate-200 pb-1.5 mb-2 uppercase tracking-wider">🧑‍🔬 自由物理实验步骤：</div>
                      <div className="flex gap-2">
                        <span className="w-5 h-5 rounded-lg bg-[#E0F2F1] border-2 border-[#009688]/20 text-[#009688] font-black flex items-center justify-center shrink-0">1</span>
                        <p className="leading-snug">从底部<strong>拖拽任意一个材料</strong>放置到电路图中间的<strong>“材料测试区”</strong>（或直接点击）。</p>
                      </div>
                      <div className="flex gap-2">
                        <span className="w-5 h-5 rounded-lg bg-[#FFF3E0] border-2 border-[#EF6C00]/20 text-[#EF6C00] font-black flex items-center justify-center shrink-0">2</span>
                        <p className="leading-snug">在左侧电路图中<strong>合上刀闸开关</strong>开始检测。</p>
                      </div>
                      <div className="flex gap-2">
                        <span className="w-5 h-5 rounded-lg bg-[#EAF7FD] border-2 border-[#3BAFDA]/20 text-[#3BAFDA] font-black flex items-center justify-center shrink-0">3</span>
                        <p className="leading-snug">观察灯泡是否亮起、电流表指针偏转，然后在这份科学记录本中做判断！</p>
                      </div>
                    </div>

                    {/* Reset button if some progress is made */}
                    {completedTests.length > 0 && (
                      <button
                        onClick={() => {
                          audio.playSwitch();
                          onReset();
                        }}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl border-2 border-slate-200 hover:border-[#FF6B6B] text-slate-500 hover:text-[#FF6B6B] transition-colors font-extrabold text-xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> 重新开始所有实验
                      </button>
                    )}
                  </div>
                ) : (
                  /* STATE B & C: TESTING ACTIVE ITEM IN PROGRESS (FREE PLAY) */
                  <div className="space-y-4">
                    {/* Active Test Card Header */}
                    <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border-2 border-slate-200 shadow-sm">
                      <div className="w-14 h-14 rounded-xl bg-[#F8F9FD] border-2 border-slate-100 flex items-center justify-center p-1.5 shrink-0">
                        <ItemSvg id={activeItem.id} color={activeItem.color} size={48} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-slate-400 font-extrabold tracking-wider block">CURRENT TEST MATERIAL</span>
                        <h3 className="text-base font-black text-[#2D3436] truncate">{activeItem.name}</h3>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 bg-slate-50 border border-slate-100 p-3 rounded-xl italic font-bold">
                      “ {activeItem.description} ”
                    </p>

                    {/* Experimental Phenomena (现象记录) */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-black text-slate-400 block tracking-wider uppercase">🔬 物理现象观察记录</span>
                      
                      {!circuit.isClosed ? (
                        // Switch is currently open
                        <div className="p-3 bg-[#FFF3E0] border-2 border-[#EF6C00]/20 text-[#EF6C00] rounded-xl text-xs flex gap-2.5 items-start shadow-sm">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#EF6C00] animate-bounce" />
                          <div>
                            <strong className="block font-black">开关处于【断开】状态</strong>
                            <span className="font-bold">电路未闭合，整个电路上没有电流。请在左侧电路图中<strong className="text-amber-800">点击合上刀闸开关</strong>开始检测。</span>
                          </div>
                        </div>
                      ) : activeItem.isConductor ? (
                        // Conductor connects and switch is closed!
                        <div className="p-3 bg-[#E0F2F1] border-2 border-[#009688]/20 text-[#009688] rounded-xl text-xs flex gap-2.5 items-start shadow-sm animate-glow-pulse">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#009688] mt-1.5 animate-ping" />
                          <div>
                            <strong className="block font-black">💡 物理现象：闭合回路导通！</strong>
                            <span className="font-bold">白炽灯泡亮起，由于不同导体的电阻率天差地别，电流表测得该导体的实际通过电流大小为：<strong>{activeItem.measuredCurrentMa}mA</strong>。黄色自由电荷正在全电路通道内作快速定向移动！</span>
                          </div>
                        </div>
                      ) : (
                        // Insulator block and switch is closed!
                        <div className="p-3 bg-[#FFF5F5] border-2 border-[#FF6B6B]/20 text-[#FF6B6B] rounded-xl text-xs flex gap-2.5 items-start shadow-sm">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B] mt-1.5" />
                          <div>
                            <strong className="block font-black">🚫 物理现象：闭合断路（不导通）</strong>
                            <span className="font-bold">白炽灯泡毫无反应，电流表指针维持在零刻度，无法在材料内部建立导电通道，没有电流。</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Interactive Quiz / Feedback */}
                    {!isAnswered ? (
                      /* QUIZ CARD: CHOOSE CONDUCTOR OR INSULATOR */
                      <div className="pt-3 border-t-2 border-dashed border-slate-200 space-y-3">
                        <span className="text-xs font-black text-slate-500 text-center block">
                          根据观察到的实验现象，你认为该材料是导体还是绝缘体？
                        </span>
                        
                        <div className="flex gap-3">
                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              audio.playClick();
                              onAnswer(true);
                            }}
                            disabled={!circuit.isClosed}
                            className={`flex-1 py-3 px-4 rounded-2xl font-black text-sm text-white flex flex-col items-center justify-center gap-1 cursor-pointer transition-all border-2 border-[#2D3436] ${
                              circuit.isClosed
                                ? 'bg-[#009688] hover:bg-[#00796B] shadow-[3px_3px_0px_#2D3436] active:translate-y-0.5 active:shadow-none'
                                : 'bg-slate-200 text-slate-400 opacity-60 cursor-not-allowed border-slate-300'
                            }`}
                          >
                            <span className="text-base font-black">⚡ 导体 (Conductor)</span>
                            <span className="text-[10px] font-bold opacity-90">能让电流顺利流过</span>
                          </motion.button>

                          <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                              audio.playClick();
                              onAnswer(false);
                            }}
                            disabled={!circuit.isClosed}
                            className={`flex-1 py-3 px-4 rounded-2xl font-black text-sm text-white flex flex-col items-center justify-center gap-1 cursor-pointer transition-all border-2 border-[#2D3436] ${
                              circuit.isClosed
                                ? 'bg-[#FF6B6B] hover:bg-[#e05858] shadow-[3px_3px_0px_#2D3436] active:translate-y-0.5 active:shadow-none'
                                : 'bg-slate-200 text-slate-400 opacity-60 cursor-not-allowed border-slate-300'
                            }`}
                          >
                            <span className="text-base font-black">🚫 绝缘体 (Insulator)</span>
                            <span className="text-[10px] font-bold opacity-90">不能让电流顺利流过</span>
                          </motion.button>
                        </div>

                        {!circuit.isClosed && (
                          <span className="text-[10px] text-[#EF6C00] text-center block font-black animate-pulse">
                            * 必须先合上闸刀开关，方可让电流通过材料，得出科学判断。
                          </span>
                        )}
                      </div>
                    ) : (
                      /* EXPLANATION CARD AND NEXT BUTTON */
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pt-2 border-t-2 border-dashed border-slate-200 space-y-3"
                      >
                        {/* Verdict Seal Banner */}
                        <div
                          className={`p-3 rounded-2xl border-2 border-[#2D3436] flex items-center gap-3 shadow-[2px_2px_0px_#2D3436] ${
                            isCorrect
                              ? 'bg-[#E0F2F1] text-[#009688]'
                              : 'bg-[#FFF3E0] text-[#EF6C00]'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-8 h-8 text-[#009688] shrink-0 animate-bounce" />
                          ) : (
                            <XCircle className="w-8 h-8 text-[#EF6C00] shrink-0" />
                          )}
                          <div>
                            <strong className="block text-sm font-black">
                              {isCorrect ? '🎯 科学判断正确！(+10)' : '⚠️ 科学判断有些误差'}
                            </strong>
                            <span className="text-xs font-bold">
                              {isCorrect
                                ? '科学实验成果记录已载入档案本！'
                                : '没关系，科学就是在失败中探索前行。让我们看看：'}
                            </span>
                          </div>
                        </div>

                        {/* Scientific Knowledge Fact Card */}
                        <div className="bg-[#FFFDF6] border-2 border-slate-200 p-3.5 rounded-2xl space-y-1 shadow-sm">
                          <span className="text-[10px] font-black text-slate-400 block uppercase tracking-wider">
                            💡 科学老师大揭秘 (SCIENCE FACT)：
                          </span>
                          <p className="text-xs text-slate-600 leading-relaxed font-bold">
                            {activeItem.scienceFact}
                          </p>
                        </div>

                        {/* Proceed Action Button */}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            audio.playSwitch();
                            onNext();
                          }}
                          className="w-full py-3.5 px-4 rounded-2xl bg-[#FFD93D] hover:bg-[#FFD93D]/95 text-[#2D3436] font-black text-sm flex items-center justify-center gap-2 cursor-pointer border-2 border-[#2D3436] shadow-[3px_3px_0px_#2D3436] active:translate-y-0.5 active:shadow-none"
                        >
                          <span>测试下一种日常物理材料</span>
                          <ChevronRight className="w-4 h-4 stroke-[3]" />
                        </motion.button>
                      </motion.div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
