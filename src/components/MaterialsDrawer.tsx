import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MaterialItem, TestHistory } from '../types';
import { ItemSvg } from './ItemSvg';
import { Check, HelpCircle, Lock, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { audio } from './AudioEngine';

interface MaterialsDrawerProps {
  materials: MaterialItem[];
  completedTests: TestHistory[];
  activeItemId: string | null;
  onSelectProduct: (item: MaterialItem) => void;
  onStartDrag: (item: MaterialItem, e: React.PointerEvent<HTMLDivElement>) => void;
}

export const MaterialsDrawer: React.FC<MaterialsDrawerProps> = ({
  materials,
  completedTests,
  activeItemId,
  onSelectProduct,
  onStartDrag,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'untested' | 'completed'>('all');
  const [isGridView, setIsGridView] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Helper to check if an item has been tested
  const isTested = (id: string) => completedTests.some((t) => t.itemId === id);
  const getTestResult = (id: string) => completedTests.find((t) => t.itemId === id);

  // Filter items based on active tab
  const filteredMaterials = materials.filter((item) => {
    if (activeTab === 'untested') return !isTested(item.id);
    if (activeTab === 'completed') return isTested(item.id);
    return true;
  });

  const scrollLeft = () => {
    audio.playClick();
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -260, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    audio.playClick();
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-[#2D3436] p-5 shadow-[6px_6px_0px_#2D3436] flex flex-col h-full select-none relative group/drawer">
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Drawer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-slate-100 border-2 border-slate-200 flex items-center justify-center shadow-sm">
            <Compass className="w-4 h-4 text-[#4834D4]" />
          </div>
          <h2 className="text-lg font-black font-display text-[#2D3436] tracking-tight">实验材料置物架</h2>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => {
              audio.playClick();
              setIsGridView(!isGridView);
            }}
            className="text-xs font-black px-3 py-1.5 bg-[#F8F9FD] text-[#4834D4] hover:bg-[#EAF7FD] rounded-xl border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] cursor-pointer transition-all active:translate-y-0.5 active:shadow-none flex items-center gap-1.5"
          >
            {isGridView ? '🎛️ 切换为轮播模式' : '📱 切换为网格平铺'}
          </button>
          <span className="text-xs font-black px-2.5 py-1 bg-[#FAF9F6] text-slate-500 rounded-xl border-2 border-slate-200">
            共 {materials.length} 种
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 p-1 bg-slate-100 border-2 border-[#2D3436] rounded-xl mb-4 shadow-[2px_2px_0px_#2D3436]">
        <button
          onClick={() => {
            audio.playClick();
            setActiveTab('all');
          }}
          className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-[#FF6B6B] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          全部 ({materials.length})
        </button>
        <button
          onClick={() => {
            audio.playClick();
            setActiveTab('untested');
          }}
          className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
            activeTab === 'untested'
              ? 'bg-[#009688] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          待测 ({materials.length - completedTests.length})
        </button>
        <button
          onClick={() => {
            audio.playClick();
            setActiveTab('completed');
          }}
          className={`flex-1 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
            activeTab === 'completed'
              ? 'bg-[#4834D4] text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200'
          }`}
        >
          已测 ({completedTests.length})
        </button>
      </div>

      <div className="text-[11px] text-slate-500 text-center mb-4 leading-snug bg-[#FFFDF6] border-2 border-slate-200 rounded-xl p-2.5 font-bold">
        💡 <strong>双重操作：</strong>拖拽卡片放置到<strong>材料测试区</strong>，或<strong>直接点击</strong>卡片即可放入电学夹！
      </div>

      {/* Materials grid shelf with horizontal carousel */}
      <div className="relative flex-1">
        {/* Left Arrow Button */}
        {!isGridView && (
          <button
            onClick={scrollLeft}
            className="absolute -left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-white border-2 border-[#2D3436] hover:bg-slate-100 text-[#2D3436] flex items-center justify-center cursor-pointer shadow-[2px_2px_0px_#2D3436] z-20 hover:scale-105 active:scale-95 transition-all opacity-100 duration-200"
            title="向左滚动"
          >
            <ChevronLeft className="w-4 h-4 stroke-[3]" />
          </button>
        )}

        {/* Right Arrow Button */}
        {!isGridView && (
          <button
            onClick={scrollRight}
            className="absolute -right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-white border-2 border-[#2D3436] hover:bg-slate-100 text-[#2D3436] flex items-center justify-center cursor-pointer shadow-[2px_2px_0px_#2D3436] z-20 hover:scale-105 active:scale-95 transition-all opacity-100 duration-200"
            title="向右滚动"
          >
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        )}

        {filteredMaterials.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
            <HelpCircle className="w-12 h-12 stroke-[1.5] mb-2 text-slate-300" />
            <p className="text-xs font-bold">没有找到相应分类的材料</p>
          </div>
        ) : isGridView ? (
          <div className="flex flex-wrap gap-3 justify-center py-2 px-1 max-h-[290px] overflow-y-auto">
            {filteredMaterials.map((item) => {
              const tested = isTested(item.id);
              const result = getTestResult(item.id);
              const isActive = activeItemId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layoutId={`item-card-grid-${item.id}`}
                  className={`relative flex flex-col items-center justify-between p-2.5 rounded-2xl border-2 transition-all cursor-grab active:cursor-grabbing w-[104px] h-[124px] shrink-0 select-none touch-none ${
                    isActive
                      ? 'border-[#FF6B6B] bg-[#FFF5F5] opacity-50 shadow-none scale-95 pointer-events-none'
                      : tested
                      ? 'border-slate-200 bg-slate-50 opacity-90'
                      : 'border-slate-200 bg-white hover:border-[#4834D4] hover:bg-[#F8F9FD] hover:shadow-[3px_3px_0px_#2D3436]'
                  }`}
                  whileHover={{ scale: isActive ? 1 : 1.02 }}
                  whileTap={{ scale: isActive ? 1 : 0.98 }}
                  onPointerDown={(e) => {
                    if (isActive) return;
                    onStartDrag(item, e);
                  }}
                  onClick={() => {
                    if (isActive) return;
                    audio.playClick();
                    onSelectProduct(item);
                  }}
                >
                  {/* Status Badge */}
                  <div className="absolute top-1.5 right-1.5 flex gap-1 z-10">
                    {tested && result && (
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shadow-sm text-[8px] font-black text-white border border-[#2D3436] ${
                          result.isCorrect
                            ? result.isConductor
                              ? 'bg-[#009688]'
                              : 'bg-[#FF6B6B]'
                            : 'bg-[#FFD93D] text-[#2D3436]'
                        }`}
                      >
                        {result.isCorrect ? (
                          <Check className="w-2.5 h-2.5 stroke-[4]" />
                        ) : (
                          <span className="text-[10px] font-black">!</span>
                        )}
                      </span>
                    )}
                  </div>

                  {/* SVG Illustration */}
                  <div className="w-11 h-11 flex items-center justify-center bg-white rounded-lg shadow-sm border border-slate-100 p-0.5 mb-1 mt-1">
                    <ItemSvg id={item.id} color={item.color} size={36} />
                  </div>

                  {/* Text labels */}
                  <div className="text-center w-full">
                    <h3 className="text-[10px] font-black text-[#2D3436] truncate">{item.name}</h3>
                    {tested && result && (
                      <span
                        className={`inline-block mt-0.5 text-[8px] font-black px-1 py-0.2 rounded border ${
                          result.isConductor
                            ? 'bg-[#E0F2F1] text-[#009688] border-[#009688]/20'
                            : 'bg-[#FFF5F5] text-[#FF6B6B] border-[#FF6B6B]/20'
                        }`}
                      >
                        {result.isConductor ? '导体' : '绝缘'}
                      </span>
                    )}
                    {!tested && (
                      <span className="inline-block mt-0.5 text-[8px] font-black text-slate-400 px-1 py-0.2 bg-slate-100 rounded border border-slate-200">
                        待测
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="flex gap-3 overflow-x-auto py-2.5 px-1 scroll-smooth snap-x snap-mandatory no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredMaterials.map((item) => {
              const tested = isTested(item.id);
              const result = getTestResult(item.id);
              const isActive = activeItemId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layoutId={`item-card-${item.id}`}
                  className={`relative flex flex-col items-center justify-between p-3 rounded-2xl border-2 transition-all cursor-grab active:cursor-grabbing w-[120px] shrink-0 snap-start select-none touch-none ${
                    isActive
                      ? 'border-[#FF6B6B] bg-[#FFF5F5] opacity-50 shadow-none scale-95 pointer-events-none'
                      : tested
                      ? 'border-slate-200 bg-slate-50 opacity-90'
                      : 'border-slate-200 bg-white hover:border-[#4834D4] hover:bg-[#F8F9FD] hover:shadow-[3px_3px_0px_#2D3436]'
                  }`}
                  whileHover={{ scale: isActive ? 1 : 1.02 }}
                  whileTap={{ scale: isActive ? 1 : 0.98 }}
                  onPointerDown={(e) => {
                    if (isActive) return;
                    onStartDrag(item, e);
                  }}
                  onClick={() => {
                    if (isActive) return;
                    audio.playClick();
                    onSelectProduct(item);
                  }}
                >
                  {/* Status Badge */}
                  <div className="absolute top-2 right-2 flex gap-1 z-10">
                    {tested && result && (
                      <span
                        className={`w-5 h-5 rounded-lg flex items-center justify-center shadow-sm text-[10px] font-black text-white border-2 border-[#2D3436] ${
                          result.isCorrect
                            ? result.isConductor
                              ? 'bg-[#009688]' // Correct Conductor
                              : 'bg-[#FF6B6B]' // Correct Insulator
                            : 'bg-[#FFD93D] text-[#2D3436]' // Wrong guess initially
                        }`}
                        title={
                          result.isCorrect
                            ? result.isConductor
                              ? '导体'
                              : '绝缘体'
                            : '曾判断错误'
                        }
                      >
                        {result.isCorrect ? (
                          <Check className="w-3 h-3 stroke-[3.5]" />
                        ) : (
                          <span className="text-[11px] font-black">!</span>
                        )}
                      </span>
                    )}
                  </div>

                  {/* SVG Illustration */}
                  <div className="w-16 h-16 flex items-center justify-center bg-white rounded-xl shadow-sm border-2 border-slate-100 p-1 mb-2">
                    <ItemSvg id={item.id} color={item.color} size={54} />
                  </div>

                  {/* Text labels */}
                  <div className="text-center w-full">
                    <h3 className="text-xs font-black text-[#2D3436] truncate">{item.name}</h3>
                    {tested && result && (
                      <span
                        className={`inline-block mt-1 text-[9px] font-black px-1.5 py-0.5 rounded-md border-2 ${
                          result.isConductor
                            ? 'bg-[#E0F2F1] text-[#009688] border-[#009688]/20'
                            : 'bg-[#FFF5F5] text-[#FF6B6B] border-[#FF6B6B]/20'
                        }`}
                      >
                        {result.isConductor ? '⚡ 导体' : '🚫 绝缘体'}
                      </span>
                    )}
                    {!tested && (
                      <span className="inline-block mt-1 text-[9px] font-black text-slate-400 px-1.5 py-0.5 bg-slate-100 rounded-md border border-slate-200">
                        待测试
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
