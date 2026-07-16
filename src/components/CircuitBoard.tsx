import React, { useRef, useEffect } from 'react';
import { MaterialItem, CircuitState } from '../types';
import { ItemSvg } from './ItemSvg';
import { Zap, AlertCircle, Flame, Sparkles } from 'lucide-react';
import { audio } from './AudioEngine';

interface CircuitBoardProps {
  circuit: CircuitState;
  activeItem: MaterialItem | null;
  isHoveringGap: boolean;
  onToggleSwitch: () => void;
  onRemoveItem: () => void;
  onDropAreaRef: (el: HTMLDivElement | null) => void;
  experimentMode?: 'free' | 'pathway' | 'open' | 'short';
}

export const CircuitBoard: React.FC<CircuitBoardProps> = ({
  circuit,
  activeItem,
  isHoveringGap,
  onToggleSwitch,
  onRemoveItem,
  onDropAreaRef,
  experimentMode = 'free',
}) => {
  const ammeterRef = useRef<SVGLineElement>(null);

  // Check if we are in short-circuit mode
  const isShortCircuit = experimentMode === 'short';

  // Determine current flowing state for the main circuit path (excluding short circuit jumper loop)
  // In short-circuit mode, the current bypasses the lamp, so no current flows through the lamp.
  const isMainCurrentFlowing = !isShortCircuit && circuit.isCurrentFlowing;

  // Determine current reading for the ammeter (mA)
  // In short circuit, we simulate a massive overload current "爆表" (600mA)
  const currentVal = isShortCircuit
    ? 600
    : (isMainCurrentFlowing && activeItem)
    ? activeItem.measuredCurrentMa
    : 0;

  // Rotation angle for ammeter needle (0mA -> -60deg, 150mA -> 0deg, 300mA -> 60deg, 600mA/Overload -> 78deg)
  const needleRotation = isShortCircuit
    ? 78
    : -60 + (currentVal / 300) * 120;

  // Sync electrical hum with state changes
  useEffect(() => {
    // Play sound hum if main current is flowing, or play a slightly faster/louder crackle-hum if short circuited
    if (isShortCircuit) {
      audio.setHum(true);
    } else {
      audio.setHum(isMainCurrentFlowing);
    }
    return () => {
      audio.setHum(false);
    };
  }, [isMainCurrentFlowing, isShortCircuit]);

  // Wire styling constants (Geometric Balance!)
  const wireBaseWidth = 14;
  const wireCoreWidth = 8;
  const wireHighlightWidth = 2;

  const wireBorderColor = '#2D3436'; // High-contrast anthracite gray
  const wireColorPositive = '#FF6B6B'; // Coral Red
  const wireColorNegative = '#4834D4'; // Deep Indigo-Purple

  // Electron dashed current styles for main loop
  const electronFlowClass = isMainCurrentFlowing ? 'animate-electron-move' : 'hidden';

  return (
    <div className="relative w-full bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-4 md:p-6 flex flex-col items-center">
      
      {/* Decorative Science Stickers */}
      <div className="absolute top-3 left-3 flex gap-2">
        {isShortCircuit ? (
          <span className="text-[10px] font-black px-2.5 py-1 bg-[#FF3030] text-white rounded-lg shadow-sm animate-pulse flex items-center gap-1 uppercase tracking-wider">
            <Flame className="w-2.5 h-2.5 fill-white" /> ⚠️ 短路警示中！
          </span>
        ) : (
          <span className="text-[10px] font-black px-2.5 py-1 bg-[#FF6B6B] text-white rounded-lg shadow-sm animate-pulse flex items-center gap-1 uppercase tracking-wider">
            <Zap className="w-2.5 h-2.5" /> 物理实验中
          </span>
        )}
      </div>

      <div className="absolute top-3 right-3 text-[10px] font-mono font-bold text-slate-400 flex flex-col items-end">
        <span>BOARD V2.5 · RIGOROUS SCIENCE</span>
        <span className="flex items-center gap-1">
          电压: {isShortCircuit ? '3.0V (极度危险)' : (circuit.isClosed && activeItem ? (activeItem.isConductor ? '3.0V' : '3.0V (断路)') : '0.0V')}
        </span>
      </div>

      {/* Main SVG Board Stage with the Theme's Signature Thick Indigo Frame */}
      <div className="w-full max-w-[700px] aspect-[700/400] relative bg-[#F8F9FD] rounded-[44px] md:rounded-[48px] border-[10px] md:border-[14px] border-[#4834D4] p-1 shadow-[0_15px_40px_rgba(72,52,212,0.18)]">
        <div className="absolute inset-0 opacity-[0.03] rounded-[34px] md:rounded-[36px] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <svg
          viewBox="0 0 700 400"
          className="w-full h-full select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* DEFINITIONS FOR GRADIENTS AND HIGHLIGHT GLOWS */}
          <defs>
            <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF9C4" stopOpacity="1" />
              <stop offset="30%" stopColor="#FFF176" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#FBC02D" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FBC02D" stopOpacity="0" />
            </radialGradient>
            
            <linearGradient id="batteryBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2E86C1" />
              <stop offset="50%" stopColor="#5DADE2" />
              <stop offset="100%" stopColor="#1B4F72" />
            </linearGradient>

            <linearGradient id="batteryBody2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF6B6B" />
              <stop offset="50%" stopColor="#FF8E8E" />
              <stop offset="100%" stopColor="#C93B3B" />
            </linearGradient>

            <linearGradient id="copperNipple" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D35400" />
              <stop offset="50%" stopColor="#E67E22" />
              <stop offset="100%" stopColor="#A04000" />
            </linearGradient>

            <filter id="shadowFilter" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.1" />
            </filter>

            {/* Electron movement style */}
            <style>{`
              @keyframes moveElectrons {
                from { stroke-dashoffset: 0; }
                to { stroke-dashoffset: -120; }
              }
              .animate-electron-move {
                animation: moveElectrons 1.6s linear infinite;
              }
              @keyframes ammeterVibe {
                0%, 100% { transform: rotate(0deg); }
                50% { transform: rotate(0.4deg); }
              }
              .ammeter-active {
                animation: ammeterVibe 0.1s linear infinite;
              }
              @keyframes shortAmmeterShake {
                0%, 100% { transform: rotate(75deg); }
                25% { transform: rotate(76.5deg); }
                75% { transform: rotate(73.5deg); }
              }
              .ammeter-short {
                animation: shortAmmeterShake 0.04s linear infinite;
                transform-origin: 50px 74px;
              }
            `}</style>
          </defs>

          {/* ======================================================== */}
          {/* STATIC BACKGROUND CIRCUIT WIRE SHEATHS (DOUBLED THICK)   */}
          {/* ======================================================== */}
          
          {/* Wire 1: Battery Positive (300, 310) to Bulb Base (170, 100) */}
          <path
            id="pathPositive"
            d="M 300 310 L 160 310 A 30 30 0 0 1 130 280 L 130 130 A 30 30 0 0 1 160 100 L 170 100"
            fill="none"
            stroke={wireBorderColor}
            strokeWidth={wireBaseWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 300 310 L 160 310 A 30 30 0 0 1 130 280 L 130 130 A 30 30 0 0 1 160 100 L 170 100"
            fill="none"
            stroke={wireColorPositive}
            strokeWidth={wireCoreWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 300 310 L 160 310 A 30 30 0 0 1 130 280 L 130 130 A 30 30 0 0 1 160 100 L 170 100"
            fill="none"
            stroke="#FFE6F0"
            strokeWidth={wireHighlightWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />

          {/* Wire 2: Bulb Right (230, 100) to Alligator Clip A (320, 100) */}
          <path
            id="pathBulbToClip"
            d="M 230 100 L 310 100"
            fill="none"
            stroke={wireBorderColor}
            strokeWidth={wireBaseWidth}
            strokeLinecap="round"
          />
          <path
            d="M 230 100 L 310 100"
            fill="none"
            stroke={wireColorPositive}
            strokeWidth={wireCoreWidth}
            strokeLinecap="round"
          />
          <path
            d="M 230 100 L 310 100"
            fill="none"
            stroke="#FFE6F0"
            strokeWidth={wireHighlightWidth}
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Wire 3: Alligator Clip B (480, 100) to Switch Left (570, 100) */}
          <path
            id="pathClipToSwitch"
            d="M 490 100 L 570 100"
            fill="none"
            stroke={wireBorderColor}
            strokeWidth={wireBaseWidth}
            strokeLinecap="round"
          />
          <path
            d="M 490 100 L 570 100"
            fill="none"
            stroke={wireColorNegative}
            strokeWidth={wireCoreWidth}
            strokeLinecap="round"
          />
          <path
            d="M 490 100 L 570 100"
            fill="none"
            stroke="#E0FBF4"
            strokeWidth={wireHighlightWidth}
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Wire 4: Switch Right (630, 100) to Battery Negative (480, 310) */}
          <path
            id="pathNegative"
            d="M 630 100 L 640 100 A 30 30 0 0 1 670 130 L 670 280 A 30 30 0 0 1 640 310 L 480 310"
            fill="none"
            stroke={wireBorderColor}
            strokeWidth={wireBaseWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 630 100 L 640 100 A 30 30 0 0 1 670 130 L 670 280 A 30 30 0 0 1 640 310 L 480 310"
            fill="none"
            stroke={wireColorNegative}
            strokeWidth={wireCoreWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 630 100 L 640 100 A 30 30 0 0 1 670 130 L 670 280 A 30 30 0 0 1 640 310 L 480 310"
            fill="none"
            stroke="#E0FBF4"
            strokeWidth={wireHighlightWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />

          {/* ======================================================== */}
          {/* ENERGY / ELECTRON FLOW PATH EFFECTS (GLOWING DASH)       */}
          {/* ======================================================== */}
          {/* We define a single continuous path from negative terminal through loop to positive terminal */}
          {/* Negative -> Switch -> Clip B -> [Item] -> Clip A -> Bulb -> Positive */}
          {isMainCurrentFlowing && (
            <>
              {/* Outer Glow underlay (Amber pulse) */}
              <path
                d="M 480 310 L 640 310 A 30 30 0 0 0 670 280 L 670 130 A 30 30 0 0 0 640 100 L 630 100 L 570 100 L 480 100 L 320 100 L 230 100 L 170 100 L 160 100 A 30 30 0 0 0 130 130 L 130 280 A 30 30 0 0 0 160 310 L 300 310"
                fill="none"
                stroke="#FFD93D"
                strokeWidth={wireCoreWidth + 4}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.45"
                className="animate-pulse"
              />
              
              {/* Layer 1: Individual flowing free electrons (Cyan spheres e-) */}
              <path
                d="M 480 310 L 640 310 A 30 30 0 0 0 670 280 L 670 130 A 30 30 0 0 0 640 100 L 630 100 L 570 100 L 480 100 L 320 100 L 230 100 L 170 100 L 160 100 A 30 30 0 0 0 130 130 L 130 280 A 30 30 0 0 0 160 310 L 300 310"
                fill="none"
                stroke="#4EF1D2"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="6 30" // Beautifully spaced beads
                style={{
                  animation: `moveElectrons ${Math.max(0.18, 2.5 - (currentVal / 300) * 2)}s linear infinite`
                }}
              />

              {/* Layer 2: Alternating yellow charge density waves */}
              <path
                d="M 480 310 L 640 310 A 30 30 0 0 0 670 280 L 670 130 A 30 30 0 0 0 640 100 L 630 100 L 570 100 L 480 100 L 320 100 L 230 100 L 170 100 L 160 100 A 30 30 0 0 0 130 130 L 130 280 A 30 30 0 0 0 160 310 L 300 310"
                fill="none"
                stroke="#FFF9C4"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="2 34"
                style={{
                  animation: `moveElectrons ${Math.max(0.18, 2.5 - (currentVal / 300) * 2)}s linear infinite`,
                  animationDelay: '0.4s'
                }}
              />
            </>
          )}

          {/* ======================================================== */}
          {/* THE 5号 (AA) BATTERY HOLDER ARCHITECTURE                 */}
          {/* ======================================================== */}
          <g transform="translate(0, 0)" filter="url(#shadowFilter)">
            {/* Battery holder backing box (Horizontal Single Row) */}
            <rect x="300" y="288" width="180" height="44" rx="8" fill="#1C1D1F" stroke="#121314" strokeWidth="2.5" />
            
            {/* Silver terminal metal springs & plates */}
            {/* Left positive terminal metal plate */}
            <path d="M 298 300 L 305 300 L 305 320 L 298 320 Z" fill="#D3D8DF" stroke="#8E949F" strokeWidth="1" />
            {/* Right negative terminal spring contact */}
            <path d="M 482 300 L 475 303 L 480 307 L 475 311 L 480 315 L 475 320 L 482 320" fill="none" stroke="#CCD1D9" strokeWidth="2" strokeLinecap="round" />

            {/* Dual 5号 (AA) Batteries connected end-to-end (In Series!) */}
            {/* Battery 1 (Left AA Battery - Cyan wrap) */}
            <g transform="translate(312, 298)">
              {/* Battery cylinder body */}
              <rect x="0" y="0" width="72" height="24" rx="3" fill="url(#batteryBody)" />
              {/* Metallic brass positive nipple pointing LEFT */}
              <rect x="-6" y="7" width="6" height="10" rx="1.5" fill="url(#copperNipple)" />
              {/* Shiny metal flat bottom plate on the RIGHT */}
              <rect x="68" y="2" width="4" height="20" rx="1" fill="#CCD1D9" />
              {/* Wrapper design & text */}
              <rect x="10" y="0" width="22" height="24" fill="#FBC02D" />
              <text x="21" y="15" fill="#1B4F72" fontSize="9" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">AA</text>
              <text x="50" y="14" fill="#FFF" fontSize="7" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">1.5V</text>
              <text x="6" y="15" fill="#FFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">+</text>
              <text x="63" y="16" fill="#FFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">-</text>
            </g>

            {/* Battery 2 (Right AA Battery - Pink wrap) */}
            <g transform="translate(390, 298)">
              {/* Battery cylinder body */}
              <rect x="0" y="0" width="72" height="24" rx="3" fill="url(#batteryBody2)" />
              {/* Metallic brass positive nipple pointing LEFT (touches flat bottom of Battery 1!) */}
              <rect x="-6" y="7" width="6" height="10" rx="1.5" fill="url(#copperNipple)" />
              {/* Shiny metal flat bottom plate on the RIGHT (touches holder's negative spring!) */}
              <rect x="68" y="2" width="4" height="20" rx="1" fill="#CCD1D9" />
              {/* Wrapper design & text */}
              <rect x="10" y="0" width="22" height="24" fill="#FFF" />
              <text x="21" y="15" fill="#C93B3B" fontSize="9" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">AA</text>
              <text x="50" y="14" fill="#FFF" fontSize="7" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">1.5V</text>
              <text x="6" y="15" fill="#FFF" fontSize="10" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">+</text>
              <text x="63" y="16" fill="#FFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">-</text>
            </g>

            {/* Golden screws binding the wire terminal contacts */}
            <circle cx="300" cy="310" r="4.5" fill="#D38C32" stroke="#8A5A1C" strokeWidth="1" />
            <line x1="298" y1="310" x2="302" y2="310" stroke="#8A5A1C" strokeWidth="1" />
            <circle cx="480" cy="310" r="4.5" fill="#D38C32" stroke="#8A5A1C" strokeWidth="1" />
            <line x1="478" y1="310" x2="482" y2="310" stroke="#8A5A1C" strokeWidth="1" />

            {/* Unambiguous Terminal Badges for Positive and Negative Poles */}
            {/* Left side: Positive terminal badge */}
            <g transform="translate(268, 310)" filter="url(#shadowFilter)">
              <circle cx="0" cy="0" r="14" fill="#FF4D4D" stroke="#2D3436" strokeWidth="2" />
              <text x="0" y="5" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">+</text>
              <text x="0" y="24" fill="#FF4D4D" fontSize="8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">正极 (+)</text>
            </g>

            {/* Right side: Negative terminal badge */}
            <g transform="translate(512, 310)" filter="url(#shadowFilter)">
              <circle cx="0" cy="0" r="14" fill="#4834D4" stroke="#2D3436" strokeWidth="2" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">-</text>
              <text x="0" y="24" fill="#4834D4" fontSize="8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">负极 (-)</text>
            </g>
          </g>

          {/* ======================================================== */}
          {/* SPECIAL SHORT CIRCUIT OVERHEATING EFFECTS                */}
          {/* ======================================================== */}
          {isShortCircuit && (
            <g>
              {/* Red outline pulsing around battery holder */}
              <rect x="296" y="284" width="188" height="52" rx="10" fill="none" stroke="#FF3030" strokeWidth="4" className="animate-pulse" />
              
              {/* Floating warning symbols and "OVERHEAT" labels */}
              <g transform="translate(390, 265)">
                <rect x="-65" y="-12" width="130" height="16" rx="4" fill="#FF3030" stroke="#FFFFFF" strokeWidth="1" />
                <text x="0" y="0" fill="#FFFFFF" fontSize="9" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">⚠️ 电池极度短路过热！</text>
              </g>

              {/* Sparkle bursts rising up */}
              <g className="animate-pulse" style={{ animationDuration: '0.6s' }}>
                <circle cx="315" cy="275" r="3" fill="#FFD93D" />
                <line x1="315" y1="275" x2="310" y2="265" stroke="#FFD93D" strokeWidth="1.5" />
                <line x1="315" y1="275" x2="325" y2="270" stroke="#FFD93D" strokeWidth="1.5" />
                
                <circle cx="465" cy="275" r="3" fill="#FF6B6B" />
                <line x1="465" y1="275" x2="470" y2="265" stroke="#FFD93D" strokeWidth="1.5" />
                <line x1="465" y1="275" x2="455" y2="268" stroke="#FFD93D" strokeWidth="1.5" />
              </g>

              {/* Sizzling particles under battery */}
              <circle cx="350" cy="350" r="1.5" fill="#FFD93D" className="animate-ping" style={{ animationDuration: '1s' }} />
              <circle cx="390" cy="365" r="2.0" fill="#FF3030" className="animate-ping" style={{ animationDuration: '0.8s' }} />
              <circle cx="430" cy="355" r="1.5" fill="#FFD93D" className="animate-ping" style={{ animationDuration: '1.2s' }} />
            </g>
          )}

          {/* ======================================================== */}
          {/* SPECIAL SHORT CIRCUIT BYPASS JUMPER WIRE                 */}
          {/* ======================================================== */}
          {isShortCircuit && (
            <g filter="url(#shadowFilter)">
              {/* Connection Joint Rings (T-junctions on Positive & Negative Wires) */}
              <circle cx="210" cy="310" r="7" fill="#D38C32" stroke="#2D3436" strokeWidth="2" />
              <circle cx="210" cy="310" r="3" fill="#FFE082" />
              <circle cx="590" cy="310" r="7" fill="#D38C32" stroke="#2D3436" strokeWidth="2" />
              <circle cx="590" cy="310" r="3" fill="#FFE082" />

              {/* Thick outer insulation jacket (Dangerous Red!) */}
              <path
                d="M 210 310 C 210 385, 590 385, 590 310"
                fill="none"
                stroke={wireBorderColor}
                strokeWidth="11"
                strokeLinecap="round"
              />
              <path
                d="M 210 310 C 210 385, 590 385, 590 310"
                fill="none"
                stroke="#FF3030"
                strokeWidth="7"
                strokeLinecap="round"
                className="animate-pulse"
              />
              {/* Inner glowing copper core */}
              <path
                d="M 210 310 C 210 385, 590 385, 590 310"
                fill="none"
                stroke="#FFD93D"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* Hyper-speed electron flow loop (Only through this bypass!) */}
              <path
                d="M 590 310 C 590 385, 210 385, 210 310"
                fill="none"
                stroke="#FFF9C4"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray="8 20"
                style={{ animation: 'moveElectrons 0.28s linear infinite' }}
              />

              {/* Cyan rapid particles overlapping */}
              <path
                d="M 590 310 C 590 385, 210 385, 210 310"
                fill="none"
                stroke="#4EF1D2"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="4 24"
                style={{ animation: 'moveElectrons 0.28s linear infinite', animationDelay: '0.1s' }}
              />

              {/* Text label describing the short circuit wire */}
              <text x="400" y="375" fill="#FF3030" fontSize="10.5" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" className="animate-pulse">
                🔴 外部短路导线 (电流在此直接短路，不经过灯泡)
              </text>
            </g>
          )}

          {/* ======================================================== */}
          {/* LIGHT BULB SOCKET & GLOW HALO                           */}
          {/* ======================================================== */}
          {/* Big yellow circular radial gradient glow behind bulb */}
          {isMainCurrentFlowing && (
            <g>
              <circle
                cx="200"
                cy="100"
                r={30 + (currentVal / 250) * 45}
                fill="url(#bulbGlow)"
                className="animate-glow-pulse"
                opacity={0.15 + (currentVal / 250) * 0.75}
              />
              
              {/* Radial glow rays */}
              <g
                className="animate-spin"
                style={{
                  transformOrigin: '200px 100px',
                  animationDuration: `${Math.max(8, 35 - (currentVal / 250) * 25)}s`
                }}
              >
                <line x1="200" y1="20" x2="200" y2="180" stroke="#FFF59D" strokeWidth="2" strokeDasharray="10 15" opacity={0.1 + (currentVal / 250) * 0.4} />
                <line x1="120" y1="100" x2="280" y2="100" stroke="#FFF59D" strokeWidth="2" strokeDasharray="10 15" opacity={0.1 + (currentVal / 250) * 0.4} />
                <line x1="143" y1="43" x2="257" y2="157" stroke="#FFF59D" strokeWidth="2" strokeDasharray="10 15" opacity={0.1 + (currentVal / 250) * 0.4} />
                <line x1="143" y1="157" x2="257" y2="43" stroke="#FFF59D" strokeWidth="2" strokeDasharray="10 15" opacity={0.1 + (currentVal / 250) * 0.4} />
              </g>
            </g>
          )}

          {/* Bulb socket (detailed white porcelain) */}
          <g filter="url(#shadowFilter)">
            <ellipse cx="200" cy="130" rx="35" ry="12" fill="#E6E9ED" stroke="#CCD1D9" strokeWidth="2" />
            <ellipse cx="200" cy="126" rx="35" ry="12" fill="#FFF" />
            
            {/* Screw terminal contacts */}
            <circle cx="170" cy="126" r="4" fill="#CD7F32" stroke="#8A5A1C" strokeWidth="1" />
            <circle cx="230" cy="126" r="4" fill="#CD7F32" stroke="#8A5A1C" strokeWidth="1" />
            
            {/* Screw Base threads (Brass) */}
            <rect x="186" y="104" width="28" height="16" fill="#D38C32" rx="2" />
            <line x1="186" y1="108" x2="214" y2="108" stroke="#8A5A1C" strokeWidth="1.5" />
            <line x1="186" y1="113" x2="214" y2="113" stroke="#8A5A1C" strokeWidth="1.5" />
            <line x1="186" y1="118" x2="214" y2="118" stroke="#8A5A1C" strokeWidth="1.5" />

            {/* Glass Envelope with dynamic light glow */}
            <circle
              cx="200"
              cy="85"
              r="24"
              fill={isMainCurrentFlowing ? (currentVal < 80 ? '#FFD180' : '#FFFDF0') : '#FFF'}
              fillOpacity={isMainCurrentFlowing ? 0.3 + (currentVal / 250) * 0.6 : 0.3}
              stroke="#AAB2BD"
              strokeWidth="1.5"
            />
            
            {/* Shading/gloss reflections on glass */}
            <ellipse cx="190" cy="76" rx="6" ry="10" fill="#FFF" opacity="0.5" transform="rotate(-30, 190, 76)" />
            <ellipse cx="212" cy="94" rx="3" ry="5" fill="#FFF" opacity="0.3" transform="rotate(30, 212, 94)" />

            {/* Supporting inner copper posts */}
            <line x1="193" y1="104" x2="193" y2="86" stroke="#C47E24" strokeWidth="1.5" />
            <line x1="207" y1="104" x2="207" y2="86" stroke="#C47E24" strokeWidth="1.5" />

            {/* Tungsten Filament (dynamic color and thickness depending on electric current) */}
            {isMainCurrentFlowing ? (
              // Glowing filament
              <path
                d="M 193 86 Q 200 76 207 86"
                fill="none"
                stroke={currentVal < 80 ? '#FF5722' : '#FFEB3B'}
                strokeWidth={1.5 + (currentVal / 250) * 2}
                strokeLinecap="round"
              />
            ) : (
              // Cold grey thin filament
              <path d="M 193 86 Q 200 80 207 86" fill="none" stroke="#656D78" strokeWidth="1.2" strokeLinecap="round" />
            )}
          </g>

          {/* ======================================================== */}
          {/* ANALOG SCIENTIFIC AMMETER (电流表)                       */}
          {/* ======================================================== */}
          <g transform="translate(300, 160)" filter="url(#shadowFilter)">
            {/* Outer case */}
            <rect x="0" y="0" width="100" height="90" rx="14" fill="#FFFFFF" stroke="#2D3436" strokeWidth="2.5" />
            <rect x="4" y="4" width="92" height="82" rx="10" fill="#2D3436" />

            {/* Semi-circular scale dial */}
            <path d="M 15 56 A 35 35 0 0 1 85 56" fill="none" stroke="#4A4B4D" strokeWidth="14" strokeLinecap="round" />
            <path d="M 17 56 A 33 33 0 0 1 83 56" fill="none" stroke="#F5F7FA" strokeWidth="1" strokeLinecap="round" />
            
            {/* Dial markings */}
            <line x1="18" y1="50" x2="23" y2="47" stroke="#FFF" strokeWidth="1.5" />
            <line x1="32" y1="34" x2="35" y2="30" stroke="#FFF" strokeWidth="1.5" />
            <line x1="50" y1="26" x2="50" y2="21" stroke="#FFF" strokeWidth="2" /> {/* Center marker */}
            <line x1="68" y1="34" x2="65" y2="30" stroke="#FFF" strokeWidth="1.5" />
            <line x1="82" y1="50" x2="77" y2="47" stroke="#FFF" strokeWidth="1.5" />

            {/* Labels */}
            <text x="50" y="46" fill="#AAB2BD" fontSize="8" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">
              {isShortCircuit ? '爆表过载' : isMainCurrentFlowing ? `${currentVal} mA` : '0 mA'}
            </text>
            <text x="50" y="14" fill="#FF6B6B" fontSize="8" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="0.5">
              CIRCUITMETER PRO
            </text>
            
            <text x="22" y="66" fill="#AAB2BD" fontSize="8" fontFamily="monospace" textAnchor="middle">0</text>
            <text x="50" y="58" fill="#AAB2BD" fontSize="8" fontFamily="monospace" textAnchor="middle">150</text>
            <text x="78" y="66" fill="#AAB2BD" fontSize="8" fontFamily="monospace" textAnchor="middle">300</text>

            {/* Dynamic Needle Pivot */}
            <circle cx="50" cy="74" r="8" fill="#E6E9ED" stroke="#4A3B32" strokeWidth="1" />
            
            {/* Dynamic Needle line with spring physics simulation and overload shake */}
            <line
              ref={ammeterRef}
              x1="50"
              y1="74"
              x2="50"
              y2="28"
              stroke="#FF6B6B"
              strokeWidth="2.5"
              strokeLinecap="round"
              className={isShortCircuit ? 'ammeter-short' : isMainCurrentFlowing ? 'ammeter-active' : ''}
              style={isShortCircuit ? {} : {
                transform: `rotate(${needleRotation}deg)`,
                transformOrigin: '50px 74px',
                transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', // Elegant bouncy spring transition!
              }}
            />
            <circle cx="50" cy="74" r="3" fill="#FF6B6B" />
          </g>

          {/* ======================================================== */}
          {/* PHYSICALLY TOGGLEABLE SWITCH                             */}
          {/* ======================================================== */}
          <g transform="translate(560, 60)" filter="url(#shadowFilter)">
            {/* Base wooden box board */}
            <rect x="0" y="10" width="80" height="40" rx="6" fill="#34495E" stroke="#2D3436" strokeWidth="2" />
            <rect x="4" y="14" width="72" height="32" rx="4" fill="#2D3436" />
            
            {/* Brass binding posts */}
            <circle cx="15" cy="30" r="6" fill="#FFD93D" stroke="#2D3436" strokeWidth="1.5" />
            <circle cx="15" cy="30" r="2" fill="#5A4010" />
            <circle cx="65" cy="30" r="6" fill="#FFD93D" stroke="#2D3436" strokeWidth="1.5" />
            <circle cx="65" cy="30" r="2" fill="#5A4010" />

            {/* Switch Blade lever arm */}
            <g
              style={{
                transform: (circuit.isClosed && !isShortCircuit) ? 'rotate(0deg)' : 'rotate(-32deg)',
                transformOrigin: '15px 30px',
                transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              {/* Metal arm */}
              <rect x="10" y="27" width="55" height="6" rx="2.5" fill="#D4D8E0" stroke="#2D3436" strokeWidth="1" />
              {/* Cute red knob */}
              <circle cx="62" cy="30" r="7.5" fill="#FF6B6B" stroke="#2D3436" strokeWidth="1" />
              <circle cx="60" cy="28" r="2" fill="#FFF" opacity="0.6" />
            </g>

            {/* Switch contact point receiving plate */}
            <path d="M 60,25 L 70,25 L 70,35 L 60,35 Z" fill="#FFD93D" stroke="#2D3436" strokeWidth="1" />

            {/* Clickable transparent trigger area over the switch */}
            <rect
              x="-5"
              y="-5"
              width="90"
              height="60"
              fill="transparent"
              className={isShortCircuit ? 'cursor-not-allowed' : 'cursor-pointer'}
              onClick={(e) => {
                if (isShortCircuit) return;
                e.stopPropagation();
                onToggleSwitch();
              }}
            />
          </g>

          {/* Symmetrical Label texts for items */}
          <text x="200" y="156" fill="#2D3436" fontSize="10" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">💡 灯 泡</text>
          <text x="600" y="126" fill="#2D3436" fontSize="10" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">🔌 开 关 (可点击)</text>
          <text x="390" y="356" fill="#2D3436" fontSize="10" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">🔋 5号双电池盒 (3.0V)</text>

          {/* ======================================================== */}
          {/* ALLIGATOR CLIPS (鳄鱼夹) & THE TESTING GAP                 */}
          {/* ======================================================== */}
          
          {/* Clip A (Left Clip, Coral Red boots) */}
          <g
            transform={`translate(${isHoveringGap && !activeItem && !isShortCircuit ? 320 : 330}, 100)`}
            filter="url(#shadowFilter)"
            style={{ transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
          >
            {/* Insulation rubber boot */}
            <path d="M -35 -10 L -12 -7 L -12 7 L -35 10 Z" fill="#FF6B6B" stroke="#2D3436" strokeWidth="1.5" />
            <rect x="-42" y="-4" width="8" height="8" rx="2" fill="#2D3436" />
            
            {/* Metal hinge and jaw */}
            <path d="M -12 -5 L 12 -5 L 18 -1 L 18 1 L 12 5 L -12 5 Z" fill="#D4D8E0" stroke="#2D3436" strokeWidth="1" />
            {/* Teeth */}
            <path d="M 12 -4 L 12 4 L 18 0 Z" fill="#2D3436" />
            
            <circle cx="-18" cy="0" r="3" fill="#FFF" opacity="0.4" />
          </g>

          {/* Clip B (Right Clip, Deep Indigo boots) */}
          <g
            transform={`translate(${isHoveringGap && !activeItem && !isShortCircuit ? 480 : 470}, 100)`}
            filter="url(#shadowFilter)"
            style={{ transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
          >
            {/* Insulation rubber boot */}
            <path d="M 35 -10 L 12 -7 L 12 7 L 35 10 Z" fill="#4834D4" stroke="#2D3436" strokeWidth="1.5" />
            <rect x="34" y="-4" width="8" height="8" rx="2" fill="#2D3436" />
            
            {/* Metal hinge and jaw */}
            <path d="M 12 -5 L -12 -5 L -18 -1 L -18 1 L -12 5 L 12 5 Z" fill="#D4D8E0" stroke="#2D3436" strokeWidth="1" />
            {/* Teeth */}
            <path d="M -12 -4 L -12 4 L -18 0 Z" fill="#2D3436" />
            
            <circle cx="18" cy="0" r="3" fill="#FFF" opacity="0.4" />
          </g>

          {/* ======================================================== */}
          {/* THE SNAPPED ACTIVE ITEM IN GAP                           */}
          {/* ======================================================== */}
          {activeItem && !isShortCircuit && (
            <g transform="translate(400, 100)">
              {/* Connection Sparkle visual effect if electricity flows */}
              {isMainCurrentFlowing && (
                <g className="animate-pulse">
                  <circle cx="-60" cy="0" r="12" fill="#FFF59D" opacity="0.5" />
                  <circle cx="60" cy="0" r="12" fill="#FFF59D" opacity="0.5" />
                  <Sparkles className="w-4 h-4 text-[#FFCE54] absolute -top-8 left-[340px]" />
                </g>
              )}

              {/* Item container */}
              <g transform="translate(0, -32)">
                <rect x="-36" y="-4" width="72" height="72" rx="16" fill="#FFF" stroke={isMainCurrentFlowing ? '#009688' : '#FF6B6B'} strokeWidth="3.5" filter="url(#shadowFilter)" />
                <g transform="translate(-32, -4)">
                  <ItemSvg id={activeItem.id} color={activeItem.color} size={64} />
                </g>
              </g>

              {/* Display "REMOVE" trash badge */}
              <foreignObject x="-44" y="44" width="88" height="30">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    audio.playSwitch();
                    onRemoveItem();
                  }}
                  className="w-full text-[10px] font-black text-white bg-[#FF6B6B] border-2 border-[#2D3436] hover:bg-[#e05858] transition-all rounded-lg py-0.5 px-2 shadow-[2px_2px_0px_#2D3436] active:translate-y-0.5 active:shadow-none cursor-pointer"
                >
                  ✕ 移出测试
                </button>
              </foreignObject>
            </g>
          )}
        </svg>

        {/* Drop Zone overlay (pointer events) */}
        {/* Positional sizing is completely percentage-based and adapts flawlessly on mobile! */}
        <div
          ref={onDropAreaRef}
          className={`absolute rounded-3xl border-3 border-dashed flex flex-col items-center justify-center transition-all ${
            activeItem || isShortCircuit
              ? 'border-transparent pointer-events-none opacity-0'
              : isHoveringGap
              ? 'border-[#009688] bg-[#E0F2F1]/50 scale-105 shadow-md'
              : 'border-[#4834D4]/30 bg-[#F8F9FD]/40 hover:border-[#4834D4] hover:bg-[#EAF7FD]/60'
          }`}
          style={{
            left: '45.71%', // 320/700
            top: '10.0%',   // 40/400
            width: '22.85%', // 160/700
            height: '30.0%', // 120/400
            transition: 'all 0.2s ease-in-out'
          }}
        >
          {!activeItem && !isShortCircuit && (
            <div className="text-center p-2 pointer-events-none select-none">
              <Zap
                className={`w-5 h-5 mx-auto mb-1 ${
                  isHoveringGap ? 'text-[#009688] animate-bounce' : 'text-[#4834D4]'
                }`}
              />
              <span
                className={`text-[10px] font-black block ${
                  isHoveringGap ? 'text-[#009688]' : 'text-slate-600'
                }`}
              >
                {isHoveringGap ? '快放手！' : '材料测试区'}
              </span>
              <span className="text-[8px] text-slate-400 font-bold block mt-0.5">将材料置于此处</span>
            </div>
          )}
        </div>
      </div>

      {/* Switch physical instruction (Geometric Balance Style) */}
      <div className="mt-4 flex items-center gap-4 bg-[#FAF9F6] rounded-2xl px-4 py-2.5 border-2 border-[#2D3436] text-xs font-bold text-[#2D3436] shadow-[3px_3px_0px_#2D3436]">
        {isShortCircuit ? (
          <div className="flex items-center gap-1.5 text-[#FF3030]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3030] animate-ping" />
            <span>电路状态: ⚠️ 严重短路 (已强行短路电源)</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${circuit.isClosed ? 'bg-[#009688] animate-ping' : 'bg-[#FF6B6B]'}`} />
              <span>电路状态: {circuit.isClosed ? '已合上 (闭合电路)' : '已拉开 (断开电路)'}</span>
            </div>
            <div className="w-[1.5px] h-3 bg-slate-300" />
            <button
              onClick={() => {
                audio.playSwitch();
                onToggleSwitch();
              }}
              className={`px-3 py-1.5 text-[11px] font-black rounded-xl transition-all border-2 border-[#2D3436] shadow-[2px_2px_0px_#2D3436] active:translate-y-0.5 active:shadow-none cursor-pointer ${
                circuit.isClosed
                  ? 'bg-[#FF6B6B] hover:bg-[#e05858] text-white'
                  : 'bg-[#FFD93D] hover:bg-[#FFD93D]/90 text-[#2D3436]'
              }`}
            >
              {circuit.isClosed ? '断开开关' : '闭合开关'}
            </button>
          </>
        )}
      </div>
    </div>
  );
};
