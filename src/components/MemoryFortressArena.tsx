import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Brain, Sparkles, CheckCircle2, 
  RotateCcw, Eye, ArrowRight, Award, Compass
} from 'lucide-react';
import { 
  MemoryChallenge, 
  MemoryItem, 
  getMemoryChallenges, 
  MEMORY_CHALLENGES 
} from '../data/memoryChallenges';
import { playTick, playChime, playFanfare, playBuzzer } from '../utils/audio';

interface MemoryFortressArenaProps {
  onBack: () => void;
  onCompleted: (earnedBP: number, challengeTitle: string) => void;
  initialChallengeId?: string;
  topic?: string;
}

type ArenaPhase = 'briefing' | 'memorizing' | 'recalling' | 'evaluated';

interface PlacedItem {
  gridX: number;
  gridY: number;
  itemId: string;
}

export const MemoryFortressArena: React.FC<MemoryFortressArenaProps> = ({
  onBack,
  onCompleted,
  initialChallengeId,
  topic = 'everyday'
}) => {
  const [challengeList, setChallengeList] = useState<MemoryChallenge[]>(() => {
    const list = getMemoryChallenges(topic);
    return list.length > 0 ? list : MEMORY_CHALLENGES;
  });
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState<number>(() => {
    const list = getMemoryChallenges(topic);
    const activeList = list.length > 0 ? list : MEMORY_CHALLENGES;
    if (initialChallengeId) {
      const idx = activeList.findIndex(c => c.id === initialChallengeId);
      if (idx >= 0) return idx;
    }
    return 0;
  });

  const currentChallenge = challengeList[currentChallengeIndex] || MEMORY_CHALLENGES[0];

  const [phase, setPhase] = useState<ArenaPhase>('briefing');
  const [memorizeCountdown, setMemorizeCountdown] = useState<number>(() => currentChallenge.exposureTimeSeconds || 3.5);
  
  // Recall state
  const [selectedInventoryItem, setSelectedInventoryItem] = useState<MemoryItem | null>(null);
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);
  const [sequencePicks, setSequencePicks] = useState<string[]>([]);
  
  // Evaluation state
  const [accuracyScore, setAccuracyScore] = useState<number>(0);
  const [earnedBP, setEarnedBP] = useState<number>(0);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const list = getMemoryChallenges(topic);
    const activeList = list.length > 0 ? list : MEMORY_CHALLENGES;
    setChallengeList(activeList);

    let startIdx = 0;
    if (initialChallengeId) {
      const idx = activeList.findIndex(c => c.id === initialChallengeId);
      if (idx >= 0) startIdx = idx;
    }
    setCurrentChallengeIndex(startIdx);
    resetChallenge(activeList[startIdx]);
  }, [topic, initialChallengeId]);

  const resetChallenge = (challenge?: MemoryChallenge) => {
    const active = challenge || challengeList[currentChallengeIndex] || MEMORY_CHALLENGES[0];
    if (!active) return;

    if (timerRef.current) clearInterval(timerRef.current);
    setPhase('briefing');
    setMemorizeCountdown(active.exposureTimeSeconds);
    setSelectedInventoryItem(null);
    setPlacedItems([]);
    setSequencePicks([]);
    setAccuracyScore(0);
    setEarnedBP(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startMemorization = () => {
    playChime();
    setPhase('memorizing');
    setMemorizeCountdown(currentChallenge.exposureTimeSeconds);

    const stepMs = 50;
    let remainingMs = currentChallenge.exposureTimeSeconds * 1000;

    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      remainingMs -= stepMs;
      const secs = Math.max(0, remainingMs / 1000);
      setMemorizeCountdown(secs);

      if (remainingMs <= 0) {
        if (timerRef.current) clearInterval(timerRef.current);
        playTick();
        setPhase('recalling');
      }
    }, stepMs);
  };

  // Matrix Mode: Click Grid Tile
  const handleGridTileClick = (x: number, y: number) => {
    if (phase !== 'recalling') return;
    playTick();

    if (currentChallenge.type === 'matrix') {
      // If a tile is already occupied, remove it
      const existingIdx = placedItems.findIndex(p => p.gridX === x && p.gridY === y);
      if (existingIdx >= 0) {
        setPlacedItems(prev => prev.filter((_, idx) => idx !== existingIdx));
        return;
      }

      // If user selected an inventory item, place it here
      if (selectedInventoryItem) {
        // Remove item from any other tile if already placed
        const cleaned = placedItems.filter(p => p.itemId !== selectedInventoryItem.id);
        setPlacedItems([...cleaned, { gridX: x, gridY: y, itemId: selectedInventoryItem.id }]);
        setSelectedInventoryItem(null);
      }
    }
  };

  // Sequence Mode: Click Item in Sequence
  const handleSequenceItemClick = (item: MemoryItem) => {
    if (phase !== 'recalling') return;
    playTick();

    if (sequencePicks.includes(item.id)) {
      // Deselect / undo
      setSequencePicks(prev => prev.filter(id => id !== item.id));
    } else {
      setSequencePicks(prev => [...prev, item.id]);
    }
  };

  // Evaluate Recall Results
  const handleEvaluateRecall = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    let correctCount = 0;
    const totalItems = currentChallenge.items.length;

    if (currentChallenge.type === 'matrix') {
      currentChallenge.items.forEach(target => {
        const match = placedItems.find(
          p => p.itemId === target.id && p.gridX === target.gridX && p.gridY === target.gridY
        );
        if (match) correctCount++;
      });
    } else {
      // Sequence check
      currentChallenge.items.forEach((target, idx) => {
        if (sequencePicks[idx] === target.id) {
          correctCount++;
        }
      });
    }

    const accuracy = Math.round((correctCount / totalItems) * 100);
    setAccuracyScore(accuracy);
    setPhase('evaluated');

    if (accuracy >= 75) {
      playFanfare();
      const bp = Math.max(50, Math.round(80 + (accuracy / 100) * 30));
      setEarnedBP(bp);
    } else {
      playBuzzer();
      setEarnedBP(30);
    }
  };

  const handleNextChallenge = () => {
    playTick();
    onCompleted(earnedBP, currentChallenge.title);
    const nextIdx = (currentChallengeIndex + 1) % challengeList.length;
    setCurrentChallengeIndex(nextIdx);
    resetChallenge(challengeList[nextIdx]);
  };

  const timePct = Math.max(0, Math.min(100, (memorizeCountdown / currentChallenge.exposureTimeSeconds) * 100));

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn pb-12">
      
      {/* 1. Header HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-3xl bg-white border-2 border-slate-200 shadow-card">
        <div className="flex items-center gap-3">
          <button
            onClick={() => { playTick(); onBack(); }}
            className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-[10px] font-black uppercase tracking-wider">
                🏰 The Memory Fortress
              </span>
              <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-black uppercase tracking-wider">
                {currentChallenge.type === 'matrix' ? 'Spatial Matrix' : 'Quantum Sequence'}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-black uppercase tracking-wider">
                {currentChallenge.difficulty}
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
              {currentChallenge.title}
            </h1>
          </div>
        </div>

        {/* Phase Indicator & Memory Bandwidth Meter */}
        <div className="flex items-center gap-3">
          {phase === 'memorizing' && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-indigo-50 border border-indigo-200 animate-pulse">
              <Eye className="w-4 h-4 text-indigo-600" />
              <div className="space-y-0.5">
                <div className="text-xs font-black text-indigo-900 flex items-center gap-1.5">
                  <span>{memorizeCountdown.toFixed(1)}s</span>
                  <span className="text-[10px] text-indigo-600 font-bold">Scanning</span>
                </div>
                <div className="w-20 h-1.5 bg-indigo-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-600 to-cyan-500 transition-all duration-75"
                    style={{ width: `${timePct}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <div className="text-xs">
              <span className="font-black text-amber-900">Up to 110 BP</span>
              <div className="text-[10px] text-amber-700 font-bold">Working Memory</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Scenario Role Card */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-indigo-50 via-cyan-50 to-white border-2 border-indigo-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-lg shadow-md shrink-0">
            🧠
          </div>
          <div>
            <div className="text-[11px] font-black text-indigo-600 uppercase tracking-wider">
              Cognitive Duty: {currentChallenge.scenarioRole}
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800">
              {currentChallenge.type === 'matrix'
                ? `Commit ${currentChallenge.items.length} spatial node coordinates to working memory in ${currentChallenge.exposureTimeSeconds}s.`
                : `Memorize the exact ${currentChallenge.items.length}-step execution sequence without taking notes.`}
            </p>
          </div>
        </div>

        {phase === 'briefing' && (
          <button
            onClick={startMemorization}
            className="btn-game w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:opacity-95 text-white text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            <span>Engage Memory Scan</span>
          </button>
        )}
      </div>

      {/* 3. The Interactive 4x4 Grid Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Center: The 4x4 Grid (8 cols on lg) */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-white border-2 border-slate-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-600" />
              <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                Coordinate Matrix (4x4)
              </span>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {phase === 'memorizing' && '⚡ Memorize Placements Now!'}
              {phase === 'recalling' && '📍 Tap Tiles to Place Nodes'}
              {phase === 'evaluated' && '🎯 Recall Verdict'}
            </span>
          </div>

          {/* 4x4 Grid Tiles */}
          <div className="grid grid-cols-4 gap-3 aspect-square max-w-md mx-auto">
            {Array.from({ length: 16 }).map((_, tileIdx) => {
              const x = tileIdx % 4;
              const y = Math.floor(tileIdx / 4);

              // Find target item if memorizing or evaluated
              const targetItem = currentChallenge.items.find(i => i.gridX === x && i.gridY === y);
              
              // Find placed item if recalling or evaluated
              const placed = placedItems.find(p => p.gridX === x && p.gridY === y);
              const placedItemDef = placed ? currentChallenge.items.find(i => i.id === placed.itemId) : null;

              let tileStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-400';
              let content = null;

              if (phase === 'memorizing' && targetItem) {
                tileStyle = 'bg-gradient-to-tr from-indigo-500 to-cyan-500 border-indigo-400 text-white shadow-lg scale-105 transition-transform';
                content = (
                  <div className="text-center p-1 space-y-0.5">
                    <div className="text-2xl sm:text-3xl select-none animate-bounce">{targetItem.icon}</div>
                    <div className="text-[10px] sm:text-xs font-black leading-tight truncate px-1">{targetItem.label}</div>
                    {currentChallenge.type === 'sequence' && (
                      <span className="inline-block px-1.5 py-0.2 rounded-full bg-white/20 text-[9px] font-bold">
                        #{targetItem.sequenceOrder}
                      </span>
                    )}
                  </div>
                );
              } else if ((phase === 'recalling' || phase === 'evaluated') && placedItemDef) {
                const isCorrect = targetItem && targetItem.id === placedItemDef.id;
                
                if (phase === 'evaluated') {
                  tileStyle = isCorrect 
                    ? 'bg-emerald-500 border-emerald-400 text-white shadow-md' 
                    : 'bg-rose-500 border-rose-400 text-white shadow-md';
                } else {
                  tileStyle = 'bg-indigo-600 border-indigo-500 text-white shadow-md';
                }

                content = (
                  <div className="text-center p-1 space-y-0.5">
                    <div className="text-2xl sm:text-3xl select-none">{placedItemDef.icon}</div>
                    <div className="text-[10px] sm:text-xs font-black leading-tight truncate px-1">{placedItemDef.label}</div>
                    {phase === 'evaluated' && (
                      <div className="text-[9px] font-black uppercase">
                        {isCorrect ? '✓ Match' : '✗ Misplaced'}
                      </div>
                    )}
                  </div>
                );
              } else if (phase === 'evaluated' && targetItem && !placedItemDef) {
                // Missed item
                tileStyle = 'bg-amber-100 border-amber-300 text-amber-900 border-dashed';
                content = (
                  <div className="text-center p-1 space-y-0.5 opacity-80">
                    <div className="text-xl select-none">{targetItem.icon}</div>
                    <div className="text-[9px] font-black leading-tight text-amber-900">Missed</div>
                  </div>
                );
              } else {
                content = (
                  <span className="text-[10px] font-bold opacity-40 select-none">
                    [{x},{y}]
                  </span>
                );
              }

              return (
                <button
                  key={tileIdx}
                  type="button"
                  onClick={() => handleGridTileClick(x, y)}
                  disabled={phase !== 'recalling'}
                  className={`rounded-2xl border-2 flex items-center justify-center transition-all p-2 relative ${tileStyle}`}
                >
                  {content}
                </button>
              );
            })}
          </div>

          {phase === 'recalling' && (
            <div className="text-center text-xs text-slate-500 font-medium pt-2">
              {currentChallenge.type === 'matrix' 
                ? 'Select a component from the tray, then click any grid coordinate to anchor it.'
                : 'Click the sequence cards below in the order they appeared.'}
            </div>
          )}
        </div>

        {/* Right: Component Tray / Sequence Panel (4 cols on lg) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Inventory Tray for Matrix Mode */}
          {currentChallenge.type === 'matrix' && (
            <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Component Tray ({placedItems.length}/{currentChallenge.items.length})
                </h3>
                {placedItems.length > 0 && phase === 'recalling' && (
                  <button
                    onClick={() => { playTick(); setPlacedItems([]); }}
                    className="text-[11px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {currentChallenge.items.map(item => {
                  const isPlaced = placedItems.some(p => p.itemId === item.id);
                  const isSelected = selectedInventoryItem?.id === item.id;

                  let cardStyle = 'bg-slate-50 hover:bg-indigo-50 border-slate-200 hover:border-indigo-300 text-slate-800';
                  if (isSelected) {
                    cardStyle = 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-300 text-indigo-900';
                  } else if (isPlaced) {
                    cardStyle = 'bg-emerald-50 border-emerald-200 text-emerald-800 opacity-60';
                  }

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (phase === 'recalling') {
                          playTick();
                          setSelectedInventoryItem(isSelected ? null : item);
                        }
                      }}
                      className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${cardStyle}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <div className="text-xs font-black">{item.label}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{item.description}</div>
                        </div>
                      </div>

                      {isPlaced ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-slate-500">
                          Place
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {phase === 'recalling' && (
                <button
                  onClick={handleEvaluateRecall}
                  disabled={placedItems.length === 0}
                  className={`btn-game w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all ${
                    placedItems.length > 0
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white hover:opacity-95'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Brain className="w-4 h-4" />
                  <span>Submit Memory Placements</span>
                </button>
              )}
            </div>
          )}

          {/* Sequence Tray for Sequence Mode */}
          {currentChallenge.type === 'sequence' && (
            <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Reconstruct Pipeline Sequence
                </h3>
                {sequencePicks.length > 0 && phase === 'recalling' && (
                  <button
                    onClick={() => { playTick(); setSequencePicks([]); }}
                    className="text-[11px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {currentChallenge.items.map(item => {
                  const pickIndex = sequencePicks.indexOf(item.id);
                  const isPicked = pickIndex >= 0;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSequenceItemClick(item)}
                      className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        isPicked
                          ? 'bg-indigo-50 border-indigo-400 text-indigo-900 shadow-sm'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{item.icon}</span>
                        <div>
                          <div className="text-xs font-black">{item.label}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{item.description}</div>
                        </div>
                      </div>

                      {isPicked && (
                        <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                          {pickIndex + 1}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {phase === 'recalling' && (
                <button
                  onClick={handleEvaluateRecall}
                  disabled={sequencePicks.length === 0}
                  className={`btn-game w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all ${
                    sequencePicks.length > 0
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white hover:opacity-95'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Brain className="w-4 h-4" />
                  <span>Verify Execution Order</span>
                </button>
              )}
            </div>
          )}

          {/* Quick Mnemonic Technique Preview */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 space-y-1.5">
            <div className="text-[11px] font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
              <span>💡 Mnemonic Strategy:</span>
              <span className="text-amber-700">{currentChallenge.mnemonicTitle}</span>
            </div>
            <p className="text-xs text-amber-950/80 font-medium leading-relaxed">
              {currentChallenge.cognitiveInsight}
            </p>
          </div>

        </div>

      </div>

      {/* 4. Post-Recall Mnemonic Evaluation Card */}
      {phase === 'evaluated' && (
        <div className="rounded-3xl bg-gradient-to-br from-indigo-50 via-purple-50 to-cyan-50 border-3 border-indigo-400 p-6 sm:p-8 shadow-xl space-y-6 animate-scaleUp">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-indigo-200/80 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center text-3xl shadow-lg">
                {accuracyScore >= 75 ? '🏆' : '🧠'}
              </div>
              <div>
                <span className="text-xs font-black text-indigo-700 uppercase tracking-wider">
                  Working Memory Evaluation
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  {accuracyScore}% Hippocampal Precision
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-indigo-300 shadow-sm">
              <Award className="w-5 h-5 text-amber-500" />
              <div>
                <div className="text-xs font-black text-slate-900">+{earnedBP} Brain Points</div>
                <div className="text-[10px] text-indigo-700 font-bold">Active Neural Retrieval</div>
              </div>
            </div>
          </div>

          {/* Socratic Mnemonic Antidote */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-indigo-200 space-y-2">
              <div className="text-xs font-black text-indigo-700 uppercase tracking-wider">
                Mnemonic Method: {currentChallenge.mnemonicTechnique}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {currentChallenge.mnemonicExplanation}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-indigo-200 space-y-2">
              <div className="text-xs font-black text-cyan-700 uppercase tracking-wider">
                Why This Reverses AI Atrophy
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {currentChallenge.cognitiveInsight} In daily life, outsourcing all short-term buffers to search history shrinks the dorsolateral prefrontal cortex. Practicing spatial coordinates restores fluid reasoning.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              onClick={() => resetChallenge()}
              className="px-6 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs font-black uppercase tracking-wider flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Memory Run</span>
            </button>

            <button
              onClick={handleNextChallenge}
              className="btn-game px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:opacity-95 text-white text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2"
            >
              <span>Next Memory Fortress Challenge</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
