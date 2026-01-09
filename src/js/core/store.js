/**
 * Core State Management
 * Pattern: Single Source of Truth, Event-Driven, Immutable
 * Extends EventTarget for native event dispatching
 */

export class GameStore extends EventTarget {
  #state; // Private state

  constructor(initialState = {}) {
    super();
    this.#state = Object.freeze({ ...initialState });
  }

  /**
   * Get current state snapshot
   * @returns {Object} Immutable copy of state
   */
  get state() {
    return this.#state;
  }

  /**
   * Update state and dispatch change event
   * @param {Object} newStateCallback - Function that receives current state and returns partial new state
   */
  setState(callback) {
    const currentState = this.#state;
    const partialState = callback(currentState);
    
    // Create new state (Immutable update)
    // Using structuredClone for deep copy if needed, or spread for shallow
    // For performance in game loop, spread is often preferred unless deep nested
    const nextState = Object.freeze({
      ...currentState,
      ...partialState
    });

    // Only trigger if changed (shallow comparison for root keys)
    if (this.#hasChanged(currentState, nextState)) {
      this.#state = nextState;
      
      // Dispatch event for subscribers (UI updates)
      this.dispatchEvent(new CustomEvent('statechange', {
        detail: { 
          state: this.#state,
          changes: partialState 
        }
      }));
    }
  }

  #hasChanged(oldState, newState) {
    // Simple shallow comparison optimization
    const keys = Object.keys(newState);
    return keys.some(key => oldState[key] !== newState[key]);
  }
}

// Singleton Instance for Global Game State
export const store = new GameStore({
  currentLevel: 1,
  currentSubLevel: 1,
  hero: {
    health: 10,
    maxHealth: 10,
    transformLevel: 0, // 0-10
  },
  enemy: {
    name: 'Tails',
    health: 10,
    maxHealth: 10,
    isDefeated: false
  },
  gameStatus: 'idle', // idle, playing, paused, gameover, victory
  timer: 30,
  score: 0
});
