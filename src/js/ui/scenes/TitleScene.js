/**
 * Title Scene Component
 * Renders the main menu
 */

export class TitleScene {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
  }

  render() {
    this.container.innerHTML = `
      <section class="title-scene">
        <!-- Background decoration -->
        <div class="scene-bg-element" style="top: 10%; left: 10%; width: 300px; height: 300px; background: var(--brand-primary);"></div>
        <div class="scene-bg-element" style="bottom: 10%; right: 10%; width: 200px; height: 200px; background: var(--brand-accent);"></div>

        <h1 class="title-logo">
          AVENTURA DEL<br>ABECEDARIO
        </h1>
        
        <button id="btn-start" class="start-button">
          EMPEZAR
        </button>
      </section>
    `;

    this.#attachEvents();
  }

  #attachEvents() {
    const btn = this.container.querySelector('#btn-start');
    if (btn) {
      btn.addEventListener('click', () => {
        this.#playIntroSequence();
      });
    }
  }

  async #playIntroSequence() {
    // 0. Setup
    const titleScene = this.container.querySelector('.title-scene');
    titleScene.classList.add('hidden');
    const { audio } = await import('../../services/audio.js');

    const introDiv = document.createElement('div');
    introDiv.className = 'intro-container';
    introDiv.innerHTML = `
      <div class="intro-scene-area">
        <!-- Tank (Glass Overlay) -->
        <div class="tank-container" id="tank"></div>
        
        <!-- Shadow (Now sibling, not child, to escape clipping) -->
        <div class="char-shadow" id="shadow-actor"></div>
        
        <!-- Maria Standing -->
        <div class="char-maria" id="maria-actor"></div>
        
        <!-- Shadow Squad -->
        <div class="enemy-squad" id="enemy-actor">
            <div class="enemy-unit"></div>
            <div class="enemy-unit"></div>
            <div class="enemy-unit"></div>
        </div>
        
        <!-- Dialog Overlay -->
        <div class="dialog-box" id="dialog"></div>
      </div>
    `;
    this.container.appendChild(introDiv);
    
    // Configura voz de Maria (High pitch, fast)
    // No está en PROFILES global, lo hardcodeamos temporalmente o usamos 'tails' modificado
    // Pero mejor usar un speak manual con opciones.
    
    const showDialog = (text, speaker) => {
        const d = introDiv.querySelector('#dialog');
        d.innerHTML = `<strong style="color: ${speaker==='MARIA'?'#f4d03f':'#d90429'}">${speaker}:</strong> ${text}`;
        d.classList.add('show');
    };

    // --- SEQUENCE START ---
    
    // 1. Pause
    await this.#wait(1000);

    // 2. Squad Enters
    const squad = introDiv.querySelector('#enemy-actor');
    const maria = introDiv.querySelector('#maria-actor');
    squad.classList.add('enter'); // 3s animation
    
    // 3. Maria Screams (at 1.2s)
    await this.#wait(1200);
    showDialog('¡SHADOW AYUDAME!', 'MARIA');
    
    // Hack: Usar 'tails' profile pero forzando mayor pitch si la API lo permite, 
    // o simplemente confiando en que 'tails' es agudo.
    // O mejor: crear un profile 'maria' dinámico en AudioService (todo lo añadiremos luego).
    // Por ahora, usaremos algo agudo genérico.
    audio.speak('SHADOW AYUDAME!', 'tails'); 
    
    // 4. Capture & Drag (Maria moves with shadows)
    await this.#wait(800); // 2.0s mark
    maria.classList.add('captured');
    
    // 5. Squad leaves
    await this.#wait(1500); // 3.5s mark
    introDiv.querySelector('#dialog').classList.remove('show');

    // 6. Shadow Wakes & Breaks Tank
    const tank = introDiv.querySelector('#tank');
    const shadow = introDiv.querySelector('#shadow-actor');
    
    const boom = document.createElement('div');
    boom.className = 'boom-text animate';
    boom.textContent = 'BOOM!!';
    introDiv.querySelector('.intro-scene-area').appendChild(boom);

    tank.classList.add('broken');
    shadow.classList.add('awake'); // Z-index jumps to 20
    
    await this.#wait(1000);
    boom.remove();

    // 7. Shadow Speaks
    showDialog('¡TE SALVARÉ MARÍA, AGUANTA!', 'SHADOW');
    await audio.speak('TE SALVARÉ MARÍA. AGUANTA!', 'shadow');

    // 8. Shadow Runs (Correctly creates animation now that it's unclipped)
    shadow.classList.add('running'); 
    
    // Wait for run animation (1.5s)
    await this.#wait(1500);

    // 9. End
    introDiv.remove();
    this.container.dispatchEvent(new CustomEvent('navigate', { 
        detail: { to: 'map' },
        bubbles: true 
    }));
  }

  #wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
