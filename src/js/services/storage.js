/**
 * Storage Service
 * Handles persistence of game progress using localStorage.
 */

const STORAGE_KEY = 'abecedario_aventura_v1';

export const StorageService = {
  /**
   * Loads saved game state from localStorage
   * @returns {Object|null} The parsed state or null if not found/invalid
   */
  load() {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      if (!serialized) return null;
      return JSON.parse(serialized);
    } catch (error) {
      console.error('⚠️ Error cargando partida guardada:', error);
      return null;
    }
  },

  /**
   * Saves specific parts of the state to localStorage
   * We only save progress, not the entire transient state (like timers)
   * @param {Object} state - The full game state
   */
  save(state) {
    try {
      // Extract only what needs persistence
      const progressToSave = {
        unlockedLevels: state.unlockedLevels || [1], // Default level 1 unlocked
        highScore: state.highScore || 0,
        hero: {
          /* Persist specific hero stats if needed across sessions, 
             though the brief says "10 points... regenerates per level", 
             maybe we just save the max level reached? 
             For now, let's keep it simple. */
        }
      };
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressToSave));
      console.debug('💾 Progreso guardado');
    } catch (error) {
      console.error('❌ Error guardando progreso:', error);
    }
  },

  /**
   * Clears saved progress (Factory Reset)
   */
  clear() {
    localStorage.removeItem(STORAGE_KEY);
    console.log('🗑️ Progreso eliminado');
  }
};
