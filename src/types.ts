export interface MaterialItem {
  id: string;
  name: string;
  isConductor: boolean;
  color: string;
  chemicalSymbol?: string;
  description: string;
  scienceFact: string;
  measuredCurrentMa: number; // Typical current in milliamperes (mA) reflecting physical resistance
}

export interface TestHistory {
  itemId: string;
  name: string;
  isConductor: boolean;
  userAnsweredConductor?: boolean;
  isCorrect?: boolean;
  timestamp: number;
}

export interface CircuitState {
  isClosed: boolean;          // Whether the physical switch is toggled ON
  activeItemId: string | null; // The ID of the item currently in the testing gap
  isCurrentFlowing: boolean;   // True if both switch is closed AND item in gap is a conductor
}
