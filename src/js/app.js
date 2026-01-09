/**
 * Aventura del Abecedario - Entry Point
 * Orchestrates core services initialization.
 */

console.log('🚀 Sistema de Aventura iniciando...');

const initApp = async () => {
  try {
    // Carga dinámica de módulos UI
    const { TitleScene } = await import('./ui/scenes/TitleScene.js');
    
    // Simulación de boot time
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('✅ Módulos base cargados');

    // Gestión del Loading State
    const loader = document.getElementById('loading-dialog');
    if (loader) {
      loader.close();
      loader.remove(); 
    }

    // Mount Title Scene
    const scene = new TitleScene('game-container');
    scene.render();
    
  } catch (error) {
    console.error('❌ Error crítico al iniciar:', error);
  }
};

// Start
initApp();
