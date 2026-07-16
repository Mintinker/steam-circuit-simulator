import React from 'react';

interface ItemSvgProps {
  id: string;
  color?: string;
  size?: number;
}

export const ItemSvg: React.FC<ItemSvgProps> = ({ id, color = '#E3A857', size = 64 }) => {
  switch (id) {
    case 'gold-key':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Key head */}
          <circle cx="22" cy="32" r="14" stroke="#D38C32" strokeWidth="4.5" fill="none" />
          <circle cx="22" cy="32" r="14" stroke={color} strokeWidth="2.5" fill="none" />
          <circle cx="22" cy="32" r="6" stroke="#C47E24" strokeWidth="1.5" fill="none" />
          
          {/* Shaft */}
          <rect x="34" y="29.5" width="22" height="5" rx="1.5" fill={`url(#shaftGrad-${id})`} stroke="#B5731D" strokeWidth="1" />
          
          {/* Teeth */}
          <rect x="46" y="34.5" width="4" height="6" rx="1" fill={color} stroke="#B5731D" strokeWidth="1" />
          <rect x="51" y="34.5" width="4" height="4" rx="1" fill={color} stroke="#B5731D" strokeWidth="1" />
          
          <defs>
            <linearGradient id={`shaftGrad-${id}`} x1="34" y1="32" x2="56" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF2D4" />
              <stop offset="50%" stopColor={color} />
              <stop offset="100%" stopColor="#C47E24" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'iron-nail':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Nail Head */}
          <ellipse cx="14" cy="32" rx="3" ry="8" fill="#B0B5BC" stroke="#5E636A" strokeWidth="1.5" />
          <ellipse cx="13" cy="32" rx="1.5" ry="6" fill="#D3D8DF" />

          {/* Shank/Shaft */}
          <rect x="14" y="28.5" width="34" height="7" fill={`url(#nailGrad-${id})`} stroke="#5E636A" strokeWidth="1.5" />

          {/* Point */}
          <path d="M48 28.5 L56 32 L48 35.5 Z" fill="#7C8187" stroke="#5E636A" strokeWidth="1.5" strokeLinejoin="round" />

          {/* Rusty spots */}
          <circle cx="20" cy="31" r="2" fill="#A0522D" opacity="0.8" />
          <circle cx="34" cy="33" r="1.5" fill="#8B4513" opacity="0.9" />
          <path d="M42 30 Q44 32 46 29" stroke="#8B4513" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

          <defs>
            <linearGradient id={`nailGrad-${id}`} x1="14" y1="28.5" x2="14" y2="35.5" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D3D8DF" />
              <stop offset="40%" stopColor="#9CA1A8" />
              <stop offset="100%" stopColor="#6C7076" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'paper-clip':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Inner loop */}
          <path d="M 22,25 L 42,25 C 47,25 47,33 42,33 L 18,33 C 11,33 11,19 18,19 L 46,19 C 53,19 53,41 46,41 L 22,41" 
                fill="none" stroke="#656D78" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 22,25 L 42,25 C 47,25 47,33 42,33 L 18,33 C 11,33 11,19 18,19 L 46,19 C 53,19 53,41 46,41 L 22,41" 
                fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M 22,25 L 42,25 C 47,25 47,33 42,33 L 18,33 C 11,33 11,19 18,19 L 46,19 C 53,19 53,41 46,41 L 22,41" 
                fill="none" stroke="#F5F7FA" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </svg>
      );

    case 'alu-foil':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main crumpled sheet */}
          <path d="M 8,14 L 54,8 L 56,48 L 12,54 Z" fill={`url(#foilGrad-${id})`} stroke="#AAB2BD" strokeWidth="1.5" />
          
          {/* Wrinkle lines */}
          <path d="M 12,24 L 28,18 L 44,28 M 20,40 L 36,34 L 50,42" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
          <path d="M 16,18 L 32,32 L 48,14" stroke="#8E9AA7" strokeWidth="1" opacity="0.4" />
          <path d="M 8,14 L 20,54" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
          <path d="M 54,8 L 12,54" stroke="#8E9AA7" strokeWidth="1.2" opacity="0.3" />

          <defs>
            <linearGradient id={`foilGrad-${id}`} x1="8" y1="14" x2="56" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6E9ED" />
              <stop offset="30%" stopColor="#AAB2BD" />
              <stop offset="60%" stopColor="#F5F7FA" />
              <stop offset="100%" stopColor="#CCD1D9" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'pencil-lead':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cylinder Lead */}
          <rect x="10" y="27" width="44" height="10" rx="3" fill={`url(#leadGrad-${id})`} stroke="#333" strokeWidth="1.5" />
          {/* Texture rings */}
          <line x1="18" y1="27" x2="18" y2="37" stroke="#222" strokeWidth="1" opacity="0.5" />
          <line x1="32" y1="27" x2="32" y2="37" stroke="#222" strokeWidth="1" opacity="0.5" />
          <line x1="46" y1="27" x2="46" y2="37" stroke="#222" strokeWidth="1" opacity="0.5" />
          <ellipse cx="10" cy="32" rx="2" ry="5" fill="#333" />

          <defs>
            <linearGradient id={`leadGrad-${id}`} x1="10" y1="27" x2="10" y2="37" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#656D78" />
              <stop offset="30%" stopColor="#434A54" />
              <stop offset="70%" stopColor="#1E2229" />
              <stop offset="100%" stopColor="#434A54" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'copper-coin':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer circle */}
          <circle cx="32" cy="32" r="22" fill={`url(#coinGrad-${id})`} stroke="#8B5A2B" strokeWidth="1.5" />
          {/* Inner ring */}
          <circle cx="32" cy="32" r="18" fill="none" stroke="#A0522D" strokeWidth="1" strokeDasharray="4,2" />
          {/* Center design (Star or flower) */}
          <path d="M32 23 L35 29 L41 29 L36 33 L38 39 L32 35 L26 39 L28 33 L23 29 L29 29 Z" fill="#8B5A2B" opacity="0.75" />
          {/* Inner details */}
          <circle cx="32" cy="32" r="6" fill="none" stroke="#D38C32" strokeWidth="1" />
          
          <defs>
            <linearGradient id={`coinGrad-${id}`} x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E59866" />
              <stop offset="40%" stopColor="#CD7F32" />
              <stop offset="100%" stopColor="#873600" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'wet-sponge':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main sponge body */}
          <rect x="10" y="14" width="44" height="36" rx="8" fill={`url(#spongeGrad-${id})`} stroke="#5D8010" strokeWidth="1.5" />
          
          {/* Porous Holes */}
          <circle cx="18" cy="22" r="3.5" fill="#5D8010" opacity="0.25" />
          <circle cx="28" cy="20" r="2.5" fill="#5D8010" opacity="0.25" />
          <circle cx="42" cy="24" r="4" fill="#5D8010" opacity="0.2" />
          <circle cx="46" cy="36" r="3" fill="#5D8010" opacity="0.2" />
          <circle cx="24" cy="32" r="4.5" fill="#5D8010" opacity="0.3" />
          <circle cx="34" cy="40" r="2" fill="#5D8010" opacity="0.25" />
          <circle cx="16" cy="42" r="3.5" fill="#5D8010" opacity="0.2" />

          {/* Glowing water beads */}
          <circle cx="18" cy="22" r="1.5" fill="#FFF" opacity="0.6" />
          <circle cx="24" cy="32" r="2" fill="#4FC1E9" opacity="0.6" />
          <path d="M 44,22 A 2 2 0 0 1 44,26" stroke="#FFF" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
          <ellipse cx="38" cy="18" rx="2" ry="1" fill="#FFF" opacity="0.5" />

          <defs>
            <linearGradient id={`spongeGrad-${id}`} x1="10" y1="14" x2="54" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C2F03D" />
              <stop offset="50%" stopColor="#84B024" />
              <stop offset="100%" stopColor="#5D8010" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'plastic-ruler':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Semi-transparent body */}
          <rect x="8" y="24" width="48" height="16" rx="2" fill={`url(#rulerGrad-${id})`} stroke="#317BCF" strokeWidth="1.5" />
          
          {/* Tick Marks (Ruler divisions) */}
          <line x1="12" y1="24" x2="12" y2="28" stroke="#317BCF" strokeWidth="1.5" />
          <line x1="16" y1="24" x2="16" y2="26" stroke="#317BCF" strokeWidth="1" />
          <line x1="20" y1="24" x2="20" y2="28" stroke="#317BCF" strokeWidth="1.5" />
          <line x1="24" y1="24" x2="24" y2="26" stroke="#317BCF" strokeWidth="1" />
          <line x1="28" y1="24" x2="28" y2="28" stroke="#317BCF" strokeWidth="1.5" />
          <line x1="32" y1="24" x2="32" y2="26" stroke="#317BCF" strokeWidth="1" />
          <line x1="36" y1="24" x2="36" y2="28" stroke="#317BCF" strokeWidth="1.5" />
          <line x1="40" y1="24" x2="40" y2="26" stroke="#317BCF" strokeWidth="1" />
          <line x1="44" y1="24" x2="44" y2="28" stroke="#317BCF" strokeWidth="1.5" />
          <line x1="48" y1="24" x2="48" y2="26" stroke="#317BCF" strokeWidth="1" />
          <line x1="52" y1="24" x2="52" y2="28" stroke="#317BCF" strokeWidth="1.5" />

          {/* Numbers */}
          <circle cx="20" cy="33" r="1" fill="#317BCF" />
          <circle cx="36" cy="33" r="1" fill="#317BCF" />
          <circle cx="52" cy="33" r="1" fill="#317BCF" />

          {/* Reflection */}
          <path d="M 12,26 L 52,30" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

          <defs>
            <linearGradient id={`rulerGrad-${id}`} x1="8" y1="24" x2="56" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A4C2F4" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#5D9CEC" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#317BCF" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'wooden-stick':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Stick Body */}
          <rect x="8" y="27" width="48" height="10" rx="2" fill={`url(#woodGrad-${id})`} stroke="#8A6B43" strokeWidth="1.5" />
          
          {/* Wood Grains */}
          <path d="M 12,29 Q 24,31 38,29 T 52,32" stroke="#8A6B43" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          <path d="M 16,34 Q 30,32 44,35" stroke="#705531" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
          <ellipse cx="28" cy="31" rx="4" ry="1.5" fill="none" stroke="#705531" strokeWidth="1" opacity="0.5" />

          <defs>
            <linearGradient id={`woodGrad-${id}`} x1="8" y1="27" x2="56" y2="37" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E3C397" />
              <stop offset="50%" stopColor="#C6A171" />
              <stop offset="100%" stopColor="#A17C4E" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'rubber-band':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Loop Band */}
          <path d="M 16,32 C 16,22 48,20 48,32 C 48,44 16,42 16,32 Z" 
                fill="none" stroke="#D3659B" strokeWidth="5" />
          <path d="M 16,32 C 16,22 48,20 48,32 C 48,44 16,42 16,32 Z" 
                fill="none" stroke={color} strokeWidth="3.5" />
          <path d="M 18,30 C 18,24 46,22 46,30" 
                fill="none" stroke="#FFF" strokeWidth="1" opacity="0.4" />
        </svg>
      );

    case 'ceramic-shard':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pointy shard shape */}
          <path d="M 14,24 L 38,10 L 52,32 L 32,50 L 12,42 Z" fill="#F5F7FA" stroke="#CCD1D9" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Inner shading for curve */}
          <path d="M 14,24 L 32,50" stroke="#CCD1D9" strokeWidth="1" opacity="0.5" />
          
          {/* Blue porcelain pattern decoration */}
          <path d="M 32,24 Q 35,21 38,26 T 44,23" fill="none" stroke="#3B5998" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 35,32 Q 38,34 32,38" fill="none" stroke="#3B5998" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="34" cy="22" r="1.5" fill="#3B5998" />
          <circle cx="41" cy="27" r="1" fill="#3B5998" />

          {/* Ceramic sheen highlight */}
          <path d="M 20,18 L 34,12" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </svg>
      );

    case 'glass-bead':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Glass body */}
          <circle cx="32" cy="32" r="20" fill={`url(#glassGrad-${id})`} stroke="#4FC1E9" strokeWidth="1.5" />
          
          {/* Swirls inside */}
          <path d="M 20,24 C 24,18 36,18 42,26 C 36,36 28,34 24,42" fill="none" stroke="#A0D468" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
          <path d="M 24,24 C 28,20 34,20 38,26 C 34,32 28,31 24,38" fill="none" stroke="#FFCE54" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />

          {/* Reflections */}
          <circle cx="24" cy="22" r="4.5" fill="#FFF" opacity="0.7" />
          <circle cx="23" cy="21" r="2" fill="#FFF" />
          <path d="M 40,40 A 10 10 0 0 1 42,34" stroke="#FFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

          <defs>
            <radialGradient id={`glassGrad-${id}`} cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#E6F7FF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#3BAFDA" stopOpacity="0.8" />
            </radialGradient>
          </defs>
        </svg>
      );

    case 'cotton-string':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Wavy rope strands */}
          <path d="M 8,36 C 14,36 12,28 18,28 C 24,28 22,36 28,36 C 34,36 32,28 38,28 C 44,28 42,36 48,36 C 54,36 52,28 58,28" 
                fill="none" stroke="#E6E9ED" strokeWidth="5.5" strokeLinecap="round" />
          {/* Texture twists */}
          <path d="M 8,36 C 14,36 12,28 18,28 C 24,28 22,36 28,36 C 34,36 32,28 38,28 C 44,28 42,36 48,36 C 54,36 52,28 58,28" 
                fill="none" stroke="#CCD1D9" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="3,3" />
          <path d="M 11,34 C 15,31 15,31 19,30" stroke="#FFF" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
          <path d="M 31,34 C 35,31 35,31 39,30" stroke="#FFF" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
          
          {/* Fluffy frayed ends */}
          <path d="M 6,34 L 4,31 M 6,36 L 3,38 M 7,38 L 5,42" stroke="#CCD1D9" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 58,30 L 60,27 M 58,28 L 61,29 M 57,27 L 59,24" stroke="#CCD1D9" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'paper-card':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Card */}
          <rect x="12" y="16" width="40" height="32" rx="4" fill={`url(#cardGrad-${id})`} stroke="#DA4453" strokeWidth="1.5" />
          {/* Highlight line */}
          <rect x="14" y="18" width="36" height="28" rx="2.5" fill="none" stroke="#FFF" strokeWidth="1" opacity="0.25" />
          
          {/* Cute decoration star */}
          <path d="M26 26 L28 31 L33 31 L29 34 L31 39 L26 36 L21 39 L23 34 L19 31 L24 31 Z" fill="#FFCE54" opacity="0.9" />
          
          {/* Faux lines on card */}
          <line x1="36" y1="26" x2="44" y2="26" stroke="#FFF" strokeWidth="1.5" opacity="0.6" />
          <line x1="36" y1="31" x2="44" y2="31" stroke="#FFF" strokeWidth="1.5" opacity="0.6" />
          <line x1="36" y1="36" x2="44" y2="36" stroke="#FFF" strokeWidth="1.5" opacity="0.6" />

          <defs>
            <linearGradient id={`cardGrad-${id}`} x1="12" y1="16" x2="52" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF8A7B" />
              <stop offset="50%" stopColor={color} />
              <stop offset="100%" stopColor="#C92B3C" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'wax-block':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Isometric wax cube block */}
          {/* Top Face */}
          <path d="M 32,16 L 50,22 L 32,28 L 14,22 Z" fill="#FFFBE6" stroke="#E6C845" strokeWidth="1" />
          {/* Left Face */}
          <path d="M 14,22 L 32,28 L 32,48 L 14,42 Z" fill="#FFF2B2" stroke="#E6C845" strokeWidth="1" />
          {/* Right Face */}
          <path d="M 32,28 L 50,22 L 50,42 L 32,48 Z" fill="#F2D852" stroke="#D3B432" strokeWidth="1" />

          {/* Soft semi-translucent shine overlay */}
          <path d="M 32,18 L 46,23 L 32,26 L 18,23 Z" fill="#FFF" opacity="0.5" />

          {/* Wick thread protruding */}
          <path d="M 32,20 Q 30,14 28,10" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
          <circle cx="28" cy="9" r="1.5" fill="#333" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="20" fill={color} stroke="#333" strokeWidth="2" />
          <text x="32" y="36" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="bold">?</text>
        </svg>
      );
  }
};
