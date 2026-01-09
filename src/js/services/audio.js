/**
 * Audio Service
 * Wraps Web Speech API for TTS (Text-to-Speech)
 * Manages SFX and Voice Profiles for Characters
 */

export class AudioService {
  #synth;
  #voices = [];
  #ready = false;

  // Character Voice Profiles (Pitch: 0-2, Rate: 0.1-10)
  static PROFILES = {
    narrator: { pitch: 1, rate: 1.1 }, // Standard clear
    
    // Heroes
    shadow: { pitch: 0.6, rate: 1.0 }, // Dark/Serious
    
    // Enemies (Ordered by Level)
    tails: { pitch: 1.4, rate: 1.1 },  // Nivel 1: Young/High
    espio: { pitch: 1.0, rate: 1.1 },   // Nivel 2.1: Ninja/Calm
    vector: { pitch: 0.4, rate: 0.9 },  // Nivel 2.2: Deep/Crocodile
    knuckles: { pitch: 0.8, rate: 0.9 },// Nivel 2.3: Strong/Determined
    silver: { pitch: 1.2, rate: 1.0 },  // Nivel 3.1: Young/Futuristic
    chaos: { pitch: 0.2, rate: 0.6 },   // Nivel 3.2: Monster/Liquid/Slow (Abstrak)
    metal: { pitch: 0.1, rate: 1.5 },   // Nivel 3.3: Robotic/Monotone (Low pitch glitchy effect if possible, or high) -> trying low for mechanic feel
    exe: { pitch: 0.1, rate: 0.5 },     // Nivel 3.4: Demonic/Distorted
    eggman: { pitch: 0.5, rate: 0.8 },  // Nivel 3.5: Evil/Deep/Slow
    infinite: { pitch: 0.3, rate: 0.9 },// Nivel 4: Dark/Edgy/Deep
    
    // Extras
    sonic: { pitch: 1.2, rate: 1.2 },   // Extra/Nivel 5
    
    // Generic fallback
    default: { pitch: 1, rate: 1 }
  };

  constructor() {
    if ('speechSynthesis' in window) {
      this.#synth = window.speechSynthesis;
      // Voices load asynchronously in some browsers
      if (this.#synth.onvoiceschanged !== undefined) {
        this.#synth.onvoiceschanged = () => this.#loadVoices();
      }
      this.#loadVoices();
    } else {
      console.error('❌ Web Speech API no soportada en este navegador.');
    }
  }

  #loadVoices() {
    this.#voices = this.#synth.getVoices();
    this.#ready = true;
    console.debug(`🔊 ${this.#voices.length} voces cargadas.`);
  }

  /**
   * Speak text using a specific character profile
   * @param {string} text - Text to speak
   * @param {string} characterKey - Key from PROFILES (e.g., 'eggman')
   * @returns {Promise<void>} Resolves when speech ends
   */
  speak(text, characterKey = 'narrator') {
    if (!this.#ready) {
      console.warn('🔊 AudioService no listo aún, reintentando...');
      // Minimal retry logic could go here, or just fail gracefully
    }

    // Cancel previous speech to avoid queue buildup in game
    this.#synth.cancel();

    return new Promise((resolve, reject) => {
      const utterance = new SpeechSynthesisUtterance(text);
      const profile = AudioService.PROFILES[characterKey] || AudioService.PROFILES.default;

      // Apply Profile
      utterance.pitch = profile.pitch;
      utterance.rate = profile.rate;
      utterance.volume = 1; // Always max volume for clarity

      // Select Voice (Prefer Spanish)
      // High priority: Google Español, Microsoft Helena, etc.
      // Fallback: First available Spanish voice
      const esVoice = this.#voices.find(v => v.lang.startsWith('es') && v.name.includes('Google')) 
                   || this.#voices.find(v => v.lang.startsWith('es'));
      
      if (esVoice) utterance.voice = esVoice;

      // Events
      utterance.onend = () => resolve();
      utterance.onerror = (e) => {
        console.error('🔊 Error TTS:', e);
        resolve(); // Resolve anyway to not block game flow
      };

      this.#synth.speak(utterance);
    });
  }

  /**
   * Stop all current speech
   */
  stop() {
    this.#synth.cancel();
  }
}

// Singleton export
export const audio = new AudioService();
